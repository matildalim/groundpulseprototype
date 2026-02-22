import { ReactNode } from 'react';
import { GatherButton } from './GatherButton';

export interface PageHeaderProps {
  title: string;
  primaryAction?: {
    label: string;
    onClick: () => void;
    icon?: ReactNode;
  };
  subtitle?: string;
}

export function PageHeader({ title, primaryAction, subtitle }: PageHeaderProps) {
  return (
    <div 
      style={{ 
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 'var(--spacing-16)',
        marginBottom: 'var(--spacing-24)',
      }}
    >
      <div style={{ minWidth: '200px' }}>
        <h1 
          style={{ 
            fontSize: '32px',
            fontWeight: '700',
            color: 'var(--color-neutral-60)',
            margin: 0,
            lineHeight: '1.3',
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p 
            style={{ 
              fontSize: '14px',
              color: 'var(--color-neutral-50)',
              margin: '4px 0 0 0',
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
      {primaryAction && (
        <GatherButton
          variant="primary"
          size="middle"
          onClick={primaryAction.onClick}
          icon={primaryAction.icon}
        >
          {primaryAction.label}
        </GatherButton>
      )}
    </div>
  );
}