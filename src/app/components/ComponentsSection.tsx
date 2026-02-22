export function ComponentsSection() {
  return (
    <section className="space-y-8">
      <div>
        <h2 className="mb-2" style={{ color: 'var(--color-neutral-60)' }}>Components</h2>
        <p className="text-sm" style={{ color: 'var(--color-neutral-50)' }}>
          Common UI components built with the GatherSG design system
        </p>
      </div>

      {/* Buttons */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Buttons</h3>
        <div className="flex flex-wrap gap-4">
          <button
            className="px-6 py-2.5 rounded-[var(--border-radius-10)] transition-colors"
            style={{
              backgroundColor: 'var(--color-purple-50)',
              color: 'white',
              fontWeight: '600',
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-purple-60)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--color-purple-50)'}
          >
            Primary Button
          </button>
          
          <button
            className="px-6 py-2.5 rounded-[var(--border-radius-10)] border transition-colors"
            style={{
              backgroundColor: 'transparent',
              color: 'var(--color-purple-50)',
              borderColor: 'var(--color-purple-50)',
              fontWeight: '600',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-purple-10)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            Secondary Button
          </button>

          <button
            className="px-6 py-2.5 rounded-[var(--border-radius-10)] transition-colors"
            style={{
              backgroundColor: 'transparent',
              color: 'var(--color-neutral-60)',
              fontWeight: '600',
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-neutral-10)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            Text Button
          </button>
        </div>
      </div>

      {/* Input Fields */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Input Fields</h3>
        <div className="space-y-4 max-w-md">
          <div>
            <label className="block mb-2 text-sm font-semibold" style={{ color: 'var(--color-neutral-60)' }}>
              Label
            </label>
            <input
              type="text"
              placeholder="Enter text..."
              className="w-full px-4 py-2.5 rounded-[var(--border-radius-10)] border outline-none transition-colors"
              style={{
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--card-background)',
                color: 'var(--color-neutral-60)',
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = 'var(--color-purple-50)'}
              onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
            />
          </div>
          
          <div>
            <label className="block mb-2 text-sm font-semibold" style={{ color: 'var(--color-neutral-60)' }}>
              Textarea
            </label>
            <textarea
              placeholder="Enter longer text..."
              rows={3}
              className="w-full px-4 py-2.5 rounded-[var(--border-radius-10)] border outline-none transition-colors resize-none"
              style={{
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--card-background)',
                color: 'var(--color-neutral-60)',
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = 'var(--color-purple-50)'}
              onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
            />
          </div>
        </div>
      </div>

      {/* Cards */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Cards</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            className="p-6 rounded-[var(--border-radius-14)] border"
            style={{
              backgroundColor: 'var(--card-background)',
              borderColor: 'var(--border-color)',
            }}
          >
            <h4 className="mb-2" style={{ color: 'var(--color-neutral-60)', fontWeight: '600' }}>
              Card Title
            </h4>
            <p className="text-sm" style={{ color: 'var(--color-neutral-50)' }}>
              This is a basic card component with a border and white background.
            </p>
          </div>

          <div
            className="p-6 rounded-[var(--border-radius-14)]"
            style={{
              backgroundColor: 'var(--card-background)',
              boxShadow: 'var(--shadow-elevated)',
            }}
          >
            <h4 className="mb-2" style={{ color: 'var(--color-neutral-60)', fontWeight: '600' }}>
              Elevated Card
            </h4>
            <p className="text-sm" style={{ color: 'var(--color-neutral-50)' }}>
              This card uses the elevated shadow style for depth.
            </p>
          </div>

          <div
            className="p-6 rounded-[var(--border-radius-14)] border"
            style={{
              backgroundColor: 'var(--color-neutral-10)',
              borderColor: 'var(--border-color)',
            }}
          >
            <h4 className="mb-2" style={{ color: 'var(--color-neutral-60)', fontWeight: '600' }}>
              Alternate Card
            </h4>
            <p className="text-sm" style={{ color: 'var(--color-neutral-50)' }}>
              This card uses neutral-10 background for variation.
            </p>
          </div>
        </div>
      </div>

      {/* Badges */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Badges</h3>
        <div className="flex flex-wrap gap-3">
          <span
            className="px-3 py-1 rounded-[var(--border-radius-6)] text-sm font-semibold"
            style={{
              backgroundColor: 'var(--color-purple-10)',
              color: 'var(--color-purple-60)',
            }}
          >
            Purple Badge
          </span>
          <span
            className="px-3 py-1 rounded-[var(--border-radius-6)] text-sm font-semibold"
            style={{
              backgroundColor: 'var(--color-green-10)',
              color: 'var(--color-green-50)',
            }}
          >
            Green Badge
          </span>
          <span
            className="px-3 py-1 rounded-[var(--border-radius-6)] text-sm font-semibold"
            style={{
              backgroundColor: 'var(--color-blue-10)',
              color: 'var(--color-blue-50)',
            }}
          >
            Blue Badge
          </span>
          <span
            className="px-3 py-1 rounded-[var(--border-radius-6)] text-sm font-semibold"
            style={{
              backgroundColor: 'var(--color-yellow-10)',
              color: 'var(--color-yellow-50)',
            }}
          >
            Yellow Badge
          </span>
          <span
            className="px-3 py-1 rounded-[var(--border-radius-6)] text-sm font-semibold"
            style={{
              backgroundColor: 'var(--color-red-10)',
              color: 'var(--color-red-50)',
            }}
          >
            Red Badge
          </span>
        </div>
      </div>

      {/* Alerts */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Alerts</h3>
        <div className="space-y-3 max-w-2xl">
          <div
            className="p-4 rounded-[var(--border-radius-10)] border"
            style={{
              backgroundColor: 'var(--color-green-10)',
              borderColor: 'var(--color-green-30)',
            }}
          >
            <div className="flex items-start gap-3">
              <div 
                className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'var(--color-green-50)' }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h5 className="font-semibold mb-1" style={{ color: 'var(--color-green-50)' }}>
                  Success
                </h5>
                <p className="text-sm" style={{ color: 'var(--color-green-50)' }}>
                  Your action was completed successfully.
                </p>
              </div>
            </div>
          </div>

          <div
            className="p-4 rounded-[var(--border-radius-10)] border"
            style={{
              backgroundColor: 'var(--color-blue-10)',
              borderColor: 'var(--color-blue-30)',
            }}
          >
            <div className="flex items-start gap-3">
              <div 
                className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'var(--color-blue-50)' }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M6 4V6.5M6 8.5H6.005M11 6C11 8.76142 8.76142 11 6 11C3.23858 11 1 8.76142 1 6C1 3.23858 3.23858 1 6 1C8.76142 1 11 3.23858 11 6Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h5 className="font-semibold mb-1" style={{ color: 'var(--color-blue-50)' }}>
                  Information
                </h5>
                <p className="text-sm" style={{ color: 'var(--color-blue-50)' }}>
                  Here's some helpful information for you.
                </p>
              </div>
            </div>
          </div>

          <div
            className="p-4 rounded-[var(--border-radius-10)] border"
            style={{
              backgroundColor: 'var(--color-yellow-10)',
              borderColor: 'var(--color-yellow-30)',
            }}
          >
            <div className="flex items-start gap-3">
              <div 
                className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'var(--color-yellow-50)' }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M6 4V6.5M6 8.5H6.005M1.5 10.5H10.5L6 2L1.5 10.5Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h5 className="font-semibold mb-1" style={{ color: 'var(--color-yellow-50)' }}>
                  Warning
                </h5>
                <p className="text-sm" style={{ color: 'var(--color-yellow-50)' }}>
                  Please review this important warning.
                </p>
              </div>
            </div>
          </div>

          <div
            className="p-4 rounded-[var(--border-radius-10)] border"
            style={{
              backgroundColor: 'var(--color-red-10)',
              borderColor: 'var(--color-red-30)',
            }}
          >
            <div className="flex items-start gap-3">
              <div 
                className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'var(--color-red-50)' }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M6 4V6.5M6 8.5H6.005M11 6C11 8.76142 8.76142 11 6 11C3.23858 11 1 8.76142 1 6C1 3.23858 3.23858 1 6 1C8.76142 1 11 3.23858 11 6Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h5 className="font-semibold mb-1" style={{ color: 'var(--color-red-50)' }}>
                  Error
                </h5>
                <p className="text-sm" style={{ color: 'var(--color-red-50)' }}>
                  An error occurred. Please try again.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
