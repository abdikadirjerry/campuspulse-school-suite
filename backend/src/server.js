import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { connectSchoolStorage } from './config/database.js';
import { createSchoolRouter } from './routes/schoolRoutes.js';

const PORT = Number(process.env.PORT || 4135);
const HOST = process.env.HOST || '127.0.0.1';

const repo = await connectSchoolStorage();
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/school', createSchoolRouter(repo));

app.listen(PORT, HOST, () => {
  console.log(`[CampusPulse API] http://${HOST}:${PORT} (${repo.mode})`);
});
