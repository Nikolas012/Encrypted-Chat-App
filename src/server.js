const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const chatRoutes = require('./routes/chat');

const app = express();
app.use(express.static('public'));
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

setInterval(() => {
  wss.clients.forEach(ws => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.ping();
    }
  });
}, 30000);

app.use(express.json());
app.use('/chat', chatRoutes);

let messages = [];

// --- Add this function ---
function broadcastClientCount() {
    const countMsg = JSON.stringify({ action: 'clientCount', count: wss.clients.size });
    wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(countMsg);
        }
    });
}
// -------------------------

wss.on('connection', (ws) => {
    broadcastClientCount(); // <--- Add here

    ws.on('message', (message) => {
        let parsed;
        try {
            parsed = JSON.parse(message);
        } catch {
            return;
        }

        // Handle clear action
        if (parsed.action === 'clear') {
            messages = [];
            wss.clients.forEach(client => {
                if (client.readyState === WebSocket.OPEN) {
                    client.send(JSON.stringify({ action: 'clear' }));
                }
            });
            return;
        }

        // Handle normal chat message
        const { user, text } = parsed;
        if (!user || !text) return;

        const msgObj = {
            user,
            text,
            timestamp: new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York' })
        };
        messages.push(msgObj);
        if (messages.length > 15) messages.shift();

        wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(JSON.stringify(msgObj));
            }
        });
    });

    ws.on('close', () => {
        broadcastClientCount(); // <--- Add here
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
