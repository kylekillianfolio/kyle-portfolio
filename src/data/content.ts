// All site copy lives here. Based on portfolio-content.md, trimmed so each fact appears once
// per view: the big highlight number is not repeated in the results line below it.
// Strings marked `html` contain inline <strong> emphasis only.

export const site = {
  name: 'Kyle Killian',
  title: 'Kyle Killian · Senior Product Owner · Agentic AI',
  description:
    "Building AI into manufacturing software, and into how product teams work. I'm a Senior Product Owner at Advantive with 8+ years in B2B SaaS, digital commerce and fintech.",
  linkedin: 'https://www.linkedin.com/in/kylekillianmba',
  resume: '/Kyle_Killian_Resume_Public.pdf',
  email: 'kylekillianmba@gmail.com',
};

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Agent team', href: '#agent-team' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  eyebrow: 'Senior Product Owner · Agentic AI · B2B SaaS',
  headline: 'Building AI into manufacturing software, and into how product teams work.',
  // Trimmed for scanning: the impact strip right below carries the ARR, team and acquisition numbers.
  bio: "I'm a Senior Product Owner at Advantive, with 8+ years across B2B SaaS, digital commerce and fintech. My AI Command Center earned Advantive's August 2026 AI Impact Award. Two months later I replaced it with an 8-agent Claude team.",
  status: 'Based in St. Augustine, FL',
};

export const impact = [
  { value: '$150M+', label: 'ARR led across 5 product families' },
  { value: '~42', label: 'engineers across NA, APAC & EMEA' },
  { value: '6,500+', label: 'customers in 88 countries, 3 acquisitions integrated' },
  { value: '12–15 hrs', label: 'saved per week by my agent team' },
  { value: '2x', label: 'throughput on specs and decisions' },
];

export interface WorkCase {
  tabLabel: string; // short name on the case tab
  title: string;
  tag?: string;
  nutshell: string;
  challenge: string;
  solvedLabel?: string; // defaults to 'How I solved it'
  action: string;
  results: string; // html
  // Headline result shown large at the top of the card. Uses figures from `results` only.
  highlight: { value: string; label: string };
  // Prototype screenshots rendered from design/prototypes/ (placeholder data only).
  shots?: { name: string; alt: string }[];
  shotsCaption?: string;
}

