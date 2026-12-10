import { User } from '../user.entity';

export interface SafeUserDto {
  id: string;
  name: string;
  email: string;
  currency: string;
  monthlyIncome: number;
  notificationEmail: boolean;
  notificationPush: boolean;
  avatarUrl: string | null;
}

export interface SafePeerUserDto {
  id: string;
  name: string;
}

export function toSafeUser(user: User): SafeUserDto {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    currency: user.currency,
    monthlyIncome: Number(user.monthlyIncome ?? 0),
    notificationEmail: Boolean(user.notificationEmail),
    notificationPush: Boolean(user.notificationPush),
    avatarUrl: user.avatarUrl ?? null,
  };
}

export function toSafePeerUser(user?: User | null): SafePeerUserDto | undefined {
  if (!user) return undefined;
  return {
    id: user.id,
    name: user.name,
  };
}
