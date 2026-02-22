import { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, ChevronRight, TrendingUp } from 'lucide-react';
import { GatherButton } from './GatherButton';
import { GatherCard } from './GatherCard';

interface Signal {
  id: string;
  title: string;
  snippet?: string;
  count: number;
  badge?: 'HQ note' | 'Acknowledged';
  category?: string;
  dateReported?: string;
  author?: {
    name: string;
    initials: string;
    designation?: string;
    region?: string;
  };
}

interface Prompt {
  id: string;
  initiative: string;
  title: string;
  description: string;
  estimatedTime: string;
}

interface PromptCardProps {
  prompt: Prompt;
  signals: Signal[];
  isExpanded: boolean;
  onToggleExpand: () => void;
  onRespond: () => void;
  onViewFullSignals: () => void;
  onViewResponseDetail: (signal: Signal) => void;
  signalSort: 'most-common' | 'latest';
  onSignalSortChange: (sort: 'most-common' | 'latest') => void;
  onSignalReaction: (signalId: string, reaction: 'agree' | 'disagree') => void;
  signalReactions: Record<string, 'agree' | 'disagree' | null>;
}

export function PromptCard({
  prompt,
  signals,
  isExpanded,
  onToggleExpand,
  onRespond,
  onViewFullSignals,
  onViewResponseDetail,
  signalSort,
  onSignalSortChange,
  onSignalReaction,
  signalReactions,
}: PromptCardProps) {
  // Mobile breakpoint detection
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 480px)');
    setIsMobile(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Sort signals
  const sortedSignals = [...signals].sort((a, b) => {
    if (signalSort === 'most-common') {
      return b.count - a.count;
    }
    return 0; // Latest (default order)
  });

  // Get top 2 signals for preview
  const previewSignals = sortedSignals.slice(0, 2);

  // Get most common signal for preview text
  const mostCommonSignal = sortedSignals[0];

  const hasSignals = signals.length > 0;

  return (
    <GatherCard>
      <div style={{ padding: isMobile ? '16px' : 'var(--spacing-24)' }}>
        {/* Top Row: Initiative Badge + Respond Button */}
        {isMobile ? (
          // MOBILE: 2-row layout
          <>
            <div style={{ marginBottom: '8px' }}>
              <span
                style={{
                  display: 'inline-block',
                  padding: '5px 12px',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '600',
                  backgroundColor: 'var(--color-purple-10)',
                  color: 'var(--color-primary)',
                }}
              >
                {prompt.initiative}
              </span>
            </div>
            <div style={{ marginBottom: '8px' }}>
              <GatherButton
                variant="primary"
                size="middle"
                onClick={onRespond}
                style={{
                  width: '100%',
                  height: '40px',
                  whiteSpace: 'nowrap'
                }}
              >
                + Add a response
              </GatherButton>
            </div>
          </>
        ) : (
          // DESKTOP: side-by-side layout
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '12px',
              marginBottom: '8px',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                padding: '5px 12px',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '600',
                backgroundColor: 'var(--color-purple-10)',
                color: 'var(--color-primary)',
              }}
            >
              {prompt.initiative}
            </span>

            <GatherButton 
              variant="primary" 
              size="middle" 
              onClick={onRespond}
              style={{
                height: '40px',
                padding: '0 18px',
              }}
            >
              + Add a response
            </GatherButton>
          </div>
        )}

        {/* Middle Content: Title + Description */}
        <div style={{ marginBottom: 'var(--spacing-16)' }}>
          <h3
            style={{
              fontSize: '18px',
              fontWeight: '600',
              color: 'var(--color-neutral-60)',
              margin: '0 0 8px 0',
            }}
          >
            {prompt.title}
          </h3>
          <p
            style={{
              fontSize: '14px',
              color: 'var(--color-neutral-50)',
              margin: 0,
              lineHeight: '1.6',
            }}
          >
            {prompt.description}
          </p>
        </div>

        {/* Accordion Trigger Row */}
        {isMobile ? (
          // MOBILE: 2-line block layout
          <button
            onClick={() => {
              if (!hasSignals) return;
              // Always toggle expand/collapse on mobile
              onToggleExpand();
            }}
            disabled={!hasSignals}
            style={{
              width: '100%',
              minHeight: '56px',
              padding: '12px',
              borderRadius: '12px',
              backgroundColor: hasSignals
                ? (isExpanded ? 'var(--color-purple-20)' : 'var(--color-purple-10)')
                : 'var(--color-neutral-5)',
              border: 'none',
              cursor: hasSignals ? 'pointer' : 'not-allowed',
              transition: 'background-color 0.15s ease',
              opacity: hasSignals ? 1 : 0.6,
              textAlign: 'left',
            }}
            onMouseEnter={(e) => {
              if (hasSignals && !isExpanded) {
                e.currentTarget.style.backgroundColor = 'var(--color-purple-20)';
              }
            }}
            onMouseLeave={(e) => {
              if (hasSignals && !isExpanded) {
                e.currentTarget.style.backgroundColor = 'var(--color-purple-10)';
              }
            }}
          >
            {/* Top Line: Icon + Label + Badge | Chevron */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              marginBottom: hasSignals && mostCommonSignal ? '6px' : '0'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <TrendingUp size={16} style={{ color: hasSignals ? 'var(--color-primary)' : 'var(--color-neutral-40)' }} />
                <span
                  style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: hasSignals ? 'var(--color-primary)' : 'var(--color-neutral-40)',
                  }}
                >
                  Other responses
                </span>
                {hasSignals && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minWidth: '24px',
                      height: '20px',
                      padding: '0 6px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--color-primary)',
                      color: 'white',
                      fontSize: '12px',
                      fontWeight: '600',
                    }}
                  >
                    {signals.length}
                  </span>
                )}
              </div>
              {hasSignals ? (
                isExpanded ? (
                  <ChevronUp size={18} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                ) : (
                  <ChevronDown size={18} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                )
              ) : null}
            </div>
            
            {/* Bottom Line: Most common preview (1-line truncated) */}
            {hasSignals && mostCommonSignal && (
              <div
                style={{
                  fontSize: '12px',
                  color: 'var(--color-neutral-50)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                Most common: {mostCommonSignal.title}
              </div>
            )}
            
            {!hasSignals && (
              <span
                style={{
                  fontSize: '13px',
                  color: 'var(--color-neutral-40)',
                }}
              >
                No responses yet
              </span>
            )}
          </button>
        ) : (
          // DESKTOP: horizontal layout
          <button
            onClick={() => {
              if (!hasSignals) return;
              // Always toggle expand/collapse - consistent with mobile behavior
              onToggleExpand();
            }}
            disabled={!hasSignals}
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: '12px',
              backgroundColor: hasSignals
                ? (isExpanded ? 'var(--color-purple-20)' : 'var(--color-purple-10)')
                : 'var(--color-neutral-5)',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: hasSignals ? 'pointer' : 'not-allowed',
              transition: 'background-color 0.15s ease',
              opacity: hasSignals ? 1 : 0.6,
            }}
            onMouseEnter={(e) => {
              if (hasSignals) {
                e.currentTarget.style.backgroundColor = 'var(--color-purple-20)';
              }
            }}
            onMouseLeave={(e) => {
              if (hasSignals) {
                e.currentTarget.style.backgroundColor = isExpanded 
                  ? 'var(--color-purple-20)' 
                  : 'var(--color-purple-10)';
              }
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <TrendingUp size={16} style={{ color: hasSignals ? 'var(--color-primary)' : 'var(--color-neutral-40)' }} />
              <span
                style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: hasSignals ? 'var(--color-primary)' : 'var(--color-neutral-40)',
                }}
              >
                Other responses
              </span>
              {hasSignals && (
                <>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minWidth: '24px',
                      height: '20px',
                      padding: '0 6px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--color-primary)',
                      color: 'white',
                      fontSize: '12px',
                      fontWeight: '600',
                    }}
                  >
                    {signals.length}
                  </span>
                  {mostCommonSignal && (
                    <span
                      style={{
                        fontSize: '13px',
                        color: 'var(--color-neutral-50)',
                        marginLeft: '4px',
                      }}
                    >
                      Most common: {mostCommonSignal.title.length > 50
                        ? mostCommonSignal.title.substring(0, 50) + '...'
                        : mostCommonSignal.title}
                    </span>
                  )}
                </>
              )}
              {!hasSignals && (
                <span
                  style={{
                    fontSize: '13px',
                    color: 'var(--color-neutral-40)',
                  }}
                >
                  No responses yet
                </span>
              )}
            </div>
            {hasSignals && (
              isExpanded ? (
                <ChevronUp size={18} style={{ color: 'var(--color-primary)' }} />
              ) : (
                <ChevronDown size={18} style={{ color: 'var(--color-primary)' }} />
              )
            )}
          </button>
        )}

        {/* Accordion Expanded Content */}
        {isExpanded && hasSignals && (
          <div
            style={{
              marginTop: 'var(--spacing-16)',
              padding: 'var(--spacing-16)',
              borderRadius: '12px',
              backgroundColor: 'var(--color-neutral-5)',
            }}
          >
            {/* Signal Preview List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {previewSignals.map((signal, index) => (
                <div key={signal.id}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewResponseDetail(signal);
                    }}
                    style={{
                      width: '100%',
                      padding: '12px',
                      backgroundColor: 'white',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.15s ease',
                      position: 'relative',
                      display: 'flex',
                      gap: '10px',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--color-purple-5)';
                      e.currentTarget.style.borderColor = 'var(--color-primary)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'white';
                      e.currentTarget.style.borderColor = 'var(--border-color)';
                    }}
                  >
                    {isMobile ? (
                      // MOBILE: Stacked layout with avatar
                      <>
                        {/* Avatar */}
                        <div
                          style={{
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--color-purple-20)',
                            color: 'var(--color-primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '12px',
                            fontWeight: '600',
                            flexShrink: 0,
                          }}
                        >
                          {signal.author?.initials || 'FC'}
                        </div>

                        {/* Content */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          {/* Chips Row */}
                          {(signal.category || signal.badge) && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px', flexWrap: 'wrap' }}>
                              {signal.category && (
                                <span
                                  style={{
                                    display: 'inline-block',
                                    padding: '3px 10px',
                                    borderRadius: '4px',
                                    fontSize: '12px',
                                    fontWeight: '600',
                                    backgroundColor: 'var(--color-purple-10)',
                                    color: 'var(--color-primary)',
                                  }}
                                >
                                  {signal.category}
                                </span>
                              )}
                              {signal.badge && (
                                <span
                                  style={{
                                    display: 'inline-block',
                                    padding: '3px 10px',
                                    borderRadius: '4px',
                                    fontSize: '12px',
                                    fontWeight: '600',
                                    backgroundColor: signal.badge === 'HQ note'
                                      ? 'var(--color-blue-10)'
                                      : 'var(--color-green-10)',
                                    color: signal.badge === 'HQ note'
                                      ? 'var(--color-blue-50)'
                                      : 'var(--color-green-50)',
                                    border: `1px solid ${signal.badge === 'HQ note'
                                      ? 'var(--color-blue-20)'
                                      : 'var(--color-green-20)'}`,
                                  }}
                                >
                                  {signal.badge}
                                </span>
                              )}
                            </div>
                          )}

                          {/* Signal Title - max 2 lines */}
                          <h4
                            style={{
                              fontSize: '14px',
                              fontWeight: '600',
                              color: 'var(--color-neutral-60)',
                              margin: '0 0 6px 0',
                              lineHeight: '1.4',
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {signal.title}
                          </h4>

                          {/* Meta Row */}
                          <div
                            style={{
                              fontSize: '12px',
                              color: 'var(--color-neutral-40)',
                              marginBottom: '0',
                            }}
                          >
                            Submitted recently
                          </div>
                        </div>
                      </>
                    ) : (
                      // DESKTOP: Simplified clickable layout with avatar and chevron
                      <>
                        {/* Avatar */}
                        <div
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--color-purple-20)',
                            color: 'var(--color-primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '13px',
                            fontWeight: '600',
                            flexShrink: 0,
                          }}
                        >
                          {signal.author?.initials || 'FC'}
                        </div>

                        {/* Content */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          {/* Top Row: Category + Status + Chevron */}
                          <div
                            style={{
                              display: 'flex',
                            alignItems: 'flex-start',
                            justifyContent: 'space-between',
                            marginBottom: '8px',
                            gap: '8px',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                            {signal.category && (
                              <span
                                style={{
                                  display: 'inline-block',
                                  padding: '3px 10px',
                                  borderRadius: '4px',
                                  fontSize: '12px',
                                  fontWeight: '600',
                                  backgroundColor: 'var(--color-purple-10)',
                                  color: 'var(--color-primary)',
                                }}
                              >
                                {signal.category}
                              </span>
                            )}
                            {signal.badge && (
                              <span
                                style={{
                                  display: 'inline-block',
                                  padding: '3px 10px',
                                  borderRadius: '4px',
                                  fontSize: '12px',
                                  fontWeight: '600',
                                  backgroundColor: signal.badge === 'HQ note'
                                    ? 'var(--color-blue-10)'
                                    : 'var(--color-green-10)',
                                  color: signal.badge === 'HQ note'
                                    ? 'var(--color-blue-50)'
                                    : 'var(--color-green-50)',
                                  border: `1px solid ${signal.badge === 'HQ note'
                                    ? 'var(--color-blue-20)'
                                    : 'var(--color-green-20)'}`,
                                }}
                              >
                                {signal.badge}
                              </span>
                            )}
                          </div>

                          {/* Chevron Icon */}
                          <ChevronRight 
                            size={16} 
                            style={{ 
                              color: 'var(--color-neutral-40)',
                              flexShrink: 0,
                              marginTop: '2px'
                            }} 
                          />
                        </div>

                        {/* Signal Title */}
                        <h4
                          style={{
                            fontSize: '14px',
                            fontWeight: '600',
                            color: 'var(--color-neutral-60)',
                            margin: '0 0 6px 0',
                            lineHeight: '1.4',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {signal.title}
                        </h4>

                          {/* Meta Row */}
                          <div
                            style={{
                              fontSize: '12px',
                              color: 'var(--color-neutral-40)',
                            }}
                          >
                            Submitted recently
                          </div>
                        </div>
                      </>
                    )}
                  </button>

                  {/* Divider (only between items) */}
                  {index < previewSignals.length - 1 && (
                    <div
                      style={{
                        height: '1px',
                        backgroundColor: 'var(--border-color)',
                        margin: '12px 0',
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </GatherCard>
  );
}