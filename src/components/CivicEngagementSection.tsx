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
  {id: 'outreach', label: 'Ways to Speak Up'},
  {id: 'letter', label: 'Write a Letter'},
];

type LetterStance = 'against' | 'for' | 'balanced';

const REPRESENTATIVE_LINKS = [
  {
    label: 'Email Your California U.S. Senators (Senate.gov)',
    badge: 'Federal · U.S. Senate',
    description: 'Pick your California Senator and send a direct message online.',
    url: 'https://www.senate.gov/states/CA/senators.htm',
  },
  {
    label: 'Find Your State Representatives (California Legislature)',
    badge: 'State · CA Legislature',
    description: 'Type your San Jose address to look up your State Senator and Assemblymember.',
    url: 'https://findyourrep.legislature.ca.gov/',
  },
  {
    label: 'California State Senate Directory',
    badge: 'State · Senate.ca.gov',
    description: 'Office phone numbers and contact forms for every California State Senator.',
    url: 'https://www.senate.ca.gov/senators',
  },
  {
    label: 'Find Your San Jose City Councilmember',
    badge: 'Local · City of San Jose',
    description:
      'Check which Council district you live in so you can follow upcoming project votes.',
    url: 'https://www.sanjoseca.gov/your-government/appointees/city-clerk/council-district-locator',
  },
];

