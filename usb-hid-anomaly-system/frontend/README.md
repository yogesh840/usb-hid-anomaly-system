# Frontend Documentation for USB HID Anomaly Detection System

## Overview

The frontend of the USB HID Anomaly Detection and Device Monitoring System is built using React and TypeScript. It serves as the user interface for interacting with the backend services, displaying device information, and monitoring anomalies in real-time.

## Project Structure

The frontend project is organized as follows:

- `src/`: Contains the source code for the frontend application.
  - `index.tsx`: The entry point of the application, rendering the main component.
  - `App.tsx`: The main application component that manages routing and state.
  - `components/`: Contains reusable components for the application.
    - `DeviceDashboard/`: A directory for components related to the device dashboard.
  - `services/`: Contains service files for API interactions.
    - `api.ts`: Functions for making API calls to the backend.

## Getting Started

To get started with the frontend application, follow these steps:

1. **Install Dependencies**: Navigate to the `frontend` directory and run:
   ```
   npm install
   ```

2. **Run the Application**: Start the development server with:
   ```
   npm start
   ```

3. **Access the Application**: Open your browser and go to `http://localhost:3000` to view the application.

## Features

- **Device Monitoring**: View connected USB devices and their statuses.
- **Anomaly Detection**: Real-time updates on detected anomalies and alerts.
- **User-Friendly Interface**: Intuitive design for easy navigation and interaction.

## Contributing

Contributions to the frontend are welcome! Please follow the standard Git workflow for submitting changes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.