# Remote, locked Terraform state in GCS. Create the bucket once before the
# first `terraform init` (see terraform/README.md bootstrap checklist):
#
#   gsutil mb -p test-form-499723 -l us-central1 gs://test-form-499723-tf-state
#   gsutil versioning set on gs://test-form-499723-tf-state
#
# GCS backends are locked automatically (no DynamoDB-style lock table needed).
terraform {
  backend "gcs" {
    bucket = "test-form-499723-tf-state"
    prefix = "terraform/state"
  }
}
