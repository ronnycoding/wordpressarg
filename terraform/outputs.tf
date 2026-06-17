output "service_url" {
  description = "Public URL of the Cloud Run service."
  value       = module.cloud_run.url
}

output "service_name" {
  description = "Cloud Run service name (used by the deploy workflow)."
  value       = module.cloud_run.name
}

output "artifact_registry_repo" {
  description = "Artifact Registry repository id."
  value       = module.artifact_registry.repository_id
}

output "image_base" {
  description = "Base image path to tag and push to (append :<tag>)."
  value       = "${var.region}-docker.pkg.dev/${var.project_id}/${module.artifact_registry.repository_id}/${var.app_name}"
}

output "cloudsql_connection_name" {
  description = "Cloud SQL instance connection name (PROJECT:REGION:INSTANCE)."
  value       = module.cloud_sql.connection_name
}

output "db_name" {
  description = "Application database name."
  value       = var.db_name
}

output "db_user" {
  description = "Application database user."
  value       = var.db_user
}

output "db_password_secret" {
  description = "Secret Manager secret holding the DB password (for CI migrations)."
  value       = "${var.app_name}-db-password"
}

output "runtime_service_account" {
  description = "Email of the Cloud Run runtime service account."
  value       = google_service_account.run.email
}
