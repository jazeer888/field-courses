const M = [
{ title:"Start here", refs:["No prerequisites"], steps:[
  {t:"text", h:"What you'll be able to do after this course", plain:"An architect doesn't design a house by picking bricks first. They start from how people will live in it, then check every choice against safety, cost and comfort. The Google Cloud Well-Architected Framework is that habit, written down for systems on Google Cloud.", html:`
    <p>This course is for anyone who designs, builds or runs systems on Google Cloud: developers, DevOps engineers and SREs, platform engineers, architects, engineering managers and people preparing for cloud interviews.</p>
    <p>By the end you'll be able to:</p>
    <ul>
      <li><b>Explain</b> how the framework is organized: six pillars, cross-pillar perspectives, and the core principles behind all of them.</li>
      <li><b>Use</b> SLOs and error budgets to decide when to ship features and when to work on reliability.</li>
      <li><b>Tell apart</b> shared responsibility and Google's shared fate model.</li>
      <li><b>Pick</b> the cost, performance and sustainability levers that don't quietly hurt another pillar.</li>
      <li><b>Review</b> a workload with the framework's questions and the recommendations Google Cloud gives you.</li>
    </ul>`,
   tip:"Each module has at least one checkpoint question. Your first answer is the one that counts, and the explanation tells you why. Progress is saved in your browser."},
  {t:"text", h:"The course on one page", wide:true, html:`
    <p>The framework in one sentence: <b>design for change, measure what users experience, and improve every pillar a little at a time.</b></p>
    <div class="map">
      <div class="part"><h4>Part I · The framework</h4><div class="sub">Pillars, perspectives and core principles</div><ol start="1">
        <li>How the framework is built</li></ol></div>
      <div class="part"><h4>Part II · The six pillars</h4><div class="sub">One module per pillar, each with something to try</div><ol start="2">
        <li>Reliability</li><li>Security, privacy and compliance</li><li>Cost optimization</li><li>Operational excellence</li><li>Performance optimization</li><li>Sustainability</li></ol></div>
      <div class="part"><h4>Part III · Use it</h4><div class="sub">Reviews, tools and your checklist</div><ol start="8">
        <li>Reviewing your architecture</li><li>Final review, cheat sheet and checklist</li></ol></div>
    </div>`},
  {t:"widget", w:"store", h:"The pillars on one architecture", plain:"A building inspector walks around one house and asks different questions: will it stand, is it locked, what does it cost to heat, how easy is it to repair? The pillars do the same for one cloud design.", intro:"One online store on Google Cloud. Start with the overview, then press Next step to light up what each pillar looks at.", tip:"Keep this picture in mind. Every module that follows zooms in on one pillar of this same store."},
  {t:"quiz", q:"What is the Google Cloud Well-Architected Framework, in one line?", o:[
     "A billing program that discounts well-designed projects",
     "Recommendations and principles, organized into pillars, for designing and running workloads on Google Cloud that are secure, efficient, resilient, high-performing and cost-effective",
     "A mandatory checklist that Google audits before you can launch",
     "A list of the Google Cloud services every workload must use"], a:1,
   why:"It's guidance to help architects, developers and operators make better decisions. Nobody audits you against it, and it doesn't mandate services or change prices by itself."}
]},

{ title:"How the framework is built", refs:["Pillars","Perspectives","Core principles"], steps:[
  {t:"text", h:"Six pillars", plain:"Each pillar is one question you ask about the same system: Will it keep running? Is it safe? Is it worth the money? Can we run it calmly? Is it fast enough? Is it wasteful?", html:`
    <div class="pmap">
      <div><b>Operational excellence</b><span>Run, manage and monitor workloads efficiently, and keep improving how you do it.</span></div>
      <div><b>Security, privacy and compliance</b><span>Protect data and systems, respect privacy, and meet regulatory requirements.</span></div>
      <div><b>Reliability</b><span>Design workloads that are resilient and highly available, and recover well from failure.</span></div>
      <div><b>Cost optimization</b><span>Get the most business value from what you spend on Google Cloud.</span></div>
      <div><b>Performance optimization</b><span>Allocate and tune resources so the workload performs well as demand changes.</span></div>
      <div><b>Sustainability</b><span>Build and run workloads that use energy and resources efficiently.</span></div>
    </div>
    <p>Each pillar is a set of <b>principles</b>, and each principle has concrete <b>recommendations</b>. Sustainability became a full pillar in early 2026. Older material calls the whole thing the Google Cloud Architecture Framework.</p>`,
   tip:"Google's security pillar has the longest name: security, privacy and compliance. Expect privacy and regulation questions in it, not only firewalls and keys."},
  {t:"text", h:"Pillars and perspectives", wide:true, plain:"A pillar looks at one quality across every kind of system. A perspective looks at one kind of system across every quality, like a checklist written specifically for restaurants that still covers safety, cost and hygiene.", get html(){return `
    <div class="tw"><table><thead><tr><th></th><th>Pillar</th><th>Perspective</th></tr></thead><tbody>
      <tr><td><b>Focus</b></td><td>One non-functional area, such as reliability</td><td>One technology or industry, across all six pillars</td></tr>
      <tr><td><b>Examples</b></td><td>Reliability, cost optimization, sustainability</td><td>AI and ML, financial services</td></tr>
      <tr><td><b>Use it when</b></td><td>You're checking one quality of any workload</td><td>Your workload is that kind of system, and you want guidance written for it</td></tr>
    </tbody></table></div>
    ${dgWrap(matrixSVG({label:"Google Cloud framework: six pillars as columns, each made of principles and recommendations; perspectives such as AI and ML or financial services cut across all six pillars.",
   cols:[["Operational","excellence"],["Security,","privacy and","compliance"],["Reliability"],["Cost","optimization"],["Performance","optimization"],["Sustainability"]],
   rows:[["AI and ML","guidance for AI workloads, across all six pillars"],["Financial services","guidance for that industry, across all six pillars"]]}),"Pillars are columns; a perspective runs across all six for one kind of workload.")}`;},
   tip:"Building an AI workload? Read the AI and ML perspective alongside the pillars. It covers concerns the general pillars only touch on."},
  {t:"widget", w:"cards_core", h:"Five core principles behind every pillar", plain:"These five ideas show up again and again, whichever pillar you read. Learn them first and the rest of the framework makes more sense.",
   intro:"Open each core principle to see what it looks like in practice, and what doing the opposite looks like.",
   tip:"If you remember only one, remember 'design for change'. Most of the other principles are ways to make change cheap and safe."},
  {t:"widget", w:"sort_pillars", h:"Sort it: which pillar?", plain:"Every recommendation has a home pillar, even when it helps others too. Sorting a few is the fastest way to get a feel for each pillar.",
   intro:"Put each recommendation in the pillar it belongs to.",
   tip:"Spot VMs save money, and autoscaling helps cost too. The question is which pillar the recommendation is mainly about."},
  {t:"quiz", q:"Your team is building a fraud-detection model for a bank on Google Cloud. Besides the six pillars, which part of the framework is most directly written for you?", o:[
     "None; the pillars are all there is",
     "Only the cost optimization pillar",
     "The AI and ML perspective and the financial services perspective, which apply the pillars to those kinds of workloads",
     "The sustainability pillar only"], a:2,
   why:"Perspectives are cross-pillar views for a technology or industry. This workload is both AI and financial services, so both perspectives apply, alongside the six pillars."}
]},

{ title:"Reliability", refs:["Pillar · reliability","SLOs and error budgets"], steps:[
  {t:"text", h:"Reliability principles", plain:"Reliable isn't the same as perfect. A bus service that's on time 99% of the time and tells you when it isn't is reliable enough for most people, and far cheaper than one that promises 100%.", html:`
    <p>The reliability pillar's principles:</p>
    <ol>
      <li>Define reliability based on user-experience goals.</li>
      <li>Set realistic targets for reliability.</li>
      <li>Build highly available systems through resource redundancy.</li>
      <li>Take advantage of horizontal scalability.</li>
      <li>Detect potential failures by using observability.</li>
      <li>Design for graceful degradation.</li>
      <li>Perform testing for recovery from failures.</li>
      <li>Perform testing for recovery from data loss.</li>
      <li>Conduct thorough postmortems.</li>
    </ol>
    <p>The first two matter most. Google's guidance is to make a system reliable enough for user happiness, and no more: every extra nine costs money and slows down change.</p>`},
  {t:"text", h:"SLOs and error budgets", wide:true, plain:"An error budget is a spending allowance for failure. If your target is 99.9%, you're allowed to fail 0.1% of the time. While there's budget left you can take risks and ship features; when it runs out, you slow down and fix reliability.", get html(){return `
    <ul>
      <li>An <b>SLI</b> measures what users experience, such as the share of checkout requests that succeed.</li>
      <li>An <b>SLO</b> is the target for that SLI over a window, such as 99.9% over 30 days. Google recommends SMART targets: specific, measurable, achievable, relevant and time-bound.</li>
      <li>The <b>error budget</b> is the gap between 100% and the SLO. At 99.9% over 30 days that's about 43 minutes of full downtime, or the equivalent in partial failures.</li>
    </ul>
    ${dgWrap(budgetSVG(),"Not to scale: the budget slice is drawn wider so you can see it.")}
    <p>The budget turns arguments into data. Product teams want features; operators want stability. With an error budget, both agree in advance: ship freely while budget remains, and prioritize reliability work when it's spent.</p>`;},
   tip:"Partial failures count too. Forty minutes of 30% errors uses as much budget as twelve minutes of a full outage."},
  {t:"widget", w:"budget", h:"Simulate: a month of incidents against the error budget", plain:"Pick an SLO and switch incidents on. Watch how fast a stricter target runs out of budget, and what the team should do next.",
   intro:"The store's checkout SLO is measured over 30 days. Choose a target, then add this month's incidents.",
   tip:"Try the same four incidents at 99.5%, 99.9% and 99.95%. The incidents don't change, only what they mean for the team."},
  {t:"text", h:"Redundancy and graceful degradation", wide:true, plain:"A theatre has two exits for safety, and if the lights fail, the show goes on by torchlight instead of everyone going home.", get html(){return `
    <p>Redundancy works at three levels, and Google is clear that the level must match the workload: replicate across <b>machines</b>, across <b>zones</b>, and for critical systems across <b>regions</b>. A critical database shouldn't live in only one region.</p>
    ${dgWrap(availSVG(),"Chains multiply, so every extra hard dependency lowers the total. Independent copies multiply the chance of failure instead, so the pair is far more available than either copy.")}
    <p><b>Graceful degradation</b> means keeping the important things working when demand or failure exceeds what you can handle:</p>
    <ul>
      <li>Throttle requests or drop excess load at the frontend rather than letting everything slow to a halt.</li>
      <li>Return partial results when a non-essential dependency fails.</li>
      <li>Run overload tests to see what actually happens at the limit.</li>
    </ul>
    <p>When something does go wrong, run a <b>blameless postmortem</b> with criteria agreed in advance for which incidents get one.</p>`;}},
  {t:"widget", w:"avail", h:"Calculate: what availability can checkout reach?", plain:"Every dependency a request needs multiplies in. A second independent copy of a weak part helps a lot; you can't add copies of a third party.",
   intro:"Checkout needs all four of these. Change each part's availability and the number of independent copies (for example across zones), and compare with a 99.9% SLO.",
   tip:"Even with redundant servers and databases, the payment provider limits you. That's where graceful degradation comes in: accept the order and charge later. The figures are illustrative, not published Google Cloud SLAs."},
  {t:"quiz", q:"Checkout's SLO is 99.9% over 30 days. Two weeks in, incidents have used the whole error budget. What does the error budget approach suggest?", o:[
     "Ship features faster to make up for lost time",
     "Lower the SLO to 99% for the rest of the month",
     "Ignore it; the budget resets next month",
     "Slow down risky releases and prioritize reliability work until the budget recovers"], a:3,
   why:"That's the deal the error budget makes in advance: budget left means room to take risks, budget spent means reliability comes first. Changing the target mid-month or ignoring it removes the point of having one."},
  {t:"quiz", q:"A search service is overloaded at a traffic peak. Which is an example of graceful degradation?", o:[
     "Serve simpler, cached results and reject excess requests at the frontend so the service stays up for most users",
     "Let every request queue until the servers catch up",
     "Restart all servers at once",
     "Show every user an error page until traffic drops"], a:0,
   why:"Graceful degradation keeps the core working with reduced quality instead of failing completely. Unlimited queueing and mass restarts usually make overload worse, and an error page for everyone is the failure you're trying to avoid."}
]},

{ title:"Security, privacy and compliance", refs:["Pillar · security","Shared fate"], steps:[
  {t:"text", h:"Security principles", plain:"Security that's added at the end is like fitting locks after the house is built: possible, but there's always a window you missed.", html:`
    <ul>
      <li><b>Implement security by design</b>: build controls in from the first design, not after launch.</li>
      <li><b>Implement zero trust</b>: never trust, always verify. Every request is checked, whether it comes from inside the network or not.</li>
      <li><b>Implement shift-left security</b>: find problems early, in code, pipelines and infrastructure templates.</li>
      <li><b>Implement preemptive cyber defense</b>: use threat intelligence to act before attacks land.</li>
      <li><b>Use AI securely and responsibly</b>, for example following Google's Secure AI Framework (SAIF).</li>
      <li><b>Use AI for security</b>: let AI help analyze threats and findings.</li>
      <li><b>Meet regulatory, compliance and privacy needs.</b></li>
    </ul>`},
  {t:"text", h:"Shared responsibility and shared fate", wide:true, plain:"Shared responsibility is a contract that says who does what. Shared fate is the landlord also handing you good locks, a checklist and insurance, because if you're burgled, it's their problem too.", get html(){return `
    <p><b>Shared responsibility</b>: Google always secures the underlying infrastructure. You always own your <b>data</b> and your <b>access policies</b>. Everything in between depends on the service type (IaaS, PaaS, SaaS or functions), and on your industry and location.</p>
    <p><b>Shared fate</b> is Google's name for going further: an ongoing partnership where Google helps you use the cloud securely, because most breaches come from misconfiguration, not from the provider. It includes:</p>
    <ul>
      <li>Secure-by-default settings, and blueprints and landing zones with security built in.</li>
      <li>Tools such as Security Command Center and organization policies to find and prevent misconfiguration.</li>
      <li>Assured Workloads for regulated environments, and the Risk Protection Program, which connects customers with cyber insurance.</li>
    </ul>
    <p>Shared fate doesn't replace shared responsibility. Your data and access policies are still yours.</p>
    ${dgWrap(sharedSVG({label:"Shared responsibility on Google Cloud: you always own data and access policies, Google always secures the infrastructure, and the middle depends on the service type. Shared fate adds help from Google with your part.", prov:"Google",
   cols:[["IaaS","e.g. Compute Engine"],["PaaS, functions","managed platforms"],["SaaS","e.g. Google Workspace"]],
   rows:["Data and access policies","Application code and settings","Operating system and patches","Infrastructure"],
   cells:[["you","you","you"],["you","you","both"],["you","prov","prov"],["prov","prov","prov"]],
   banner:["Shared fate","Google also helps with your part: secure defaults, blueprints and landing zones, Security Command Center"]}),"Your data and access policies are always yours; shared fate means Google helps you get them right.")}`;},
   tip:"Start new environments from a secure landing zone blueprint rather than a blank project. It's the cheapest security you'll ever get."},
  {t:"widget", w:"sort_shared", h:"Sort it: Google or you?", plain:"For each task, decide whether Google does it as part of running the cloud, or you do it as part of what you build on top.",
   intro:"Put each responsibility on the right side.",
   tip:"Data and access policies are always yours. If you're unsure, ask: whose decision is this?"},
  {t:"quiz", q:"A team says: \"Google has shared fate, so Google is responsible for who can read our storage buckets.\" What's wrong with that?", o:[
     "Nothing; shared fate moves all responsibility to Google",
     "Shared fate only applies to on-premises systems",
     "Shared fate means Google gives you secure defaults, blueprints and tools, but you still own your data and access policies",
     "Storage buckets are always public, so no one is responsible"], a:2,
   why:"Shared fate is Google helping you get configuration right. It doesn't change shared responsibility: access policies and data are always the customer's."},
  {t:"quiz", q:"Your app's admin pages are reachable by anyone on the office network, with no further checks. Which principle does this break most directly?", o:[
     "Zero trust: every request should be authenticated and authorized, wherever it comes from",
     "Shift-left security",
     "Use AI for security",
     "Meet regulatory needs"], a:0,
   why:"Trusting a request because it comes from 'inside' is exactly what zero trust rejects. Google Cloud offers tools such as Identity-Aware Proxy to check identity and context on every request."}
]},

{ title:"Cost optimization", refs:["Pillar · cost optimization"], steps:[
  {t:"text", h:"Cost principles and levers", wide:true, plain:"Spending less isn't always saving. Saving is spending only on what brings value, and knowing which is which.", get html(){return `
    <p>The cost pillar's principles: <b>align cloud spending with business value</b>, <b>foster a culture of cost awareness</b>, <b>optimize resource usage</b>, and <b>optimize continuously</b>.</p>
    <div class="tw"><table><thead><tr><th>Lever</th><th>What it does</th></tr></thead><tbody>
      <tr><td><b>Visibility</b></td><td>Billing reports, labels on resources, budgets and alerts, the FinOps hub, and billing export to BigQuery for your own analysis.</td></tr>
      <tr><td><b>Usage</b></td><td>Rightsize from recommendations, remove idle resources, autoscale, and let storage move to cheaper classes automatically with Autoclass.</td></tr>
      <tr><td><b>Rates</b></td><td>Committed use discounts (1 or 3 years) for steady usage, sustained use discounts that apply automatically to eligible VMs, and Spot VMs for fault-tolerant work.</td></tr>
    </tbody></table></div>
    ${dgWrap(costSVG(),"Capacity sized for the peak pays for the whole red area every day. Capacity that follows demand pays only for a thin margin above it. Illustrative numbers.")}`;},
   tip:"Spot VMs are much cheaper but can be stopped at short notice. Use them for batch jobs that checkpoint and retry, never for the only copy of a critical service."},
  {t:"widget", w:"costsim", h:"Simulate: cut the bill for an online store", plain:"Switch levers on and off. Some savings are pure waste removed; others are paid for by another pillar, and the widget says which.",
   intro:"The store costs $9,000 a month. Try to save at least 30% without hurting reliability, security or operations.",
   tip:"You can get past 40% with the first five levers. The last two shift risk onto other pillars."},
  {t:"quiz", q:"A nightly data-processing job can restart from checkpoints, and finishing an hour late is fine. Which pricing option fits best?", o:[
     "A three-year committed use discount",
     "Spot VMs, because the job tolerates interruption and the discount is large",
     "The largest on-demand machine available",
     "Running it on the production web servers"], a:1,
   why:"Spot VMs suit fault-tolerant, flexible work. A three-year commitment is for steady, always-on usage. A huge on-demand machine pays full price, and sharing the web servers puts customers at risk."},
  {t:"quiz", q:"Finance can't tell which team is behind a sudden jump in the bill. Which practice fixes this first?", o:[
     "Buy more committed use discounts",
     "Move everything to one project",
     "Label resources by team and service, and set budgets with alerts per team",
     "Turn off monitoring to save money"], a:2,
   why:"Cost awareness starts with attribution. Labels let billing reports and BigQuery exports group spend by team, and budgets with alerts catch the next jump early."}
]},

{ title:"Operational excellence", refs:["Pillar · operational excellence"], steps:[
  {t:"text", h:"Operational excellence principles", wide:true, plain:"A fire brigade drills when there's no fire. When the alarm rings, everyone knows their role, the checklist is ready, and afterwards they talk through what to do better.", get html(){return `
    <ol>
      <li>Ensure operational readiness and performance using CloudOps.</li>
      <li>Manage incidents and problems.</li>
      <li>Manage and optimize cloud resources.</li>
      <li>Automate and manage change.</li>
      <li>Continuously improve and innovate.</li>
    </ol>
    <p>For incidents, the guidance is concrete:</p>
    <ul>
      <li>Define <b>roles</b>: an incident commander who coordinates, investigators, a communicator who keeps people informed, and technical experts.</li>
      <li>Keep <b>runbooks</b> and a <b>knowledge base</b> of past incidents, and centralize incident management.</li>
      <li>Hold <b>blameless post-incident reviews</b> and automate responses where you can.</li>
    </ul>
    ${dgWrap(pipeSVG(),"Each release is small, reaches a few users first, and can be undone automatically. A bad change costs minutes, not an evening.")}`;}},
  {t:"widget", w:"deploy", h:"Simulate: ship a bad release four ways", plain:"Every team ships a bug sooner or later. The difference between a blip and an outage is how much traffic sees it and how fast you can undo it.",
   intro:"The same broken release goes out four ways. Compare how many users are hit and for how long.",
   tip:"Canary releases with automated analysis are how many teams keep error budget spending under control."},
  {t:"quiz", q:"During a big incident, five engineers are all debugging and nobody is updating customers or deciding what to try next. What's missing?", o:[
     "More engineers",
     "A faster database",
     "A bigger error budget",
     "Clear incident roles, especially an incident commander and a communicator"], a:3,
   why:"Google's incident guidance assigns roles so coordination and communication don't get lost while everyone investigates. More people without roles usually makes it worse."}
]},

{ title:"Performance optimization", refs:["Pillar · performance optimization"], steps:[
  {t:"text", h:"Performance principles", wide:true, plain:"A good shop adds checkout staff before the Saturday rush, not after the queue is out the door, and sends them home when it's quiet.", get html(){return `
    <ul>
      <li><b>Plan resource allocation</b>: define performance requirements for each layer, check quotas, and load test.</li>
      <li><b>Take advantage of elasticity</b>: autoscale (for example targeting around 75% CPU), scale ahead of known peaks, use predictive autoscaling, and let serverless services scale to zero.</li>
      <li><b>Promote modular design</b>: loosely coupled, stateless services that scale independently and handle concurrency.</li>
      <li><b>Continuously monitor and improve performance</b>: set SMART objectives, profile, and measure user-centric signals. Google's HEART framework (Happiness, Engagement, Adoption, Retention, Task success) is one way to choose them.</li>
    </ul>
    ${dgWrap(scaleSVG(),"Two levers for speed: serve repeat work from a cache close to users, and let a rule add servers when metrics show demand rising (and remove them after).")}`;},
   tip:"Stateless services are easiest to scale: any instance can serve any request, so adding instances just works."},
  {t:"widget", w:"scale", h:"Explore: fixed servers versus autoscaling", plain:"Traffic rises in the evening and falls at night. A fixed number of servers is too few at the peak or too many the rest of the day.",
   intro:"One day of traffic. Try fixed sizes, then autoscaling at about 75% busy, and compare overloaded hours with server-hours paid for.",
   tip:"Autoscaling helps performance and cost at once. It also helps sustainability: idle servers still use energy."},
  {t:"quiz", q:"A flash sale starts at 09:00 every Friday, and the first ten minutes are always slow while autoscaling catches up. What's the best fix?", o:[
     "Scale up ahead of the known peak, for example with a schedule or predictive autoscaling, and keep autoscaling for the rest",
     "Turn autoscaling off and run peak capacity all week",
     "Tell customers to wait ten minutes",
     "Raise the autoscaling target to 95% CPU"], a:0,
   why:"Reactive autoscaling has a lag, so known peaks deserve capacity in advance. Running peak capacity all week wastes money, and a 95% target leaves even less headroom for the spike."}
]},

{ title:"Sustainability", refs:["Pillar · sustainability"], steps:[
  {t:"text", h:"Sustainability principles", plain:"The greenest electricity is the electricity you don't use, and where it comes from matters too. Sustainability in the cloud is doing the same work with less, in cleaner places, at cleaner times.", html:`
    <p>Google is responsible for the sustainability <b>of</b> the cloud: efficient datacenters and cleaner energy. You're responsible for sustainability <b>in</b> the cloud: what you run, where, and how efficiently. The pillar's principles:</p>
    <ul>
      <li>Use regions that consume low-carbon energy.</li>
      <li>Optimize AI and ML workloads for energy efficiency.</li>
      <li>Optimize resource usage, and develop energy-efficient software.</li>
      <li>Optimize data and storage.</li>
      <li>Continuously measure and improve.</li>
      <li>Promote a culture of sustainability, and align with industry guidelines.</li>
    </ul>`,
   tip:"Google Cloud shows a low-carbon indicator for some regions in its region picker. For flexible batch work, choosing one of those can cut emissions without changing any code."},
  {t:"widget", w:"sort_sus", h:"Sort it: does this reduce the workload's impact?", plain:"Most sustainability wins are also cost wins: less idle hardware, less stored data, smarter placement.",
   intro:"Decide whether each habit reduces the workload's environmental impact.",
   tip:"Notice how many of these are the same moves as in the cost module."},
  {t:"quiz", q:"Which of these is the customer's part of sustainability on Google Cloud?", o:[
     "Buying clean energy for Google's datacenters",
     "Designing more efficient datacenter cooling",
     "Choosing low-carbon regions for flexible work and removing idle resources",
     "Building new datacenters"], a:2,
   why:"Datacenter energy and design are sustainability of the cloud, which is Google's part. What you run, where you run it and how much sits idle is sustainability in the cloud, which is yours."}
]},

{ title:"Reviewing your architecture", refs:["Active Assist","Architecture Center"], steps:[
  {t:"text", h:"How to review against the framework", wide:true, plain:"A review is a check-up: standard questions, honest answers, a ranked list of what to fix, and a date for the next one.", get html(){return `
    <p>Google Cloud doesn't require a single formal tool to review against the framework. Teams typically combine:</p>
    <ul>
      <li><b>The framework's own questions and recommendations</b>, pillar by pillar, worked through with the team that builds and runs the workload.</li>
      <li><b>Active Assist recommendations</b>, generated from your actual usage: idle and oversized VMs, unused resources, security and performance suggestions, and sustainability insights.</li>
      <li><b>The Architecture Center</b>, with reference architectures and design guides to compare your design against.</li>
      <li><b>Agent skills</b>: Google publishes skills for AI coding agents that help assess a workload against the framework's pillars, with assessment questions and a validation checklist.</li>
    </ul>
    <p>Turn the findings into a prioritized plan, fix the highest risks first, and review again after significant changes.</p>
    ${dgWrap(reviewSVG({label:"Reviewing on Google Cloud as a loop: the framework's questions, Active Assist and the Architecture Center feed an assessment, a prioritized plan, fixes for the highest risks, and another review after significant changes.", hot:1, center:"review after big changes",
   inputs:[["Framework questions","pillar by pillar"],["Active Assist","from actual usage"],["Architecture Center","reference designs"]],
   loop:[["1 · Assess","with the team"],["2 · Prioritize","highest risks first"],["3 · Fix","plan and implement"],["4 · Review again","after big changes"]]}),"Several inputs, one loop: assess, prioritize, fix, and review again.")}`;},
   tip:"Recommendations from Active Assist only see what's deployed. Design decisions, processes and incident readiness still need the human conversation."},
  {t:"widget", w:"review", h:"Simulate a mini review", plain:"Answer honestly for a system you know, or imagine a small online store. Each 'no' becomes a high-priority item and each 'partly' a medium one.",
   intro:"Eight questions in the spirit of the framework, one or two per pillar.",
   tip:"Run the real version with the team. Disagreements about the answers are often where the risks are."},
  {t:"widget", w:"cards_tradeoffs", h:"Every fix has a price: trade-offs between pillars", plain:"Pillars pull against each other. Good architects say the trade-off out loud and choose on purpose.",
   intro:"Open each decision to see which pillar gains and which one pays.",
   tip:"Write big trade-offs into a decision record. Documenting your architecture is one of the framework's core principles."},
  {t:"quiz", q:"Active Assist shows 40 recommendations for your project. What's the best way to use them in a review?", o:[
     "Apply all 40 automatically",
     "Ignore them; only the questionnaire matters",
     "Delete the project and start again",
     "Prioritize them by impact alongside the findings from the team discussion, and track them in the improvement plan"], a:3,
   why:"Recommendations from usage data are valuable input, but they need judgment: some conflict with design decisions or other pillars. Combine them with what the team review finds and prioritize together."}
]},

{ title:"Final review", refs:["All modules"], steps:[
  {t:"text", h:"The pillars on one architecture, revisited", wide:true, plain:"Same store, same pillars. Now you know what each one asks.", get html(){return storeRevisit();}},
  {t:"text", h:"How it all connects", wide:true, html:`
    <div class="chain"><span class="k">Core principles</span><b>→</b><span>6 pillars</span><b>→</b><span>Perspectives</span><b>→</b><span>User-focused SLOs</span><b>→</b><span class="x">Error budget</span><b>→</b><span>Review + recommendations</span><b>→</b><span>Prioritized plan</span><b>→</b><span class="k">Improve and repeat</span></div>
    <p>Design for change, simplify, decouple and stay stateless. Check the workload against six pillars, plus a perspective if one fits. Set SLOs from what users experience and let the error budget decide between features and reliability. Review with the team and with Google Cloud's recommendations, fix the biggest risks first, and go again.</p>`},
  {t:"text", h:"Cheat sheet", html:`
    <dl class="glo">
      <dt>Six pillars</dt><dd>Operational excellence; security, privacy and compliance; reliability; cost optimization; performance optimization; sustainability.</dd>
      <dt>Perspective</dt><dd>A cross-pillar view for a technology or industry, such as AI and ML or financial services.</dd>
      <dt>Core principles</dt><dd>Design for change, document your architecture, simplify and use managed services, decouple, stay stateless.</dd>
      <dt>Error budget</dt><dd>100% minus the SLO. Budget left: ship. Budget spent: fix reliability.</dd>
      <dt>Graceful degradation</dt><dd>Keep the core working with reduced quality instead of failing completely.</dd>
      <dt>Shared fate</dt><dd>Google helps you configure securely (defaults, blueprints, tools); you still own data and access.</dd>
      <dt>Discounts</dt><dd>Committed use (1–3 years, steady usage), sustained use (automatic), Spot VMs (interruptible work).</dd>
      <dt>Low-carbon regions</dt><dd>Run flexible work where the grid is cleaner.</dd>
    </dl>`},
  {t:"quiz", q:"A startup runs its only database in one zone, has no SLOs, gives every engineer owner rights on the project, and has no budget alerts. Which first steps cover the biggest risks?", o:[
     "Add a CDN and rewrite the frontend",
     "Replicate the database across zones, define user-focused SLOs, move to least-privilege access, and set budgets with alerts",
     "Buy three-year committed use discounts for everything",
     "Move to a low-carbon region and stop there"], a:1,
   why:"Those four fixes hit the highest risks across reliability, operations, security and cost. The other options are optimizations that ignore the biggest gaps, and a three-year commitment before understanding usage risks locking in waste."},
  {t:"quiz", q:"Why does the framework recommend making a system 'just reliable enough for user happiness' rather than as reliable as possible?", o:[
     "Because reliability doesn't matter to users",
     "Because Google's infrastructure is already 100% reliable",
     "Because every extra nine costs more and slows down change; the error budget lets you spend the rest on features",
     "Because SLOs are optional"], a:2,
   why:"Users can't tell 99.99% from 99.999% in many cases, but you pay for the difference in cost and slower releases. The error budget is how you spend the gap on purpose."},
  {t:"widget", w:"results", h:"Your results and next steps",
   intro:"Here's how you did, and a short checklist to run against one real workload. Tick items off as you go; it's saved in your browser."}
]}
];

