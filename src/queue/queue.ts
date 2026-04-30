import { Queue } from "bullmq";
import { redisConnection } from "../config/redis";

export const scrapeQueue = new Queue('scrape-product', {
  connection: redisConnection
})