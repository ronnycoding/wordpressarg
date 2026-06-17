variable "region" {
  description = "Region for the Artifact Registry repository."
  type        = string
}

variable "repository_id" {
  description = "Repository id (e.g. wordpressarg)."
  type        = string
}

variable "description" {
  description = "Human-readable repository description."
  type        = string
  default     = "Container images"
}
