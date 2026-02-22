import { useState } from 'react';
import { ChevronDown, ChevronUp, X, Calendar, MessageCircle, MoreVertical, ThumbsUp, ThumbsDown, TrendingUp, Check, ChevronRight, ChevronLeft } from 'lucide-react';
import { GlobalHeader } from './components/gather/GlobalHeader';
import { ComLinkPageTemplate } from './components/gather/ComLinkPageTemplate';
import { GatherButton } from './components/gather/GatherButton';
import { GatherCard } from './components/gather/GatherCard';
import { PromptCard } from './components/gather/PromptCard';

interface Prompt {
  id: string;
  initiative: string;
  title: string;
  description: string;
  estimatedTime: string;
  guidingQuestions: string[];
}

interface Signal {
  id: string;
  title: string;
  snippet?: string;
  count: number;
  badge?: 'HQ note' | 'Acknowledged';
  category?: string;
  dateReported?: string;
  submittedDate?: string;
  responses?: {
    question1?: string;
    question2?: string;
    question3?: string;
  };
  hqNote?: string;
  agreeCount?: number;
  disagreeCount?: number;
  author?: {
    name: string;
    initials: string;
    designation?: string;
    region?: string;
  };
}

const signalsByPrompt: Record<string, Signal[]> = {
  'clpp': [
    {
      id: 'sig-1',
      title: 'Screening form fields unclear for complex family situations',
      snippet: 'Multiple FCs report difficulty documenting multi-generational households with unclear family structures.',
      count: 18,
      badge: 'HQ note',
      category: 'Process',
      submittedDate: '15 Feb 2026',
      responses: {
        question1: 'The new digital form is much faster than the old paper-based system. I can complete most straightforward cases in under 15 minutes now.',
        question2: 'The main issue is with complex family situations. When there are multi-generational households or unclear custody arrangements, the form fields don\'t capture the nuance well. I often have to use the "notes" section extensively.',
        question3: 'Overall it\'s an improvement in speed, but the old paper form had more flexibility for documenting complex cases. Maybe we need conditional fields that expand based on family structure?',
      },
      hqNote: 'We\'re working with the vendor to add conditional logic for complex household structures. Expected release: End of March 2026.',
      agreeCount: 12,
      disagreeCount: 3,
      author: {
        name: 'Jia Ling Tan',
        initials: 'JL',
        designation: 'Family Coach',
        region: 'Central Region',
      },
    },
    {
      id: 'sig-2',
      title: 'System lag during peak hours affects screening completion',
      snippet: 'Slow response times between 2-4pm making it hard to complete screenings in one session.',
      count: 12,
      badge: 'Acknowledged',
      category: 'Technical',
      submittedDate: '12 Feb 2026',
      responses: {
        question1: 'The screening questions are comprehensive and cover all the key areas we need to assess.',
        question2: 'Between 2-4pm, the system becomes very slow. Form submissions time out, and I lose data. This is frustrating when clients are waiting.',
        question3: 'The old system was slower overall, but at least it was consistently slow. This unpredictable lag is harder to manage.',
      },
      agreeCount: 9,
      disagreeCount: 1,
      author: {
        name: 'Marcus Wong',
        initials: 'MW',
        designation: 'Family Coach',
        region: 'North Region',
      },
    },
    {
      id: 'sig-3',
      title: 'Need clearer guidance on borderline eligibility cases',
      count: 9,
      category: 'Process',
      submittedDate: '10 Feb 2026',
      author: {
        name: 'Sarah Lim',
        initials: 'SL',
        designation: 'Family Coach',
        region: 'East Region',
      },
    },
    {
      id: 'sig-4',
      title: 'Pre-placement visits scheduled too soon after screening',
      snippet: 'Not enough time to review client history before first home visit.',
      count: 7,
      category: 'Workflow',
      submittedDate: '8 Feb 2026',
      author: {
        name: 'Raj Kumar',
        initials: 'RK',
        designation: 'Family Coach',
        region: 'West Region',
      },
    },
  ],
  'auto-emplacement': [
    {
      id: 'sig-5',
      title: 'Transport accessibility not factored into recommendations',
      snippet: 'System suggests services that require 2+ bus transfers for elderly clients.',
      count: 24,
      badge: 'Acknowledged',
      category: 'Algorithm',
    },
    {
      id: 'sig-6',
      title: 'Language support services not prioritized correctly',
      count: 15,
      category: 'Matching',
    },
    {
      id: 'sig-7',
      title: 'Override reasons should save for future reference',
      snippet: 'When we override suggestions, would be helpful to track patterns over time.',
      count: 11,
      badge: 'HQ note',
      category: 'Feature',
    },
  ],
  'shi-trial': [
    {
      id: 'sig-8',
      title: 'Health partner response times vary significantly',
      snippet: 'Some polyclinics respond within 2 days, others take 2+ weeks for same request type.',
      count: 16,
      badge: 'Acknowledged',
      category: 'Partnership',
    },
    {
      id: 'sig-9',
      title: 'Unclear which health data we can access vs request',
      count: 13,
      category: 'Process',
    },
    {
      id: 'sig-10',
      title: 'Clients benefit from joint visits with health coordinators',
      snippet: 'When we can arrange joint home visits, clients understand integrated support better.',
      count: 10,
      category: 'Impact',
    },
  ],
};

