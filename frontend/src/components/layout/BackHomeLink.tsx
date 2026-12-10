import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function BackHomeLink() {
  return (
    <Link
      href="/"
      className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-3 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
    >
      <ArrowLeft size={16} aria-hidden="true" />
      <span>Back to home</span>
    </Link>
  );
}
