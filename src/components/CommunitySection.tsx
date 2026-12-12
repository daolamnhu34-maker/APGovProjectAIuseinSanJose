import {useEffect, useState, type FormEvent} from 'react';
import {
  ShieldAlert,
  TrendingUp,
  CheckCircle2,
  MessageSquarePlus,
  Trash2,
  PenLine,
  Users,
  BookOpen,
  ExternalLink,
  RotateCcw,
  BarChart3,
} from 'lucide-react';
import {
  STAKEHOLDER_PERSPECTIVES,
  STUDENT_OPINIONS,
  TARGET_AUDIENCES,
} from '../data/reportData';

interface CommunitySectionProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = [
  {id: 'perspectives', label: 'Residents, Officials & Business'},
  {id: 'student-take', label: 'AP Gov Student Take & Audiences'},
  {id: 'opinions', label: 'Informal Poll & Personal Opinions'},
];

type PollOptionId = 'tech' | 'environment' | 'balance';
type OpinionStance = 'For Regulated Growth' | 'Against / Extend Moratorium' | 'Balanced Approach';

interface PollOption {
  id: PollOptionId;
  label: string;
  description: string;
}

interface PollCounts {
  tech: number;
  environment: number;
  balance: number;
}

interface VisitorOpinion {
  id: string;
  author: string;
  neighborhood: string;
  stance: OpinionStance;
  comment: string;
  createdAt: string;
}

const POLL_OPTIONS: PollOption[] = [
  {
    id: 'tech',
    label: 'Technological Growth',
    description: 'Prioritize fast-tracking AI infrastructure, digital capacity, and economic investment.',
  },
  {
    id: 'environment',
    label: 'Environmental Protection',
    description:
      'Prioritize strict limits, grid protection, and extended pauses for cumulative impact review.',
  },
  {
    id: 'balance',
    label: 'A Balance of Both',
    description:
      'Allow regulated growth only under binding clean energy, recycled water, and community fee rules.',
  },
];

const POLL_STORAGE_KEY = 'sj_datacenter_informal_poll_v1';
const OPINIONS_STORAGE_KEY = 'sj_datacenter_visitor_opinions_v1';

