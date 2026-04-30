import '../config/env';
import { Worker } from 'bullmq';
import { runScrape } from '../scraper';
import { redisConnection } from '../config/redis';

export const worker = new Worker(
  'scrape-product',
  async (job) => {
    console.log(`Processing job: ${job.name}`);
    console.log('Job data:', job.data);
    await runScrape(job.data.source);
  },
  {
    connection: redisConnection,
    concurrency: 3,
  },
);
