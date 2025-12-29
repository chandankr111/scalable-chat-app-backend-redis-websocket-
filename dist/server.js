"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const ws_1 = require("ws");
const redis_1 = require("./redis");
const app = (0, express_1.default)();
const port = 3001;
app.get("/", (req, res) => {
    res.send("Chat server is running");
});
const server = app.listen(port, () => {
    console.log(`Web server is running on http://localhost:${port}`);
});
const wss = new ws_1.WebSocketServer({ server });
wss.on("connection", (ws) => {
    console.log("Client connected");
    // Send chat history to new client
    redis_1.redisClient.lRange("chat_messages", 0, -1).then((messages) => {
        messages.forEach((message) => {
            ws.send(message);
        });
    }, (error) => {
        console.error("Error retrieving messages from Redis", error);
        return;
    });
    ws.on("message", (data) => {
        const message = JSON.parse(data.toString());
        message.timestamp = Date.now();
        const messageString = JSON.stringify(message);
        // Save message to Redis
        redis_1.redisClient.rPush("chat_messages", messageString);
        redis_1.redisClient.lTrim("chat_messages", -100, -1); // Keep only the last 100 messages
        // Broadcast message to all clients
        wss.clients.forEach((client) => {
            if (client.readyState === 1) { // 1 = OPEN state
                client.send(messageString);
            }
        });
    });
    ws.on("close", () => {
        console.log("Client disconnected");
    });
});
console.log("WebSocket server is running on ws://localhost:3001");
