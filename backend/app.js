import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import healthRoutes from './src/routes/health.routes.js';
import patientRoutes from './src/routes/patient.routes.js';
import { notFoundHandler, errorHandler } from './src/middleware/error.middleware.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

app.use('/health', healthRoutes);
app.use('/api/patients', patientRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
