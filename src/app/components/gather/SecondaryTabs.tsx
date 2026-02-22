import { ReactNode, useState } from 'react';

export interface TabItem {
  key: string;
  label: string;
  count?: number;
}

export interface SecondaryTabsProps {
  tabs: TabItem[];
  activeKey: string;
  onChange: (key: string) => void;
  className?: string;
}

export function SecondaryTabs({ tabs, activeKey, onChange, className = '' }: SecondaryTabsProps) {
  return (
    <div 
      className={className}
      style={{
        display: 'flex',
        gap: 'var(--spacing-32)',
        borderBottom: '2px solid var(--border-color)',
        marginBottom: 'var(--spacing-24)',
        overflowX: 'auto',
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
      }}
    >
      {tabs.map((tab) => {
        const isActive = tab.key === activeKey;
        return (
          <TabButton
            key={tab.key}
            label={tab.label}
            count={tab.count}
            isActive={isActive}
            onClick={() => onChange(tab.key)}
          />
        );
      })}
    </div>
  );
}

interface TabButtonProps {
  label: string;
  count?: number;
  isActive: boolean;
  onClick: () => void;
}

function TabButton({ label, count, isActive, onClick }: TabButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const buttonStyles = {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '12px 0',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    position: 'relative' as const,
    marginBottom: '-2px',
    borderBottom: `2px solid ${isActive ? 'var(--color-primary)' : 'transparent'}`,
    transition: 'all 0.2s ease',
    whiteSpace: 'nowrap' as const,
    flexShrink: 0,
  };

  const labelStyles = {
    fontSize: '16px',
    fontWeight: isActive ? '600' : '400',
    color: isActive ? 'var(--color-primary)' : 'var(--color-neutral-60)',
    transition: 'color 0.2s ease',
  };

  const countStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2px 10px',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '600',
    backgroundColor: isActive ? 'var(--color-primary)' : 'var(--color-neutral-20)',
    color: isActive ? 'white' : 'var(--color-neutral-60)',
    minWidth: '28px',
    transition: 'all 0.2s ease',
  };

  return (
    <button
      style={buttonStyles}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span style={labelStyles}>{label}</span>
      {count !== undefined && (
        <span style={countStyles}>{count}</span>
      )}
    </button>
  );
}