const prompts: Prompt[] = [
  {
    id: 'clpp',
    initiative: 'CLPP',
    title: 'Community Link+ Pre-Placement (CLPP) Process',
    description: 'How is the new referral screening workflow working for you in the field?',
    estimatedTime: '5-10 min',
    guidingQuestions: [
      'What\'s working well with the new screening process?',
      'Any challenges or bottlenecks you\'ve noticed?',
      'How does it compare to the previous workflow?',
    ],
  },
  {
    id: 'auto-emplacement',
    initiative: 'Auto-Emplacement',
    title: 'Automated Client Placement System',
    description: 'Share your experience with the auto-matching of clients to appropriate support services.',
    estimatedTime: '5-10 min',
    guidingQuestions: [
      'Are the automated matches accurate for your cases?',
      'Have you had to override suggestions? Why?',
      'What would make the system more useful?',
    ],
  },
  {
    id: 'shi-trial',
    initiative: 'SHI Trial',
    title: 'Social Health Integration Trial',
    description: 'How is the coordination between healthcare and social services working in practice?',
    estimatedTime: '5-10 min',
    guidingQuestions: [
      'How smooth is information sharing with health partners?',
      'Are clients benefiting from integrated support?',
      'What could improve cross-sector collaboration?',
    ],
  },
];

interface FeedbackItem {
  id: string;
  initiative: string;
  submittedDate: string;
  status: 'Received' | 'Triaged' | 'Investigating' | 'Actioned' | 'Closed';
  summary: string;
}

const myFeedback: FeedbackItem[] = [
  {
    id: '1',
    initiative: 'CLPP',
    submittedDate: '15 Feb 2026',
    status: 'Investigating',
    summary: 'Screening workflow takes longer than expected due to system lag',
  },
  {
    id: '2',
    initiative: 'Auto-Emplacement',
    submittedDate: '10 Feb 2026',
    status: 'Actioned',
    summary: 'Auto-matching needs better consideration of transport accessibility',
  },
  {
    id: '3',
    initiative: 'KidSTART',
    submittedDate: '5 Feb 2026',
    status: 'Closed',
    summary: 'Request for mobile-friendly parent engagement tools',
  },
];

interface ChangeItem {
  id: string;
  title: string;
  effectiveDate: string;
  description: string;
  basedOnFeedback: boolean;
}

