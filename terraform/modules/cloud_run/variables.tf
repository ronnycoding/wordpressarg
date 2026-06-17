variable "name" {
  description = "Cloud Run service name."
  type        = string
}

variable "region" {
  description = "Region for the Cloud Run service."
  type        = string
}

variable "image" {
  description = "Container image to run (managed by the deploy workflow after first apply)."
  type        = string
}

variable "service_account_email" {
  description = "Runtime service account email."
  type        = string
}

variable "cloudsql_connection" {
  description = "Cloud SQL instance connection name to mount."
  type        = string
}

variable "cpu" {
  description = "CPU limit per instance."
  type        = string
  default     = "1"
}

variable "memory" {
  description = "Memory limit per instance."
  type        = string
  default     = "512Mi"
}

variable "min_instances" {
  description = "Minimum instance count."
  type        = number
  default     = 0
}

variable "max_instances" {
  description = "Maximum instance count."
  type        = number
  default     = 4
}

variable "allow_unauthenticated" {
  description = "Grant allUsers the run.invoker role (public access)."
  type        = bool
  default     = true
}

variable "secret_env" {
  description = "Map of env var name => Secret Manager secret id to inject."
  type        = map(string)
  default     = {}
}
