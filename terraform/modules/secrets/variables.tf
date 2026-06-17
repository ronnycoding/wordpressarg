variable "secret_ids" {
  description = "Set of secret ids to create (non-sensitive; drives for_each)."
  type        = set(string)
}

variable "secret_values" {
  description = "Map of secret_id => secret value."
  type        = map(string)
  sensitive   = true
}

variable "accessor_member" {
  description = "IAM member granted secretAccessor on the runtime secrets (e.g. serviceAccount:...)."
  type        = string
}
