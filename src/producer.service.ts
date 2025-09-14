import { Injectable, OnModuleInit } from '@nestjs/common';
import { Queue } from 'bullmq';

const connection = {
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: Number(process.env.REDIS_PORT) || 6379,
  maxRetriesPerRequest: null,
};

@Injectable()
export class ProducerService implements OnModuleInit {
  private queue = new Queue('example-queue', { connection });

  async onModuleInit() {
    // add a job with exponential backoff configuration
    await this.queue.add(
      'sample-job',
      { payload: { foo: 'bar' } },
      {
        attempts: 5,
        backoff: {
          type: 'exponential',
          delay: 1000 // base delay in ms
        },
        removeOnComplete: true,
        removeOnFail: false
      }
    );
  }
}
