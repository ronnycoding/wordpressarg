output "repository_id" {
  description = "Artifact Registry repository id."
  value       = google_artifact_registry_repository.this.repository_id
}

output "name" {
  description = "Fully-qualified repository name."
  value       = google_artifact_registry_repository.this.name
}
