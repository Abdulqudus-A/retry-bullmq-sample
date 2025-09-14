import { Module } from '@nestjs/common';
import { ProducerService } from './producer.service';
import { WorkerService } from './worker.service';

@Module({
  providers: [ProducerService, WorkerService],
})
export class AppModule {}
