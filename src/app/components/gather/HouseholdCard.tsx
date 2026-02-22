import { ReactNode, useState } from 'react';
import { ExternalLink, Building2 } from 'lucide-react';
import { GatherButton } from './GatherButton';

export interface HouseholdCardProps {
  fidNumber: string;
  name: string;
  nric: string;
  status: {
    label: string;
    variant: 'success' | 'neutral' | 'warning';
  };
  address: string;
  familyCoach?: string;
  knownProgrammes?: string;
  lastUpdated: string;
  onViewClick: () => void;
  onCardClick?: () => void;
}

export function HouseholdCard({
  fidNumber,
  name,
  nric,
  status,
  address,
  familyCoach,
  knownProgrammes,
  lastUpdated,
  onViewClick,
  onCardClick,
}: HouseholdCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const cardStyles = {
    backgroundColor: 'var(--card-background)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--border-radius-10)',
    padding: 'var(--spacing-16)',
    cursor: onCardClick ? 'pointer' : 'default',
    transition: 'all 0.2s ease',
    boxShadow: isHovered ? '0 2px 8px rgba(0, 0, 0, 0.08)' : 'none',
    height: '100%',
    display: 'flex',
    flexDirection: 'column' as const,
  };

  const getStatusColor = (variant: string) => {
    switch (variant) {
      case 'success':
        return {
          bg: 'var(--color-green-50)',
          text: 'white',
        };
      case 'warning':
        return {
          bg: 'var(--color-neutral-30)',
          text: 'white',
        };
      default:
        return {
          bg: 'var(--color-neutral-20)',
          text: 'var(--color-neutral-60)',
        };
    }
  };

  const statusColors = getStatusColor(status.variant);

  return (
    <div
      style={cardStyles}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onCardClick}
    >
      {/* Card Header */}
      <div 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          marginBottom: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span 
            style={{ 
              fontSize: '13px', 
              color: 'var(--color-neutral-50)',
              fontWeight: '500',
            }}
          >
            FID: {fidNumber}
          </span>
          <Building2 size={14} style={{ color: 'var(--color-neutral-40)' }} />
          <span 
            style={{ 
              fontSize: '13px', 
              color: 'var(--color-neutral-50)',
            }}
          >
            Boon Lay
          </span>
        </div>
        <button
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            color: 'var(--color-neutral-40)',
          }}
          onClick={(e) => {
            e.stopPropagation();
            onCardClick?.();
          }}
        >
          <ExternalLink size={16} />
        </button>
      </div>

      {/* Name */}
      <h3 
        style={{ 
          fontSize: '20px',
          fontWeight: '700',
          color: 'var(--color-neutral-60)',
          margin: '0 0 8px 0',
          lineHeight: '1.3',
        }}
      >
        {name}
      </h3>

      {/* NRIC */}
      <p 
        style={{ 
          fontSize: '16px',
          color: 'var(--color-neutral-60)',
          margin: '0 0 12px 0',
          fontWeight: '600',
        }}
      >
        {nric}
      </p>

      {/* Status Badge */}
      <div style={{ marginBottom: '16px' }}>
        <span
          style={{
            display: 'inline-block',
            padding: '4px 12px',
            borderRadius: '4px',
            fontSize: '13px',
            fontWeight: '600',
            backgroundColor: statusColors.bg,
            color: statusColors.text,
          }}
        >
          {status.label}
        </span>
      </div>

      {/* Address Section */}
      <div style={{ marginBottom: '16px' }}>
        <p 
          style={{ 
            fontSize: '11px',
            color: 'var(--color-neutral-40)',
            margin: '0 0 4px 0',
            textTransform: 'uppercase',
            fontWeight: '600',
            letterSpacing: '0.5px',
          }}
        >
          ADDRESS
        </p>
        <p 
          style={{ 
            fontSize: '14px',
            color: 'var(--color-neutral-60)',
            margin: '0',
            lineHeight: '1.5',
          }}
        >
          {address}
        </p>
      </div>

      {/* Family Coach Section */}
      {familyCoach && (
        <div style={{ marginBottom: '16px' }}>
          <p 
            style={{ 
              fontSize: '11px',
              color: 'var(--color-neutral-40)',
              margin: '0 0 4px 0',
              textTransform: 'uppercase',
              fontWeight: '600',
              letterSpacing: '0.5px',
            }}
          >
            FAMILY COACH
          </p>
          <p 
            style={{ 
              fontSize: '14px',
              color: 'var(--color-neutral-60)',
              margin: '0',
              lineHeight: '1.5',
            }}
          >
            {familyCoach}
          </p>
        </div>
      )}

      {/* Known Programmes Section */}
      {knownProgrammes && (
        <div style={{ marginBottom: '16px', flex: 1 }}>
          <p 
            style={{ 
              fontSize: '11px',
              color: 'var(--color-neutral-40)',
              margin: '0 0 4px 0',
              textTransform: 'uppercase',
              fontWeight: '600',
              letterSpacing: '0.5px',
            }}
          >
            KNOWN PROGRAMMES
          </p>
          <p 
            style={{ 
              fontSize: '14px',
              color: 'var(--color-neutral-60)',
              margin: '0',
              lineHeight: '1.5',
            }}
          >
            {knownProgrammes}
          </p>
        </div>
      )}

      {/* Footer */}
      <div 
        style={{ 
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '16px',
          borderTop: '1px solid var(--border-color)',
          marginTop: 'auto',
        }}
      >
        <span 
          style={{ 
            fontSize: '12px',
            color: 'var(--color-neutral-40)',
          }}
        >
          Last updated on<br />{lastUpdated}
        </span>
        <GatherButton
          variant="ghost"
          size="small"
          onClick={(e) => {
            e.stopPropagation();
            onViewClick();
          }}
        >
          View Household
        </GatherButton>
      </div>
    </div>
  );
}
