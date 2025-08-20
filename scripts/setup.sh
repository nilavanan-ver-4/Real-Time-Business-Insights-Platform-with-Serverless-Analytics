#!/bin/bash

# This script sets up the development environment for the Real-Time Business Insights Platform.

# Exit immediately if a command exits with a non-zero status.
set -e

# Function to install Node.js dependencies for services
install_node_dependencies() {
  echo "Installing Node.js dependencies for services..."
  for service in services/*; do
    if [ -d "$service" ] && [ -f "$service/package.json" ]; then
      echo "Installing dependencies for $service..."
      (cd "$service" && npm install)
    fi
  done
}

# Function to install Python dependencies for ML microservice
install_python_dependencies() {
  echo "Installing Python dependencies for ML microservice..."
  if [ -f "services/ml-microservice/requirements.txt" ]; then
    (cd services/ml-microservice && pip install -r requirements.txt)
  fi
}

# Function to build the React dashboard
build_react_dashboard() {
  echo "Building the React dashboard..."
  if [ -f "dashboard/package.json" ]; then
    (cd dashboard && npm install && npm run build)
  fi
}

# Main script execution
echo "Setting up the development environment..."

install_node_dependencies
install_python_dependencies
build_react_dashboard

echo "Setup complete!"