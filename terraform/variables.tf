variable "project_id" {
  description = "GCP project id to deploy into."
  type        = string
  default     = "testing-form-499722"
}

variable "region" {
  description = "GCP region for Cloud Run, Cloud SQL, and Artifact Registry."
  type        = string
  default     = "us-central1"
}

variable "environment" {
  description = "Deployment environment label (e.g. prod)."
  type        = string
  default     = "prod"
}

variable "app_name" {
  description = "Base name used for all resources (service, registry, db, secrets)."
  type        = string
  default     = "wordpressarg"
}

# --- Cloud Run ---------------------------------------------------------------

variable "container_image" {
  description = <<-EOT
    Container image for the Cloud Run service. On first apply no app image
    exists yet, so this defaults to a public placeholder. The deploy workflow
    (.github/workflows/deploy.yml) pushes the real image and updates the running
    revision; Terraform ignores subsequent image drift via lifecycle rules.
  EOT
  type        = string
  default     = "us-docker.pkg.dev/cloudrun/container/hello"
}

variable "cloud_run_cpu" {
  description = "CPU allocation per Cloud Run instance."
  type        = string
  default     = "1"
}

variable "cloud_run_memory" {
  description = "Memory allocation per Cloud Run instance."
  type        = string
  default     = "512Mi"
}

variable "cloud_run_min_instances" {
  description = "Minimum Cloud Run instances (0 = scale to zero)."
  type        = number
  default     = 0
}

variable "cloud_run_max_instances" {
  description = "Maximum Cloud Run instances."
  type        = number
  default     = 4
}

variable "allow_unauthenticated" {
  description = "Allow public (unauthenticated) access to the Cloud Run service."
  type        = bool
  default     = true
}

# --- Cloud SQL ---------------------------------------------------------------

variable "db_tier" {
  description = "Cloud SQL machine tier."
  type        = string
  default     = "db-f1-micro"
}

variable "db_version" {
  description = "Cloud SQL Postgres engine version."
  type        = string
  default     = "POSTGRES_17"
}

variable "db_name" {
  description = "Application database name."
  type        = string
  default     = "wordpressarg"
}

variable "db_user" {
  description = "Application database user."
  type        = string
  default     = "wordpressarg"
}

variable "db_deletion_protection" {
  description = "Protect the Cloud SQL instance from accidental deletion."
  type        = bool
  default     = true
}
