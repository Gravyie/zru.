import { type ReactNode } from 'react';
import clsx from 'clsx';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'header' | 'footer' | 'nav';
  id?: string;
}

export function Container({
  children,
  className,
  as: Tag = 'div',
  id,
}: ContainerProps) {
  return (
    <Tag
      id={id}
      className={clsx(
        'mx-auto w-full max-w-[1280px] px-6 md:px-10 lg:px-16',
        className
      )}
    >
      {children}
    </Tag>
  );
}
