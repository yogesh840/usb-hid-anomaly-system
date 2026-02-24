# Architecture of the USB HID Behavioral Anomaly Detection and Device Monitoring System

## Overview
The USB HID Behavioral Anomaly Detection and Device Monitoring System is designed to monitor and analyze the behavior of USB Human Interface Devices (HID) connected to a system. The architecture consists of multiple components that work together to capture, process, and analyze HID events, detect anomalies, and provide insights through a user-friendly interface.

## Components

### 1. Agent
The agent is a Rust-based application responsible for capturing HID events from connected USB devices. It operates at a low level to intercept and log HID data, which is then sent to the backend for analysis.

- **Main Functionality**: 
  - Capture HID events
  - Parse captured data
  - Communicate with the backend server via IPC

### 2. Backend
The backend is built using Node.js and Express. It serves as the central hub for processing data received from the agent, managing device information, and exposing APIs for the frontend.

- **Main Functionality**:
  - Receive and process HID data from the agent
  - Detect anomalies using machine learning models
  - Provide RESTful APIs for the frontend to access device information and anomaly reports

### 3. Frontend
The frontend is a React-based application that provides a user interface for monitoring connected devices and viewing anomaly reports. It communicates with the backend to fetch real-time data.

- **Main Functionality**:
  - Display connected devices and their statuses
  - Show anomaly detection results and historical data
  - Allow user interactions for device management

### 4. Machine Learning Module
The machine learning module is responsible for training and evaluating models that detect anomalies in HID behavior. It processes raw data collected by the agent and uses it to improve detection accuracy.

- **Main Functionality**:
  - Train models on processed datasets
  - Evaluate model performance
  - Integrate with the backend for real-time anomaly detection

### 5. Infrastructure
The infrastructure component includes Docker and Kubernetes configurations for deploying the application in a scalable manner. It ensures that all components can be easily managed and orchestrated.

- **Main Functionality**:
  - Define Docker images for each component
  - Set up Kubernetes deployments for scaling and managing services

## Data Flow
1. The agent captures HID events and sends them to the backend.
2. The backend processes the data, detects anomalies, and stores device information.
3. The frontend fetches data from the backend and displays it to the user.
4. The machine learning module continuously improves anomaly detection based on new data.

## Conclusion
This architecture provides a robust framework for monitoring USB HID devices and detecting behavioral anomalies. Each component is designed to work seamlessly together, ensuring efficient data processing and user interaction.