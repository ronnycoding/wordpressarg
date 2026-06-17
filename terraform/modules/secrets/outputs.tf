output "secret_ids" {
  description = "Map of secret_id => fully-qualified Secret Manager resource id."
  value       = { for k, s in google_secret_manager_secret.this : k => s.secret_id }
}