const D = {
  cloud:{name:"Google Cloud", zone:"Zone", zones:"zones", edge:"Cloud CDN · Cloud Armor", lb:"Cloud Load Balancing", app:"managed instance group", db:"Cloud SQL (HA)", iam:"IAM", obs:"Cloud Monitoring",
    p:{rel:"Reliability",sec:"Security, privacy and compliance",cost:"Cost optimization",ops:"Operational excellence",perf:"Performance optimization",sus:"Sustainability"}, mod:{rel:2,sec:3,cost:4,ops:5,perf:6,sus:7},
    overview:"One online store, the example used in every module. Each of the six pillars asks a different question about the same design; perspectives such as AI and ML add advice for particular kinds of workload. Press Next step to see which parts each pillar shapes."},
  P:{ops:"Operational excellence",sec:"Security, privacy and compliance",rel:"Reliability",cost:"Cost optimization",perf:"Performance optimization",sus:"Sustainability"},
  sorters:{
    pillars:{labels:["Operational excellence","Security, privacy and compliance","Reliability","Cost optimization","Performance optimization","Sustainability"],items:[
      ["Assign incident roles and keep runbooks up to date",0,"Incident management is an operational excellence principle."],
      ["Check every request's identity, even from inside the network",1,"That's zero trust, a security principle."],
      ["Replicate the critical database across regions",2,"Redundancy for high availability is reliability."],
      ["Label resources by team and set budgets with alerts",3,"Attribution and budgets build cost awareness."],
      ["Use Spot VMs for interruptible batch jobs",3,"It's mainly a pricing decision, so it's cost optimization."],
      ["Run load tests and check quotas before launch",4,"Planning resource allocation is performance optimization."],
      ["Run flexible batch jobs in a low-carbon region",5,"Choosing cleaner regions is a sustainability principle."],
      ["Define SLOs based on what users experience",2,"Reliability starts from user-experience goals."],
      ["Use autoscaling and scale ahead of known peaks",4,"Taking advantage of elasticity is a performance principle."],
      ["Hold blameless post-incident reviews and track the actions",0,"Continuous improvement after incidents is operational excellence."]]},
    shared:{labels:["Google","You"],items:[
      ["Physical security of Google datacenters",0,"The underlying infrastructure is always Google's."],
      ["The hardware and network that run Google Cloud",0,"Infrastructure is the provider's on every service type."],
      ["Deciding who can read objects in a Cloud Storage bucket",1,"Access policies are always the customer's."],
      ["Classifying which of your data is sensitive",1,"Data is always yours."],
      ["Patching the guest OS on a Compute Engine VM you manage",1,"On infrastructure you manage, the guest OS is yours."],
      ["Running the servers behind a fully managed database service",0,"On managed services the provider runs the infrastructure."],
      ["Granting IAM roles to your engineers",1,"Access policies are yours, even with secure defaults."],
      ["Providing secure blueprints and landing zones to start from",0,"That's part of Google's shared fate approach."]]},
    sus:{labels:["Reduces impact","Doesn't help"],items:[
      ["Run flexible batch jobs in a region with a low-carbon indicator",0,"Same work, cleaner energy."],
      ["Keep every VM at peak size all day 'just in case'",1,"Idle capacity still draws power. Autoscale instead."],
      ["Let serverless services scale to zero when there's no traffic",0,"Nothing runs, nothing is consumed."],
      ["Keep every log and backup forever with no lifecycle rules",1,"Storage without a purpose uses energy and hardware every day."],
      ["Delete idle VMs and disks flagged by recommendations",0,"Removing unused resources cuts both cost and emissions."],
      ["Retrain a large model from scratch every night when nothing has changed",1,"Wasteful compute; retrain when the data or need actually changes."]]}
  },
  cards:{
    core:[
      {t:"Design for change",r:[["In practice","Small, frequent, reversible changes; automated tests and deployments; architecture that can evolve.","g"],["Anti-pattern","A design that needs a big-bang migration for every new requirement.","b"]]},
      {t:"Document your architecture",r:[["In practice","Up-to-date diagrams and decision records that explain why, not only what.","g"],["Anti-pattern","Knowledge that lives only in one engineer's head.","b"]]},
      {t:"Simplify your design and use fully managed services",r:[["In practice","Let Google run databases, queues and platforms so your team focuses on what's unique.","g"],["Anti-pattern","Running and patching your own database cluster for no business reason.","b"]]},
      {t:"Decouple your architecture",r:[["In practice","Services that talk through clear APIs or queues, and can be changed, scaled and deployed separately.","g"],["Anti-pattern","One change that requires redeploying everything.","b"]]},
      {t:"Use a stateless architecture",r:[["In practice","Keep session and state in managed storage, so any instance can serve any request and scaling is easy.","g"],["Anti-pattern","Users logged out whenever an instance restarts.","b"]]}],
    tradeoffs:[
      {t:"Replicate the database across two regions",r:[["Gains","Reliability: survives a regional outage.","g"],["Pays","Cost: a second copy. Performance: cross-region replication can add write latency.","b"]]},
      {t:"Move batch work to Spot VMs",r:[["Gains","Cost: large discounts.","g"],["Pays","Reliability: VMs can be stopped at short notice, so jobs must checkpoint and retry.","b"]]},
      {t:"Put Identity-Aware Proxy in front of internal tools",r:[["Gains","Security: every request is checked, in line with zero trust.","g"],["Pays","Operational excellence: another component to configure and troubleshoot.","b"]]},
      {t:"Keep detailed logs for years",r:[["Gains","Security and compliance: a long audit trail.","g"],["Pays","Cost and sustainability: storage grows forever. Set retention by purpose and move old logs to colder storage.","b"]]},
      {t:"Run in the region closest to most users",r:[["Gains","Performance: lower latency.","g"],["Pays","Sustainability: that region may not have the lowest-carbon energy. For flexible work, consider a cleaner region.","b"]]},
      {t:"Split the monolith into many microservices",r:[["Gains","Performance and reliability: parts scale and fail independently.","g"],["Pays","Operational excellence: more services to deploy, monitor and secure.","b"]]}]
  },
  avail:{target:99.9,comps:[
    ["Global load balancer",4,"Managed and spread across zones",1],
    ["App servers",1,"One VM to start",1],
    ["Database",2,"A single-zone instance to start",1],
    ["Payment provider API",3,"A third party you can't duplicate",1]],
    okMsg:"Look at which part limits you now. It's usually the one you can't add copies of.",
    badMsg:"Find the weakest link and add an independent copy, for example in a second zone."},
  cost:{commit:"Buy committed use discounts for steady compute and the database",archive:"the Archive storage class"},
  deployNote:"Small, automated, reversible changes are how the operational excellence pillar keeps change safe.",
  review:{intro:"Answer for a small online store, or for a workload you know.",planTitle:"Improvement plan, highest priority first",high:"High",med:"Medium",qs:[
    ["rel","Do critical flows have SLOs based on what users experience, with an error budget policy?","Define user-focused SLOs and agree what happens when the error budget runs out."],
    ["rel","Is the critical database replicated across zones, and has a restore been tested?","Replicate across zones and run a restore test."],
    ["sec","Do people and services have only the IAM roles they need?","Replace broad roles such as Owner with least-privilege roles."],
    ["sec","Does every request to internal tools get identity checks, wherever it comes from?","Put internal tools behind identity-aware access in line with zero trust."],
    ["cost","Are resources labeled by team, with budgets and alerts?","Label resources and set per-team budgets with alerts."],
    ["ops","Are there incident roles, runbooks and blameless post-incident reviews?","Define incident roles, write runbooks and start blameless reviews."],
    ["perf","Does the workload autoscale, with capacity added ahead of known peaks?","Add autoscaling and scheduled or predictive scaling for known peaks."],
    ["sus","Do you place flexible work in low-carbon regions and remove idle resources?","Move flexible jobs to low-carbon regions and clean up idle resources monthly."]]},
  checkTitle:"Google Cloud Well-Architected starter checklist for one workload",
  checklist:[
    "Critical user journeys are listed, each with a user-focused SLO",
    "There's an agreed error budget policy: what changes when the budget runs out",
    "The critical database is replicated across zones (or regions, if the business needs it), and restores are tested",
    "The workload degrades gracefully under overload: throttling, partial results, overload tests",
    "IAM follows least privilege; no one has broad roles they don't need",
    "Internal tools are protected with identity-aware access, in line with zero trust",
    "Environments start from a secure landing zone or blueprint, with organization policies",
    "Resources are labeled by team and service, with budgets and alerts",
    "Steady usage is covered by commitments; interruptible work runs on Spot VMs",
    "Incident roles, runbooks and blameless post-incident reviews are in place",
    "The workload autoscales and is load tested before launch",
    "Flexible work runs in low-carbon regions, and idle resources are cleaned up regularly"],
  readNext:[
    ["Google Cloud Well-Architected Framework","https://docs.cloud.google.com/architecture/framework"],
    ["Reliability pillar","https://docs.cloud.google.com/architecture/framework/reliability"],
    ["Security, privacy and compliance pillar","https://docs.cloud.google.com/architecture/framework/security"],
    ["Sustainability pillar","https://docs.cloud.google.com/architecture/framework/sustainability"],
    ["Google Cloud Architecture Center","https://docs.cloud.google.com/architecture"]],
  goodMsg:"You have a solid working grasp of the Google Cloud Well-Architected Framework. Next, walk one real workload through the pillars with its team and set an error budget policy.",
  reviseMsg:"Review the modules where you missed questions. The reference chips next to each module show which pillar to read in the Google Cloud documentation."
};
/*@@WIDGETS@@*/
/* error budget simulator */
W.budget=function(el){
  const SL=[99,99.5,99.9,99.95,99.99];
  const IN=[["Bad deploy: every checkout fails",12,1],["Slow database: 30% of checkouts time out",40,0.3],["Payment retries: 5% of checkouts fail",180,0.05],["Zone outage before failover",25,1]];
  S.w.eb=S.w.eb||{s:2,on:{}};
  const v=S.w.eb, slo=SL[v.s], budget=(100-slo)/100*30*24*60;
  const used=IN.reduce((a,x,i)=>a+(v.on[i]?x[1]*x[2]:0),0);
  const left=budget-used, pctUsed=budget?used/budget*100:0;
  const cls=pctUsed>=100?"bad":pctUsed>=75?"warn":"ok";
  const msg=pctUsed>=100?"<b>Budget exhausted.</b> Freeze risky releases, put the team on reliability work, and don't ship new features to this flow until the budget recovers.":pctUsed>=75?"<b>Most of the budget is gone.</b> Slow down, ship only low-risk changes, and fix the biggest cause of failures.":pctUsed>0?"<b>Budget left.</b> The team can keep shipping features and taking reasonable risks.":"<b>Full budget.</b> Room to experiment. If you never spend any budget, the SLO may be stricter than users need.";
  el.innerHTML=`<div class="fields"><div class="field"><span class="wlabel">Checkout SLO over 30 days</span><div class="seg">${SL.map((s,i)=>`<button type="button" class="${i===v.s?"on":""}" data-i="${i}">${s}%</button>`).join("")}</div></div></div>
    <div class="wlabel" style="margin:12px 0 8px">This month's incidents</div>
    <div class="evbtns">${IN.map((x,i)=>`<button type="button" class="evbtn ${v.on[i]?"on":""}" data-k="${i}"><b>${v.on[i]?"✓ ":""}${esc(x[0])}</b><small>${dur(x[1])} × ${Math.round(x[2]*100)}% of requests = ${dur(x[1]*x[2])} of budget</small></button>`).join("")}</div>
    <div class="meter ${cls==="ok"?"":cls==="warn"?"warn":"over"}" style="margin-top:12px"><i style="width:${Math.min(100,Math.max(2,pctUsed))}%"></i></div>
    <div class="stats"><div class="stat"><div class="v">${dur(budget)}</div><div class="l">error budget this month</div></div>
      <div class="stat"><div class="v">${dur(used)}</div><div class="l">used by incidents</div></div>
      <div class="stat"><div class="v">${left<0?"−"+dur(-left):dur(left)}</div><div class="l">${left<0?"over budget":"left"}</div></div></div>
    <div class="notice ${cls}">${msg}</div>
    <p style="font-size:13px;color:var(--muted)">Budget = (100% − SLO) × 30 days. Partial failures count in proportion: 40 minutes at 30% errors uses 12 minutes of budget. Illustrative incidents.</p>`;
  el.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{v.s=+b.dataset.i;save();W.budget(el);});
  el.querySelectorAll(".evbtn").forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(v.on[k])delete v.on[k];else v.on[k]=1;save();W.budget(el);});
};
