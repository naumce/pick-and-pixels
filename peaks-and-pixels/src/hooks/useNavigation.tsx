'use client';

import { useRouter } from 'next/navigation';
import { useLoading } from '@/contexts/loading-context';
import { useTransition } from 'react';

/**
 * Custom hook for navigation with global loader
 * Use this instead of router.push() for better UX
 */
export function useNavigation() {
  const router = useRouter();
  const { startLoading, stopLoading } = useLoading();
  const [isPending, startTransition] = useTransition();

  const navigate = (href: string, message?: string) => {
    // Just navigate - NO delays, NO loading states
    router.push(href);
  };

  const navigateBack = (message?: string) => {
    // Just go back - NO delays
    router.back();
  };

  return {
    navigate,
    navigateBack,
    isNavigating: isPending,
  };
}

