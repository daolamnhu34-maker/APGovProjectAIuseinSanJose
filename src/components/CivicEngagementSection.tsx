import {useState} from 'react';
import {
  ExternalLink,
  CalendarDays,
  Megaphone,
  Landmark,
  Copy,
  Check,
  Mail,
  ArrowRight,
} from 'lucide-react';

interface CivicEngagementSectionProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = [
  {id: 'outreach', label: 'Council Resources and Oversight'},
  {id: 'letter', label: 'Against or For? Write a Letter'},
];

type LetterStance = 'against' | 'for' | 'balanced';

const REPRESENTATIVE_LINKS = [
  {
    label: 'Send a Letter to Your California U.S. Senators (Senate.gov)',
    badge: 'Federal · U.S. Senate',
    description:
      'Official U.S. Senate portal for California residents to select their Senator and send a direct letter or policy message.',
    url: 'https://www.senate.gov/states/CA/senators.htm',
  },
  {
    label: 'Click here to find yours! (California Legislature Lookup)',
    badge: 'State · CA Legislature',
    description:
      'Enter your San Jose street address to look up your California State Senator and Assemblymember contact pages.',
    url: 'https://findyourrep.legislature.ca.gov/',
  },
  {
    label: 'California State Senate Member Directory',
    badge: 'State · Senate.ca.gov',
    description:
      'Browse official California State Senate office links, Sacramento phone numbers, and district email forms.',
    url: 'https://www.senate.ca.gov/senators',
  },
  {
    label: 'Find Your San Jose City Council District and Councilmember',
    badge: 'Local · City of San Jose',
    description:
      'Locate your San Jose City Councilmember to follow permit hearings for roughly 12 queued projects after the December 8 vote.',
    url: 'https://www.sanjoseca.gov/your-government/appointees/city-clerk/council-district-locator',
  },
];

function buildLetterTemplate(stance: LetterStance, senderName: string, district: string): string {
  const nameLine = senderName.trim() || '[Your Name]';
  const locationLine = district.trim() || 'San Jose, CA';

  if (stance === 'against') {
    return `Dear Representative or Councilmember,

I am writing as a resident of ${locationLine} following the San Jose City Council's December 8 vote lifting the temporary data center moratorium.

Although Council adopted uniform development standards, approving roughly 12 queued AI data center projects through case by case permits without a cumulative environmental and grid impact study puts neighborhoods at risk. I urge you to require cumulative impact studies for AI related proposals and strictly enforce all rules through transparent public enforcement so utility bills, air quality, and low frequency noise are protected.

Sincerely,
${nameLine}
${locationLine}`;
  }

  if (stance === 'for') {
    return `Dear Representative or Councilmember,

I am writing as a resident of ${locationLine} regarding San Jose's December 8 adoption of Uniform Development Standards for data centers.

San Jose has long benefited from leading technological innovation, skilled union construction jobs, and commercial tax revenue. I support moving forward with projects under the newly adopted rules requiring 100% renewable electricity, 100% recycled or low water cooling, and prevailing wage labor while ensuring regional grid upgrades keep household rates fair.

Sincerely,
${nameLine}
${locationLine}`;
  }

  return `Dear Representative or Councilmember,

I am writing as a resident of ${locationLine} following the San Jose City Council's December 8 vote on Data Center Uniform Development Standards.

Now that the temporary pause has ended and roughly a dozen queued projects can advance, strict public enforcement is critical. I urge you to closely monitor developer compliance with the 100% renewable electricity, potable water ban, 55 dB noise, 25 hours per year backup generator testing cap, 1,500 foot notice, and $50,101 per MW Energy Reliability Fee requirements so neighborhood health and utility bills are protected.

Sincerely,
${nameLine}
${locationLine}`;
}

