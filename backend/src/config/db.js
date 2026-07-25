import { PrismaClient } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

let prisma = null;
const memoryJobs = new Map();

try {
  prisma = new PrismaClient();
} catch (e) {
  console.warn('[DB] PrismaClient initialization warning, using in-memory store:', e.message);
}

export const db = {
  async createJob(data) {
    if (prisma && process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('user:password')) {
      try {
        return await prisma.job.create({ data });
      } catch (err) {
        console.warn('[DB] Prisma createJob failed, falling back to memory store:', err.message);
      }
    }
    
    // In-memory fallback
    const id = uuidv4();
    const newJob = {
      id,
      productName: data.productName,
      description: data.description,
      imagePath: data.imagePath || null,
      prompt: data.prompt || null,
      status: data.status || 'pending',
      resultImage: data.resultImage || null,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    memoryJobs.set(id, newJob);
    return newJob;
  },

  async getJobById(id) {
    if (prisma && process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('user:password')) {
      try {
        const job = await prisma.job.findUnique({ where: { id } });
        if (job) return job;
      } catch (err) {
        console.warn('[DB] Prisma getJobById failed, falling back to memory store:', err.message);
      }
    }
    return memoryJobs.get(id) || null;
  },

  async updateJob(id, data) {
    if (prisma && process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('user:password')) {
      try {
        return await prisma.job.update({
          where: { id },
          data: {
            ...data,
            updatedAt: new Date()
          }
        });
      } catch (err) {
        console.warn('[DB] Prisma updateJob failed, falling back to memory store:', err.message);
      }
    }

    const existing = memoryJobs.get(id);
    if (existing) {
      const updated = { ...existing, ...data, updatedAt: new Date() };
      memoryJobs.set(id, updated);
      return updated;
    }
    return null;
  },

  async getAllJobs() {
    if (prisma && process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('user:password')) {
      try {
        return await prisma.job.findMany({
          orderBy: { createdAt: 'desc' },
          take: 20
        });
      } catch (err) {
        console.warn('[DB] Prisma getAllJobs failed, falling back to memory store:', err.message);
      }
    }
    return Array.from(memoryJobs.values()).sort((a, b) => b.createdAt - a.createdAt);
  }
};
