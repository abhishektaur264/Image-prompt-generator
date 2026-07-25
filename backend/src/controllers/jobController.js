import { db } from '../config/db.js';
import { generateOptimizedPrompt } from '../services/geminiService.js';
import { generateMarketingImage } from '../services/imageService.js';

export async function createJob(req, res) {
  try {
    const { productName, description } = req.body;

    if (!productName || !description) {
      return res.status(400).json({ error: 'productName and description are required fields.' });
    }

    const imagePath = req.file ? req.file.path : null;

    // Create job with 'pending' status
    const newJob = await db.createJob({
      productName,
      description,
      imagePath,
      status: 'pending'
    });

    // Start background processing without blocking response
    processJobInBackground(newJob.id, productName, description, imagePath);

    return res.status(202).json({
      jobId: newJob.id,
      status: newJob.status
    });
  } catch (error) {
    console.error('[JobController] Error creating job:', error);
    return res.status(500).json({ error: 'Internal server error creating generation job.' });
  }
}

async function processJobInBackground(jobId, productName, description, imagePath) {
  try {
    // 1. Set status to processing
    await db.updateJob(jobId, { status: 'processing' });

    // 2. Generate prompt via Gemini API
    const generatedPrompt = await generateOptimizedPrompt(productName, description, imagePath);
    await db.updateJob(jobId, { prompt: generatedPrompt });

    // 3. Generate image result
    const resultImageUrl = await generateMarketingImage(jobId, productName, generatedPrompt);

    // 4. Set status to completed
    await db.updateJob(jobId, {
      resultImage: resultImageUrl,
      status: 'completed'
    });

    console.log(`[JobQueue] Job ${jobId} completed successfully.`);
  } catch (err) {
    console.error(`[JobQueue] Job ${jobId} failed:`, err);
    await db.updateJob(jobId, { status: 'failed' });
  }
}

export async function getJobById(req, res) {
  try {
    const { id } = req.params;
    const job = await db.getJobById(id);

    if (!job) {
      return res.status(404).json({ error: `Job with ID '${id}' not found.` });
    }

    return res.json({
      id: job.id,
      productName: job.productName,
      description: job.description,
      status: job.status,
      prompt: job.prompt || null,
      resultImage: job.resultImage || null,
      createdAt: job.createdAt
    });
  } catch (error) {
    console.error('[JobController] Error fetching job:', error);
    return res.status(500).json({ error: 'Failed to fetch job details.' });
  }
}

export async function getAllJobs(req, res) {
  try {
    const jobs = await db.getAllJobs();
    return res.json(jobs);
  } catch (error) {
    console.error('[JobController] Error listing jobs:', error);
    return res.status(500).json({ error: 'Failed to fetch job history.' });
  }
}
