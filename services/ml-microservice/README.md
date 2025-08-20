# Machine Learning Microservice

## Overview
The ML microservice is designed to handle machine learning tasks and expose an API endpoint for integration with other services in the Real-Time Business Insights Platform. This microservice can be used for various predictive analytics and data processing tasks.

## Setup Instructions

### Prerequisites
- Python 3.7 or higher
- pip (Python package installer)

### Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/real-time-business-insights-platform.git
   cd real-time-business-insights-platform/services/ml-microservice
   ```

2. Install the required Python packages:
   ```
   pip install -r requirements.txt
   ```

## Usage
To run the ML microservice, execute the following command:
```
python src/index.py
```

The microservice will start and listen for incoming requests on the specified port.

## API Endpoints
- **POST /predict**: Accepts input data for prediction and returns the model's prediction.
- **GET /health**: Returns the health status of the microservice.

## Development
For development purposes, you can run the microservice in a Docker container. Refer to the Dockerfile in the `infrastructure/docker` directory for instructions on building and running the Docker image.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.