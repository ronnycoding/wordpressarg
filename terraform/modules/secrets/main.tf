resource "google_secret_manager_secret" "this" {
  for_each  = var.secret_ids
  secret_id = each.value

  replication {
    auto {}
  }
}

resource "google_secret_manager_secret_version" "this" {
  for_each    = var.secret_ids
  secret      = google_secret_manager_secret.this[each.value].id
  secret_data = var.secret_values[each.value]
}

# Grant the Cloud Run runtime identity read access to the app secrets it mounts
# (the DB-password secret is consumed by CI, not the runtime, so it's excluded).
resource "google_secret_manager_secret_iam_member" "accessor" {
  for_each  = toset([for id in var.secret_ids : id if !endswith(id, "-db-password")])
  secret_id = google_secret_manager_secret.this[each.value].id
  role      = "roles/secretmanager.secretAccessor"
  member    = var.accessor_member
}
