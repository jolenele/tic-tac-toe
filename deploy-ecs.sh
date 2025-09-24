#!/bin/bash

# ECS Deployment Script for React Tic-Tac-Toe App
# Make sure to configure AWS CLI first: aws configure

# Configuration
AWS_ACCOUNT_ID="YOUR_ACCOUNT_ID"
AWS_REGION="us-east-1"
ECR_REPOSITORY="tic-tac-toe"
ECS_CLUSTER="tic-tac-toe-cluster"
ECS_SERVICE="tic-tac-toe-service"

echo "Building Docker image..."
docker build -t $ECR_REPOSITORY .

echo "Tagging image for ECR..."
docker tag $ECR_REPOSITORY:latest $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPOSITORY:latest

echo "Logging into ECR..."
aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com

echo "Pushing image to ECR..."
docker push $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPOSITORY:latest

echo "Updating ECS service..."
aws ecs update-service --cluster $ECS_CLUSTER --service $ECS_SERVICE --force-new-deployment

echo "Deployment complete!"
