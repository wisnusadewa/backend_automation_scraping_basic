import { scrapeQueue } from '../queue';

export const addScrapeJob = async (source: string) => {
  await scrapeQueue.add(
    'scrape-job',
    {
      source,
    },
    {
      jobId: `scrape-${source}`,
      removeOnComplete: true, // job selesai langsung dihapus
      removeOnFail: true, // job gagal langsung dihapus
    },
  );
};
