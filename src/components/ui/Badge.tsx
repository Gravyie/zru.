import { type ReactNode } from 'react';
import clsx from 'clsx';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'success' | 'accent';
  className?: string;
  pulse?: boolean;
}

export function Badge({
  children,
  variant = 'default',
  className,
  pulse = false,
}: BadgeProps) {
  return (
    <div
      className={clsx(
        'inline-flex items-center gap-2.5 px-4 py-2 rounded-[var(--radius-full)] text-sm font-medium border',
        {
          'bg-surface/80 border-border text-text-secondary': variant === 'default' || variant === 'success',
          'bg-accent-glow border-accent/20 text-accent-light': variant === 'accent',
        },
        className
      )}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span
            className={clsx(
              'absolute inline-flex h-full w-full animate-ping rounded-full opacity-75',
              {
                'bg-success': variant === 'success' || variant === 'default',
                'bg-accent-light': variant === 'accent',
              }
            )}
          />
          <span
            className={clsx('relative inline-flex h-2 w-2 rounded-full', {
              'bg-success shadow-[0_0_8px_var(--color-success-glow)]':
                variant === 'success' || variant === 'default',
              'bg-accent-light shadow-[0_0_8px_var(--color-accent-glow)]':
                variant === 'accent',
            })}
          />
        </span>
      )}
      {children}
    </div>
  );
}
