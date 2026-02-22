import { ReactNode, HTMLAttributes } from 'react';

export type CardVariant = 'default' | 'outlined' | 'elevated';

export interface GatherCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  children: ReactNode;
}

export function GatherCard({ variant = 'default', children, className = '', style, ...props }: GatherCardProps) {
  const cardStyles = {
    backgroundColor: 'var(--card-background)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--border-radius-10)',
    overflow: 'hidden',
    ...style,
  };

  return (
    <div style={cardStyles} className={className} {...props}>
      {children}
    </div>
  );
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function CardHeader({ children, className = '', style, ...props }: CardHeaderProps) {
  const headerStyles = {
    padding: 'var(--spacing-16) var(--spacing-24)',
    borderBottom: '1px solid var(--border-color)',
    ...style,
  };

  return (
    <div style={headerStyles} className={className} {...props}>
      {children}
    </div>
  );
}

export interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function CardBody({ children, className = '', style, ...props }: CardBodyProps) {
  const bodyStyles = {
    padding: 'var(--spacing-24)',
    ...style,
  };

  return (
    <div style={bodyStyles} className={className} {...props}>
      {children}
    </div>
  );
}

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function CardFooter({ children, className = '', style, ...props }: CardFooterProps) {
  const footerStyles = {
    padding: 'var(--spacing-16) var(--spacing-24)',
    borderTop: '1px solid var(--border-color)',
    ...style,
  };

  return (
    <div style={footerStyles} className={className} {...props}>
      {children}
    </div>
  );
}
