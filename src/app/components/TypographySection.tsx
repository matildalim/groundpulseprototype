export function TypographySection() {
  const textStyles = [
    { name: 'Display', element: 'div', size: '48px', weight: '800', lineHeight: '1.2' },
    { name: 'H1', element: 'h1', size: '40px', weight: '700', lineHeight: '1.2' },
    { name: 'H2', element: 'h2', size: '32px', weight: '700', lineHeight: '1.3' },
    { name: 'H3', element: 'h3', size: '24px', weight: '600', lineHeight: '1.3' },
    { name: 'H4', element: 'h4', size: '20px', weight: '600', lineHeight: '1.4' },
    { name: 'H5', element: 'h5', size: '18px', weight: '600', lineHeight: '1.4' },
    { name: 'H6', element: 'h6', size: '16px', weight: '600', lineHeight: '1.5' },
    { name: 'Body-LG', element: 'div', size: '18px', weight: '400', lineHeight: '1.6' },
    { name: 'Body', element: 'div', size: '16px', weight: '400', lineHeight: '1.6' },
    { name: 'Body-SM', element: 'div', size: '14px', weight: '400', lineHeight: '1.6' },
    { name: 'Caption', element: 'div', size: '12px', weight: '400', lineHeight: '1.5' },
    { name: 'Button', element: 'div', size: '16px', weight: '600', lineHeight: '1.5' },
  ];

  return (
    <section className="space-y-8">
      <div>
        <h2 className="mb-2" style={{ color: 'var(--color-neutral-60)' }}>Typography</h2>
        <p className="text-sm" style={{ color: 'var(--color-neutral-50)' }}>
          Text styles for consistent typography across the design system
        </p>
      </div>

      <div className="space-y-6">
        {textStyles.map((style) => (
          <div 
            key={style.name}
            className="flex items-baseline gap-8 pb-4 border-b"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <div className="w-32 flex-shrink-0">
              <div className="text-sm font-semibold" style={{ color: 'var(--color-neutral-60)' }}>
                {style.name}
              </div>
              <div className="text-xs mt-1" style={{ color: 'var(--color-neutral-40)' }}>
                {style.size} / {style.weight}
              </div>
            </div>
            <div 
              className="flex-1"
              style={{ 
                fontSize: style.size, 
                fontWeight: style.weight,
                lineHeight: style.lineHeight,
                color: 'var(--color-neutral-60)'
              }}
            >
              The quick brown fox jumps over the lazy dog
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
