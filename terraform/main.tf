locals {
  name = "${var.app_name}-${var.environment}"

  # Required GCP APIs. Enabled before any resource that depends on them.
  services = [
    "run.googleapis.com",
    "sqladmin.googleapis.com",
    "artifactregistry.googleapis.com",
    "secretmanager.googleapis.com",
    "iam.googleapis.com",
    "compute.googleapis.com",
  ]
}

resource "google_project_service" "enabled" {
  for_each                   = toset(local.services)
  project                    = var.project_id
  service                    = each.value
  disable_dependent_services = false
  disable_on_destroy         = false
}

# --- Runtime identity for the Cloud Run service ------------------------------

resource "google_service_account" "run" {
  account_id   = "${var.app_name}-run"
  display_name = "Cloud Run runtime SA for ${local.name}"
  depends_on   = [google_project_service.enabled]
}

# --- Secrets -----------------------------------------------------------------

resource "random_password" "jwt" {
  length  = 48
  special = false
}

resource "random_password" "db" {
  length  = 32
  special = false
}

# Cloud Run reaches Cloud SQL over a Unix socket mounted at /cloudsql/<conn>.
locals {
  database_url = "postgresql://${var.db_user}:${random_password.db.result}@localhost/${var.db_name}?host=/cloudsql/${module.cloud_sql.connection_name}"
}

module "secrets" {
  source     = "./modules/secrets"
  depends_on = [google_project_service.enabled]

  accessor_member = "serviceAccount:${google_service_account.run.email}"
  secret_ids = [
    "${var.app_name}-jwt-secret",
    "${var.app_name}-database-url",
    "${var.app_name}-db-password",
  ]
  secret_values = {
    "${var.app_name}-jwt-secret"   = random_password.jwt.result
    "${var.app_name}-database-url" = local.database_url
    "${var.app_name}-db-password"  = random_password.db.result
  }
}

# --- Infrastructure modules --------------------------------------------------

module "artifact_registry" {
  source     = "./modules/artifact_registry"
  depends_on = [google_project_service.enabled]

  region        = var.region
  repository_id = var.app_name
  description   = "Container images for ${local.name}"
}

module "cloud_sql" {
  source     = "./modules/cloud_sql"
  depends_on = [google_project_service.enabled]

  name                = "${var.app_name}-${var.environment}"
  region              = var.region
  database_version    = var.db_version
  tier                = var.db_tier
  database_name       = var.db_name
  database_user       = var.db_user
  database_password   = random_password.db.result
  deletion_protection = var.db_deletion_protection
}

module "cloud_run" {
  source     = "./modules/cloud_run"
  depends_on = [google_project_service.enabled]

  name                  = local.name
  region                = var.region
  image                 = var.container_image
  service_account_email = google_service_account.run.email
  cloudsql_connection   = module.cloud_sql.connection_name

  cpu                   = var.cloud_run_cpu
  memory                = var.cloud_run_memory
  min_instances         = var.cloud_run_min_instances
  max_instances         = var.cloud_run_max_instances
  allow_unauthenticated = var.allow_unauthenticated

  # Env vars sourced from Secret Manager.
  secret_env = {
    DATABASE_URL = module.secrets.secret_ids["${var.app_name}-database-url"]
    JWT_SECRET   = module.secrets.secret_ids["${var.app_name}-jwt-secret"]
  }
}

# The runtime SA needs to connect to Cloud SQL.
resource "google_project_iam_member" "run_cloudsql" {
  project = var.project_id
  role    = "roles/cloudsql.client"
  member  = "serviceAccount:${google_service_account.run.email}"
}
