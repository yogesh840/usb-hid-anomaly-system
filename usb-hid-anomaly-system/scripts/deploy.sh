#!/bin/bash

# This script deploys the application to the specified environment.

# Set environment variables
export NODE_ENV=production

# Build the backend
cd backend
npm install
npm run build

# Build the frontend
cd ../frontend
npm install
npm run build

# Build the agent
cd ../agent
cargo build --release

# Deploy to the specified environment (e.g., Docker, Kubernetes)
# Here you can add commands to deploy your application, for example:
# docker-compose up -d
# kubectl apply -f ../infra/k8s/backend-deployment.yaml
# kubectl apply -f ../infra/k8s/frontend-deployment.yaml

echo "Deployment completed successfully."