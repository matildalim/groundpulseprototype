import { Bell, Settings, User } from 'lucide-react';
import logoMark from "../../../assets/761909bc691c8db7da21f3090fbb23f9cb776836.png";

export interface GlobalHeaderProps {
  activeTab?: 'households' | 'dashboard' | 'packages' | 'groundpulse';
  notificationCount?: number;
}

export function GlobalHeader({ activeTab = 'groundpulse', notificationCount = 3 }: GlobalHeaderProps) {
  return (
    <header
      style={{
        backgroundColor: 'white',
        borderBottom: '1px solid var(--border-color)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          gap: '40px',
          height: '64px',
        }}
      >
        {/* Left: Logo Mark + Wordmark Group */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexShrink: 0,
          }}
        >
          {/* ComLink+ Logo Mark */}
          <img
            src={logoMark}
            alt="ComLink+"
            style={{
              height: '30px',
              width: 'auto',
              display: 'block',
            }}
          />
          
          {/* Wordmark - Stacked */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
              lineHeight: '1.2',
            }}
          >
            <span style={{ 
              fontSize: '15px',
              fontWeight: '600',
              color: 'var(--color-neutral-60)',
            }}>
              ComLink+
            </span>
            <span style={{ 
              fontSize: '13px',
              fontWeight: '500',
              color: 'var(--color-primary)',
            }}>
              GatherSG
            </span>
          </div>
        </div>

        {/* Main Navigation Tabs */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '36px',
            flex: 1,
          }}
        >
          <a
            href="#"
            className="nav-item"
            data-active={activeTab === 'households'}
            style={{
              position: 'relative',
              fontSize: '15px',
              fontWeight: activeTab === 'households' ? '500' : '400',
              color: activeTab === 'households' ? 'var(--color-primary)' : 'var(--color-neutral-60)',
              textDecoration: 'none',
              paddingBottom: '20px',
              paddingTop: '20px',
              transition: 'color 0.2s ease',
            }}
          >
            Households
            {activeTab === 'households' && (
              <span
                style={{
                  position: 'absolute',
                  bottom: '-1px',
                  left: 0,
                  right: 0,
                  height: '3px',
                  backgroundColor: 'var(--color-primary)',
                  borderRadius: '2px 2px 0 0',
                }}
              />
            )}
          </a>
          <a
            href="#"
            className="nav-item"
            data-active={activeTab === 'dashboard'}
            style={{
              position: 'relative',
              fontSize: '15px',
              fontWeight: activeTab === 'dashboard' ? '500' : '400',
              color: activeTab === 'dashboard' ? 'var(--color-primary)' : 'var(--color-neutral-60)',
              textDecoration: 'none',
              paddingBottom: '20px',
              paddingTop: '20px',
              transition: 'color 0.2s ease',
            }}
          >
            Dashboard
            {activeTab === 'dashboard' && (
              <span
                style={{
                  position: 'absolute',
                  bottom: '-1px',
                  left: 0,
                  right: 0,
                  height: '3px',
                  backgroundColor: 'var(--color-primary)',
                  borderRadius: '2px 2px 0 0',
                }}
              />
            )}
          </a>
          <a
            href="#"
            className="nav-item"
            data-active={activeTab === 'packages'}
            style={{
              position: 'relative',
              fontSize: '15px',
              fontWeight: activeTab === 'packages' ? '500' : '400',
              color: activeTab === 'packages' ? 'var(--color-primary)' : 'var(--color-neutral-60)',
              textDecoration: 'none',
              paddingBottom: '20px',
              paddingTop: '20px',
              transition: 'color 0.2s ease',
              whiteSpace: 'nowrap',
            }}
          >
            ComLink+ Packages
            {activeTab === 'packages' && (
              <span
                style={{
                  position: 'absolute',
                  bottom: '-1px',
                  left: 0,
                  right: 0,
                  height: '3px',
                  backgroundColor: 'var(--color-primary)',
                  borderRadius: '2px 2px 0 0',
                }}
              />
            )}
          </a>
          <a
            href="#"
            className="nav-item"
            data-active={activeTab === 'groundpulse'}
            style={{
              position: 'relative',
              fontSize: '15px',
              fontWeight: activeTab === 'groundpulse' ? '500' : '400',
              color: activeTab === 'groundpulse' ? 'var(--color-primary)' : 'var(--color-neutral-60)',
              textDecoration: 'none',
              paddingBottom: '20px',
              paddingTop: '20px',
              transition: 'color 0.2s ease',
            }}
          >
            GroundPulse
            {activeTab === 'groundpulse' && (
              <span
                style={{
                  position: 'absolute',
                  bottom: '-1px',
                  left: 0,
                  right: 0,
                  height: '3px',
                  backgroundColor: 'var(--color-primary)',
                  borderRadius: '2px 2px 0 0',
                }}
              />
            )}
          </a>
        </nav>

        {/* Right: Icons + Avatar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            flexShrink: 0,
          }}
        >
          {/* Notifications Bell with Badge */}
          <button
            style={{
              position: 'relative',
              background: 'none',
              border: 'none',
              padding: '8px',
              cursor: 'pointer',
              color: 'var(--color-neutral-50)',
              borderRadius: '6px',
              transition: 'background-color 0.15s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-neutral-5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <Bell size={20} />
            {notificationCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: '18px',
                  height: '18px',
                  padding: '0 4px',
                  borderRadius: '9px',
                  backgroundColor: '#E53E3E',
                  color: 'white',
                  fontSize: '11px',
                  fontWeight: '600',
                  lineHeight: '1',
                }}
              >
                {notificationCount}
              </span>
            )}
          </button>

          {/* Settings Icon */}
          <button
            style={{
              background: 'none',
              border: 'none',
              padding: '8px',
              cursor: 'pointer',
              color: 'var(--color-neutral-50)',
              borderRadius: '6px',
              transition: 'background-color 0.15s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-neutral-5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <Settings size={20} />
          </button>

          {/* User Avatar */}
          <button
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-purple-20)',
              color: 'var(--color-primary)',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              fontWeight: '600',
              transition: 'background-color 0.15s ease',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-purple-30)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-purple-20)';
            }}
          >
            <User size={18} />
          </button>
        </div>
      </div>

      <style>{`
        header a.nav-item:hover {
          color: var(--color-primary) !important;
        }
        
        @media (max-width: 1024px) {
          header nav {
            gap: 24px !important;
          }
        }
        
        @media (max-width: 768px) {
          header > div {
            padding: 0 16px !important;
            gap: 24px !important;
          }
          header nav {
            gap: 20px !important;
          }
          header nav a {
            font-size: 14px !important;
          }
        }
        
        @media (max-width: 640px) {
          header nav {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}