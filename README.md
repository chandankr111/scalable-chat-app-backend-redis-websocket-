# WebSocket Redis Chat Server

A real-time chat application built with Node.js, Express, WebSocket, and Redis. This project demonstrates a scalable chat server that persists messages in Redis and broadcasts them to all connected clients in real-time.

## Features

- 🔄 **Real-time Messaging**: WebSocket-based bidirectional communication
- 💾 **Message Persistence**: Chat messages stored in Redis
- 📜 **Chat History**: New clients receive the last 100 messages on connection
- 🐳 **Docker Support**: Easy deployment with Docker Compose
- 📦 **TypeScript**: Type-safe codebase
- ⚡ **Express Server**: HTTP server with WebSocket upgrade support

## Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Redis** (v6 or higher) - for local development
- **Docker** and **Docker Compose** (optional, for containerized deployment)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/chandankr111/scalable-chat-app-backend-redis-websocket-
cd websocket_redis_implementation
```

2. Install dependencies:
```bash
npm install
```

3. Ensure Redis is running locally (if not using Docker):
```bash
# On macOS with Homebrew
brew install redis
brew services start redis

# On Ubuntu/Debian
sudo apt-get install redis-server
sudo systemctl start redis

# On Windows
# Download and install Redis from https://redis.io/download
# Or use WSL with the Ubuntu instructions
```

## Quick Start

### Option 1: Docker (Recommended - Easiest)

The fastest way to get started is using Docker Compose:

```bash
docker-compose up --build
```

This starts both Redis and the chat server. Access the application at `http://localhost:3001`.

### Option 2: Local Development

1. Install dependencies: `npm install`
2. Start Redis locally
3. Run: `npm run dev`

See [Usage](#usage) section below for detailed instructions.

## Configuration

The application uses environment variables for configuration:

- `REDIS_URL`: Redis connection URL (default: `redis://localhost:6379`, Docker: `redis://redis:6379`)
- `PORT`: Server port (default: `3001`)

To customize, create a `.env` file in the root directory:
```env
REDIS_URL=redis://localhost:6379
PORT=3001
```

**Note**: Docker Compose automatically sets `REDIS_URL=redis://redis:6379` for the app container.

## Usage

### Local Development

1. Start Redis (if not already running):
```bash
redis-server
```

2. Run the development server:
```bash
npm run dev
```

The server will start on `http://localhost:3001` and WebSocket server on `ws://localhost:3001`.

3. Open `index.html` in your browser to test the chat application.

### Production Build

1. Build the TypeScript code:
```bash
npm run build
```

2. Start the server:
```bash
npm start
```

### Docker Deployment

The easiest way to run the application is using Docker Compose, which sets up both Redis and the chat server automatically.

#### Quick Start with Docker

1. **Start the server with Docker Compose:**
```bash
docker-compose up --build
```

This command will:
- Build the Docker image for the chat application
- Start a Redis container
- Start the chat server container
- Automatically configure the connection between services

2. **Run in detached mode (background):**
```bash
docker-compose up -d --build
```

3. **View logs:**
```bash
# View all logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f app
docker-compose logs -f redis
```

4. **Stop services:**
```bash
docker-compose down
```

5. **Stop and remove volumes (cleanup):**
```bash
docker-compose down -v
```

#### Docker Services

The `docker-compose.yml` file includes:
- **Redis service**: Runs on port 6379 (internal only)
- **App service**: Runs on port 3001 (accessible at `http://localhost:3001`)

The app service is automatically configured with `REDIS_URL=redis://redis:6379` to connect to the Redis container.

#### Accessing the Application

Once started, the application will be available at:
- **Web Server**: `http://localhost:3001`
- **WebSocket**: `ws://localhost:3001`

Open `index.html` in your browser or connect to the WebSocket endpoint from your client application.

## Project Structure

```text
websocket_redis_implementation/
├── src/
│   ├── index.ts          # Entry point
│   ├── server.ts         # Express & WebSocket server
│   ├── redis.ts          # Redis client configuration
│   └── type.ts           # TypeScript type definitions
├── dist/                 # Compiled JavaScript (generated)
├── index.html            # Simple HTML client for testing
├── Dockerfile            # Docker image configuration
├── docker-compose.yml    # Docker Compose configuration
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
└── README.md             # This file
```

## WebSocket Protocol

### Message Format

Clients send and receive messages in JSON format:

```typescript
{
  username: string;
  message: string;
  timestamp: number;  // Automatically set by server
}
```

### Connection Flow

1. **Client Connection**: When a client connects via WebSocket, the server:
   - Sends the last 100 messages from Redis as chat history
   - Adds the client to the broadcast list

2. **Message Handling**: When a client sends a message:
   - Server adds a timestamp
   - Stores message in Redis (keeps last 100 messages)
   - Broadcasts to all connected clients

3. **Client Disconnection**: Client is removed from the broadcast list

## API Endpoints

### HTTP Endpoints

- `GET /` - Returns "Chat server is running" (health check)

### WebSocket

- `ws://localhost:3001` - WebSocket connection endpoint

## Technologies Used

- **Express** (v5.2.1) - Web framework
- **ws** (v8.18.3) - WebSocket library
- **Redis** (v5.10.0) - In-memory data store
- **TypeScript** (v5.9.3) - Type-safe JavaScript
- **Node.js** (v18+) - Runtime environment
- **Docker** - Containerization

## Scripts

- `npm run dev` - Run development server with ts-node
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Build and run production server
- `npm test` - Run tests (not configured)

## Message Storage

Messages are stored in Redis as a list with the key `chat_messages`. The server:
- Uses `LPUSH` to add new messages
- Limits storage to the last 100 messages using `LTRIM`
- Uses `LRANGE` to retrieve message history for new clients

## Error Handling

The application includes error handling for:
- Redis connection failures
- WebSocket connection errors
- Message parsing errors
- Client disconnections

## License

ISC

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
