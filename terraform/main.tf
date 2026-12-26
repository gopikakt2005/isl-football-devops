resource "aws_ecr_repository" "isl_hub" {
  name                 = "isl-football-hub"
  image_tag_mutability = "MUTABLE"

  image_scanning_configuration {
    scan_on_push = true
  }

  tags = {
    Name        = "isl-football-hub"
    Environment = "dev"
    Project     = "ISL-Football-Hub"
  }
}
