import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Request } from 'express';
import * as crypto from 'crypto';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);
const CSRF_EXEMPT_PATHS = new Set([
  '/api/v1/auth/login',
  '/api/v1/auth/register',
  '/api/v1/auth/refresh',
]);

@Injectable()
export class CsrfGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<Request>();
    if (SAFE_METHODS.has(req.method.toUpperCase())) return true;

    const path = (req.path || req.url.split('?')[0]).replace(/\/$/, '');
    if (CSRF_EXEMPT_PATHS.has(path)) return true;

    // Enforce double-submit CSRF check whenever cookie-based auth is used
    const hasCookieSession = Boolean(req.cookies?.accessToken);
    if (!hasCookieSession) return true;

    const cookieToken = req.cookies?.csrfToken;
    const headerToken = req.headers['x-csrf-token'];

    if (
      typeof cookieToken !== 'string' ||
      typeof headerToken !== 'string' ||
      cookieToken.length < 16 ||
      cookieToken.length !== headerToken.length
    ) {
      throw new ForbiddenException('Missing or invalid CSRF token');
    }

    const valid = crypto.timingSafeEqual(
      Buffer.from(cookieToken, 'utf8'),
      Buffer.from(headerToken, 'utf8'),
    );

    if (!valid) {
      throw new ForbiddenException('Invalid CSRF token');
    }

    return true;
  }
}
