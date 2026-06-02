const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// Routes
const authRoutes = require('./routes/auth');
const appointmentRoutes = require('./routes/appointments');

app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);

app.get('/', (req, res) => {
    res.send('Nabha Telemedicine API Running');
});

// Socket.io Setup
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log(`User Connected: ${socket.id}`);

    socket.on('join_room', (roomId) => {
        socket.join(roomId);
        console.log(`User ${socket.id} joined room: ${roomId}`);
        // Notify others in room that a user connected (optional, for simple-peer we usually trigger call manually or auto)
        socket.to(roomId).emit('user_connected', socket.id);
    });

    socket.on('call_user', (data) => {
        console.log(`Call offer from ${socket.id} to room ${data.room}`);
        socket.to(data.room).emit('incoming_call', {
            signal: data.signalData,
            from: socket.id,
            name: data.name
        });
    });

    socket.on('answer_call', (data) => {
        console.log(`Call answer from ${socket.id} to ${data.to}`);
        io.to(data.to).emit('call_accepted', data.signal);
    });

    socket.on('send_chat_message', (data) => {
        socket.to(data.room).emit('receive_chat_message', data);
    });

    socket.on('disconnect', () => {
        console.log('User Disconnected', socket.id);
        socket.broadcast.emit('call_ended');
    });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
