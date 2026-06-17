resource "google_sql_database_instance" "this" {
  name             = var.name
  region           = var.region
  database_version = var.database_version

  deletion_protection = var.deletion_protection

  settings {
    tier = var.tier
    # ENTERPRISE supports shared-core tiers (db-f1-micro/db-g1-small); the newer
    # ENTERPRISE_PLUS default rejects them.
    edition           = var.edition
    availability_type = var.availability_type
    disk_autoresize   = true
    disk_size         = var.disk_size
    disk_type         = "PD_SSD"

    backup_configuration {
      enabled                        = true
      point_in_time_recovery_enabled = true
    }

    ip_configuration {
      # Public IP is enabled so the Cloud SQL Auth Proxy (used by CI to run
      # `prisma migrate deploy` from a GitHub-hosted runner) can reach the
      # instance. The proxy tunnels over TLS and authenticates via IAM, so NO
      # authorized networks are opened — the DB is not exposed to the internet.
      # Cloud Run connects via the local Unix socket, not this IP.
      ipv4_enabled = var.public_ip
    }
  }
}

resource "google_sql_database" "this" {
  name     = var.database_name
  instance = google_sql_database_instance.this.name
}

resource "google_sql_user" "this" {
  name     = var.database_user
  instance = google_sql_database_instance.this.name
  password = var.database_password
}