const changes: ChangeItem[] = [
  {
    id: '1',
    title: 'Extended CLPP Screening Window',
    effectiveDate: '1 Mar 2026',
    description: 'Screening period extended from 3 to 5 working days to allow more thorough assessment.',
    basedOnFeedback: true,
  },
  {
    id: '2',
    title: 'Auto-Emplacement Transport Filter',
    effectiveDate: '15 Feb 2026',
    description: 'New filter added to prioritize service locations within 30-min travel time for clients.',
    basedOnFeedback: true,
  },
  {
    id: '3',
    title: 'Quarterly SHI Coordination Meetings',
    effectiveDate: '1 Feb 2026',
    description: 'Regular touchpoints established between FCs and healthcare coordinators.',
    basedOnFeedback: true,
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('prompts');
  const [searchValue, setSearchValue] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [signalsDrawerOpen, setSignalsDrawerOpen] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [selectedPromptForSignals, setSelectedPromptForSignals] = useState<Prompt | null>(null);
  const [selectedResponse, setSelectedResponse] = useState<Signal | null>(null);
  const [responsesViewMode, setResponsesViewMode] = useState<'list' | 'detail'>('list');
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedQuality, setSelectedQuality] = useState<string | null>(null);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [signalSort, setSignalSort] = useState<'most-common' | 'latest'>('most-common');
  const [signalReactions, setSignalReactions] = useState<Record<string, 'agree' | 'disagree' | null>>({});
  const [expandedPromptId, setExpandedPromptId] = useState<string | null>('clpp');

  // Progressive feedback form state
  const [currentSection, setCurrentSection] = useState(1);
  const [section1Text, setSection1Text] = useState('');
  const [section2Text, setSection2Text] = useState('');
  const [section3Text, setSection3Text] = useState('');

  const handleRespond = (prompt: Prompt) => {
    setSelectedPrompt(prompt);
    setDrawerOpen(true);
    setCurrentSection(1);
    setSection1Text('');
    setSection2Text('');
    setSection3Text('');
    setDetailsOpen(false);
    setSelectedQuality(null);
    setSelectedLocations([]);
  };

  const handleViewSignals = (prompt: Prompt) => {
    setSelectedPromptForSignals(prompt);
    setSignalsDrawerOpen(true);
    setResponsesViewMode('list');
    setSelectedResponse(null);
  };

  const handleViewResponseDetail = (prompt: Prompt, response: Signal) => {
    setSelectedPromptForSignals(prompt);
    setSelectedResponse(response);
    setResponsesViewMode('detail');
    setSignalsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setSelectedPrompt(null);
  };

  const handleCloseSignalsDrawer = () => {
    setSignalsDrawerOpen(false);
    setSelectedPromptForSignals(null);
    setSelectedResponse(null);
    setResponsesViewMode('list');
  };

  const handleOpenResponseDetail = (signal: Signal) => {
    setSelectedResponse(signal);
    setResponsesViewMode('detail');
  };

  const handleBackToList = () => {
    setSelectedResponse(null);
    setResponsesViewMode('list');
  };

  const handleSignalReaction = (signalId: string, reaction: 'agree' | 'disagree') => {
    setSignalReactions((prev) => ({
      ...prev,
      [signalId]: prev[signalId] === reaction ? null : reaction,
    }));
  };

  const handleSubmit = () => {
    alert('Feedback submitted!');
    handleCloseDrawer();
  };

  const handleSaveDraft = () => {
    alert('Draft saved!');
    handleCloseDrawer();
  };

  const addStarterTextSection1 = (text: string) => {
    setSection1Text((prev) => (prev ? `${prev} ${text}` : text));
  };

  const addStarterTextSection2 = (text: string) => {
    setSection2Text((prev) => (prev ? `${prev} ${text}` : text));
  };

  const addStarterTextSection3 = (text: string) => {
    setSection3Text((prev) => (prev ? `${prev} ${text}` : text));
  };

  const toggleLocation = (location: string) => {
    setSelectedLocations((prev) =>
      prev.includes(location) ? prev.filter((l) => l !== location) : [...prev, location]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Received':
        return { bg: 'var(--color-neutral-20)', text: 'var(--color-neutral-60)' };
      case 'Triaged':
        return { bg: 'var(--color-blue-20)', text: 'var(--color-blue-50)' };
      case 'Investigating':
        return { bg: 'var(--color-yellow-20)', text: 'var(--color-yellow-50)' };
      case 'Actioned':
        return { bg: 'var(--color-green-20)', text: 'var(--color-green-50)' };
      case 'Closed':
        return { bg: 'var(--color-neutral-30)', text: 'var(--color-neutral-60)' };
      default:
        return { bg: 'var(--color-neutral-20)', text: 'var(--color-neutral-60)' };
    }
  };

  const getCurrentSignals = (): Signal[] => {
    if (!selectedPromptForSignals) return [];
    const signals = signalsByPrompt[selectedPromptForSignals.id] || [];
    
    if (signalSort === 'most-common') {
      return [...signals].sort((a, b) => b.count - a.count);
    }
    return signals; // Latest (default order)
  };

  return (
    <div style={{ position: 'relative' }}>
      {/* Responsive CSS */}
      <style>{`
        /* Desktop: Show desktop button, hide mobile button */
        @media (min-width: 768px) {
          .desktop-button {
            display: block !important;
          }
          .mobile-button {
            display: none !important;
          }
          .desktop-feedback-layout {
            display: flex !important;
          }
          .mobile-feedback-layout {
            display: none !important;
          }
        }
        
        /* Mobile: Hide desktop button, show mobile button */
        @media (max-width: 767px) {
          .desktop-button {
            display: none !important;
          }
          .mobile-button {
            display: block !important;
          }
          .desktop-feedback-layout {
            display: none !important;
          }
          .mobile-feedback-layout {
            display: flex !important;
          }
        }
        
        /* Mobile drawer adjustments */
        @media (max-width: 640px) {
          .drawer-responsive {
            width: 100% !important;
            max-width: 100% !important;
          }
        }
        
        /* Hide scrollbar for tabs */
        .secondary-tabs-container::-webkit-scrollbar {
          display: none;
        }
        
        /* Support for WebKit line-clamp */
        @supports (-webkit-line-clamp: 3) {
          .mobile-feedback-layout p {
            display: -webkit-box !important;
          }
        }
      `}</style>

      {/* Global App Header */}
      <GlobalHeader activeTab="groundpulse" notificationCount={3} />

      <ComLinkPageTemplate
        header={{
          title: 'GroundPulse',
        }}
        tabs={{
          tabs: [
            { key: 'prompts', label: 'Prompts', count: 3 },
            { key: 'my-feedback', label: 'My Feedback', count: 8 },
            { key: 'what-changed', label: 'What Changed' },
          ],
          activeKey: activeTab,
          onChange: setActiveTab,
        }}
        search={{
          placeholder: 'Search feedback prompts...',
          value: searchValue,
          onChange: setSearchValue,
        }}
        filters={{
          chips: [
            { key: 'initiative', label: 'Initiative', onClick: () => {} },
            { key: 'time', label: 'Time Required', onClick: () => {} },
          ],
        }}
      >
        {/* Prompts Tab */}
        {activeTab === 'prompts' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-16)' }}>
            {prompts.map((prompt) => (
              <PromptCard
                key={prompt.id}
                prompt={prompt}
                signals={signalsByPrompt[prompt.id] || []}
                isExpanded={expandedPromptId === prompt.id}
                onToggleExpand={() => {
                  setExpandedPromptId(expandedPromptId === prompt.id ? null : prompt.id);
                }}
                onRespond={() => handleRespond(prompt)}
                onViewFullSignals={() => handleViewSignals(prompt)}
                onViewResponseDetail={(signal) => handleViewResponseDetail(prompt, signal)}
                signalSort={signalSort}
                onSignalSortChange={setSignalSort}
                onSignalReaction={handleSignalReaction}
                signalReactions={signalReactions}
              />
            ))}
          </div>
        )}

        {/* My Feedback Tab */}
        {activeTab === 'my-feedback' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-16)' }}>
            {myFeedback.map((item) => {
              const statusColors = getStatusColor(item.status);
              return (
                <GatherCard key={item.id}>
                  <div style={{ padding: 'var(--spacing-24)' }}>
                    {/* Desktop Layout */}
                    <div
                      className="desktop-feedback-layout"
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        gap: 'var(--spacing-16)',
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                          <span
                            style={{
                              display: 'inline-block',
                              padding: '4px 12px',
                              borderRadius: '4px',
                              fontSize: '12px',
                              fontWeight: '600',
                              backgroundColor: 'var(--color-purple-10)',
                              color: 'var(--color-primary)',
                            }}
                          >
                            {item.initiative}
                          </span>
                          <span
                            style={{
                              fontSize: '13px',
                              color: 'var(--color-neutral-40)',
                            }}
                          >
                            Submitted {item.submittedDate}
                          </span>
                        </div>
                        <p
                          style={{
                            fontSize: '14px',
                            color: 'var(--color-neutral-60)',
                            margin: 0,
                            lineHeight: '1.6',
                          }}
                        >
                          {item.summary}
                        </p>
                      </div>
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '6px 12px',
                          borderRadius: '20px',
                          fontSize: '13px',
                          fontWeight: '600',
                          backgroundColor: statusColors.bg,
                          color: statusColors.text,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.status}
                      </span>
                    </div>

                    {/* Mobile Layout - 3 Row Structure */}
                    <div
                      className="mobile-feedback-layout"
                      style={{
                        display: 'none',
                        flexDirection: 'column',
                        gap: '12px',
                      }}
                    >
                      {/* Row 1: Initiative Badge + Status Pill */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          gap: '8px',
                        }}
                      >
                        <span
                          style={{
                            display: 'inline-block',
                            padding: '4px 12px',
                            borderRadius: '4px',
                            fontSize: '12px',
                            fontWeight: '600',
                            backgroundColor: 'var(--color-purple-10)',
                            color: 'var(--color-primary)',
                            flexShrink: 0,
                          }}
                        >
                          {item.initiative}
                        </span>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            padding: '6px 12px',
                            borderRadius: '20px',
                            fontSize: '12px',
                            fontWeight: '600',
                            backgroundColor: statusColors.bg,
                            color: statusColors.text,
                            maxWidth: '120px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            flexShrink: 0,
                          }}
                        >
                          {item.status.replace('✅', '').replace('⏳', '').replace('👀', '').trim()}
                        </span>
                      </div>

                      {/* Row 2: Feedback Summary (2-3 lines with ellipsis) */}
                      <p
                        style={{
                          fontSize: '14px',
                          color: 'var(--color-neutral-60)',
                          margin: 0,
                          lineHeight: '1.5',
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.summary}
                      </p>

                      {/* Row 3: Submitted Date + View Link */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '12px',
                            color: 'var(--color-neutral-50)',
                          }}
                        >
                          Submitted {item.submittedDate}
                        </span>
                        <button
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--color-primary)',
                            fontSize: '13px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            padding: '4px 8px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                          }}
                          onClick={() => {/* View details */}}
                        >
                          View
                          <ChevronDown size={14} style={{ transform: 'rotate(-90deg)' }} />
                        </button>
                      </div>
                    </div>
                  </div>
                </GatherCard>
              );
            })}
          </div>
        )}

        {/* What Changed Tab */}
        {activeTab === 'what-changed' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-16)' }}>
            {changes.map((change) => (
              <GatherCard key={change.id}>
                <div style={{ padding: 'var(--spacing-24)' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-16)' }}>
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: 'var(--border-radius-6)',
                        backgroundColor: 'var(--color-green-10)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Calendar size={24} style={{ color: 'var(--color-green-50)' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        <span
                          style={{
                            fontSize: '13px',
                            fontWeight: '600',
                            color: 'var(--color-green-50)',
                          }}
                        >
                          Effective {change.effectiveDate}
                        </span>
                      </div>
                      <h3
                        style={{
                          fontSize: '18px',
                          fontWeight: '600',
                          color: 'var(--color-neutral-60)',
                          margin: '0 0 8px 0',
                        }}
                      >
                        {change.title}
                      </h3>
                      <p
                        style={{
                          fontSize: '14px',
                          color: 'var(--color-neutral-50)',
                          margin: '0 0 12px 0',
                          lineHeight: '1.6',
                        }}
                      >
                        {change.description}
                      </p>
                      {change.basedOnFeedback && (
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '4px 12px',
                            borderRadius: '20px',
                            backgroundColor: 'var(--color-purple-10)',
                            fontSize: '12px',
                            fontWeight: '500',
                            color: 'var(--color-primary)',
                          }}
                        >
                          <MessageCircle size={12} />
                          Based on feedback from FCs
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </GatherCard>
            ))}
          </div>
        )}
      </ComLinkPageTemplate>

      {/* Right Side Drawer */}
      {drawerOpen && selectedPrompt && (
        <>
          {/* Overlay */}
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              zIndex: 999,
            }}
            onClick={handleCloseDrawer}
          />

          {/* Drawer */}
          <div
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: '560px',
              backgroundColor: 'white',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '-4px 0 24px rgba(0, 0, 0, 0.15)',
            }}
            className="drawer-responsive"
          >
            {/* Drawer Header */}
            <div
              style={{
                padding: 'var(--spacing-24)',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ marginBottom: '8px' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '4px 12px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '600',
                      backgroundColor: 'var(--color-purple-10)',
                      color: 'var(--color-primary)',
                    }}
                  >
                    {selectedPrompt.initiative}
                  </span>
                </div>
                <h2
                  style={{
                    fontSize: '20px',
                    fontWeight: '600',
                    color: 'var(--color-neutral-60)',
                    margin: 0,
                  }}
                >
                  {selectedPrompt.title}
                </h2>
              </div>
              <button
                onClick={handleCloseDrawer}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px',
                  display: 'flex',
                  color: 'var(--color-neutral-40)',
                }}
              >
                <X size={24} />
              </button>
            </div>

            {/* Drawer Content - Scrollable */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: 'var(--spacing-24)',
              }}
            >
              {/* Section 1: On the ground */}
              <div
                style={{
                  backgroundColor: 'var(--color-neutral-5)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '16px 16px 12px 16px',
                  marginBottom: '20px',
                }}
              >
                {/* Section Header */}
                <div style={{ marginBottom: '12px' }}>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: '600',
                      color: 'var(--color-neutral-40)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}
                  >
                    1/3
                  </span>
                  <h3
                    style={{
                      fontSize: '15px',
                      fontWeight: '600',
                      color: 'var(--color-neutral-60)',
                      margin: '4px 0 0 0',
                    }}
                  >
                    {selectedPrompt.guidingQuestions[0]}
                  </h3>
                </div>

                {/* Context Chips */}
                <div style={{ marginBottom: '12px' }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '6px',
                    }}
                  >
                    {['On the ground…', 'One example…'].map((starter) => (
                      <button
                        key={starter}
                        onClick={() => addStarterTextSection1(starter)}
                        style={{
                          padding: '4px 10px',
                          borderRadius: '16px',
                          border: '1px solid var(--color-purple-20)',
                          backgroundColor: 'white',
                          color: 'var(--color-primary)',
                          fontSize: '12px',
                          fontWeight: '500',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'var(--color-purple-10)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'white';
                        }}
                      >
                        {starter}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Response Textbox */}
                <textarea
                  value={section1Text}
                  onChange={(e) => setSection1Text(e.target.value)}
                  placeholder="Share what you observed on the ground…"
                  style={{
                    width: '100%',
                    minHeight: '80px',
                    padding: '12px',
                    fontSize: '14px',
                    lineHeight: '1.6',
                    color: 'var(--color-neutral-60)',
                    backgroundColor: 'white',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--border-radius-6)',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-primary)';
                    e.currentTarget.style.boxShadow = '0 0 0 3px var(--color-purple-10)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>

              {/* Section 2: Challenges / bottlenecks */}
              <div
                style={{
                  backgroundColor: 'var(--color-neutral-5)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '16px 16px 12px 16px',
                  marginBottom: '20px',
                }}
              >
                {/* Section Header */}
                <div style={{ marginBottom: '12px' }}>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: '600',
                      color: 'var(--color-neutral-40)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}
                  >
                    2/3
                  </span>
                  <h3
                    style={{
                      fontSize: '15px',
                      fontWeight: '600',
                      color: 'var(--color-neutral-60)',
                      margin: '4px 0 0 0',
                    }}
                  >
                    {selectedPrompt.guidingQuestions[1]}
                  </h3>
                </div>

                {/* Context Chips */}
                <div style={{ marginBottom: '12px' }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '6px',
                    }}
                  >
                    {['Main challenge…', 'Bottleneck…'].map((starter) => (
                      <button
                        key={starter}
                        onClick={() => addStarterTextSection2(starter)}
                        style={{
                          padding: '4px 10px',
                          borderRadius: '16px',
                          border: '1px solid var(--color-purple-20)',
                          backgroundColor: 'white',
                          color: 'var(--color-primary)',
                          fontSize: '12px',
                          fontWeight: '500',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'var(--color-purple-10)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'white';
                        }}
                      >
                        {starter}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Response Textbox */}
                <textarea
                  value={section2Text}
                  onChange={(e) => setSection2Text(e.target.value)}
                  placeholder="Describe the challenge and when it happens…"
                  style={{
                    width: '100%',
                    minHeight: '80px',
                    padding: '12px',
                    fontSize: '14px',
                    lineHeight: '1.6',
                    color: 'var(--color-neutral-60)',
                    backgroundColor: 'white',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--border-radius-6)',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-primary)';
                    e.currentTarget.style.boxShadow = '0 0 0 3px var(--color-purple-10)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>

              {/* Section 3: Compared to before */}
              <div
                style={{
                  backgroundColor: 'var(--color-neutral-5)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '16px 16px 12px 16px',
                  marginBottom: '20px',
                }}
              >
                {/* Section Header */}
                <div style={{ marginBottom: '12px' }}>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: '600',
                      color: 'var(--color-neutral-40)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}
                  >
                    3/3
                  </span>
                  <h3
                    style={{
                      fontSize: '15px',
                      fontWeight: '600',
                      color: 'var(--color-neutral-60)',
                      margin: '4px 0 0 0',
                    }}
                  >
                    {selectedPrompt.guidingQuestions[2]}
                  </h3>
                </div>

                {/* Context Chips */}
                <div style={{ marginBottom: '12px' }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '6px',
                    }}
                  >
                    {['Compared to before…', 'What changed…'].map((starter) => (
                      <button
                        key={starter}
                        onClick={() => addStarterTextSection3(starter)}
                        style={{
                          padding: '4px 10px',
                          borderRadius: '16px',
                          border: '1px solid var(--color-purple-20)',
                          backgroundColor: 'white',
                          color: 'var(--color-primary)',
                          fontSize: '12px',
                          fontWeight: '500',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'var(--color-purple-10)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'white';
                        }}
                      >
                        {starter}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Response Textbox */}
                <textarea
                  value={section3Text}
                  onChange={(e) => setSection3Text(e.target.value)}
                  placeholder="What's different vs before and why it matters…"
                  style={{
                    width: '100%',
                    minHeight: '80px',
                    padding: '12px',
                    fontSize: '14px',
                    lineHeight: '1.6',
                    color: 'var(--color-neutral-60)',
                    backgroundColor: 'white',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--border-radius-6)',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-primary)';
                    e.currentTarget.style.boxShadow = '0 0 0 3px var(--color-purple-10)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>

              {/* Optional Details Accordion */}
              <div
                style={{
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--border-radius-6)',
                  overflow: 'hidden',
                }}
              >
                <button
                  onClick={() => setDetailsOpen(!detailsOpen)}
                  style={{
                    width: '100%',
                    padding: 'var(--spacing-16)',
                    backgroundColor: detailsOpen ? 'var(--color-neutral-5)' : 'white',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    transition: 'background-color 0.15s ease',
                  }}
                >
                  <span
                    style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: 'var(--color-neutral-60)',
                    }}
                  >
                    Add optional details
                  </span>
                  {detailsOpen ? (
                    <ChevronUp size={18} style={{ color: 'var(--color-neutral-40)' }} />
                  ) : (
                    <ChevronDown size={18} style={{ color: 'var(--color-neutral-40)' }} />
                  )}
                </button>

                {detailsOpen && (
                  <div
                    style={{
                      padding: 'var(--spacing-16)',
                      borderTop: '1px solid var(--border-color)',
                    }}
                  >
                    {/* Quality Assessment */}
                    <div style={{ marginBottom: 'var(--spacing-16)' }}>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '13px',
                          fontWeight: '600',
                          color: 'var(--color-neutral-60)',
                          marginBottom: '8px',
                        }}
                      >
                        Overall quality
                      </label>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {['Better', 'Same', 'Worse'].map((quality) => (
                          <button
                            key={quality}
                            onClick={() => setSelectedQuality(quality)}
                            style={{
                              flex: 1,
                              padding: '8px 12px',
                              borderRadius: 'var(--border-radius-6)',
                              border: `1px solid ${
                                selectedQuality === quality
                                  ? 'var(--color-primary)'
                                  : 'var(--border-color)'
                              }`,
                              backgroundColor:
                                selectedQuality === quality
                                  ? 'var(--color-purple-10)'
                                  : 'white',
                              color:
                                selectedQuality === quality
                                  ? 'var(--color-primary)'
                                  : 'var(--color-neutral-60)',
                              fontSize: '13px',
                              fontWeight: selectedQuality === quality ? '600' : '500',
                              cursor: 'pointer',
                              transition: 'all 0.15s ease',
                            }}
                          >
                            {quality}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Where it happens */}
                    <div style={{ marginBottom: 'var(--spacing-16)' }}>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '13px',
                          fontWeight: '600',
                          color: 'var(--color-neutral-60)',
                          marginBottom: '8px',
                        }}
                      >
                        Where it happens
                      </label>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '8px',
                        }}
                      >
                        {['Home visits', 'Office', 'Phone/virtual', 'Partner agencies'].map(
                          (location) => (
                            <button
                              key={location}
                              onClick={() => toggleLocation(location)}
                              style={{
                                padding: '6px 12px',
                                borderRadius: '20px',
                                border: `1px solid ${
                                  selectedLocations.includes(location)
                                    ? 'var(--color-primary)'
                                    : 'var(--color-purple-20)'
                                }`,
                                backgroundColor: selectedLocations.includes(location)
                                  ? 'var(--color-purple-20)'
                                  : 'var(--color-purple-10)',
                                color: 'var(--color-primary)',
                                fontSize: '13px',
                                fontWeight: '500',
                                cursor: 'pointer',
                                transition: 'all 0.15s ease',
                              }}
                            >
                              {location}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    {/* Impact */}
                    <div style={{ marginBottom: 'var(--spacing-16)' }}>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '13px',
                          fontWeight: '600',
                          color: 'var(--color-neutral-60)',
                          marginBottom: '8px',
                        }}
                      >
                        Impact on workload
                      </label>
                      <select
                        style={{
                          width: '100%',
                          padding: '8px 12px',
                          fontSize: '14px',
                          color: 'var(--color-neutral-60)',
                          backgroundColor: 'white',
                          border: '1px solid var(--border-color)',
                          borderRadius: 'var(--border-radius-6)',
                          outline: 'none',
                        }}
                      >
                        <option value="">Select...</option>
                        <option value="reduced">Significantly reduced</option>
                        <option value="slightly-reduced">Slightly reduced</option>
                        <option value="no-change">No change</option>
                        <option value="slightly-increased">Slightly increased</option>
                        <option value="increased">Significantly increased</option>
                      </select>
                    </div>

                    {/* Frequency */}
                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '13px',
                          fontWeight: '600',
                          color: 'var(--color-neutral-60)',
                          marginBottom: '8px',
                        }}
                      >
                        How often does this happen?
                      </label>
                      <select
                        style={{
                          width: '100%',
                          padding: '8px 12px',
                          fontSize: '14px',
                          color: 'var(--color-neutral-60)',
                          backgroundColor: 'white',
                          border: '1px solid var(--border-color)',
                          borderRadius: 'var(--border-radius-6)',
                          outline: 'none',
                        }}
                      >
                        <option value="">Select...</option>
                        <option value="always">Always (every case)</option>
                        <option value="often">Often (most cases)</option>
                        <option value="sometimes">Sometimes</option>
                        <option value="rarely">Rarely</option>
                        <option value="once">Just this once</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Drawer Footer */}
            <div
              style={{
                padding: 'var(--spacing-24)',
                borderTop: '1px solid var(--border-color)',
              }}
            >
              {/* Helper hint when submit is disabled */}
              {!section1Text.trim() && !section2Text.trim() && !section3Text.trim() && (
                <p
                  style={{
                    fontSize: '13px',
                    color: 'var(--color-neutral-40)',
                    margin: '0 0 12px 0',
                    textAlign: 'center',
                  }}
                >
                  Add a response in at least one section to submit
                </p>
              )}
              
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'var(--spacing-16)',
                }}
              >
                <GatherButton variant="secondary" size="middle" onClick={handleSaveDraft}>
                  Save draft
                </GatherButton>
                <GatherButton
                  variant="primary"
                  size="middle"
                  onClick={handleSubmit}
                  disabled={!section1Text.trim() && !section2Text.trim() && !section3Text.trim()}
                >
                  Submit
                </GatherButton>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Signals Drawer */}
      {signalsDrawerOpen && selectedPromptForSignals && (
        <>
          {/* Overlay */}
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              zIndex: 999,
            }}
            onClick={handleCloseSignalsDrawer}
          />

          {/* Drawer */}
          <div
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: '560px',
              backgroundColor: 'white',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '-4px 0 24px rgba(0, 0, 0, 0.15)',
            }}
            className="drawer-responsive"
          >
            {/* Drawer Header */}
            <div
              style={{
                padding: 'var(--spacing-24)',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ flex: 1 }}>
                {responsesViewMode === 'detail' ? (
                  // Detail View Header
                  <>
                    <button
                      onClick={handleBackToList}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '8px 0',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: 'var(--color-primary)',
                        fontSize: '14px',
                        fontWeight: '600',
                        marginBottom: '12px',
                      }}
                    >
                      <ChevronLeft size={16} />
                      Other responses
                    </button>
                    <h2
                      style={{
                        fontSize: '20px',
                        fontWeight: '600',
                        color: 'var(--color-neutral-60)',
                        margin: '0 0 8px 0',
                      }}
                    >
                      FC response
                    </h2>
                    {selectedResponse?.submittedDate && (
                      <p
                        style={{
                          fontSize: '13px',
                          color: 'var(--color-neutral-50)',
                          margin: 0,
                        }}
                      >
                        Submitted on {selectedResponse.submittedDate}
                      </p>
                    )}
                  </>
                ) : (
                  // List View Header
                  <>
                    <div style={{ marginBottom: '8px' }}>
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '4px 12px',
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontWeight: '600',
                          backgroundColor: 'var(--color-purple-10)',
                          color: 'var(--color-primary)',
                        }}
                      >
                        {selectedPromptForSignals.initiative}
                      </span>
                    </div>
                    <h2
                      style={{
                        fontSize: '20px',
                        fontWeight: '600',
                        color: 'var(--color-neutral-60)',
                        margin: '0 0 8px 0',
                      }}
                    >
                      {selectedPromptForSignals.title}
                    </h2>
                    <p
                      style={{
                        fontSize: '13px',
                        color: 'var(--color-neutral-50)',
                        margin: 0,
                      }}
                    >
                      Responses from FCs
                    </p>
                  </>
                )}
              </div>
              <button
                onClick={handleCloseSignalsDrawer}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px',
                  display: 'flex',
                  color: 'var(--color-neutral-40)',
                }}
              >
                <X size={24} />
              </button>
            </div>

            {/* Drawer Content - Scrollable */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: 'var(--spacing-24)',
              }}
            >
              {responsesViewMode === 'list' ? (
                // LIST VIEW
                <>
                  {/* Section Header */}
                  <h3
                    style={{
                      fontSize: '16px',
                      fontWeight: '600',
                      color: 'var(--color-neutral-60)',
                      margin: '0 0 16px 0',
                    }}
                  >
                    Other responses ({getCurrentSignals().length})
                  </h3>

                  {/* Response Preview Cards */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {getCurrentSignals().map((signal) => (
                      <button
                        key={signal.id}
                        onClick={() => handleOpenResponseDetail(signal)}
                        style={{
                          width: '100%',
                          padding: '16px',
                          backgroundColor: 'white',
                          border: '1px solid var(--border-color)',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          textAlign: 'left',
                          transition: 'all 0.15s ease',
                          display: 'flex',
                          gap: '12px',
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
                          {/* Top Row: Chips + Chevron */}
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
                            <ChevronRight 
                              size={16} 
                              style={{ 
                                color: 'var(--color-neutral-40)',
                                flexShrink: 0,
                                marginTop: '2px'
                              }} 
                            />
                          </div>

                          {/* Title */}
                          <h4
                            style={{
                              fontSize: '15px',
                              fontWeight: '600',
                              color: 'var(--color-neutral-60)',
                              margin: '0 0 8px 0',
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

                          {/* Meta Line */}
                          <div
                            style={{
                              fontSize: '13px',
                              color: 'var(--color-neutral-40)',
                            }}
                          >
                            Submitted recently
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                // DETAIL VIEW
                selectedResponse && (
                  <>
                    {/* Author Identity Block */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        padding: '16px',
                        backgroundColor: 'var(--color-purple-5)',
                        borderRadius: '8px',
                        marginBottom: '20px',
                      }}
                    >
                      {/* Avatar */}
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          backgroundColor: 'var(--color-purple-20)',
                          color: 'var(--color-primary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '15px',
                          fontWeight: '600',
                          flexShrink: 0,
                        }}
                      >
                        {selectedResponse.author?.initials || 'FC'}
                      </div>

                      {/* Name and Details */}
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            fontSize: '16px',
                            fontWeight: '600',
                            color: 'var(--color-neutral-60)',
                            marginBottom: '4px',
                          }}
                        >
                          {selectedResponse.author?.name || 'Family Coach'}
                        </div>
                        <div
                          style={{
                            fontSize: '13px',
                            color: 'var(--color-neutral-50)',
                            marginBottom: '4px',
                          }}
                        >
                          {selectedResponse.author?.designation}
                          {selectedResponse.author?.region && ` • ${selectedResponse.author.region}`}
                        </div>
                        {selectedResponse.submittedDate && (
                          <div
                            style={{
                              fontSize: '13px',
                              color: 'var(--color-neutral-40)',
                            }}
                          >
                            Submitted on {selectedResponse.submittedDate}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Response Sections */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      {selectedPromptForSignals.guidingQuestions.map((question, index) => {
                        const responseKey = `question${index + 1}` as keyof typeof selectedResponse.responses;
                        const answer = selectedResponse.responses?.[responseKey];

                        return (
                          <div
                            key={index}
                            style={{
                              padding: '16px',
                              backgroundColor: 'var(--color-neutral-5)',
                              borderRadius: '8px',
                              border: '1px solid var(--border-color)',
                            }}
                          >
                            <h4
                              style={{
                                fontSize: '14px',
                                fontWeight: '600',
                                color: 'var(--color-neutral-60)',
                                margin: '0 0 12px 0',
                              }}
                            >
                              {question}
                            </h4>
                            {answer ? (
                              <p
                                style={{
                                  fontSize: '14px',
                                  color: 'var(--color-neutral-60)',
                                  margin: 0,
                                  lineHeight: '1.6',
                                }}
                              >
                                {answer}
                              </p>
                            ) : (
                              <p
                                style={{
                                  fontSize: '14px',
                                  color: 'var(--color-neutral-40)',
                                  margin: 0,
                                  fontStyle: 'italic',
                                }}
                              >
                                No response provided
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Reactions Section */}
                    <div
                      style={{
                        marginTop: '24px',
                        padding: '16px',
                        backgroundColor: 'var(--color-purple-5)',
                        borderRadius: '8px',
                      }}
                    >
                      <h4
                        style={{
                          fontSize: '14px',
                          fontWeight: '600',
                          color: 'var(--color-neutral-60)',
                          margin: '0 0 12px 0',
                        }}
                      >
                        Your reaction
                      </h4>
                      <div style={{ display: 'flex', gap: '12px' }}>
                        <button
                          onClick={() => handleSignalReaction(selectedResponse.id, 'agree')}
                          style={{
                            flex: 1,
                            padding: '10px 16px',
                            borderRadius: '8px',
                            border: `1px solid ${
                              signalReactions[selectedResponse.id] === 'agree'
                                ? 'var(--color-primary)'
                                : 'var(--color-purple-20)'
                            }`,
                            backgroundColor: signalReactions[selectedResponse.id] === 'agree'
                              ? 'var(--color-purple-20)'
                              : 'white',
                            color: 'var(--color-primary)',
                            fontSize: '14px',
                            fontWeight: '500',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                          }}
                        >
                          I face this too
                          {selectedResponse.agreeCount && selectedResponse.agreeCount > 0 && (
                            <span style={{ color: 'var(--color-neutral-50)', fontSize: '13px' }}>
                              ({selectedResponse.agreeCount})
                            </span>
                          )}
                        </button>
                        <button
                          onClick={() => handleSignalReaction(selectedResponse.id, 'disagree')}
                          style={{
                            flex: 1,
                            padding: '10px 16px',
                            borderRadius: '8px',
                            border: `1px solid ${
                              signalReactions[selectedResponse.id] === 'disagree'
                                ? 'var(--color-primary)'
                                : 'var(--color-purple-20)'
                            }`,
                            backgroundColor: signalReactions[selectedResponse.id] === 'disagree'
                              ? 'var(--color-purple-20)'
                              : 'white',
                            color: 'var(--color-primary)',
                            fontSize: '14px',
                            fontWeight: '500',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                          }}
                        >
                          Not my experience
                          {selectedResponse.disagreeCount && selectedResponse.disagreeCount > 0 && (
                            <span style={{ color: 'var(--color-neutral-50)', fontSize: '13px' }}>
                              ({selectedResponse.disagreeCount})
                            </span>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* HQ Note (if exists) */}
                    {selectedResponse.hqNote && (
                      <div
                        style={{
                          marginTop: '20px',
                          padding: '16px',
                          backgroundColor: 'var(--color-blue-10)',
                          borderRadius: '8px',
                          border: '1px solid var(--color-blue-20)',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            marginBottom: '8px',
                          }}
                        >
                          <span
                            style={{
                              fontSize: '12px',
                              fontWeight: '600',
                              color: 'var(--color-blue-50)',
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px',
                            }}
                          >
                            HQ Note
                          </span>
                        </div>
                        <p
                          style={{
                            fontSize: '14px',
                            color: 'var(--color-blue-50)',
                            margin: 0,
                            lineHeight: '1.6',
                          }}
                        >
                          {selectedResponse.hqNote}
                        </p>
                      </div>
                    )}
                  </>
                )
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}