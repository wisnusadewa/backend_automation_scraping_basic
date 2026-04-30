import Redis from "ioredis";
import { ENV } from "./env";

export const redisConnection = new Redis({
  host: ENV.REDIS_HOST,
  port: ENV.REDIS_PORT,
  maxRetriesPerRequest: null, // penting untuk bullmq nanti  
})

redisConnection.on('connect', () => {
  console.log(' Redis connected')
})

redisConnection.on('error', (err) => {
  console.error(' Redis error:', err)
})