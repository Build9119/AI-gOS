# AI-GOS Infrastructure — AWS Production Deployment
terraform {
  required_version = ">= 1.8"
  backend "s3" {
    bucket = "ai-gos-terraform-state"
    key    = "production/terraform.tfstate"
    region = "us-east-1"
  }
}

provider "aws" {
  region = var.aws_region
}

module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "~> 5.0"
  name    = "ai-gos-${var.environment}"
  cidr    = "10.0.0.0/16"
  azs     = ["${var.aws_region}a", "${var.aws_region}b"]
  private_subnets = ["10.0.1.0/24", "10.0.2.0/24"]
  public_subnets  = ["10.0.101.0/24", "10.0.102.0/24"]
  enable_nat_gateway = true
  enable_vpn_gateway = false
  tags = { Environment = var.environment, Project = "ai-gos" }
}

module "eks" {
  source  = "terraform-aws-modules/eks/aws"
  version = "~> 20.0"
  cluster_name    = "ai-gos-${var.environment}"
  cluster_version = "1.31"
  vpc_id     = module.vpc.vpc_id
  subnet_ids = module.vpc.private_subnets
  cluster_endpoint_public_access = true
  enable_cluster_creator_admin_permissions = true
  tags = { Environment = var.environment, Project = "ai-gos" }
}

module "rds" {
  source  = "terraform-aws-modules/rds/aws"
  version = "~> 6.0"
  identifier = "ai-gos-${var.environment}"
  engine         = "postgres"
  engine_version = "16"
  instance_class = "db.t3.medium"
  allocated_storage = 20
  db_name  = "ai_gos"
  username = "aigos"
  password = random_password.db_password.result
  vpc_security_group_ids = [module.vpc.default_security_group_id]
  db_subnet_group_name   = module.vpc.database_subnet_group
  skip_final_snapshot = true
  tags = { Environment = var.environment, Project = "ai-gos" }
}

resource "random_password" "db_password" {
  length  = 24
  special = false
}

module "elasticache" {
  source  = "terraform-aws-modules/elasticache/aws"
  version = "~> 1.0"
  cluster_id = "ai-gos-${var.environment}"
  engine         = "redis"
  engine_version = "7"
  node_type = "cache.t3.micro"
  num_cache_nodes = 1
  subnet_group_name = module.vpc.database_subnet_group
  security_group_ids = [module.vpc.default_security_group_id]
  tags = { Environment = var.environment, Project = "ai-gos" }
}

variable "aws_region" {
  description = "AWS region"
  default     = "us-east-1"
}

variable "environment" {
  description = "Environment name"
  default     = "production"
}