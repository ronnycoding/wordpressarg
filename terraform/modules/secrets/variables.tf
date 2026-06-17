variable "secrets" {
  description = "Map of secret_id => secret value to create in Secret Manager."
  type        = map(string)
  sensitive   = true
}

variable "accessor_member" {
  description = "IAM member granted secretAccessor on the runtime secrets (e.g. serviceAccount:...)."
  type        = string
}

variable "region" {
  description = "Region (kept for interface symmetry; auto replication is used)."
  type        = string
  default     = null
}

variable "create_db_password" {
  description = "Unused flag retained for caller clarity."
  type        = bool
  default     = true
}
