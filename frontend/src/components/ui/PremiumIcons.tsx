import React from 'react';

export interface PremiumIconProps {
  size?: number;
  className?: string;
}

export function LedgerIcon({ size = 20, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5 3.5C3.895 3.5 3 4.395 3 5.5V18.5C3 19.605 3.895 20.5 5 20.5H19C20.105 20.5 21 19.605 21 18.5V5.5C21 4.395 20.105 3.5 19 3.5H5ZM7.75 8C7.336 8 7 8.336 7 8.75C7 9.164 7.336 9.5 7.75 9.5H16.25C16.664 9.5 17 9.164 17 8.75C17 8.336 16.664 8 16.25 8H7.75ZM7.75 11.75C7.336 11.75 7 12.086 7 12.5C7 12.914 7.336 13.25 7.75 13.25H13.25C13.664 13.25 14 12.914 14 12.5C14 12.086 13.664 11.75 13.25 11.75H7.75ZM7 16.25C7 15.836 7.336 15.5 7.75 15.5H11.25C11.664 15.5 12 15.836 12 16.25C12 16.664 11.664 17 11.25 17H7.75C7.336 17 7 16.664 7 16.25Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SparkPulseIcon({ size = 20, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="13" width="4" height="7" rx="1.5" fill="currentColor" fillOpacity="0.45" />
      <rect x="10" y="9" width="4" height="11" rx="1.5" fill="currentColor" fillOpacity="0.72" />
      <rect x="17" y="4" width="4" height="16" rx="1.5" fill="currentColor" />
    </svg>
  );
}

export function TargetVaultIcon({ size = 20, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 3C7.029 3 3 7.029 3 12C3 16.971 7.029 21 12 21C16.971 21 21 16.971 21 12C21 7.029 16.971 3 12 3ZM12 7.5C9.515 7.5 7.5 9.515 7.5 12C7.5 14.485 9.515 16.5 12 16.5C14.485 16.5 16.5 14.485 16.5 12C16.5 9.515 14.485 7.5 12 7.5Z"
        fill="currentColor"
      />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function NetWorthLayersIcon({ size = 20, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 3.5L20.5 8L12 12.5L3.5 8L12 3.5Z" fill="currentColor" />
      <path d="M3.5 12.2L12 16.7L20.5 12.2L18.8 11.3L12 14.9L5.2 11.3L3.5 12.2Z" fill="currentColor" fillOpacity="0.72" />
      <path d="M3.5 16.2L12 20.7L20.5 16.2L18.8 15.3L12 18.9L5.2 15.3L3.5 16.2Z" fill="currentColor" fillOpacity="0.45" />
    </svg>
  );
}

export function ForecastWaveIcon({ size = 20, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.5 16.5C3.5 15.672 4.172 15 5 15H6.8C7.628 15 8.35 14.436 8.55 13.633L9.9 8.233C10.22 6.953 12.03 6.918 12.4 8.184L13.78 12.912C14.12 14.076 15.72 14.2 16.23 13.102L18.2 8.85C18.55 8.095 19.62 8.095 19.97 8.85L20.5 10V18.5C20.5 19.605 19.605 20.5 18.5 20.5H5.5C4.395 20.5 3.5 19.605 3.5 18.5V16.5Z"
        fill="currentColor"
      />
      <circle cx="19" cy="5.5" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function ShieldLockIcon({ size = 20, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.75L19.5 6V11.6C19.5 16.35 16.3 19.95 12 21.4C7.7 19.95 4.5 16.35 4.5 11.6V6L12 2.75ZM15.53 9.97C15.823 10.263 15.823 10.737 15.53 11.03L11.53 15.03C11.237 15.323 10.763 15.323 10.47 15.03L8.47 13.03C8.177 12.737 8.177 12.263 8.47 11.97C8.763 11.677 9.237 11.677 9.53 11.97L11 13.439L14.47 9.97C14.763 9.677 15.237 9.677 15.53 9.97Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SlidersTuneIcon({ size = 20, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="6.25" width="18" height="2.5" rx="1.25" fill="currentColor" fillOpacity="0.35" />
      <rect x="3" y="11" width="18" height="2.5" rx="1.25" fill="currentColor" fillOpacity="0.35" />
      <rect x="3" y="15.75" width="18" height="2.5" rx="1.25" fill="currentColor" fillOpacity="0.35" />
      <circle cx="8.5" cy="7.5" r="2.75" fill="currentColor" />
      <circle cx="15.5" cy="12.25" r="2.75" fill="currentColor" />
      <circle cx="10.5" cy="17" r="2.75" fill="currentColor" />
    </svg>
  );
}

export function CompassEstimateIcon({ size = 20, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 3C7.029 3 3 7.029 3 12C3 16.971 7.029 21 12 21C16.971 21 21 16.971 21 12C21 7.029 16.971 3 12 3ZM15.5 8.5L13.5 13.5L8.5 15.5L10.5 10.5L15.5 8.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BookMethodologyIcon({ size = 20, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 5.5C4 4.395 4.895 3.5 6 3.5H11.25V19.5H6C4.895 19.5 4 18.605 4 17.5V5.5Z" fill="currentColor" />
      <path d="M12.75 3.5H18C19.105 3.5 20 4.395 20 5.5V17.5C20 18.605 19.105 19.5 18 19.5H12.75V3.5Z" fill="currentColor" fillOpacity="0.6" />
    </svg>
  );
}

export function SupportBeaconIcon({ size = 20, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 3C7.029 3 3 7.029 3 12C3 16.971 7.029 21 12 21C16.971 21 21 16.971 21 12C21 7.029 16.971 3 12 3ZM12 7C10.1 7 8.75 8.22 8.75 9.8C8.75 10.214 9.086 10.55 9.5 10.55C9.914 10.55 10.25 10.214 10.25 9.8C10.25 9.04 10.97 8.5 12 8.5C13.03 8.5 13.75 9.04 13.75 9.8C13.75 10.37 13.42 10.74 12.46 11.33C11.61 11.85 11.25 12.45 11.25 13.4V13.75C11.25 14.164 11.586 14.5 12 14.5C12.414 14.5 12.75 14.164 12.75 13.75V13.4C12.75 12.98 12.92 12.79 13.48 12.44C14.54 11.79 15.25 11.02 15.25 9.8C15.25 8.22 13.9 7 12 7ZM12 17.6C12.608 17.6 13.1 17.108 13.1 16.5C13.1 15.892 12.608 15.4 12 15.4C11.392 15.4 10.9 15.892 10.9 16.5C10.9 17.108 11.392 17.6 12 17.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BuildingOrgIcon({ size = 20, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4 5.5C4 4.395 4.895 3.5 6 3.5H12.5C13.605 3.5 14.5 4.395 14.5 5.5V20.5H4V5.5ZM7.5 7.5H11V9.5H7.5V7.5ZM7.5 11.5H11V13.5H7.5V11.5Z"
        fill="currentColor"
      />
      <path d="M16 9.5H18.5C19.605 9.5 20.5 10.395 20.5 11.5V20.5H16V9.5Z" fill="currentColor" fillOpacity="0.6" />
    </svg>
  );
}

export function MailEnvelopeIcon({ size = 20, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M3.5 7.25C3.5 5.87 4.62 4.75 6 4.75H18C19.38 4.75 20.5 5.87 20.5 7.25V7.65L12 12.75L3.5 7.65V7.25Z" fill="currentColor" />
      <path d="M3.5 9.4V16.75C3.5 18.13 4.62 19.25 6 19.25H18C19.38 19.25 20.5 18.13 20.5 16.75V9.4L12.515 14.19C12.198 14.38 11.802 14.38 11.485 14.19L3.5 9.4Z" fill="currentColor" fillOpacity="0.72" />
    </svg>
  );
}

export function ArrowDiagonalIcon({ size = 14, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRightLineIcon({ size = 15, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function UserGlyphIcon({ size = 18, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="8" r="4" fill="currentColor" />
      <path d="M4.5 19.25C4.5 15.9 7.85 13.75 12 13.75C16.15 13.75 19.5 15.9 19.5 19.25C19.5 19.94 18.94 20.5 18.25 20.5H5.75C5.06 20.5 4.5 19.94 4.5 19.25Z" fill="currentColor" fillOpacity="0.82" />
    </svg>
  );
}

export function LockGlyphIcon({ size = 18, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M7.5 10V7.75C7.5 5.265 9.515 3.25 12 3.25C14.485 3.25 16.5 5.265 16.5 7.75V10H14.5V7.75C14.5 6.37 13.38 5.25 12 5.25C10.62 5.25 9.5 6.37 9.5 7.75V10H7.5Z" fill="currentColor" fillOpacity="0.65" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5 11.5C5 10.395 5.895 9.5 7 9.5H17C18.105 9.5 19 10.395 19 11.5V18.5C19 19.605 18.105 20.5 17 20.5H7C5.895 20.5 5 19.605 5 18.5V11.5ZM12 13.5C11.172 13.5 10.5 14.172 10.5 15C10.5 15.552 10.799 16.034 11.244 16.294L11 17.75H13L12.756 16.294C13.201 16.034 13.5 15.552 13.5 15C13.5 14.172 12.828 13.5 12 13.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BellGlyphIcon({ size = 18, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 3C8.686 3 6 5.686 6 9V13.3L4.4 15.7C3.96 16.36 4.43 17.25 5.22 17.25H18.78C19.57 17.25 20.04 16.36 19.6 15.7L18 13.3V9C18 5.686 15.314 3 12 3Z" fill="currentColor" />
      <path d="M9.5 18.75C9.85 19.91 10.84 20.75 12 20.75C13.16 20.75 14.15 19.91 14.5 18.75H9.5Z" fill="currentColor" fillOpacity="0.65" />
    </svg>
  );
}

export function CardGlyphIcon({ size = 18, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="5.5" width="18" height="3.25" rx="1.5" fill="currentColor" fillOpacity="0.7" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3 10.25H21V16.5C21 17.605 20.105 18.5 19 18.5H5C3.895 18.5 3 17.605 3 16.5V10.25ZM6.5 14.5C6.5 14.086 6.836 13.75 7.25 13.75H11.25C11.664 13.75 12 14.086 12 14.5C12 14.914 11.664 15.25 11.25 15.25H7.25C6.836 15.25 6.5 14.914 6.5 14.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function PlusGlyphIcon({ size = 16, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M10 4.25C10.483 4.25 10.875 4.642 10.875 5.125V9.125H14.875C15.358 9.125 15.75 9.517 15.75 10C15.75 10.483 15.358 10.875 14.875 10.875H10.875V14.875C10.875 15.358 10.483 15.75 10 15.75C9.517 15.75 9.125 15.358 9.125 14.875V10.875H5.125C4.642 10.875 4.25 10.483 4.25 10C4.25 9.517 4.642 9.125 5.125 9.125H9.125V5.125C9.125 4.642 9.517 4.25 10 4.25Z" fill="currentColor" />
    </svg>
  );
}

export function EditGlyphIcon({ size = 15, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M15.6 4.4C16.38 3.62 17.65 3.62 18.43 4.4L19.6 5.57C20.38 6.35 20.38 7.62 19.6 8.4L17.9 10.1L13.9 6.1L15.6 4.4Z" fill="currentColor" fillOpacity="0.65" />
      <path d="M12.5 7.5L16.5 11.5L8.2 19.8C7.92 20.08 7.55 20.25 7.16 20.28L4.25 20.5C3.81 20.53 3.47 20.19 3.5 19.75L3.72 16.84C3.75 16.45 3.92 16.08 4.2 15.8L12.5 7.5Z" fill="currentColor" />
    </svg>
  );
}

export function TrashGlyphIcon({ size = 15, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M9.5 3.75C9.5 3.336 9.836 3 10.25 3H13.75C14.164 3 14.5 3.336 14.5 3.75V5H19C19.414 5 19.75 5.336 19.75 5.75C19.75 6.164 19.414 6.5 19 6.5H5C4.586 6.5 4.25 6.164 4.25 5.75C4.25 5.336 4.586 5 5 5H9.5V3.75Z" fill="currentColor" fillOpacity="0.65" />
      <path d="M6.25 8H17.75L16.95 18.65C16.87 19.69 16 20.5 14.95 20.5H9.05C8 20.5 7.13 19.69 7.05 18.65L6.25 8Z" fill="currentColor" />
    </svg>
  );
}

export function RefreshGlyphIcon({ size = 16, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 4.5C7.86 4.5 4.5 7.86 4.5 12C4.5 13.57 4.98 15.03 5.81 16.24C6.12 16.7 6.01 17.32 5.55 17.63C5.09 17.94 4.47 17.83 4.16 17.37C3.11 15.83 2.5 13.99 2.5 12C2.5 6.75 6.75 2.5 12 2.5C14.84 2.5 17.4 3.75 19.14 5.73L20.5 4.37C20.97 3.9 21.75 4.23 21.75 4.9V9.5C21.75 9.91 21.41 10.25 21 10.25H16.4C15.73 10.25 15.4 9.47 15.87 9L17.72 7.15C16.34 5.53 14.29 4.5 12 4.5Z" fill="currentColor" />
      <path d="M19.84 6.63C20.89 8.17 21.5 10.01 21.5 12C21.5 17.25 17.25 21.5 12 21.5C9.16 21.5 6.6 20.25 4.86 18.27L3.5 19.63C3.03 20.1 2.25 19.77 2.25 19.1V14.5C2.25 14.09 2.59 13.75 3 13.75H7.6C8.27 13.75 8.6 14.53 8.13 15L6.28 16.85C7.66 18.47 9.71 19.5 12 19.5C16.14 19.5 19.5 16.14 19.5 12C19.5 10.43 19.02 8.97 18.19 7.76C17.88 7.3 17.99 6.68 18.45 6.37C18.91 6.06 19.53 6.17 19.84 6.63Z" fill="currentColor" fillOpacity="0.65" />
    </svg>
  );
}

export function ArrowLeftGlyphIcon({ size = 16, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M16 10H4.5M4.5 10L9.25 5.25M4.5 10L9.25 14.75" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function UsersGlyphIcon({ size = 16, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="9.5" cy="8.5" r="3.25" fill="currentColor" />
      <path d="M3.5 18.5C3.5 15.6 6.2 13.75 9.5 13.75C12.8 13.75 15.5 15.6 15.5 18.5C15.5 19.05 15.05 19.5 14.5 19.5H4.5C3.95 19.5 3.5 19.05 3.5 18.5Z" fill="currentColor" />
      <circle cx="16.5" cy="9.5" r="2.5" fill="currentColor" fillOpacity="0.55" />
      <path d="M16 14.25C18.55 14.45 20.5 15.95 20.5 18.3C20.5 18.96 19.96 19.5 19.3 19.5H16.8C17 19.1 17.1 18.6 17.1 18.1C17.1 16.55 16.68 15.22 16 14.25Z" fill="currentColor" fillOpacity="0.55" />
    </svg>
  );
}

export function CalendarGlyphIcon({ size = 15, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M7 3C7.552 3 8 3.448 8 4V5H16V4C16 3.448 16.448 3 17 3C17.552 3 18 3.448 18 4V5H19C20.105 5 21 5.895 21 7V9H3V7C3 5.895 3.895 5 5 5H6V4C6 3.448 6.448 3 7 3Z" fill="currentColor" fillOpacity="0.7" />
      <path d="M3 10.5H21V18.5C21 19.605 20.105 20.5 19 20.5H5C3.895 20.5 3 19.605 3 18.5V10.5Z" fill="currentColor" />
    </svg>
  );
}

export function WalletGlyphIcon({ size = 18, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 6.5C4 5.12 5.12 4 6.5 4H17.5C18.6 4 19.5 4.9 19.5 6V7.5H6.5C5.12 7.5 4 6.88 4 6.5Z" fill="currentColor" fillOpacity="0.6" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.5 8.5C3.5 7.67 4.17 7 5 7H19.5C20.33 7 21 7.67 21 8.5V18C21 19.1 20.1 20 19 20H5.5C4.4 20 3.5 19.1 3.5 18V8.5ZM16.5 12C15.67 12 15 12.67 15 13.5C15 14.33 15.67 15 16.5 15H19V12H16.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function AlertGlyphIcon({ size = 18, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.42 4.35C11.12 3.12 12.88 3.12 13.58 4.35L20.72 16.85C21.41 18.06 20.54 19.56 19.14 19.56H4.86C3.46 19.56 2.59 18.06 3.28 16.85L10.42 4.35ZM12 8.75C12.48 8.75 12.88 9.14 12.88 9.62V13.12C12.88 13.61 12.48 14 12 14C11.52 14 11.12 13.61 11.12 13.12V9.62C11.12 9.14 11.52 8.75 12 8.75ZM12 17.35C12.58 17.35 13.05 16.88 13.05 16.3C13.05 15.72 12.58 15.25 12 15.25C11.42 15.25 10.95 15.72 10.95 16.3C10.95 16.88 11.42 17.35 12 17.35Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function TrendDownGlyphIcon({ size = 18, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M3.5 7.5C3.5 8.33 4.17 9 5 9H6.8C7.63 9 8.35 9.56 8.55 10.37L9.9 15.77C10.22 17.05 12.03 17.08 12.4 15.82L13.78 11.09C14.12 9.92 15.72 9.8 16.23 10.9L18.2 15.15C18.55 15.9 19.62 15.9 19.97 15.15L20.5 14V5.5C20.5 4.4 19.6 3.5 18.5 3.5H5.5C4.4 3.5 3.5 4.4 3.5 5.5V7.5Z" fill="currentColor" />
      <circle cx="19" cy="18.5" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function SearchGlyphIcon({ size = 16, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.5 3.5C6.634 3.5 3.5 6.634 3.5 10.5C3.5 14.366 6.634 17.5 10.5 17.5C12.162 17.5 13.688 16.921 14.888 15.953L18.968 20.032C19.358 20.423 19.991 20.423 20.382 20.032C20.772 19.642 20.772 19.009 20.382 18.618L16.302 14.539C17.057 13.368 17.5 11.984 17.5 10.5C17.5 6.634 14.366 3.5 10.5 3.5ZM6 10.5C6 8.015 8.015 6 10.5 6C12.985 6 15 8.015 15 10.5C15 12.985 12.985 15 10.5 15C8.015 15 6 12.985 6 10.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CloseGlyphIcon({ size = 15, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M5.75 5.75L14.25 14.25M14.25 5.75L5.75 14.25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowUpGlyphIcon({ size = 16, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.16" />
      <path d="M12 16V8M12 8L8.5 11.5M12 8L15.5 11.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowDownGlyphIcon({ size = 16, className = '' }: PremiumIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.16" />
      <path d="M12 8V16M12 16L8.5 12.5M12 16L15.5 12.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
