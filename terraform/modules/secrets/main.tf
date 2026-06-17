resource "google_secret_manager_secret" "this" {
  for_each  = var.secrets
  secret_id = each.key

  replication {
    auto {}
  }
}

resource "google_secret_manager_secret_version" "this" {
  for_each    = var.secrets
  secret      = google_secret_manager_secret.this[each.key].id
  secret_data = each.value
}

# Grant the Cloud Run runtime identity read access to the app secrets it mounts
# (the DB-password secret is consumed by CI, not the runtime, so it's excluded).
resource "google_secret_manager_secret_iam_member" "accessor" {
  for_each  = { for k, v in var.secrets : k => v if !endswith(k, "-db-password") }
  secret_id = google_secret_manager_secret.this[each.key].id
  role      = "roles/secretmanager.secretAccessor"
  member    = var.accessor_member
}
