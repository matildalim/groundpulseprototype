interface ColorSwatchProps {
  name: string;
  hex: string;
  className?: string;
}

export function ColorSwatch({ name, hex, className = '' }: ColorSwatchProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <div 
        className="h-16 rounded-[var(--border-radius-10)] border border-[var(--border-color)]"
        style={{ backgroundColor: hex }}
      />
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold" style={{ color: 'var(--color-neutral-60)' }}>
          {name}
        </span>
        <span className="text-xs" style={{ color: 'var(--color-neutral-40)' }}>
          {hex.toUpperCase()}
        </span>
      </div>
    </div>
  );
}
