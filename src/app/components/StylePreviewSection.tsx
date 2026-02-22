export function StylePreviewSection() {
  return (
    <section className="space-y-8">
      <div>
        <h2 className="mb-2" style={{ color: 'var(--color-neutral-60)' }}>Style Preview</h2>
        <p className="text-sm" style={{ color: 'var(--color-neutral-50)' }}>
          Layout tokens including spacing, border radius, borders, and shadows
        </p>
      </div>

      {/* Spacing System */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Spacing (8pt system)</h3>
        <div className="space-y-3">
          {[
            { name: '4px', value: '4px' },
            { name: '8px', value: '8px' },
            { name: '16px', value: '16px' },
            { name: '24px', value: '24px' },
            { name: '32px', value: '32px' },
          ].map((spacing) => (
            <div key={spacing.name} className="flex items-center gap-4">
              <div className="w-20 text-sm font-semibold" style={{ color: 'var(--color-neutral-60)' }}>
                {spacing.name}
              </div>
              <div 
                className="h-8"
                style={{ 
                  width: spacing.value,
                  backgroundColor: 'var(--color-purple-50)'
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Border Radius */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Border Radius</h3>
        <div className="flex flex-wrap gap-6">
          {[
            { name: '6px', value: '6px' },
            { name: '10px', value: '10px' },
            { name: '14px', value: '14px' },
          ].map((radius) => (
            <div key={radius.name} className="flex flex-col items-center gap-2">
              <div 
                className="w-20 h-20 border-2"
                style={{ 
                  borderColor: 'var(--border-color)',
                  backgroundColor: 'var(--color-neutral-10)',
                  borderRadius: radius.value
                }}
              />
              <div className="text-sm font-semibold" style={{ color: 'var(--color-neutral-60)' }}>
                {radius.name}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Borders */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Borders</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-4">
            <div className="w-32 text-sm font-semibold" style={{ color: 'var(--color-neutral-60)' }}>
              Default Border
            </div>
            <div 
              className="flex-1 h-12 border rounded-lg"
              style={{ 
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--card-background)'
              }}
            />
          </div>
          <div className="text-xs" style={{ color: 'var(--color-neutral-40)' }}>
            Color: neutral-25 (#EEEFF0)
          </div>
        </div>
      </div>

      {/* Backgrounds */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Backgrounds</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-4">
            <div className="w-32 text-sm font-semibold" style={{ color: 'var(--color-neutral-60)' }}>
              Page
            </div>
            <div 
              className="flex-1 h-12 border rounded-lg"
              style={{ 
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--page-background)'
              }}
            />
            <div className="text-xs" style={{ color: 'var(--color-neutral-40)' }}>
              neutral-5
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-32 text-sm font-semibold" style={{ color: 'var(--color-neutral-60)' }}>
              Card
            </div>
            <div 
              className="flex-1 h-12 border rounded-lg"
              style={{ 
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--card-background)'
              }}
            />
            <div className="text-xs" style={{ color: 'var(--color-neutral-40)' }}>
              white
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-32 text-sm font-semibold" style={{ color: 'var(--color-neutral-60)' }}>
              Card Alt
            </div>
            <div 
              className="flex-1 h-12 border rounded-lg"
              style={{ 
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--color-neutral-10)'
              }}
            />
            <div className="text-xs" style={{ color: 'var(--color-neutral-40)' }}>
              neutral-10
            </div>
          </div>
        </div>
      </div>

      {/* Shadow */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Shadow</h3>
        <div className="flex items-center gap-6">
          <div className="text-sm font-semibold" style={{ color: 'var(--color-neutral-60)' }}>
            Elevated
          </div>
          <div 
            className="w-32 h-32 rounded-lg"
            style={{ 
              backgroundColor: 'var(--card-background)',
              boxShadow: 'var(--shadow-elevated)'
            }}
          />
          <div className="text-xs" style={{ color: 'var(--color-neutral-40)' }}>
            0 2px 8px rgba(0, 0, 0, 0.08)
          </div>
        </div>
      </div>
    </section>
  );
}
