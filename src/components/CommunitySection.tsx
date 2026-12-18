import {useState} from 'react';
import {
  ShieldAlert,
  TrendingUp,
  CheckCircle2,
  PenLine,
  Users,
  BookOpen,
  ExternalLink,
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
  {id: 'perspectives', label: 'Residents, Officials and Business'},
  {id: 'student-take', label: 'My Personal Opinion'},
];

export default function CommunitySection({activeTab, onTabChange}: CommunitySectionProps) {
  const [alvisoImgErr, setAlvisoImgErr] = useState(false);

  return (
    <section
      id="community"
      className="animate-page-enter bg-[#FBEEC2] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b-2 border-[#C1B398] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#605951]">
              <span className="border-b-2 border-[#61A6AB] pb-0.5">
                03. Competing Civic Perspectives
              </span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Residents, Advocates, Officials and Business</span>
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#605951] sm:text-4xl lg:text-5xl">
              THE COMMUNITY SPEAKS
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Community section views"
            className="flex flex-wrap gap-1.5 rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-1.5"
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
                  className={`rounded-md px-3.5 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                    selected
                      ? 'border border-[#61A6AB] bg-[#605951] text-[#FBEEC2] shadow-[inset_0_-3px_0_#61A6AB]'
                      : 'text-[#605951] hover:bg-[#ACCEC0]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Subview 1: Residents, Advocates, Officials and Businesses */}
        {activeTab === 'perspectives' && (
          <div key="perspectives" className="animate-page-enter mt-10 space-y-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-base leading-relaxed text-[#605951]">
                  The debate in San Jose is not simply technology versus the environment. Residents,
                  environmental organizations, city officials, and business leaders weigh competing
                  priorities over utility bills, grid reliability, public health, and economic
                  opportunity.
                </p>
              </div>
              <div className="lg:col-span-5">
                <figure className="overflow-hidden rounded-lg border border-[#C1B398] bg-[#DEEBE5]">
                  {!alvisoImgErr ? (
                    <img
                      src="./src/assets/real/alviso_sj.jpg"
                      alt="Actual photograph of Alviso baylands and trail in North San Jose, California"
                      referrerPolicy="no-referrer"
                      onError={() => setAlvisoImgErr(true)}
                      className="h-48 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-48 w-full items-center justify-center bg-[#ACCEC0] text-xs font-semibold text-[#605951]">
                      Alviso, San Jose Baylands
                    </div>
                  )}
                  <figcaption className="border-t border-[#C1B398] px-4 py-3 text-xs italic text-[#605951]">
                    Fig. 3: Alviso in North San Jose (Vlad Butsky, Wikimedia Commons, CC BY 2.0).
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-6 sm:p-7">
                <div className="flex items-center gap-3 border-b border-[#C1B398] pb-4">
                  <ShieldAlert className="h-5 w-5 text-[#605951]" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#605951]">
                      Residents&rsquo; and Environmental Groups&rsquo; Concerns
                    </h2>
                    <p className="text-xs text-[#605951]">
                      Community Coalitions · Alviso and North San Jose
                    </p>
                  </div>
                </div>
                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#605951]">
                  <li>
                    <strong>Grid Strain and Utility Bills:</strong> Worries that expanding
                    substations for AI campuses could raise household electricity costs.
                  </li>
                  <li>
                    <strong>Cumulative Impacts:</strong> <em>People Over Data Centers</em>,{' '}
                    <em>Silicon Valley Youth Climate Action</em>, and <em>Mothers Out Front</em>{' '}
                    warn individual reviews hide combined impacts.
                  </li>
                  <li>
                    <strong>Air, Noise and Outreach:</strong> Concerns over diesel backup emissions,
                    continuous low frequency noise, and early neighborhood notice.
                  </li>
                </ul>
              </div>

              <div className="rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-6 sm:p-7">
                <div className="flex items-center gap-3 border-b border-[#C1B398] pb-4">
                  <TrendingUp className="h-5 w-5 text-[#605951]" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#605951]">
                      City Officials&rsquo; and Business Perspectives
                    </h2>
                    <p className="text-xs text-[#605951]">
                      Digital Infrastructure · Local Revenue · Skilled Trades
                    </p>
                  </div>
                </div>
                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#605951]">
                  <li>
                    <strong>AI and Tech Leadership:</strong> Supports Silicon Valley research,
                    cloud capacity, and major regional employers.
                  </li>
                  <li>
                    <strong>Union Construction Jobs:</strong> Strong union turnout backed the Dec 8
                    rules for requiring prevailing wages and local hire.
                  </li>
                  <li>
                    <strong>Adopted Standards and Fees:</strong> Council majority (10 to 1) enacted
                    renewable power, water, and $50,101 per MW fee rules.
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-xl border border-[#C1B398] bg-[#DEEBE5] p-6 sm:p-8">
              <div className="flex flex-col gap-3 border-b border-[#C1B398] pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#605951] sm:text-2xl">
                    All 4 Stakeholder Perspectives in Public Record
                  </h2>
                  <p className="mt-1 text-xs text-[#605951]">
                    Qualitative summary grounded in public meetings and local news, with zero
                    fabricated quotes or survey numbers.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onTabChange('student-take')}
                  className="text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-4 hover:bg-[#ACCEC0] self-start sm:self-auto"
                >
                  Read My Personal Opinion →
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {STAKEHOLDER_PERSPECTIVES.map((perspective) => (
                  <article
                    key={perspective.id}
                    className="flex flex-col justify-between rounded-lg border border-[#C1B398] border-t-4 border-t-[#61A6AB] bg-[#FBEEC2] p-5 sm:p-6"
                  >
                    <div>
                      <p className="text-xs font-bold text-[#605951]">
                        {perspective.roleDescription}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[#605951]">
                        {perspective.group}
                      </h3>
                      <p className="mt-2 rounded border border-[#C1B398] bg-[#DEEBE5] px-3 py-1.5 text-xs text-[#605951]">
                        <strong>Primary Focus:</strong> {perspective.corePriority}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#605951]">
                        {perspective.summary}
                      </p>

                      <div className="mt-4 border-t border-[#C1B398] pt-3">
                        <p className="text-xs font-bold tracking-wider text-[#605951]">
                          KEY POSITIONS RAISED IN PUBLIC RECORD
                        </p>
                        <ul className="mt-2.5 space-y-2">
                          {perspective.keyPoints.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#605951]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#605951]"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-4 border-t border-[#C1B398] pt-3">
                      <a
                        href={perspective.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                      >
                        <span>Source: {perspective.sourceLabel}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Subview 2: My Personal Opinion, Why I Chose This Topic, Both Sides & Local Gov Takeaways */}
        {activeTab === 'student-take' && (
          <div key="student-take" className="animate-page-enter mt-10 space-y-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <article className="rounded-xl border border-[#C1B398] bg-[#DEEBE5] p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#605951]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span className="border-b-2 border-[#61A6AB] pb-0.5">
                    1. WHY I CHOSE THIS TOPIC
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#605951] sm:text-2xl">
                  Connecting Everyday AI Use to Local Decisions
                </h2>
                <p className="text-sm leading-relaxed text-[#605951]">
                  As a student in Silicon Valley, I use AI tools every day, yet the physical
                  infrastructure behind them is easy to overlook. When San Jose debated roughly 12
                  data center proposals in late 2026, including a reported 250 MW Google project in
                  Alviso{' '}
                  <a
                    href="https://sanjosespotlight.com/san-jose-enacts-temporary-data-center-moratorium/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                  >
                    [San José Spotlight]
                  </a>
                  , I chose this topic because it lets me see AP Government concepts in real life:
                  competing <strong>interest groups and factions</strong>, the making of{' '}
                  <strong>public policy</strong>, and how different{' '}
                  <strong>branches of government</strong> share local authority.
                </p>
              </article>

              <article className="rounded-xl border-2 border-[#61A6AB] bg-[#ACCEC0] p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#605951]">
                  <PenLine className="h-4 w-4" aria-hidden="true" />
                  <span className="border-b-2 border-[#605951] pb-0.5">
                    2. MY PERSONAL OPINION (CIVIC VIEWPOINT, NOT ESTABLISHED FACT)
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#605951] sm:text-2xl">
                  My Personal Opinion: Cumulative Studies and Strict Public Enforcement
                </h2>
                <div className="rounded-lg border border-[#C1B398] bg-[#FBEEC2] p-4 space-y-3 text-sm leading-relaxed text-[#605951]">
                  <p>
                    In this project, <strong>AI related proposals or projects</strong> means large
                    commercial data centers and high energy research campuses requesting 10 megawatts
                    or more of continuous electricity to train and run AI computing systems. While
                    San Jose&rsquo;s December 8 ordinance requiring 100% renewable electricity,
                    banning drinking water cooling, and adding energy reliability fees is a step
                    forward{' '}
                    <a
                      href="https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                    >
                      [KQED]
                    </a>
                    , I believe <strong>case by case permits alone are not enough</strong>.
                  </p>
                  <p>
                    My personal opinion is that{' '}
                    <strong>
                      local government should require cumulative impact studies for AI related
                      proposals or projects and enforce the rules strictly through public
                      enforcement
                    </strong>
                    . When roughly a dozen projects seek power from the same grid, approving sites
                    one by one misses how combined demand can affect household electricity bills,
                    water supplies, backup diesel emissions, and low frequency noise. Strong rules
                    only protect residents if city inspectors and public audits enforce them openly.
                  </p>
                </div>
              </article>
            </div>

            {/* 3. Arguments From Both Supporters and Opponents */}
            <div className="rounded-xl border border-[#C1B398] bg-[#DEEBE5] p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#605951] border-b-2 border-[#61A6AB] pb-0.5 inline-block">
                  3. BOTH SIDES OF THE DEBATE
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-[#605951] sm:text-2xl">
                  Arguments From Supporters vs. Opponents of Data Center Development
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-lg border border-[#C1B398] border-l-4 border-l-[#61A6AB] bg-[#FBEEC2] p-5 space-y-3">
                  <p className="font-mono text-xs font-bold text-[#605951]">
                    SUPPORTERS (MAYOR, 10 MEMBER MAJORITY, DEVELOPERS AND UNIONS)
                  </p>
                  <ul className="space-y-2.5 text-xs leading-relaxed text-[#605951]">
                    <li>
                      • <strong>Economic and Tax Revenue:</strong> Keeping projects in San Jose
                      brings property taxes, $5.20 per sq. ft. linkage fees, and $50,101 per MW grid
                      fees instead of losing them to other cities{' '}
                      <a
                        href="https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                      >
                        [KQED]
                      </a>
                      .
                    </li>
                    <li>
                      • <strong>Union Construction Jobs:</strong> Adopted standards mandate
                      prevailing wages, local hiring, and skilled workforce rules{' '}
                      <a
                        href="https://thesantaclara.org/city-of-san-jose-passes-new-datacenter-regulations/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                      >
                        [The Santa Clara]
                      </a>
                      .
                    </li>
                    <li>
                      • <strong>Strict Guardrails Already Passed:</strong> 100% renewable power and
                      zero potable water cooling address environmental concerns without halting
                      growth.
                    </li>
                  </ul>
                </div>

                <div className="rounded-lg border border-[#C1B398] border-l-4 border-l-[#605951] bg-[#FBEEC2] p-5 space-y-3">
                  <p className="font-mono text-xs font-bold text-[#605951]">
                    OPPONENTS AND CRITICS (RESIDENTS, CLIMATE GROUPS AND CM CAMPOS)
                  </p>
                  <ul className="space-y-2.5 text-xs leading-relaxed text-[#605951]">
                    <li>
                      • <strong>Cumulative Grid and Rate Risk:</strong> Adding hundreds of megawatts
                      of 24/7 demand could strain infrastructure and raise residents&rsquo;
                      electricity bills{' '}
                      <a
                        href="https://thesantaclara.org/san-jose-residents-say-no-to-datacenters/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                      >
                        [The Santa Clara]
                      </a>
                      .
                    </li>
                    <li>
                      • <strong>Noise and Diesel Emissions:</strong> Residents near Alviso warn 55
                      dB limits miss low frequency hum and worry about backup diesel generator fleets
                      near homes{' '}
                      <a
                        href="https://sanjosespotlight.com/san-jose-adopts-development-standards-for-data-centers/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                      >
                        [San José Spotlight]
                      </a>
                      .
                    </li>
                    <li>
                      • <strong>Wanted More Study Time:</strong> Advocates and Councilmember Campos
                      pushed for a 45 day moratorium extension before reopening the pipeline{' '}
                      <a
                        href="https://www.kqed.org/news/12113263/san-jose-approves-data-center-standards-bucking-moratorium-trend"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline decoration-[#61A6AB] decoration-2 underline-offset-2 hover:bg-[#ACCEC0]"
                      >
                        [KQED]
                      </a>
                      .
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 4. What I Learned About Local Government */}
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#605951]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span className="border-b-2 border-[#61A6AB] pb-0.5">
                  4. WHAT I LEARNED ABOUT LOCAL GOVERNMENT
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#605951] sm:text-3xl">
                AP Government Takeaways From Watching San Jose City Hall
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#605951]">
                Following San Jose&rsquo;s November 17 freeze and December 8 vote of 10 to 1 showed
                me how interest groups and factions, branches of government, and public policy work
                together at the local level.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                {STUDENT_OPINIONS.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-lg border border-[#C1B398] border-t-4 border-t-[#61A6AB] bg-[#DEEBE5] p-6"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-bold text-[#605951]">
                        <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.concept}</span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-[#605951]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm font-semibold leading-relaxed text-[#605951]">
                        {item.stanceSummary}
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-[#605951]">{item.detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="border-t border-[#C1B398] pt-10">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#605951]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span className="border-b-2 border-[#61A6AB] pb-0.5">
                  WHO THIS IMPACTS · AUDIENCES AFFECTED BY AI EXPANSION
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#605951] sm:text-3xl">
                Why Every AI Prompt Connects Back to San Jose
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#605951]">
                Data center expansion is not only an engineering topic; it directly touches four
                major groups across Silicon Valley.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {TARGET_AUDIENCES.map((aud) => (
                  <div
                    key={aud.id}
                    className="rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-6"
                  >
                    <h3 className="font-display text-lg font-bold text-[#605951]">{aud.group}</h3>
                    <p className="mt-2 text-xs font-bold text-[#605951] underline decoration-[#61A6AB] decoration-2 underline-offset-4">
                      What&rsquo;s at stake: {aud.whyTheyCare}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#605951]">{aud.hookMessage}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
