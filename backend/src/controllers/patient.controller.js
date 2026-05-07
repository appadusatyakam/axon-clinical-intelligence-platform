import { listPatients } from '../services/patient.service.js';

export const getPatients = (_req, res) => {
  res.status(200).json({ data: listPatients() });
};