export const work = {
  eyebrow: 'Selected work',
  heading: 'Four problems, and what changed',
  cases: [
    {
      shots: [
        {
          name: 'agent-team',
          alt: "Version 2, the agent team's daily view: a roster of 8 roles with their status, today's scheduled runs and hand-offs between agents, and drafts waiting for my review, with guardrails along the bottom.",
        },
        {
          name: 'command-center',
          alt: 'Version 1, the Command Center prototype: panels for today, blockers, release health, competitive intelligence and a living roadmap, with a strip showing what scheduled tasks did this morning.',
        },
      ],
      shotsCaption: "The agent team's daily view (version 2), then the award-winning Command Center it replaced (version 1). Generic recreations with placeholder data; the real ones run on company systems I can't show.",
      highlight: { value: '12–15 hrs', label: 'saved per week by the agent team' },
      tabLabel: 'My AI workflow',
      title: 'From a Command Center to an 8-agent team',
      tag: 'August 2026 AI Impact Award',
      nutshell:
        'My Command Center won the August 2026 AI Impact Award. Two months later I had retired it for an orchestrated team of Claude agents.',
      challenge:
        'One product owner carrying backlogs, releases, competitive tracking and stakeholder updates for global teams in three regions.',
      action:
        'Version 1 was a Command Center that pulled my artifacts, scheduled tasks and skills into one place: calendar, blockers, release health, competitive intelligence and a living roadmap. It won the award, but pressure-tested against my full workload it took too much upkeep. Within two months I replaced it with version 2: a Chief of Staff agent orchestrating 7 specialists, each with a charter and hand-offs, token-efficient context and a UI for visibility.',
      results:
        '<strong>2x throughput</strong> on specs and decisions.',
    },
    {
      shots: [
        {
          name: 'quality-ai',
          alt: 'Quality AI prototype: a control chart for fill weight where every point is still in control but seven are trending up, an AI insight forecasting the line will cross its upper limit in about two hours with a likely cause, and a suggested action a person must confirm or dismiss.',
        },
      ],
      shotsCaption: "Generic recreation of the workflow with placeholder data, not the product's interface.",
      highlight: { value: 'Shipped', label: 'AI agents in Advantive ONE, launched April 2026' },
      tabLabel: 'Quality AI',
      title: 'AI for manufacturing quality',
      nutshell:
        'AI that spots a drifting process before it makes bad product, explains the likely cause, and leaves the decision with the quality engineer.',
      challenge:
        "Quality teams watch control charts across many lines and plants. By the time a chart alarms, product may already be off target, and manufacturers won't hand quality decisions to a black box.",
      action:
        'I own delivery of AI for the InfinityQS and PQ Systems quality (SPC) products through the Advantive ONE intelligence platform: data insights, workspaces, agents, workflows and predictive intelligence. The rule: AI works alongside SPC, not instead of it. It surfaces the risk and the likely cause, and a person confirms the action.',
      results:
        'AI agents, workflows and predictive intelligence <strong>shipping to customers</strong> in <strong>Advantive ONE</strong>, a unified intelligence layer across operational, financial and quality data.',
    },
    {
      shots: [
        {
          name: 'integration-playbook',
          alt: 'Integration playbook prototype for an acquired company three weeks after close: a banner counting single points of failure found and covered, four columns of checks (people and knowledge, customers and revenue, product and tech, ways of working) each with a status, and the path: inventory everything, cover the risk, align to the framework, modernize.',
        },
      ],
      shotsCaption: 'Generic recreation of the playbook with placeholder data.',
      highlight: { value: '90 days', label: 'target from close to all systems live' },
      tabLabel: 'Acquisitions',
      tag: 'Pepperi · Comsense · Commerce Vision',
      title: 'Folding three acquisitions into one way of working',
      nutshell:
        'I was product management lead for three acquisitions, each with a 90-day target from close to all systems live. The job: find the single points of failure fast, cover the risk before customers felt it, and bring each team into the Advantive framework.',
      challenge:
        "Each company was less rigorous than the one it joined: knowledge held by one or two people, custom development tied to customer commitments, legacy code with hard architecture constraints, and no shared way to plan or release. Pepperi's teams were in Israel and Ukraine, integrating while the war in Ukraine went on. Commerce Vision's were in Australia, about half a day ahead of me.",
      action:
        "I wrote the company's integration playbook and ran it after each close. It inventories everything: systems of record, legacy knowledge, single points of failure, at-risk employees and customers, customer commitments, ARR impact, custom development, dependencies, architecture constraints, migration, SKUs and support. Then it moves the team onto Advantive tools, processes and Scrum, and the products from sustainment to modernization. For Commerce Vision I shifted my working hours to overlap with Australia. A Product Owner Bootcamp got new product owners productive faster.",
      results:
        'All three teams <strong>aligned to the Advantive framework</strong> and processes as the acquisition-led portfolio grew to serve <strong>6,500+</strong> customers in 88 countries. <strong>20% faster</strong> product owner ramp-up. Supported a <strong>$200M+</strong> revenue base.',
    },
    {
      shots: [
        {
          name: 'hall-pass-kiosk',
          alt: 'Student kiosk prototype: a grid of name tiles to tap, and a countdown ring for a student who is out.',
        },
        {
          name: 'hall-pass-dashboard',
          alt: "Teacher dashboard prototype: who is out right now, pass counts and times, and today's activity, with an Emergency button.",
        },
      ],
      shotsCaption: 'Generic recreation with placeholder names, to protect student privacy before launch.',
      highlight: { value: 'Zero', label: 'readable student data stored' },
      tabLabel: 'Hall pass',
      title: 'A privacy-first hall pass for schools',
      tag: 'Founded by my wife · Built by me · Pre-launch',
      nutshell:
        'Her idea, from 12 years in the classroom; my build. Together we took it from concept to a deployed web app so students can leave class without interrupting it.',
      solvedLabel: 'How we solved it',
      challenge:
        'Every hall pass pulled a teacher out of instruction, paper logs failed during lockdowns and drills, and schools are wary of vendors holding student data.',
      action:
        "A student sign-out kiosk, live staff board, reports and lockdown snapshot, built with Claude, Next.js, Supabase and Vercel. Student names are encrypted in the school's own browser, and the interface adapts by grade band, from picture-and-audio for early readers to a fast flow for high schoolers.",
      results:
        '<strong>Phase 1 built and tested</strong>, and the service holds none of the encryption keys. Launch and go-to-market underway.',
    },
  ] satisfies WorkCase[],
};

