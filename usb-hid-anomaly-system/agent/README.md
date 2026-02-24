# USB HID Anomaly Detection and Device Monitoring System

## Overview
The USB HID Anomaly Detection and Device Monitoring System is designed to capture and analyze Human Interface Device (HID) events from connected USB devices. The system aims to detect behavioral anomalies and monitor device interactions to enhance security and usability.

## Agent
The agent is implemented in Rust and is responsible for capturing HID events, parsing the data, and communicating with the backend server. 

### Directory Structure
- `src/`: Contains the source code for the agent.
  - `main.rs`: Entry point for the Rust agent.
  - `hid_capture.rs`: Module for capturing HID events.
  - `parser.rs`: Module for parsing captured HID data.
  - `ipc.rs`: Module for managing inter-process communication.

### Dependencies
The agent uses various Rust libraries for HID capture and IPC. Refer to the `Cargo.toml` file for a complete list of dependencies.

## Getting Started
1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd usb-hid-anomaly-system/agent
   ```

2. **Build the Agent**
   Use the provided script to build the Rust agent:
   ```bash
   ./scripts/build_agent.sh
   ```

3. **Run the Agent**
   Execute the agent to start capturing HID events:
   ```bash
   cargo run
   ```

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.