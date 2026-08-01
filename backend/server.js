const express = require("express");
const http = require("http");
const socketIo = require("socket.io");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const seedData = require('./services/seedData');
const startIoTSimulator = require('./services/iotSimulator');

// Load env variables
dotenv.config();

const app = express();
const server = http.createServer(app);

// Initialize Socket.io CORS settings
const io = socketIo(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Attach Socket.io to Request object
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Connect Database & Seed initial datasets
connectDB().then(() => {
  seedData();
});

// Routes Registration
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/devices', require('./routes/deviceRoutes'));
app.use('/api/routines', require('./routes/routineRoutes'));
app.use('/api/guests', require('./routes/guestRoutes'));
app.use('/api/energy', require('./routes/energyRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/stripe', require('./routes/stripeRoutes'));
// Root endpoint
app.get('/', (req, res) => {
  res.send('🚀 Smart Home Automation Backend is Running Successfully');
});


// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    system: 'Smart Home Automation IoT Engine',
    timestamp: new Date().toISOString()
  });
});

// Socket.io Connection Events
io.on('connection', (socket) => {
  console.log(`🔌 [WebSocket Connected]: Client ID ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`❌ [WebSocket Disconnected]: Client ID ${socket.id}`);
  });
});

// Start IoT Real-time Telemetry Service
startIoTSimulator(io);

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 [Smart Home Server]: Running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
