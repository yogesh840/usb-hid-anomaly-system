#!/bin/bash

# Navigate to the agent directory
cd agent

# Build the Rust agent
cargo build --release

# Move the built binary to the appropriate location
mv target/release/your_agent_binary ../bin/your_agent_binary

# Print success message
echo "Rust agent built successfully and moved to ../bin/your_agent_binary"