import { ReactNode, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FilterChip {
  key: string;
  label: string;
  value?: string;
  icon?: ReactNode;
  onClick?: () => void;
}

export interface FilterChipsProps {
  chips: FilterChip[];
  className?: string;
}

export function FilterChips({ chips, className = '' }: FilterChipsProps) {
  return (
    <div 
      className={className}
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        marginBottom: 'var(--spacing-24)',
      }}
    >
      {chips.map((chip) => (
        <FilterChipButton key={chip.key} {...chip} />
      ))}
    </div>
  );
}

function FilterChipButton({ label, value, icon, onClick }: FilterChip) {
  const [isHovered, setIsHovered] = useState(false);

  const chipStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 16px',
    borderRadius: '20px',
    border: '1px solid var(--color-purple-20)',
    backgroundColor: isHovered ? 'var(--color-purple-20)' : 'var(--color-purple-10)',
    color: 'var(--color-primary)',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
    outline: 'none',
  };

  return (
    <button
      style={chipStyles}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {icon}
      <span>
        {label}
        {value && `: ${value}`}
      </span>
      <ChevronDown size={14} />
    </button>
  );
}
