# Infrastructure Setup for USB HID Anomaly Detection System

This directory contains the infrastructure-related configurations and documentation for the USB HID Behavioral Anomaly Detection and Device Monitoring System. 

## Directory Structure

- **docker/**: Contains Dockerfiles for building images for the backend, frontend, and agent services.
- **k8s/**: Contains Kubernetes deployment configurations for deploying the backend and frontend services.

## Docker Setup

The Dockerfiles in the `docker/` directory are used to create container images for each component of the system. This allows for easy deployment and scaling of services.

### Dockerfiles

- **Dockerfile.backend**: Builds the backend service image.
- **Dockerfile.frontend**: Builds the frontend service image.
- **Dockerfile.agent**: Builds the Rust agent service image.

## Kubernetes Deployment

The Kubernetes configuration files in the `k8s/` directory define how the services are deployed in a Kubernetes cluster. This includes specifications for deployments, services, and any necessary configurations.

### Deployment Files

- **backend-deployment.yaml**: Defines the deployment for the backend service.
- **frontend-deployment.yaml**: Defines the deployment for the frontend service.

## Usage

To build and deploy the services, follow the instructions in the respective Dockerfiles and Kubernetes deployment files. Ensure that you have Docker and Kubernetes set up in your environment.

For further details on each component, refer to their respective README files in the project structure.