import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
  PORT: process.env.PORT || '3000',

  DATABASE_HOST: process.env.DATABASE_HOST!,
  DATABASE_USER: process.env.DATABASE_USER!,
  DATABASE_PASSWORD: process.env.DATABASE_PASSWORD!,
  DATABASE_NAME: process.env.DATABASE_NAME!,

  REDIS_HOST: process.env.REDIS_HOST || '127.0.0.1',
  REDIS_PORT: Number(process.env.REDIS_PORT) || 6379,
};

console.log('ENV CHECK:', {
  DB_HOST: ENV.DATABASE_HOST,
  DB_USER: ENV.DATABASE_USER,
  DB_NAME: ENV.DATABASE_NAME,
});
