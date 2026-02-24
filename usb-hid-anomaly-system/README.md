# USB HID Anomaly Detection and Device Monitoring System

This project is a full-stack application designed to detect behavioral anomalies in USB Human Interface Devices (HID) and monitor their activity. The system is composed of several components, including an agent for capturing HID events, a backend server for processing and analyzing the data, a frontend interface for user interaction, and a machine learning module for anomaly detection.

## Project Structure

The project is organized into the following main directories:

- **agent**: Contains the Rust agent responsible for capturing HID events.
  - `src/main.rs`: Entry point for the Rust agent.
  - `src/hid_capture.rs`: Module for capturing HID events.
  - `src/parser.rs`: Module for parsing captured HID data.
  - `src/ipc.rs`: Module for managing inter-process communication.
  - `Cargo.toml`: Rust project configuration file.
  - `README.md`: Documentation for the Rust agent.

- **backend**: Contains the backend server built with TypeScript and Express.
  - `src/server.ts`: Entry point for the backend server.
  - `src/controllers/deviceController.ts`: Handles device-related API requests.
  - `src/services/anomalyService.ts`: Contains logic for detecting anomalies.
  - `src/models/device.ts`: Defines the device model.
  - `src/routes/index.ts`: Sets up API routes.
  - `package.json`: NPM configuration file for the backend.
  - `tsconfig.json`: TypeScript configuration file for the backend.
  - `README.md`: Documentation for the backend.

- **frontend**: Contains the frontend application built with React.
  - `src/index.tsx`: Entry point for the frontend application.
  - `src/App.tsx`: Main application component.
  - `src/components/DeviceDashboard`: Components related to the device dashboard.
  - `src/services/api.ts`: Functions for making API calls to the backend.
  - `package.json`: NPM configuration file for the frontend.
  - `tsconfig.json`: TypeScript configuration file for the frontend.
  - `README.md`: Documentation for the frontend.

- **ml**: Contains the machine learning module for anomaly detection.
  - `data/raw`: Directory for raw data.
  - `data/processed`: Directory for processed datasets.
  - `experiments/notebook.ipynb`: Jupyter notebook for experiments.
  - `models/README.md`: Documentation for machine learning models.
  - `training/train.py`: Logic for training models.
  - `training/evaluate.py`: Evaluates model performance.
  - `requirements.txt`: Python dependencies for the ML module.
  - `README.md`: Documentation for the machine learning module.

- **infra**: Contains infrastructure-related files for Docker and Kubernetes.
  - `docker/Dockerfile.backend`: Dockerfile for the backend service.
  - `docker/Dockerfile.frontend`: Dockerfile for the frontend service.
  - `docker/Dockerfile.agent`: Dockerfile for the Rust agent.
  - `k8s/backend-deployment.yaml`: Kubernetes deployment for the backend.
  - `k8s/frontend-deployment.yaml`: Kubernetes deployment for the frontend.
  - `README.md`: Documentation for infrastructure setup.

- **tests**: Contains test directories for backend, frontend, and agent.
- **scripts**: Contains scripts for collecting samples, building the agent, and deploying the application.
- **docs**: Contains architectural documentation.
- **.gitignore**: Specifies files to be ignored by Git.
- **docker-compose.yml**: Defines services for Docker Compose.
- **pyproject.toml**: Configuration file for Python dependencies.
- **README.md**: Main documentation for the project.

## Getting Started

To get started with the project, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   cd usb-hid-anomaly-system
   ```

2. Set up the backend:
   - Navigate to the `backend` directory and install dependencies:
     ```
     cd backend
     npm install
     ```

3. Set up the frontend:
   - Navigate to the `frontend` directory and install dependencies:
     ```
     cd frontend
     npm install
     ```

4. Set up the Rust agent:
   - Navigate to the `agent` directory and build the agent:
     ```
     cd agent
     cargo build
     ```

5. Run the backend server:
   ```
   cd backend
   npm start
   ```

6. Run the frontend application:
   ```
   cd frontend
   npm start
   ```

7. Start the Rust agent:
   ```
   cd agent
   cargo run
   ```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.