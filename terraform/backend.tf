# Remote, locked Terraform state in GCS. Create the bucket once before the
# first `terraform init` (see terraform/README.md bootstrap checklist):
#
#   gsutil mb -p testing-form-499722 -l us-central1 gs://testing-form-499722-tf-state
#   gsutil versioning set on gs://testing-form-499722-tf-state
#
# GCS backends are locked automatically (no DynamoDB-style lock table needed).
terraform {
  backend "gcs" {
    bucket = "testing-form-499722-tf-state"
    prefix = "terraform/state"
  }
}