export default function CivicEngagementSection({
  activeTab,
  onTabChange,
}: CivicEngagementSectionProps) {
  const [letterStance, setLetterStance] = useState<LetterStance>('balanced');
  const [senderName, setSenderName] = useState('');
  const [senderDistrict, setSenderDistrict] = useState('');
  const [copied, setCopied] = useState(false);
  const [cityHallErr, setCityHallErr] = useState(false);

  const letterText = buildLetterTemplate(letterStance, senderName, senderDistrict);

  const handleCopyLetter = async () => {
    try {
      await navigator.clipboard.writeText(letterText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="make-voice-count"
      className="animate-page-enter bg-[#FBEEC2] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b-2 border-[#C1B398] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#605951]">
              <span className="border-b-2 border-[#61A6AB] pb-0.5">
                05. Civic Engagement
              </span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Oversight After Dec 8 and Advocacy</span>
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#605951] sm:text-4xl lg:text-5xl">
              THE FUTURE OF SAN JOSE IS A PUBLIC DECISION.
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Take Action section views"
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

        {/* Subview 1: Contact Reps, Energy Oversight and Public Hearings */}
        {activeTab === 'outreach' && (
          <div key="outreach" className="animate-page-enter mt-10 space-y-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="flex flex-col justify-between rounded-lg border-2 border-[#61A6AB] bg-[#DEEBE5] p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5">
                      ACTION 01
                    </span>
                    <Landmark className="h-5 w-5 text-[#605951]" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#605951]">
                    CONTACT YOUR REPRESENTATIVES
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#605951]">
                    Send a letter directly to your California U.S. Senators, State Senator, or San
                    Jose City Councilmember about grid enforcement, utility bills, and project
                    approvals.
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#C1B398] pt-5">
                  <a
                    href="https://www.senate.gov/states/CA/senators.htm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border border-[#61A6AB] bg-[#605951] px-4 py-2.5 text-xs font-bold text-[#FBEEC2] transition-opacity hover:opacity-90"
                  >
                    <span>Senator Site: Send a Letter (CA)</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href="https://findyourrep.legislature.ca.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border border-[#C1B398] bg-[#FBEEC2] px-4 py-2.5 text-xs font-bold text-[#605951] transition-colors hover:border-[#61A6AB] hover:bg-[#ACCEC0]"
                  >
                    <span>Click here to find yours! (CA Lookup)</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5">
                      ACTION 02
                    </span>
                    <Megaphone className="h-5 w-5 text-[#605951]" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#605951]">
                    TRACK ENERGY AND AGENCY FILINGS
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#605951]">
                    Follow how San José Clean Energy and state agencies like the California Energy
                    Commission oversee 100% renewable sourcing, grid upgrades, and large project
                    licensing.
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#C1B398] pt-5">
                  <a
                    href="https://sanjosecleanenergy.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border-2 border-[#61A6AB] bg-[#FBEEC2] px-4 py-2.5 text-xs font-bold text-[#605951] transition-colors hover:bg-[#ACCEC0]"
                  >
                    <span>San José Clean Energy (Official)</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.energy.ca.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border border-[#C1B398] bg-[#FBEEC2] px-4 py-2.5 text-xs font-bold text-[#605951] transition-colors hover:border-[#61A6AB] hover:bg-[#ACCEC0]"
                  >
                    <span>California Energy Commission (CEC)</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5">
                      ACTION 03
                    </span>
                    <CalendarDays className="h-5 w-5 text-[#605951]" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#605951]">
                    ATTEND PUBLIC HEARINGS AND TOWN HALLS
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#605951]">
                    Now that roughly 12 queued projects are advancing project by project, residents
                    within 1,500 feet can monitor planning hearings and speak at City Hall (200 E.
                    Santa Clara St.).
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#C1B398] pt-5">
                  <a
                    href="https://www.sanjoseca.gov/your-government/departments-offices/office-of-the-city-clerk/city-council-agendas"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border-2 border-[#61A6AB] bg-[#FBEEC2] px-4 py-2.5 text-xs font-bold text-[#605951] transition-colors hover:bg-[#ACCEC0]"
                  >
                    <span>City Council Agendas and Hearings</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border border-[#C1B398] bg-[#FBEEC2] px-4 py-2.5 text-xs font-bold text-[#605951] transition-colors hover:border-[#61A6AB] hover:bg-[#ACCEC0]"
                  >
                    <span>Adopted Standards (City Planning)</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 rounded-xl border border-[#C1B398] bg-[#DEEBE5] p-6 sm:p-7">
                <h2 className="font-display text-xl font-bold text-[#605951]">
                  Official Representative and Council Directory
                </h2>
                <ul className="mt-4 divide-y divide-[#C1B398]">
                  {REPRESENTATIVE_LINKS.map((item) => (
                    <li key={item.url} className="py-3.5 first:pt-0 last:pb-0">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-3 rounded-sm"
                      >
                        <div>
                          <span className="font-mono text-[11px] font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5">
                            {item.badge}
                          </span>
                          <p className="mt-1.5 text-sm font-bold text-[#605951] group-hover:underline decoration-[#61A6AB] decoration-2 underline-offset-2">
                            {item.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#605951]">
                            {item.description}
                          </p>
                        </div>
                        <ExternalLink
                          className="mt-1 h-4 w-4 shrink-0 text-[#605951]"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 overflow-hidden rounded-xl border border-[#C1B398] bg-[#DEEBE5] flex flex-col justify-between">
                {!cityHallErr ? (
                  <img
                    src="./src/assets/real/sj_city_hall.jpg"
                    alt="Actual exterior photograph of San Jose City Hall rotunda"
                    referrerPolicy="no-referrer"
                    onError={() => setCityHallErr(true)}
                    className="h-56 w-full object-cover border-b border-[#C1B398]"
                  />
                ) : (
                  <div className="flex h-56 w-full items-center justify-center border-b border-[#C1B398] bg-[#ACCEC0] text-xs font-semibold text-[#605951]">
                    San Jose City Hall
                  </div>
                )}
                <div className="p-6">
                  <p className="text-xs leading-relaxed text-[#605951]">
                    Public comments at San Jose City Hall allow residents to oversee permit reviews,
                    grid upgrades, and enforcement of the December 8 standards directly (HarshLight,
                    CC BY 2.0).
                  </p>
                  <button
                    type="button"
                    onClick={() => onTabChange('letter')}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#61A6AB] bg-[#605951] px-4 py-2.5 text-xs font-bold text-[#FBEEC2] hover:opacity-90 transition-opacity"
                  >
                    <span>Draft a Letter to Your Representative →</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Closing Call to Action Banner */}
            <div className="rounded-xl border border-[#C1B398] bg-[#ACCEC0] p-6 sm:p-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-bold tracking-wider text-[#605951] border-b-2 border-[#605951] pb-0.5 inline-block">
                  AGAINST OR FOR? TAKE ACTION NOW!
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#605951]">
                  Don&rsquo;t Let Project Approvals Happen Without San Jose Residents
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#605951]">
                  Check which Council District you live in, track individual project permits under
                  the new 1,500 foot notice rule, and send a direct letter holding officials
                  accountable for clean energy, noise, water, and utility bill safeguards.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onTabChange('letter')}
                  className="inline-flex items-center gap-2 rounded-md border border-[#61A6AB] bg-[#605951] px-5 py-3 text-xs font-bold text-[#FBEEC2] hover:opacity-90 transition-opacity"
                >
                  <span>Write Your Letter</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="https://www.sanjoseca.gov/your-government/appointees/city-clerk/council-district-locator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border-2 border-[#61A6AB] bg-[#FBEEC2] px-5 py-3 text-xs font-bold text-[#605951] hover:bg-[#DEEBE5] transition-colors"
                >
                  <span>Find Your Council District</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Subview 2: AGAINST OR FOR? TAKE ACTION NOW! Letter Builder */}
        {activeTab === 'letter' && (
          <div key="letter" className="animate-page-enter mt-10 max-w-3xl">
            <div className="rounded-xl border-2 border-[#61A6AB] bg-[#DEEBE5] p-6 sm:p-8">
              <p className="font-mono text-xs font-bold tracking-wider text-[#605951] border-b-2 border-[#61A6AB] pb-0.5 inline-block">
                AGAINST OR FOR? TAKE ACTION NOW!
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#605951]">
                Draft a Letter to Your Senator or Councilmember
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#605951]">
                Select your stance below to generate a personalized letter, copy it to your
                clipboard, and paste it directly into the official U.S. Senate or California
                Legislature contact form.
              </p>

              <div
                className="mt-6 flex flex-wrap gap-2"
                role="group"
                aria-label="Select letter stance"
              >
                <button
                  type="button"
                  aria-pressed={letterStance === 'against'}
                  onClick={() => setLetterStance('against')}
                  className={`rounded-md px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                    letterStance === 'against'
                      ? 'border-2 border-[#61A6AB] bg-[#605951] text-[#FBEEC2]'
                      : 'border border-[#C1B398] bg-[#FBEEC2] text-[#605951] hover:border-[#61A6AB] hover:bg-[#ACCEC0]'
                  }`}
                >
                  Demand Cumulative Studies
                </button>
                <button
                  type="button"
                  aria-pressed={letterStance === 'balanced'}
                  onClick={() => setLetterStance('balanced')}
                  className={`rounded-md px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                    letterStance === 'balanced'
                      ? 'border-2 border-[#61A6AB] bg-[#605951] text-[#FBEEC2]'
                      : 'border border-[#C1B398] bg-[#FBEEC2] text-[#605951] hover:border-[#61A6AB] hover:bg-[#ACCEC0]'
                  }`}
                >
                  Strict Enforcement Oversight
                </button>
                <button
                  type="button"
                  aria-pressed={letterStance === 'for'}
                  onClick={() => setLetterStance('for')}
                  className={`rounded-md px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                    letterStance === 'for'
                      ? 'border-2 border-[#61A6AB] bg-[#605951] text-[#FBEEC2]'
                      : 'border border-[#C1B398] bg-[#FBEEC2] text-[#605951] hover:border-[#61A6AB] hover:bg-[#ACCEC0]'
                  }`}
                >
                  For Regulated Growth
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="letter-name" className="block text-xs font-bold text-[#605951]">
                    Your Name
                  </label>
                  <input
                    id="letter-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-md border border-[#C1B398] bg-[#FBEEC2] px-3.5 py-2 text-sm text-[#605951] placeholder:text-[#605951]/60 focus:border-[#61A6AB] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="letter-district"
                    className="block text-xs font-bold text-[#605951]"
                  >
                    City, Neighborhood, or District
                  </label>
                  <input
                    id="letter-district"
                    type="text"
                    value={senderDistrict}
                    onChange={(e) => setSenderDistrict(e.target.value)}
                    placeholder="e.g., San Jose District 4"
                    className="mt-1.5 w-full rounded-md border border-[#C1B398] bg-[#FBEEC2] px-3.5 py-2 text-sm text-[#605951] placeholder:text-[#605951]/60 focus:border-[#61A6AB] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="letter-preview" className="block text-xs font-bold text-[#605951]">
                  Letter Preview
                </label>
                <textarea
                  id="letter-preview"
                  readOnly
                  rows={9}
                  value={letterText}
                  className="mt-1.5 w-full rounded-md border border-[#C1B398] bg-[#FBEEC2] p-4 font-sans text-xs leading-relaxed text-[#605951] focus:border-[#61A6AB] focus:outline-none sm:text-sm"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyLetter}
                  className="inline-flex items-center gap-2 rounded-md border border-[#61A6AB] bg-[#605951] px-5 py-2.5 text-xs font-bold text-[#FBEEC2] transition-opacity hover:opacity-90"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'Letter Copied' : 'Copy Letter Text'}</span>
                </button>

                <a
                  href="https://www.senate.gov/states/CA/senators.htm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border-2 border-[#61A6AB] bg-[#FBEEC2] px-5 py-2.5 text-xs font-bold text-[#605951] transition-colors hover:bg-[#ACCEC0]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open CA Senator Contact Site</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
