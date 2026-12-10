import { registerAs } from '@nestjs/config';

export default registerAs('database', () => {
  const isProd = process.env.NODE_ENV === 'production';
  const password = process.env.DB_PASSWORD || (isProd ? '' : 'finiq_secret');

  if (isProd && (!password || password === 'finiq_secret')) {
    throw new Error('FATAL: DB_PASSWORD must be set to a strong non-default password in production.');
  }

  return {
    host:        process.env.DB_HOST     || 'localhost',
    port:        parseInt(process.env.DB_PORT || '5432', 10),
    username:    process.env.DB_USERNAME || 'finiq',
    password,
    name:        process.env.DB_NAME     || 'finiq_db',
    synchronize: process.env.DB_SYNCHRONIZE === 'true',
    logging:     !isProd && process.env.DB_LOGGING === 'true',
    ssl:         process.env.DB_SSL === 'true',
  };
});
