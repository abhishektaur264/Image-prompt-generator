import { Router } from 'express';
import { upload } from '../middleware/upload.js';
import { createJob, getJobById, getAllJobs } from '../controllers/jobController.js';

const router = Router();

// /generate endpoint as required in prompt spec
router.post('/generate', upload.single('image'), createJob);

// /jobs/:id and /jobs endpoints
router.get('/jobs/:id', getJobById);
router.get('/jobs', getAllJobs);

export default router;
