import { registerAs } from '@nestjs/config';

const PLACEHOLDER_ACCESS = 'finiq-access-secret-change-in-prod';
const PLACEHOLDER_REFRESH = 'finiq-refresh-secret-change-in-prod';

export default registerAs('jwt', () => {
  const isProd = process.env.NODE_ENV === 'production';
  const accessSecret = process.env.JWT_ACCESS_SECRET || (isProd ? '' : PLACEHOLDER_ACCESS);
  const refreshSecret = process.env.JWT_REFRESH_SECRET || (isProd ? '' : PLACEHOLDER_REFRESH);

  if (isProd) {
    if (!accessSecret || accessSecret === PLACEHOLDER_ACCESS || accessSecret.length < 32) {
      throw new Error('FATAL: JWT_ACCESS_SECRET must be set to a strong (>=32 char) unique secret in production.');
    }
    if (!refreshSecret || refreshSecret === PLACEHOLDER_REFRESH || refreshSecret.length < 32) {
      throw new Error('FATAL: JWT_REFRESH_SECRET must be set to a strong (>=32 char) unique secret in production.');
    }
    if (accessSecret === refreshSecret) {
      throw new Error('FATAL: JWT_ACCESS_SECRET and JWT_REFRESH_SECRET must be distinct in production.');
    }
  }

  return {
    accessSecret,
    refreshSecret,
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  };
});