export const aiBuilds = {
  eyebrow: 'Agent team',
  heading: 'My 8-agent AI team',
  me: { name: 'Me', role: 'direction & decisions' },
  chief: { name: 'Chief of Staff', role: 'Orchestrates, routes hand-offs, keeps context lean' },
  specialists: [
    { name: 'Customer SME', role: 'Voice of strategic customers' },
    { name: 'Platform SME', role: 'Platform knowledge and fit' },
    { name: 'Competitive Intel', role: 'Market and competitor analysis' },
    { name: 'Feature Writer', role: 'Drafts specs and features' },
    { name: 'Grooming', role: 'Backlog refinement' },
    { name: 'Program Mgmt', role: 'Releases, risks and dependencies' },
    { name: 'Comms', role: 'Stakeholder updates' },
  ],
  contextShot: {
    name: 'agent-guardrails',
    alt: 'Diagram of how the agents get context: files I own, memory that scheduled jobs keep current, and live systems they can only read, feeding every job run. Beside it, five guardrails built into every prompt.',
    caption: "Generic recreation. The real system runs on company systems and data I can't show.",
  },
  principlesHeading: 'Operating principles',
  principles: [
    {
      title: 'Charters and hand-offs',
      body: 'Every agent has one job, a written charter and a defined hand-off, so work moves cleanly between them.',
    },
    {
      title: 'Connected to live data',
      body: 'Custom MCP connectors I built, plus prebuilt ones, link agents to roadmap, delivery and CRM tools, so they work from live data instead of stale copies.',
    },
    {
      title: 'Scheduled, not prompted',
      body: 'Skills and scheduled tasks keep the system current without someone having to ask.',
    },
  ],
};

export const writing = {
  eyebrow: 'Writing',
  heading: 'Notes from building with agents',
  more: { label: 'More on LinkedIn', href: 'https://www.linkedin.com/in/kylekillianmba/recent-activity/all/' },
  posts: [
    {
      title: 'Two months from current to obsolete',
      blurb: 'My award-winning Command Center, why I retired it, and what carried over to the agent team.',
      href: 'https://www.linkedin.com/posts/kylekillianmba_from-dashboard-to-agent-team-ugcPost-7522294084250734592-vcwg/',
    },
    {
      title: 'An agent is only as available as its first dependency',
      blurb: 'What a cloud outage taught me about the single point of failure in agent workflows.',
      href: 'https://www.linkedin.com/posts/kylekillianmba_m365-aiagents-productmanagement-share-7527055074297126912-Ts-w/',
    },
    {
      title: 'Why I built a Product Command Center',
      blurb: 'Too many tabs, too much context switching, and the first version of working with AI every day.',
      href: 'https://www.linkedin.com/posts/kylekillianmba_honored-to-receive-advantives-ai-impact-share-7496267203978276864-CBOu/',
    },
  ],
};

export const experience = {
  eyebrow: 'Experience',
  heading: "Where I've done it",
  roles: [
    {
      company: 'Advantive',
      title: 'Senior Product Owner · Team Lead, Product Owners · Product Owner',
      dates: '2023 – Present',
      impact:
        'Grew from Product Owner to leading the product owner team. When the company reorganized around general managers, I moved into a senior individual role: I own AI for the quality (SPC) products and still mentor product owners and help with escalations and process fixes. Led product for 3 acquisitions.',
    },
    {
      company: 'Brightway Insurance',
      title: 'Technology Product Manager',
      dates: '2021 – 2022',
      impact:
        'Automated manual accounting, underwriting and policy servicing work with RPA, and built a Power BI tool that helped franchisees rewrite policies hit by carrier non-renewals.',
    },
    {
      company: 'Web.com Group',
      title: 'Product Manager, Domains',
      dates: '2019 – 2020',
      impact:
        "Launched AdultBlock, the portfolio's first brand-protection product. When big-ticket buyers needed sign-off from boards that met quarterly or less, I used the 50% wholesale cost cut I'd negotiated to fund up-front discounts that sped approvals. Also expanded bulk domain management and launched ~8 new top-level domains. Handled Brexit for .eu, where UK owners lost eligibility under EU residency rules and needed a path to keep or replace their names, with .uk as the alternative.",
    },
    {
      company: 'TIAA Bank',
      title: 'Product Manager, Debit Card & World Markets',
      dates: '2018 – 2019',
      impact:
        "Moved 50,000+ customers to new cards during the EverBank-to-TIAA rebrand and added FICO Falcon fraud monitoring, tuning it from live alerts. Held contactless out of that send to protect the timeline, then built the case to launch it at renewal with proper enablement and marketing to drive adoption. Also added three new MarketSafe® CD products.",
    },
    {
      company: 'TIAA · First Citizens Bank',
      title: 'Institutional consulting and financial services leadership',
      dates: '2005 – 2018',
      impact:
        "Hit 164–171% of quota leading New York State's Voluntary Defined Contribution rollout, and ranked top 5 statewide at First Citizens.",
    },
  ],
  credentials: [
    'MBA, Gardner-Webb University',
    'SAFe® 6 POPM',
    'CSPO®',
    'Pragmatic Certified Product Manager',
  ],
};

export const contact = {
  heading: "Let's talk",
  body: "Want to talk agent teams, AI product, or how this site was built? I'm always up for comparing notes.",
  footer: 'This site was designed and built with Claude Code.',
  footerAside:
    "Honestly, I'm not sure which Claude license I use more. My agent team, and the Command Center before it, run on my work one. I built this site, and the hall pass app for my wife's company, on my personal one.",
};
