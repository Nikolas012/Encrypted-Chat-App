# Encrypted Chat Application

This project is an encrypted chat application that enables secure, session-based communication between users without any message storage. The application uses WebSocket for real-time messaging and employs symmetric encryption to ensure that messages remain confidential.

## Features

- Real-time chat using WebSocket
- End-to-end encryption of messages
- Session-based communication with no message storage

## Technologies Used

- Node.js
- Express
- WebSocket
- Crypto libraries for encryption

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd encrypted-chat-app
   ```

2. Install the dependencies:
   ```
   npm install
   ```

### Running the Application

To start the server, run the following command:
```
npm start
```

The server will start on `http://localhost:3000`.

### Docker Setup

To build and run the application using Docker, follow these steps:

1. Build the Docker image:
   ```
   docker build -t encrypted-chat-app .
   ```

2. Run the Docker container:
   ```
   docker run -p 3000:3000 encrypted-chat-app
   ```

The application will be accessible at `http://localhost:3000`.

## Usage

Once the application is running, users can connect to the WebSocket server and start chatting. Messages sent between users will be encrypted for security.

## License

This project is licensed under the MIT License.