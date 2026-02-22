import { ReactNode, useState, useEffect } from 'react';
import { PageHeader, PageHeaderProps } from './PageHeader';
import { SecondaryTabs, SecondaryTabsProps } from './SecondaryTabs';
import { SearchInput } from './SearchInput';
import { FilterChips, FilterChipsProps } from './FilterChips';
import { OverflowMenu } from './OverflowMenu';
import { Search, SlidersHorizontal, X, ChevronUp, ChevronDown } from 'lucide-react';
import { GatherButton } from './GatherButton';

export interface ComLinkPageTemplateProps {
  /** Page header configuration */
  header: PageHeaderProps;
  
  /** Secondary tabs configuration (optional) */
  tabs?: SecondaryTabsProps;
  
  /** Search configuration (optional) */
  search?: {
    placeholder?: string;
    value?: string;
    onChange?: (value: string) => void;
  };
  
  /** Filter chips configuration (optional) */
  filters?: FilterChipsProps;
  
  /** Main content area */
  children: ReactNode;
  
  /** Additional className for the container */
  className?: string;
}

export function ComLinkPageTemplate({
  header,
  tabs,
  search,
  filters,
  children,
  className = '',
}: ComLinkPageTemplateProps) {
  // Mobile breakpoint detection
  const [isMobile, setIsMobile] = useState(false);
  const [showRefinePanel, setShowRefinePanel] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 480px)');
    setIsMobile(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Determine which tabs to show on mobile vs desktop
  const mobileTabs = tabs ? tabs.tabs.slice(0, 2) : [];
  const overflowTabs = tabs && tabs.tabs.length > 2 ? tabs.tabs.slice(2) : [];
  const activeTabLabel = tabs?.tabs.find(t => t.key === tabs.activeKey)?.label;

  // Count active filters
  const activeFilterCount = 0; // TODO: Track active filters

  return (
    <div 
      className={className}
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--page-background)',
      }}
    >
      <div 
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: isMobile ? '0' : 'var(--spacing-32)',
        }}
      >
        <style>{`
          @media (max-width: 640px) {
            .page-container {
              padding: 0 !important;
            }
          }
          
          /* Mobile: Show overflow menu, hide 3rd+ tabs */
          @media (max-width: 767px) {
            .desktop-tabs {
              display: none !important;
            }
            .mobile-tabs-wrapper {
              display: flex !important;
            }
          }
          
          /* Desktop: Show all tabs, hide overflow menu */
          @media (min-width: 768px) {
            .desktop-tabs {
              display: flex !important;
            }
            .mobile-tabs-wrapper {
              display: none !important;
            }
          }

          /* Mobile: Hide desktop search/filters, show refine row */
          @media (max-width: 480px) {
            .desktop-search-filters {
              display: none !important;
            }
            .mobile-refine-row {
              display: flex !important;
            }
            .mobile-page-header {
              display: none !important;
            }
            .mobile-tabs-sticky {
              position: sticky !important;
              top: 64px !important;
              z-index: 50 !important;
              background: white !important;
            }
          }

          /* Desktop: Show desktop search/filters, hide refine row */
          @media (min-width: 481px) {
            .desktop-search-filters {
              display: block !important;
            }
            .mobile-refine-row {
              display: none !important;
            }
            .mobile-page-header {
              display: block !important;
            }
          }
        `}</style>

        <div className="page-container" style={{ padding: isMobile ? '0' : 'var(--spacing-32)' }}>
          {/* Page Header: Title Left, CTA Right - Hidden on mobile */}
          <div className="mobile-page-header">
            <PageHeader {...header} />
          </div>

          {/* Desktop Tabs - Show all tabs */}
          {tabs && (
            <div className="desktop-tabs">
              <SecondaryTabs {...tabs} className="secondary-tabs-container" />
            </div>
          )}

          {/* Mobile Tabs with Overflow Menu - Sticky */}
          {tabs && (
            <div 
              className="mobile-tabs-wrapper mobile-tabs-sticky" 
              style={{ 
                display: 'none',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '2px solid var(--border-color)',
                marginBottom: '0',
                padding: '0 16px',
              }}
            >
              {/* First 2 tabs */}
              <div style={{ display: 'flex', gap: 'var(--spacing-24)', flex: 1 }}>
                <SecondaryTabs 
                  tabs={mobileTabs}
                  activeKey={tabs.activeKey}
                  onChange={tabs.onChange}
                  className="secondary-tabs-container"
                />
              </div>
              
              {/* Overflow menu for remaining tabs */}
              {overflowTabs.length > 0 && (
                <div style={{ marginBottom: '-2px', paddingBottom: '12px' }}>
                  <OverflowMenu
                    items={overflowTabs.map(tab => ({
                      key: tab.key,
                      label: tab.count !== undefined ? `${tab.label} (${tab.count})` : tab.label,
                      onClick: () => tabs.onChange(tab.key),
                      isActive: tab.key === tabs.activeKey,
                    }))}
                  />
                </div>
              )}
            </div>
          )}

          {/* Active overflow tab indicator (mobile only) */}
          {tabs && overflowTabs.some(t => t.key === tabs.activeKey) && (
            <div 
              className="mobile-tabs-wrapper"
              style={{
                display: 'none',
                marginBottom: 'var(--spacing-16)',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  backgroundColor: 'var(--color-purple-10)',
                  color: 'var(--color-primary)',
                  fontSize: '13px',
                  fontWeight: '500',
                }}
              >
                Viewing: {activeTabLabel}
              </span>
            </div>
          )}

          {/* Search Bar and Filters - Desktop Only */}
          <div className="desktop-search-filters">
            {/* Search Bar */}
            {search && (
              <div style={{ marginBottom: 'var(--spacing-16)' }}>
                <SearchInput
                  value={search.value}
                  onChange={(e) => search.onChange?.(e.target.value)}
                  placeholder={search.placeholder || 'Search...'}
                  fullWidth
                />
              </div>
            )}

            {/* Filter Chips */}
            {filters && (
              <FilterChips {...filters} />
            )}
          </div>

          {/* Refine Row - Mobile Only */}
          <div 
            className="mobile-refine-row" 
            style={{ 
              display: 'none',
              flexDirection: 'column',
            }}
          >
            {/* Compact Refine Trigger Button */}
            <button
              onClick={() => setShowRefinePanel(!showRefinePanel)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                padding: '12px 16px',
                backgroundColor: 'white',
                border: 'none',
                borderBottom: '1px solid var(--border-color)',
                cursor: 'pointer',
                transition: 'background-color 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-neutral-5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Search size={18} style={{ color: 'var(--color-neutral-50)' }} />
                <span
                  style={{
                    fontSize: '14px',
                    fontWeight: '500',
                    color: 'var(--color-neutral-60)',
                  }}
                >
                  Search & filters
                </span>
                {activeFilterCount > 0 && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minWidth: '20px',
                      height: '20px',
                      padding: '0 6px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--color-primary)',
                      color: 'white',
                      fontSize: '12px',
                      fontWeight: '600',
                    }}
                  >
                    {activeFilterCount}
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {activeFilterCount > 0 && (
                  <span
                    style={{
                      fontSize: '13px',
                      color: 'var(--color-primary)',
                      fontWeight: '500',
                    }}
                  >
                    Clear
                  </span>
                )}
                {showRefinePanel ? (
                  <ChevronUp size={18} style={{ color: 'var(--color-neutral-50)' }} />
                ) : (
                  <ChevronDown size={18} style={{ color: 'var(--color-neutral-50)' }} />
                )}
              </div>
            </button>

            {/* Expandable Refine Panel */}
            {showRefinePanel && (
              <div
                style={{
                  padding: '16px',
                  backgroundColor: 'white',
                  borderBottom: '1px solid var(--border-color)',
                }}
              >
                {/* Search Input */}
                {search && (
                  <div style={{ marginBottom: 'var(--spacing-16)' }}>
                    <SearchInput
                      value={search.value}
                      onChange={(e) => search.onChange?.(e.target.value)}
                      placeholder={search.placeholder || 'Search...'}
                      fullWidth
                    />
                  </div>
                )}

                {/* Filter Chips */}
                {filters && (
                  <FilterChips {...filters} />
                )}
              </div>
            )}
          </div>

          {/* Main Content Area */}
          <div style={{ padding: isMobile ? '16px' : '0' }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}