function buildLetterTemplate(stance: LetterStance, senderName: string, district: string): string {
  const nameLine = senderName.trim() || '[Your Name]';
  const locationLine = district.trim() || 'San Jose, CA';

  if (stance === 'against') {
    return `Dear Representative or Councilmember,

I live in ${locationLine}, and I am writing about San Jose City Council's Dec 8 vote ending the data center pause.

Roughly 12 AI data center proposals are back in review. Checking them one by one is not enough. Please require cumulative impact studies for AI related proposals and strictly enforce city rules so electric bills, air quality, and neighborhood noise stay protected.

Sincerely,
${nameLine}
${locationLine}`;
  }

  if (stance === 'for') {
    return `Dear Representative or Councilmember,

I live in ${locationLine}, and I am writing about the data center rules San Jose passed on Dec 8.

San Jose benefits from tech investment, union construction jobs, and local tax revenue. I support letting projects move ahead under the new rules requiring 100% clean power, recycled water cooling, and prevailing wages, as long as grid upgrades do not raise home electric bills.

Sincerely,
${nameLine}
${locationLine}`;
  }

  return `Dear Representative or Councilmember,

I live in ${locationLine}, and I am writing about San Jose's new data center rules passed on Dec 8.

Now that the freeze is over and about 12 projects can advance, strict enforcement matters. Please make sure builders follow every rule, including 100% clean power, the drinking water ban, the 55 dB noise limit, the 25 hour generator testing cap, 1,500 foot notice, and the $50,101 per MW fee.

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
    <section id="make-voice-count" className="animate-page-enter bg-[#FBEEC2] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b-2 border-[#C1B398] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#605951]">
              <span className="border-b-2 border-[#61A6AB] pb-0.5">05. Take Action</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Contact Leaders and Track Permits</span>
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#605951] sm:text-4xl lg:text-5xl">
              How Residents Can Get Involved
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

        {/* Subview 1: Ways to Speak Up */}
        {activeTab === 'outreach' && (
          <div key="outreach" className="animate-page-enter mt-10 space-y-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="flex flex-col justify-between rounded-lg border-2 border-[#61A6AB] bg-[#DEEBE5] p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5">
                      Step 1
                    </span>
                    <Landmark className="h-5 w-5 text-[#605951]" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#605951]">
                    Contact Your Representatives
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#605951]">
                    Send a message to your City Councilmember, State Senator, or U.S. Senators about
                    power bills and project approvals.
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#C1B398] pt-5">
                  <a
                    href="https://www.senate.gov/states/CA/senators.htm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border border-[#61A6AB] bg-[#605951] px-4 py-2.5 text-xs font-bold text-[#FBEEC2] transition-opacity hover:opacity-90"
                  >
                    <span>Message CA U.S. Senators</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href="https://findyourrep.legislature.ca.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border border-[#C1B398] bg-[#FBEEC2] px-4 py-2.5 text-xs font-bold text-[#605951] transition-colors hover:border-[#61A6AB] hover:bg-[#ACCEC0]"
                  >
                    <span>Find Your State Rep</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5">
                      Step 2
                    </span>
                    <Megaphone className="h-5 w-5 text-[#605951]" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#605951]">
                    Follow Energy Filings
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#605951]">
                    Check San José Clean Energy and the California Energy Commission to see how clean
                    power and big projects are reviewed.
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#C1B398] pt-5">
                  <a
                    href="https://sanjosecleanenergy.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border-2 border-[#61A6AB] bg-[#FBEEC2] px-4 py-2.5 text-xs font-bold text-[#605951] transition-colors hover:bg-[#ACCEC0]"
                  >
                    <span>San José Clean Energy</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.energy.ca.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border border-[#C1B398] bg-[#FBEEC2] px-4 py-2.5 text-xs font-bold text-[#605951] transition-colors hover:border-[#61A6AB] hover:bg-[#ACCEC0]"
                  >
                    <span>California Energy Commission</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-lg border border-[#C1B398] bg-[#DEEBE5] p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5">
                      Step 3
                    </span>
                    <CalendarDays className="h-5 w-5 text-[#605951]" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#605951]">
                    Show Up to City Hearings
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#605951]">
                    Around 12 sites still need permits one by one. Neighbors within 1,500 feet get
                    notice and can speak at City Hall (200 E. Santa Clara St.).
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#C1B398] pt-5">
                  <a
                    href="https://www.sanjoseca.gov/your-government/departments-offices/office-of-the-city-clerk/city-council-agendas"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border-2 border-[#61A6AB] bg-[#FBEEC2] px-4 py-2.5 text-xs font-bold text-[#605951] transition-colors hover:bg-[#ACCEC0]"
                  >
                    <span>City Council Agendas</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/planning-division/data-center-and-other-large-energy-use-projects"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border border-[#C1B398] bg-[#FBEEC2] px-4 py-2.5 text-xs font-bold text-[#605951] transition-colors hover:border-[#61A6AB] hover:bg-[#ACCEC0]"
                  >
                    <span>City Planning Rules</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 rounded-xl border border-[#C1B398] bg-[#DEEBE5] p-6 sm:p-7">
                <h2 className="font-display text-xl font-bold text-[#605951]">
                  Official Contact Links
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
                    alt="Exterior photograph of San Jose City Hall rotunda"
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
                    Public comments at City Hall are how residents push for enforcement of the Dec
                    8 standards (HarshLight, CC BY 2.0).
                  </p>
                  <button
                    type="button"
                    onClick={() => onTabChange('letter')}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#61A6AB] bg-[#605951] px-4 py-2.5 text-xs font-bold text-[#FBEEC2] hover:opacity-90 transition-opacity"
                  >
                    <span>Write a Letter →</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Closing Banner */}
            <div className="rounded-xl border border-[#C1B398] bg-[#ACCEC0] p-6 sm:p-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#605951] pb-0.5 inline-block">
                  Speak Up
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#605951]">
                  Do Not Let Permits Pass Quietly
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#605951]">
                  Check your Council district, watch local permits under the 1,500 foot notice rule,
                  and send a message to your representatives.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onTabChange('letter')}
                  className="inline-flex items-center gap-2 rounded-md border border-[#61A6AB] bg-[#605951] px-5 py-3 text-xs font-bold text-[#FBEEC2] hover:opacity-90 transition-opacity"
                >
                  <span>Write a Letter</span>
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

        {/* Subview 2: Write a Letter */}
        {activeTab === 'letter' && (
          <div key="letter" className="animate-page-enter mt-10 max-w-3xl">
            <div className="rounded-xl border-2 border-[#61A6AB] bg-[#DEEBE5] p-6 sm:p-8">
              <p className="font-mono text-xs font-bold text-[#605951] border-b-2 border-[#61A6AB] pb-0.5 inline-block">
                Letter Template
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#605951]">
                Write to Your Senator or Councilmember
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#605951]">
                Pick your stance, add your name, copy the message, and paste it into an official
                contact form.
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
                  Require Combined Studies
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
                  Enforce Every Dec 8 Rule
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
                  Support Regulated Growth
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
                    Neighborhood or District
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
                  rows={8}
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
                  <span>{copied ? 'Copied' : 'Copy Letter'}</span>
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
