variable "name" {
  description = "Cloud SQL instance name."
  type        = string
}

variable "region" {
  description = "Region for the Cloud SQL instance."
  type        = string
}

variable "database_version" {
  description = "Postgres engine version (e.g. POSTGRES_17)."
  type        = string
  default     = "POSTGRES_17"
}

variable "tier" {
  description = "Machine tier (e.g. db-f1-micro)."
  type        = string
  default     = "db-f1-micro"
}

variable "edition" {
  description = "Cloud SQL edition. ENTERPRISE supports shared-core tiers."
  type        = string
  default     = "ENTERPRISE"
}

variable "availability_type" {
  description = "ZONAL or REGIONAL (REGIONAL for HA)."
  type        = string
  default     = "ZONAL"
}

variable "disk_size" {
  description = "Initial disk size in GB."
  type        = number
  default     = 10
}

variable "database_name" {
  description = "Application database name."
  type        = string
}

variable "database_user" {
  description = "Application database user."
  type        = string
}

variable "database_password" {
  description = "Application database user password."
  type        = string
  sensitive   = true
}

variable "deletion_protection" {
  description = "Protect the instance from deletion."
  type        = bool
  default     = true
}

variable "public_ip" {
  description = "Assign a public IP (required for the CI Auth Proxy from GitHub runners)."
  type        = bool
  default     = true
}
