const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const compression = require('compression');
const http = require('http');
const { Server } = require('socket.io');
const connectDB = require('./config/db');
const helmet = require('helmet');

const userRoutes = require('./routes/userRoutes');
const chatRoutes = require('./routes/chatRoutes');
const messageRoutes = require('./routes/messageRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const { apiLimiter } = require('./middleware/rateLimitMiddleware');

connectDB();

const app = express();
const server = http.createServer(app);

app.use(compression());
app.use(express.json());
app.use(cors());
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            ...helmet.contentSecurityPolicy.getDefaultDirectives(),
            "img-src": ["'self'", "data:", "res.cloudinary.com", "https://icon-library.com"],
            "connect-src": ["'self'", "https://api.cloudinary.com"],
        },
    },
}));
app.use('/api/', apiLimiter);

app.use('/api/user', userRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/message', messageRoutes);

app.use(notFound);
app.use(errorHandler);

const io = new Server(server, {
    pingTimeout: 60000,
    cors: {
        origin: ["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://localhost:5175"], // Vite common ports
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log('Connected to socket.io:', socket.id);

    socket.on('setup', (userData) => {
        if (!userData || !userData._id) return;
        socket.join(userData._id);
        socket.emit('connected');
        console.log('User setup:', userData._id);
    });

    socket.on('join chat', (room) => {
        socket.join(room);
        console.log('User joined room:', room);
    });

    socket.on('typing', (room) => {
        socket.in(room).emit('typing');
    });

    socket.on('stop typing', (room) => {
        socket.in(room).emit('stop typing');
    });

    socket.on('new message', (newMessageRecieved) => {
        var chat = newMessageRecieved.chat;

        if (!chat.users) {
            console.log('chat.users not defined');
            return;
        }

        // Emit to all users in the chat except the sender
        chat.users.forEach(user => {
            if (user._id !== newMessageRecieved.sender._id) {
                socket.to(user._id).emit('message recieved', newMessageRecieved);
                console.log('Message sent to user:', user._id);
            }
        });
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
        socket.broadcast.emit('user offline');
    });
});

const PORT = process.env.PORT || 5001;

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

module.exports = app;
