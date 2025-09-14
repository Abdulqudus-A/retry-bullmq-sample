import { Injectable, OnModuleInit } from '@nestjs/common';
import { Worker, Job } from 'bullmq';

const connection = {
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: Number(process.env.REDIS_PORT) || 6379,
  maxRetriesPerRequest: null,
};

@Injectable()
export class WorkerService implements OnModuleInit {
  private worker: Worker | undefined;

  onModuleInit() {
    this.worker = new Worker(
      'example-queue',
      async (job: Job) => {
        const rand = Math.random();
        if (rand < 0.7) {
          throw new Error('Transient error, please retry');
        }
        console.log('Processed job', job.id, job.data);
      },
      { connection }
    );
 
    this.worker.on('failed', (job: Job, err: Error) => {
      console.log(`Job ${job.id} failed. AttemptsMade=${job.attemptsMade}. Reason=${err.message}`);
    });

    this.worker.on('completed', (job: Job) => {
      console.log(`Job ${job.id} completed`);
    });
  }
}
