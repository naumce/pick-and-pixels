'use client';

import Link, { LinkProps } from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { ReactNode, MouseEvent, useTransition } from 'react';
import { useLoading } from '@/contexts/loading-context';

interface SmoothLinkProps extends LinkProps {
  children: ReactNode;
  className?: string;
  prefetch?: boolean;
  loadingMessage?: string;
}

export function SmoothLink({ 
  children, 
  href, 
  className,
  prefetch = true,
  loadingMessage,
  ...props 
}: SmoothLinkProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { startLoading, stopLoading } = useLoading();
  const [isPending, startTransition] = useTransition();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const targetHref = href.toString();
    
    // Don't navigate if already on the same page
    if (targetHref === pathname) {
      e.preventDefault();
      return;
    }

    // DON'T preventDefault - let Next.js handle navigation natively
    // This is MUCH faster than custom handling
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={className}
      prefetch={prefetch}
      {...props}
    >
      {children}
    </Link>
  );
}

