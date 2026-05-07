import { Router } from 'express';
import { getPatients } from '../controllers/patient.controller.js';

const router = Router();

router.get('/', getPatients);

export default router;
