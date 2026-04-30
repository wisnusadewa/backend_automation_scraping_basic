import cron from 'node-cron';
import { addScrapeJob } from '../queue/jobs/scrape.job';

export const startCron = () => {
  cron.schedule('*/1 * * * *', async () => {
    console.log('CRON RUNNING');

    const sources = ['books']; // source yang ingin di-scrape, bisa ditambah sesuai kebutuhan
    for (const source of sources) {
      await addScrapeJob(source);
    }
  });
};
