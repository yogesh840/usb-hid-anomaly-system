# USB HID Anomaly Detection and Device Monitoring System - Backend

This document provides an overview of the backend component of the USB HID Anomaly Detection and Device Monitoring System. The backend is responsible for handling API requests, processing data, and communicating with the agent that captures HID events.

## Project Structure

The backend is structured as follows:

```
backend/
├── src/
│   ├── server.ts               # Entry point for the backend server
│   ├── controllers/             # Contains API request handlers
│   │   └── deviceController.ts  # Handles device-related API requests
│   ├── services/                # Contains business logic
│   │   └── anomalyService.ts     # Logic for detecting anomalies
│   ├── models/                  # Data models
│   │   └── device.ts            # Device model definition
│   └── routes/                  # API routes
│       └── index.ts             # Sets up API routes
├── package.json                  # NPM configuration file
├── tsconfig.json                # TypeScript configuration file
└── README.md                    # Documentation for the backend
```

## Technologies Used

- **Node.js**: JavaScript runtime for building the backend server.
- **Express**: Web framework for building APIs.
- **TypeScript**: Superset of JavaScript that adds static types.
- **MongoDB**: Database for storing device information and anomaly data (if applicable).

## Setup Instructions

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd usb-hid-anomaly-system/backend
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Run the server**:
   ```
   npm start
   ```

4. **Access the API**:
   The backend server will be running at `http://localhost:3000` (or the specified port).

## API Endpoints

- **GET /devices**: Retrieve a list of connected devices.
- **POST /anomalies**: Submit anomaly data for processing.

## Contribution

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.