export default function CommunitySection({activeTab, onTabChange}: CommunitySectionProps) {
  const [activeGroupId, setActiveGroupId] = useState<string>(STAKEHOLDER_PERSPECTIVES[0].id);
  const [alvisoImgErr, setAlvisoImgErr] = useState(false);

  const [selectedVote, setSelectedVote] = useState<PollOptionId | null>(null);
  const [counts, setCounts] = useState<PollCounts>({tech: 0, environment: 0, balance: 0});

  const [author, setAuthor] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [stance, setStance] = useState<OpinionStance>('Balanced Approach');
  const [comment, setComment] = useState('');
  const [opinions, setOpinions] = useState<VisitorOpinion[]>([]);

  useEffect(() => {
    try {
      const savedPoll = window.localStorage.getItem(POLL_STORAGE_KEY);
      if (savedPoll) {
        const parsed = JSON.parse(savedPoll) as {vote?: PollOptionId; counts?: PollCounts};
        if (parsed.counts) setCounts(parsed.counts);
        if (parsed.vote) setSelectedVote(parsed.vote);
      }

      const savedOpinions = window.localStorage.getItem(OPINIONS_STORAGE_KEY);
      if (savedOpinions) {
        const parsed = JSON.parse(savedOpinions) as VisitorOpinion[];
        if (Array.isArray(parsed)) setOpinions(parsed);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleVote = (optionId: PollOptionId) => {
    const nextCounts: PollCounts = {tech: 0, environment: 0, balance: 0};
    nextCounts[optionId] = 1;
    setSelectedVote(optionId);
    setCounts(nextCounts);

    try {
      window.localStorage.setItem(
        POLL_STORAGE_KEY,
        JSON.stringify({vote: optionId, counts: nextCounts}),
      );
    } catch {
      // Ignore storage write errors
    }
  };

  const handleResetPoll = () => {
    const emptyCounts: PollCounts = {tech: 0, environment: 0, balance: 0};
    setSelectedVote(null);
    setCounts(emptyCounts);
    try {
      window.localStorage.removeItem(POLL_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSubmitOpinion = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = comment.trim();
    if (!trimmed) return;

    const newEntry: VisitorOpinion = {
      id: `${Date.now()}`,
      author: author.trim() || 'San Jose / South Bay Reader',
      neighborhood: neighborhood.trim() || 'Community Contributor',
      stance,
      comment: trimmed,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [newEntry, ...opinions];
    setOpinions(updated);
    setComment('');
    setAuthor('');
    setNeighborhood('');

    try {
      window.localStorage.setItem(OPINIONS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }
  };

  const handleDeleteOpinion = (id: string) => {
    const updated = opinions.filter((item) => item.id !== id);
    setOpinions(updated);
    try {
      window.localStorage.setItem(OPINIONS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  const activeStakeholder =
    STAKEHOLDER_PERSPECTIVES.find((item) => item.id === activeGroupId) ??
    STAKEHOLDER_PERSPECTIVES[0];

  const totalVotes = counts.tech + counts.environment + counts.balance;

  return (
    <section id="community" className="animate-page-enter bg-[#080A0F] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-slate-800/80 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#FF6B1A]">
              03. Competing Civic Perspectives{' '}
              <span aria-hidden="true" className="mx-2 text-slate-600">/</span>{' '}
              <span className="text-[#38BDF8]">Residents, Advocates, Officials &amp; Business</span>
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              THE COMMUNITY SPEAKS
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Community section views"
            className="flex flex-wrap gap-1.5 rounded-lg border border-slate-800 bg-[#0D111A] p-1"
          >
            {TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onTabChange(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                    selected
                      ? 'bg-[#FF6B1A] text-[#080A0F]'
                      : 'text-slate-300 hover:bg-[#131823] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sub-view 1: Residents, Advocates, Officials & Businesses */}
        {activeTab === 'perspectives' && (
          <div key="perspectives" className="animate-page-enter mt-10 space-y-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-base leading-relaxed text-slate-300">
                  The debate in San Jose is not simply technology versus the environment. Residents,
                  environmental organizations, city officials, and business leaders weigh real
                  trade-offs over utility bills, grid reliability, public health, and economic
                  opportunity.
                </p>
              </div>
              <div className="lg:col-span-5 overflow-hidden rounded-lg border border-slate-800 bg-[#0D111A]">
                <div className="relative h-48 w-full">
                  {!alvisoImgErr ? (
                    <img
                      src="./src/assets/real/alviso_sj.jpg"
                      alt="Real-life photograph of Alviso baylands and trail in North San Jose, California"
                      referrerPolicy="no-referrer"
                      onError={() => setAlvisoImgErr(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#131823] text-xs text-slate-400">
                      Alviso, San Jose Baylands
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F] via-[#080A0F]/25 to-transparent" />
                  <p className="absolute bottom-3 left-4 right-4 text-xs italic text-slate-200">
                    Fig. 3 — Alviso in North San Jose (Vlad Butsky / Wikimedia Commons, CC BY 2.0).
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="card-hover-sheen rounded-lg border border-slate-800 bg-[#131823] p-6 sm:p-8">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                  <ShieldAlert className="h-5 w-5 text-[#FF6B1A]" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-xl font-bold text-white">
                      Residents&rsquo; &amp; Environmental Groups&rsquo; Concerns
                    </h2>
                    <p className="text-xs text-slate-400">
                      Community Coalitions · Alviso &amp; North San Jose
                    </p>
                  </div>
                </div>
                <ul className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300">
                  <li>
                    <strong className="text-white">Grid Strain &amp; Utility Bills:</strong> Worries
                    that expanding substations for AI campuses could raise household electricity costs.
                  </li>
                  <li>
                    <strong className="text-white">Cumulative Impacts:</strong>{' '}
                    <em>People Over Data Centers</em>, <em>Silicon Valley Youth Climate Action</em>,
                    and <em>Mothers Out Front</em> warn piecemeal reviews hide combined impacts.
                  </li>
                  <li>
                    <strong className="text-white">Air, Noise &amp; Outreach:</strong> Concerns over
                    diesel backup emissions, continuous low-frequency noise, and early neighborhood
                    notice.
                  </li>
                </ul>
              </div>

              <div className="card-hover-sheen rounded-lg border border-slate-800 bg-[#131823] p-6 sm:p-8">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                  <TrendingUp className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-xl font-bold text-white">
                      City Officials&rsquo; &amp; Business Perspectives
                    </h2>
                    <p className="text-xs text-slate-400">
                      Digital Infrastructure · Municipal Revenue · Skilled Trades
                    </p>
                  </div>
                </div>
                <ul className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300">
                  <li>
                    <strong className="text-white">AI &amp; Tech Leadership:</strong> Supports
                    Silicon Valley research, cloud capacity, and major regional employers.
                  </li>
                  <li>
                    <strong className="text-white">Union Construction Jobs:</strong> Strong union
                    turnout backed the Dec 8 rules for requiring prevailing wages and local hire.
                  </li>
                  <li>
                    <strong className="text-white">Adopted Standards &amp; Fees:</strong> Council
                    majority (10–1) enacted renewable power, water, and $50,101/MW fee rules.
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-lg border border-slate-800 bg-[#0D111A] p-6 sm:p-8">
              <div className="flex flex-col gap-2 border-b border-slate-800 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-display text-xl font-bold text-white">
                    Explore All 4 Stakeholder Perspectives
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Qualitative summary grounded in public meetings and local news — zero fabricated
                    quotes or survey numbers.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onTabChange('opinions')}
                  className="text-xs font-semibold text-[#38BDF8] hover:underline self-start sm:self-auto"
                >
                  Open Informal Poll &amp; Opinions →
                </button>
              </div>

              <div
                role="tablist"
                aria-label="Stakeholder perspective selector"
                className="mt-5 flex flex-wrap gap-2"
              >
                {STAKEHOLDER_PERSPECTIVES.map((perspective) => {
                  const active = perspective.id === activeGroupId;
                  return (
                    <button
                      key={perspective.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveGroupId(perspective.id)}
                      className={`rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                        active
                          ? 'bg-[#FF6B1A] text-[#080A0F]'
                          : 'border border-slate-800 bg-[#131823] text-slate-300 hover:border-slate-700 hover:text-white'
                      }`}
                    >
                      {perspective.group}
                    </button>
                  );
                })}
              </div>

              <div
                key={activeStakeholder.id}
                role="tabpanel"
                className="animate-page-enter mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 border-b border-slate-800 pb-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
                  <p className="text-xs font-medium text-[#FACC15]">
                    {activeStakeholder.roleDescription}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {activeStakeholder.group}
                  </h3>
                  <p className="mt-3 text-xs text-slate-400">
                    Primary Focus:{' '}
                    <span className="font-semibold text-slate-200">
                      {activeStakeholder.corePriority}
                    </span>
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {activeStakeholder.summary}
                  </p>
                  <div className="mt-4">
                    <a
                      href={activeStakeholder.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:underline"
                    >
                      <span>Source: {activeStakeholder.sourceLabel}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-center">
                  <p className="text-xs font-semibold tracking-wider text-slate-400">
                    KEY POSITIONS RAISED IN PUBLIC RECORD
                  </p>
                  <ul className="mt-4 space-y-3.5">
                    {activeStakeholder.keyPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-200"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Sub-view 2: AP Gov Student Take & Target Audiences */}
        {activeTab === 'student-take' && (
          <div key="student-take" className="animate-page-enter mt-10 space-y-12">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#FACC15]">
                <PenLine className="h-4 w-4" aria-hidden="true" />
                <span>STUDENT AUTHORS&rsquo; PERSONAL OPINIONS · AP GOVERNMENT LENS</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Our Civic Stance: Why Local Democracy Must Lead AI Growth
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">
                Clearly labeled personal civic analysis connecting San Jose&rsquo;s November 17
                pause and December 8 10–1 standards vote to core AP U.S. Government concepts.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                {STUDENT_OPINIONS.map((item, idx) => (
                  <article
                    key={item.id}
                    className={`card-hover-sheen animate-stagger-${idx + 1} flex flex-col justify-between rounded-lg border border-[#FACC15]/30 bg-[#131823] p-6`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-semibold text-[#38BDF8]">
                        <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.concept}</span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-200">
                        {item.stanceSummary}
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-slate-400">{item.detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-800/80 pt-10">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#FF6B1A]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>WHO THIS IMPACTS · AUDIENCES AFFECTED BY AI EXPANSION</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Why Every AI Prompt Connects Back to San Jose
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">
                Data center expansion is not just an engineering topic—it directly touches four
                major groups across Silicon Valley.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {TARGET_AUDIENCES.map((aud) => (
                  <div
                    key={aud.id}
                    className="card-hover-sheen rounded-lg border border-slate-800 bg-[#0D111A] p-6"
                  >
                    <h3 className="font-display text-lg font-bold text-white">{aud.group}</h3>
                    <p className="mt-2 text-xs font-medium text-[#38BDF8]">
                      What&rsquo;s at stake: {aud.whyTheyCare}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {aud.hookMessage}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Sub-view 3: Informal Visitor Poll & Personal Opinions Board */}
        {activeTab === 'opinions' && (
          <div key="opinions" className="animate-page-enter mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Informal Website Poll */}
            <div className="lg:col-span-5 rounded-lg border border-slate-800 bg-[#131823] p-6 sm:p-7 space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#38BDF8]">
                  <BarChart3 className="h-4 w-4" aria-hidden="true" />
                  <span>INFORMAL VISITOR POLL</span>
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-white">
                  What Should San Jose Prioritize?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Informal reflection poll stored only in this browser session—not a scientific
                  citywide survey. Zero baseline votes are pre-filled.
                </p>
              </div>

              <div className="space-y-3" role="radiogroup" aria-label="Informal visitor poll">
                {POLL_OPTIONS.map((option) => {
                  const isChosen = selectedVote === option.id;
                  const count = counts[option.id];
                  const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isChosen}
                      onClick={() => handleVote(option.id)}
                      className={`w-full rounded-lg border p-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                        isChosen
                          ? 'border-[#FF6B1A] bg-[#0D111A]'
                          : 'border-slate-800 bg-[#080A0F]/80 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-display text-sm font-semibold text-white">
                          {option.label}
                        </span>
                        {selectedVote && (
                          <span className="font-mono text-xs font-semibold text-[#FACC15] tabular-nums">
                            {pct}% ({count})
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {option.description}
                      </p>

                      {selectedVote && (
                        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                          <div
                            className="h-full origin-left bg-gradient-to-r from-[#38BDF8] via-[#FF6B1A] to-[#FACC15] transition-transform duration-300"
                            style={{transform: `scaleX(${pct / 100})`}}
                          />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4 text-xs text-slate-400">
                <span className="font-mono tabular-nums">
                  {selectedVote
                    ? `Session response recorded (${totalVotes})`
                    : 'Choose an option to record your reflection'}
                </span>
                {selectedVote && (
                  <button
                    type="button"
                    onClick={handleResetPoll}
                    className="inline-flex items-center gap-1.5 font-medium text-slate-300 hover:text-[#FACC15]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            {/* Visitor Personal Opinions Board */}
            <div className="lg:col-span-7 rounded-lg border border-slate-800 bg-[#0D111A] p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#FF6B1A]">
                <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                <span>VISITOR COMMENT BOARD · SHARE YOUR PERSONAL OPINION</span>
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                Write Your Perspective on San Jose&rsquo;s Data Center Pause
              </h2>
              <p className="mt-1.5 text-xs text-slate-400">
                Submit your personal viewpoint below for this browser session. No invented comments
                or fabricated resident quotes appear on this site.
              </p>

              <form onSubmit={handleSubmitOpinion} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="opinion-author"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Your Name (optional)
                    </label>
                    <input
                      id="opinion-author"
                      type="text"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="e.g., Alex M."
                      className="mt-1.5 w-full rounded-md border border-slate-800 bg-[#080A0F] px-3.5 py-2 text-sm text-white placeholder:text-slate-600 focus:border-[#FF6B1A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="opinion-neighborhood"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Neighborhood or Role (optional)
                    </label>
                    <input
                      id="opinion-neighborhood"
                      type="text"
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      placeholder="e.g., North San Jose / Student"
                      className="mt-1.5 w-full rounded-md border border-slate-800 bg-[#080A0F] px-3.5 py-2 text-sm text-white placeholder:text-slate-600 focus:border-[#FF6B1A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-slate-300">Your Stance</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(
                      [
                        'For Regulated Growth',
                        'Against / Extend Moratorium',
                        'Balanced Approach',
                      ] as OpinionStance[]
                    ).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setStance(option)}
                        className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                          stance === option
                            ? 'bg-[#FF6B1A] text-[#080A0F]'
                            : 'border border-slate-800 bg-[#131823] text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="opinion-comment"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Personal Opinion
                  </label>
                  <textarea
                    id="opinion-comment"
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share why you support, oppose, or want stricter safeguards on AI data centers in San Jose..."
                    className="mt-1.5 w-full rounded-md border border-slate-800 bg-[#080A0F] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-[#FF6B1A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="card-hover-sheen inline-flex items-center gap-2 rounded-md bg-[#FF6B1A] px-5 py-2.5 text-xs font-bold text-[#080A0F] transition-colors hover:bg-[#FACC15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                >
                  Post Personal Opinion
                </button>
              </form>

              <div className="mt-6 border-t border-slate-800 pt-5">
                <p className="text-xs font-semibold tracking-wider text-slate-400">
                  RECORDED VISITOR OPINIONS ({opinions.length})
                </p>

                {opinions.length === 0 ? (
                  <p className="mt-3 text-xs italic text-slate-500">
                    No visitor opinions posted in this session yet. Submit your personal view above.
                  </p>
                ) : (
                  <div className="mt-3 space-y-3">
                    {opinions.map((item) => (
                      <div
                        key={item.id}
                        className="animate-page-enter rounded-md border border-slate-800 bg-[#131823] p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="text-xs text-slate-400">
                            <strong className="text-white">{item.author}</strong>{' '}
                            <span aria-hidden="true" className="mx-1">·</span>
                            <span>{item.neighborhood}</span>
                            <span aria-hidden="true" className="mx-1">·</span>
                            <span className="font-semibold text-[#FACC15]">{item.stance}</span>
                            <span aria-hidden="true" className="mx-1">·</span>
                            <span>{item.createdAt}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteOpinion(item.id)}
                            aria-label="Remove opinion"
                            className="text-slate-500 hover:text-[#FF6B1A] transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-200">{item.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
