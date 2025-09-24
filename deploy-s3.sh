#!/bin/bash

# S3 + CloudFront Deployment Script for React Tic-Tac-Toe App
# Make sure to configure AWS CLI first: aws configure

# Configuration
BUCKET_NAME="your-tic-tac-toe-bucket-name"
REGION="us-east-1"
DISTRIBUTION_ID="your-cloudfront-distribution-id"

echo "Building React app..."
npm run build

echo "Syncing to S3 bucket: $BUCKET_NAME"
aws s3 sync build/ s3://$BUCKET_NAME --delete

echo "Invalidating CloudFront cache..."
aws cloudfront create-invalidation --distribution-id $DISTRIBUTION_ID --paths "/*"

echo "Deployment complete!"
echo "Your app should be available at your CloudFront domain"
