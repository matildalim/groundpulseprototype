import { ColorSwatch } from './ColorSwatch';

export function ColorsSection() {
  return (
    <section className="space-y-8">
      <div>
        <h2 className="mb-2" style={{ color: 'var(--color-neutral-60)' }}>Colors</h2>
        <p className="text-sm" style={{ color: 'var(--color-neutral-50)' }}>
          The GatherSG color palette provides semantic colors for various use cases
        </p>
      </div>

      {/* Primary */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Primary</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          <ColorSwatch name="primary" hex="#75489F" />
        </div>
      </div>

      {/* Neutral */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Neutral</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          <ColorSwatch name="neutral-5" hex="#F9F9F9" />
          <ColorSwatch name="neutral-10" hex="#F7F7F7" />
          <ColorSwatch name="neutral-20" hex="#F3F3F3" />
          <ColorSwatch name="neutral-25" hex="#EEEFF0" />
          <ColorSwatch name="neutral-30" hex="#E2E2E2" />
          <ColorSwatch name="neutral-40" hex="#9B9B9B" />
          <ColorSwatch name="neutral-50" hex="#666666" />
          <ColorSwatch name="neutral-60" hex="#333333" />
        </div>
      </div>

      {/* Green */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Green</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          <ColorSwatch name="green-10" hex="#E8F8F0" />
          <ColorSwatch name="green-20" hex="#BBE8C2" />
          <ColorSwatch name="green-30" hex="#7FC39B" />
          <ColorSwatch name="green-40" hex="#488173" />
          <ColorSwatch name="green-50" hex="#216858" />
        </div>
      </div>

      {/* Purple */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Purple</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          <ColorSwatch name="purple-10" hex="#F7F2FD" />
          <ColorSwatch name="purple-20" hex="#E6D9F2" />
          <ColorSwatch name="purple-30" hex="#C5ABDE" />
          <ColorSwatch name="purple-40" hex="#9062BC" />
          <ColorSwatch name="purple-50" hex="#75489F" />
          <ColorSwatch name="purple-60" hex="#4C1E78" />
        </div>
      </div>

      {/* Blue */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Blue</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          <ColorSwatch name="blue-10" hex="#F0F4FF" />
          <ColorSwatch name="blue-20" hex="#C8DFFF" />
          <ColorSwatch name="blue-30" hex="#8BB7F4" />
          <ColorSwatch name="blue-40" hex="#3374DB" />
          <ColorSwatch name="blue-50" hex="#135BB4" />
        </div>
      </div>

      {/* Yellow */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Yellow</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          <ColorSwatch name="yellow-10" hex="#FFF4D1" />
          <ColorSwatch name="yellow-20" hex="#FFC405" />
          <ColorSwatch name="yellow-30" hex="#FF961F" />
          <ColorSwatch name="yellow-40" hex="#C75306" />
          <ColorSwatch name="yellow-50" hex="#8B4D1D" />
        </div>
      </div>

      {/* Red */}
      <div>
        <h3 className="mb-4" style={{ color: 'var(--color-neutral-60)' }}>Red</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          <ColorSwatch name="red-10" hex="#FFF0F3" />
          <ColorSwatch name="red-20" hex="#FFD3DC" />
          <ColorSwatch name="red-30" hex="#FF97A5" />
          <ColorSwatch name="red-40" hex="#E22C3B" />
          <ColorSwatch name="red-50" hex="#BD0010" />
        </div>
      </div>
    </section>
  );
}
