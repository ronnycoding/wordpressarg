output "connection_name" {
  description = "Instance connection name (PROJECT:REGION:INSTANCE) for the Auth Proxy and Unix socket."
  value       = google_sql_database_instance.this.connection_name
}

output "instance_name" {
  description = "Cloud SQL instance name."
  value       = google_sql_database_instance.this.name
}
