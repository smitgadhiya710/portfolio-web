import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

type BentoCardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function BentoCard({
  children,
  className = '',
  delay = 0,
  style,
  ...props
}: BentoCardProps) {
  return (
    <section
      className={`bento-card ${className}`}
      style={
        {
          ...style,
          '--enter-delay': `${delay}ms`,
        } as CSSProperties
      }
      {...props}
    >
      {children}
    </section>
  );
}
