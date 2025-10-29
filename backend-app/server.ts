import dotenv from 'dotenv';
import express, { Request, Response } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import noteRoutes from './routes/notes'; // ✅ TypeScript import
import authRoutes from './routes/auth'; // ✅ TypeScript import
// Load environment variables
dotenv.config();

const app = express();

// ✅ Middleware
app.use(
  cors({
    origin: ['http://localhost:5173'], // 👈 match your frontend's port
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  })
);

app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI as string;

if (!MONGO_URI) {
  console.error('❌ MONGO_URI is missing in .env file');
  process.exit(1);
}

// ✅ Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// ✅ Basic route
app.get('/', (req: Request, res: Response) => {
  res.send('API is running 🚀');
});

app.use('/api/auth', authRoutes);
// ✅ Routes
app.use('/api/notes', noteRoutes);

// ✅ 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ message: 'Route not found' });
});

// ✅ Global Error Handler (optional)
app.use((err: any, req: Request, res: Response, next: any) => {
  console.error('🔥 Server error:', err);
  res.status(500).json({ message: 'Server error', error: err.message });
});

// ✅ Start server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
