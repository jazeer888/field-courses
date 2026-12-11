const M = [
{ title:"Start here", refs:["No prerequisites"], steps:[
  {t:"text", h:"What you'll be able to do after this course", plain:"A building inspector doesn't ask whether the lights turn on today. They ask whether the building will survive a fire, a storm and twenty years of use. The AWS Well-Architected Framework is that inspection for a system running on AWS.", html:`
    <p>This course is for anyone who designs, builds or runs systems on AWS: developers, DevOps and platform engineers, architects, engineering managers and people preparing for cloud interviews. You don't need to have used the Well-Architected Tool before.</p>
    <p>By the end you'll be able to:</p>
    <ul>
      <li><b>Explain</b> what the framework is, how AWS restructured it in November 2026, and how pillars, capabilities and best practices fit together.</li>
      <li><b>Name</b> the six pillars and the main idea behind each: operational excellence, security, reliability, performance efficiency, cost optimization and sustainability.</li>
      <li><b>Calculate</b> the availability of a chain of components and pick a disaster recovery strategy from a recovery target.</li>
      <li><b>Spot</b> the trade-offs between pillars instead of treating every best practice as free.</li>
      <li><b>Run</b> a Well-Architected review: questions, high and medium risk issues, an improvement plan, milestones and lenses.</li>
    </ul>`,
   tip:"Each module has at least one checkpoint question. Your first answer is the one that counts, and the explanation tells you why. Progress is saved in your browser, so you can leave and come back."},
  {t:"text", h:"The course on one page", wide:true, html:`
    <p>The framework fits in one sentence: <b>ask the same structured questions about every workload, find the risks, fix the biggest ones first, and ask again later.</b> The modules follow that path.</p>
    <div class="map">
      <div class="part"><h4>Part I · The framework</h4><div class="sub">What it is and how it's organized</div><ol start="1">
        <li>How the framework is built</li></ol></div>
      <div class="part"><h4>Part II · The six pillars</h4><div class="sub">One module per pillar, each with something to try</div><ol start="2">
        <li>Reliability</li><li>Security</li><li>Cost optimization</li><li>Operational excellence</li><li>Performance efficiency</li><li>Sustainability</li></ol></div>
      <div class="part"><h4>Part III · Use it</h4><div class="sub">Reviews, tools and your checklist</div><ol start="8">
        <li>Reviews, the Well-Architected Tool and lenses</li><li>Final review, cheat sheet and checklist</li></ol></div>
    </div>`},
  {t:"widget", w:"store", h:"The pillars on one architecture", plain:"A building inspector walks around one house and asks different questions: will it stand, is it locked, what does it cost to heat, how easy is it to repair? The pillars do the same for one cloud design.", intro:"One online store on AWS. Start with the overview, then press Next step to light up what each pillar looks at.", tip:"Keep this picture in mind. Every module that follows zooms in on one pillar of this same store."},
  {t:"quiz", q:"What is the AWS Well-Architected Framework, in one line?", o:[
     "A certification exam that proves an architecture is secure",
     "A list of AWS services you are required to use",
     "A consistent set of questions and best practices for finding risks in a workload's architecture, used in a constructive review",
     "A billing feature that lowers your AWS invoice"], a:2,
   why:"AWS describes a review as a constructive conversation about architectural decisions, not an audit. It isn't a certification, it doesn't mandate services, and it doesn't change your bill by itself. It tells you where the risks are."}
]},

{ title:"How the framework is built", refs:["Framework · Nov 2026","Cloud Foundations"], steps:[
  {t:"text", h:"Six pillars", plain:"A pillar is one way of looking at the same system. Like a car inspection that checks brakes, emissions and fuel economy separately, each pillar asks its own set of questions about the same workload.", html:`
    <div class="pmap">
      <div><b>Operational excellence</b><span>Running and monitoring systems, and continually improving processes and procedures.</span></div>
      <div><b>Security</b><span>Protecting information and systems: confidentiality and integrity of data, managing who can do what, detecting security events.</span></div>
      <div><b>Reliability</b><span>A workload performing its intended function correctly and consistently, and recovering quickly from failure.</span></div>
      <div><b>Performance efficiency</b><span>Using computing resources efficiently to meet requirements, and keeping that efficiency as demand and technology change.</span></div>
      <div><b>Cost optimization</b><span>Delivering business value at the lowest price point by avoiding unnecessary costs.</span></div>
      <div><b>Sustainability</b><span>Minimizing the environmental impact of running cloud workloads.</span></div>
    </div>
    <p>A <b>workload</b> is the thing you review: in the Well-Architected Tool's words, a set of components that deliver business value. An online store, a payments API or a data pipeline can each be one workload.</p>`,
   tip:"Sustainability is the newest pillar and the one people forget. If someone lists five pillars, they learned an older version."},
  {t:"text", h:"The November 2026 structure: foundations, then workloads", wide:true, plain:"Before you inspect each flat in a building, you check the foundations they all share. AWS now splits the framework the same way: things you set up once for the whole organization, and things you check for each workload.", get html(){return `
    <p>On 16 November 2026 AWS consolidated the six separate pillar whitepapers into one Framework document, moved almost every best practice to a standard template, and added a new area called <b>Cloud Foundations</b>.</p>
    ${dgWrap(pillarsSVG({label:"The AWS Well-Architected Framework as a house: six pillars hold up each workload, lenses add questions for kinds of workload, and Cloud Foundations sits underneath for the whole organization.",
   roof:"Cloud Workloads: checked for every workload",
   pillars:[[["Operational","excellence"],"OPS"],[["Security"],"SEC"],[["Reliability"],"REL"],[["Performance","efficiency"],"PERF"],[["Cost","optimization"],"COST"],[["Sustainability"],"SUS"]],
   band:["Lenses","add questions for a kind of workload: Serverless, SaaS, Generative AI, Machine Learning, IoT…"],
   detail:"Each pillar → capabilities (e.g. REL09, backups) → best practices (e.g. REL09-BP01)",
   base:["Cloud Foundations","set up once for the whole organization",["7 capabilities: multi-account environment · identity and access · central observability ·","resources and inventory · security and compliance · cloud financial management ·","networking and connectivity"]]}),"The framework as a house: Cloud Foundations underneath, six pillars for every workload, lenses across them.")}
    <p>Best practice IDs read as <b>pillar + capability number + BP + number</b>. REL09-BP01 is the first best practice in the ninth reliability capability. You'll see IDs like SEC02-BP02 and COST01-BP01 throughout this course.</p>`;},
   tip:"Older blogs and courses talk about per-pillar 'design principles' and separate pillar whitepapers. The questions they describe still exist, but the current document is organized by capabilities. When the two disagree, go with the current AWS docs."},
  {t:"text", h:"Words you'll hear in every review", html:`
    <dl class="glo">
      <dt>Workload</dt><dd>A set of components that together deliver business value. The unit you review.</dd>
      <dt>Pillar</dt><dd>One of six areas of concern: operational excellence, security, reliability, performance efficiency, cost optimization, sustainability.</dd>
      <dt>Capability</dt><dd>A group of related best practices inside a pillar or inside Cloud Foundations, such as REL09 for backups.</dd>
      <dt>Best practice</dt><dd>One specific thing a well-architected workload does, with an ID such as SEC02-BP02 "Use temporary credentials".</dd>
      <dt>Review</dt><dd>Going through the questions for a workload with the team that owns it. A constructive conversation, not an audit.</dd>
      <dt>HRI / MRI</dt><dd>High risk issue and medium risk issue: the risks a review finds, based on the answers.</dd>
      <dt>Improvement plan</dt><dd>The prioritized list of fixes that comes out of a review.</dd>
      <dt>Milestone</dt><dd>A saved snapshot of a workload's state at a point in time, so you can compare later reviews against it.</dd>
      <dt>Lens</dt><dd>An extra set of questions and best practices for a specific technology or industry, such as Serverless or Financial Services.</dd>
    </dl>`},
  {t:"widget", w:"sort_pillars", h:"Sort it: which pillar?", plain:"Every best practice lives in exactly one pillar, even when it helps others too. Sorting a few real ones is the fastest way to get a feel for what each pillar cares about.",
   intro:"These are real best practices from the current framework. Put each one in its pillar.",
   tip:"Several of these help more than one pillar. Autoscaling saves money too, and backups matter for security. The pillar is where AWS files it, based on its main purpose."},
  {t:"text", h:"The shared responsibility model", wide:true, plain:"When you rent a flat, the landlord keeps the roof and the wiring safe, and you lock your own front door. AWS looks after the cloud itself; you look after what you put in it.", get html(){return `
    <p>AWS is responsible for security <b>of</b> the cloud: the hardware, software, networking and facilities that run every service. You are responsible for security <b>in</b> the cloud, and how much that covers depends on the service.</p>
    <div class="tw"><table><thead><tr><th>Service type</th><th>Example</th><th>You manage</th></tr></thead><tbody>
      <tr><td>Infrastructure you configure</td><td>Amazon EC2 virtual servers</td><td>The guest operating system and its patches, application software, and security group (firewall) rules.</td></tr>
      <tr><td>Managed services</td><td>Amazon S3, Amazon DynamoDB</td><td>Data classification, encryption options, backups, versioning, replication and IAM permissions. AWS runs the servers.</td></tr>
    </tbody></table></div>
    ${dgWrap(sharedSVG({label:"Shared responsibility on AWS: with EC2 you manage the operating system, application, settings and data; with managed services such as S3 and DynamoDB AWS runs the servers and software while you manage settings, data and access. AWS always secures hosts, network and facilities.", prov:"AWS",
   cols:[["Infrastructure you configure","e.g. Amazon EC2"],["Managed services","e.g. Amazon S3, DynamoDB"]],
   rows:["Data and access (IAM)","Settings: firewall rules, backups","Application software","Operating system and patches","Hosts, network, facilities"],
   cells:[["you","you"],["you","you"],["you","prov"],["you","prov"],["prov","prov"]]}),"The line moves with the service: the more AWS manages, the less you patch. Data and access are always yours.")}
    <p>The same idea appears in other pillars. For sustainability, AWS optimizes the sustainability <b>of</b> the cloud (efficient shared infrastructure, renewable power, water stewardship) and you optimize sustainability <b>in</b> the cloud (how much you run and for how long).</p>`;},
   tip:"Managed services move work to AWS, but never all of it. Permissions and data classification are always yours."},
  {t:"quiz", q:"Your team runs a web app on Amazon EC2 instances. A critical vulnerability is announced in the Linux kernel. Who patches the operating system on those instances?", o:[
     "Your team, because the guest operating system on EC2 is the customer's responsibility",
     "AWS, because it owns the hardware",
     "AWS, but only if you have a support plan",
     "Nobody needs to, because EC2 instances are isolated from each other"], a:0,
   why:"On EC2 you manage the guest operating system and its patches. AWS patches the hardware and the virtualization layer underneath. Isolation between instances doesn't protect your own instance from being attacked through its kernel."},
  {t:"quiz", q:"Which of these belongs to Cloud Foundations rather than to a workload pillar?", o:[
     "Choosing the right instance size for one application",
     "Setting up a multi-account environment with organization-wide guardrails",
     "Writing a runbook for one service's on-call engineers",
     "Adding a read replica to one application's database"], a:1,
   why:"Cloud Foundations covers what you set up once for the whole organization: accounts, identity, central observability, inventory, security and compliance, financial management and networking. The other three options are decisions about one workload."}
]},

{ title:"Reliability", refs:["Pillar · REL01–REL13","DR strategies"], steps:[
  {t:"text", h:"What reliability covers", plain:"A reliable shop opens every day, and when the power goes out it has a plan to reopen fast. Reliability is about doing the job correctly and recovering quickly when something breaks, because something always does.", html:`
    <p>The reliability pillar focuses on <b>resilience</b>: the ability to recover from failures and keep working through disruptions. Its capabilities are grouped into four areas.</p>
    <div class="tw"><table><thead><tr><th>Area</th><th>Capabilities</th><th>The question it answers</th></tr></thead><tbody>
      <tr><td><b>Foundations</b></td><td class="num">REL01–REL02</td><td>Do service quotas and the network leave room for growth and failover?</td></tr>
      <tr><td><b>Workload architecture</b></td><td class="num">REL03–REL05</td><td>Is the system designed so one failure doesn't take everything down?</td></tr>
      <tr><td><b>Change management</b></td><td class="num">REL06–REL08</td><td>Do you monitor, adapt to demand and deploy changes safely?</td></tr>
      <tr><td><b>Failure management</b></td><td class="num">REL09–REL13</td><td>Can you back up, withstand failures, test them and recover from disaster?</td></tr>
    </tbody></table></div>`},
  {t:"text", h:"Availability in numbers", wide:true, plain:"\"Three nines\" sounds close to perfect, but it still allows a working day of downtime a year. Each extra nine cuts the allowed downtime by ten, and usually costs a lot more to reach.", get html(){return `
    <p><b>Availability</b> is the percentage of time a workload is available for use.</p>
    <div class="tw"><table><thead><tr><th>Availability</th><th>Downtime allowed per year</th></tr></thead><tbody>
      <tr><td class="num">99%</td><td>3 days 15 hours</td></tr>
      <tr><td class="num">99.9%</td><td>8 hours 45 minutes</td></tr>
      <tr><td class="num">99.95%</td><td>4 hours 22 minutes</td></tr>
      <tr><td class="num">99.99%</td><td>52 minutes</td></tr>
      <tr><td class="num">99.999%</td><td>5 minutes</td></tr>
    </tbody></table></div>
    <p>Two rules do most of the math. <b>Hard dependencies multiply</b>: three components at 99.99% in a chain give 99.99% × 99.99% × 99.99% ≈ 99.97%. <b>Independent redundant copies</b> combine the other way: two copies at 99.9% fail together only 0.1% × 0.1% of the time, so the pair reaches 99.9999%.</p>
    ${dgWrap(availSVG(),"Chains multiply, so every extra hard dependency lowers the total. Independent copies multiply the chance of failure instead, so the pair is far more available than either copy.")}
    <p>You can also estimate availability from how often things fail and how fast you fix them: <span class="mono">MTBF ÷ (MTBF + MTTR)</span>. A component that fails every 150 days and takes 1 hour to repair is about 99.97% available.</p>`;},
   tip:"AWS also separates the data plane (the part that serves requests) from the control plane (the part that creates and changes resources). Data planes generally aim for higher availability, so a highly available design shouldn't need to create new resources during a failure to keep working."},
  {t:"widget", w:"avail", h:"Calculate: what does the whole store achieve?", plain:"A chain is as weak as its links multiplied together. Adding a second copy of a weak link helps a lot. Adding copies of a link you can't control doesn't help at all.",
   intro:"An online store needs every one of these four parts to take an order. Change each part's availability and how many independent copies run, and watch the whole workload against a 99.9% target.",
   tip:"Start by adding a second copy of the app servers and the database. Then notice that the payment provider now limits you, and you can't add copies of someone else's API. That's when you design for graceful degradation, for example accepting the order and charging later. The figures here are illustrative, not published AWS SLAs."},
  {t:"text", h:"Recovery objectives: RTO and RPO", wide:true, plain:"If your laptop is stolen, two questions matter: how long until you're working again, and how much work you lost since the last backup. RTO is the first question, RPO is the second.", get html(){return `
    <ul>
      <li><b>Recovery time objective (RTO)</b>: the maximum acceptable delay between the interruption of service and its restoration.</li>
      <li><b>Recovery point objective (RPO)</b>: the maximum acceptable time since the last data recovery point. In other words, how much data you can afford to lose.</li>
    </ul>
    ${dgWrap(rtoSVG(),"RPO looks back from the disaster to the last recovery point; RTO looks forward to when service is back.")}
    <p>Both are business decisions, not technical ones. Best practice REL13-BP01 is to define them per workload, and REL13-BP02 is to use a recovery strategy that actually meets them.</p>
    <p>One trap catches many teams: <b>replication is not a backup</b>. If someone deletes a table or ransomware encrypts your data, replication copies the damage to the other side within seconds. You still need point-in-time backups (REL09-BP01), and they should be secured and encrypted (REL09-BP02).</p>`;}},
  {t:"widget", w:"dr", h:"Pick a disaster recovery strategy", plain:"Insurance gets more expensive the faster it pays out. Disaster recovery works the same way: the shorter your RTO and RPO, the more of a second environment you keep running all the time.",
   intro:"Set the business's recovery targets, and the widget picks the cheapest of AWS's four strategies that meets both. Click any strategy to see how it works.",
   tip:"Ask the business what an hour of downtime and an hour of lost orders actually cost. That number, not engineering taste, decides between pilot light and warm standby."},
  {t:"quiz", q:"An order flow calls three services in a row. Each one has 99.99% availability, and all three must work. What's the best availability the flow can reach?", o:[
     "99.99%, because the components are all equally good",
     "99.999%, because three components back each other up",
     "About 99.7%",
     "About 99.97%"], a:3,
   why:"Hard dependencies multiply: 0.9999 × 0.9999 × 0.9999 ≈ 0.9997. Components in a chain don't back each other up; each one is another way to fail. 99.7% would be the answer for three components at 99.9%."},
  {t:"quiz", q:"The business needs a recovery time of a few minutes and can lose at most a few seconds of data. Which is the cheapest strategy that meets both?", o:[
     "Backup and restore",
     "Pilot light",
     "Warm standby",
     "Multi-site active/active"], a:2,
   why:"AWS describes warm standby as RPO in seconds and RTO in minutes: a scaled-down but fully working copy that scales up on failover. Pilot light recovers in tens of minutes with data minutes old. Active/active also works but costs the most, so it isn't the cheapest fit."}
]},

{ title:"Security", refs:["Pillar · SEC01–SEC11"], steps:[
  {t:"text", h:"How the security pillar is organized", plain:"Security in the cloud is the same job as security in an office: know who is inside, give them only the keys they need, lock away what's valuable, watch the doors, and practise what to do when something goes wrong.", html:`
    <p>AWS asks you to understand the shared responsibility model first, then groups the pillar into four areas.</p>
    <div class="tw"><table><thead><tr><th>Area</th><th>Capabilities</th></tr></thead><tbody>
      <tr><td><b>Security governance and operations</b></td><td>Detection (SEC04), incident response (SEC10)</td></tr>
      <tr><td><b>Identity and access management</b></td><td>Identity management (SEC02), permissions management (SEC03)</td></tr>
      <tr><td><b>Data protection</b></td><td>Data classification (SEC07), protecting data at rest (SEC08), protecting data in transit (SEC09)</td></tr>
      <tr><td><b>Infrastructure and application protection</b></td><td>Protecting networks (SEC05), protecting compute (SEC06), application security (SEC11)</td></tr>
    </tbody></table></div>`},
  {t:"text", h:"Identity first", plain:"A hotel key card works for your room and only for your stay. If you lose it on day three, it stops working at checkout anyway. Good cloud credentials behave like that key card, not like a master key cut years ago.", html:`
    <p>The identity management capability (SEC02) has a short list of best practices that prevent a large share of real incidents:</p>
    <ul>
      <li><b>SEC02-BP01</b> Identify principals and identity use cases: know every human and machine that needs access, and why.</li>
      <li><b>SEC02-BP02</b> Use temporary credentials: roles and short-lived tokens instead of long-lived access keys.</li>
      <li><b>SEC02-BP03</b> Store and use secrets securely: in a secrets manager, never in code, config files or chat.</li>
      <li><b>SEC02-BP05</b> Audit and rotate credentials periodically.</li>
    </ul>
    <p>Permissions management (SEC03) then decides what each identity may do. The guiding idea is least privilege: grant only what a task needs, and remove it when the task ends.</p>`,
   tip:"A leaked long-lived key works until someone notices. A leaked temporary credential stops working on its own, often within an hour."},
  {t:"widget", w:"sort_shared", h:"Sort it: AWS or you?", plain:"For each task, decide whether AWS does it as part of running the cloud, or you do it as part of what you build on top.",
   intro:"Put each responsibility on the right side of the shared responsibility model.",
   tip:"If a task involves your data, your permissions or your configuration, it's yours, even on a fully managed service."},
  {t:"quiz", q:"A developer pastes a long-lived access key into the app's config file so it can read a database. Which best practice is the most direct fix?", o:[
     "Encrypt the config file at rest",
     "Move the config file to a private repository",
     "Give the app a role with temporary credentials, so there's no long-lived key to leak",
     "Rotate the key once a year"], a:2,
   why:"SEC02-BP02 says to use temporary credentials. A role removes the long-lived key entirely. Encrypting or hiding the file still leaves a key that works forever if it leaks, and yearly rotation leaves months of exposure."},
  {t:"quiz", q:"Your logs show an unknown IP address downloading files from a storage bucket at 3 a.m. Which two capabilities should already have been in place?", o:[
     "Compute protection and networking",
     "Detection and incident response, so the access raises an alert and the team knows what to do next",
     "Cost management and tagging",
     "Performance monitoring and autoscaling"], a:1,
   why:"Detection (SEC04) is what turns a log line into an alert someone sees. Incident response (SEC10) means the team has a prepared, practised plan for containing it. Without both, this event is found weeks later, if ever."}
]},

{ title:"Cost optimization", refs:["Pillar · COST01–COST10"], steps:[
  {t:"text", h:"Cloud financial management", plain:"A household budget doesn't mean never spending money. It means knowing where the money goes, deciding on purpose, and checking regularly. Cloud cost works the same way.", html:`
    <p>AWS defines <b>cloud financial management</b> as the practice of planning, tracking and optimizing what an organization spends in the cloud. It's the first capability of the pillar, and the rest builds on it.</p>
    <div class="tw"><table><thead><tr><th>Area</th><th>Capabilities</th><th>In short</th></tr></thead><tbody>
      <tr><td><b>Effective cloud financial management</b></td><td class="num">COST01</td><td>Budgets, forecasts, goals and an owner for cost</td></tr>
      <tr><td><b>Expenditure and usage awareness</b></td><td class="num">COST02–COST04</td><td>Know who spends what, and remove what nobody uses</td></tr>
      <tr><td><b>Cost-efficient resources</b></td><td class="num">COST05–COST07</td><td>Pick the right service, size and pricing model</td></tr>
      <tr><td><b>Continuous optimization</b></td><td class="num">COST08–COST10</td><td>Keep reviewing as prices, services and usage change</td></tr>
    </tbody></table></div>
    <p>Examples from COST01: establish cloud budgets and forecasts (BP01), implement goals and targets (BP02), track the project lifecycle (BP03), and keep up to date with new service releases (BP04).</p>`},
  {t:"text", h:"Waste versus trade-off", wide:true, plain:"Throwing away food you never eat is waste. Skipping meals to save money is a trade-off, and you pay for it somewhere else. Good cost work removes the first kind and makes the second kind on purpose.", get html(){return `
    <p>The common levers, roughly in the order to pull them:</p>
    <ol>
      <li><b>Remove what nobody uses</b>: unattached disks, old snapshots, idle load balancers, forgotten test environments.</li>
      <li><b>Turn off what isn't needed right now</b>: dev and test environments outside working hours.</li>
      <li><b>Rightsize</b>: move servers that run mostly idle to a smaller size.</li>
      <li><b>Commit</b>: for the steady baseline that's left, use Savings Plans or Reserved Instances in exchange for a lower rate.</li>
      <li><b>Pick the right storage class</b>: move old data to cheaper tiers.</li>
    </ol>
    <p>Anything after that usually takes something from another pillar: fewer zones, less logging, smaller safety margins. That can still be the right call, but it's a decision, not a saving.</p>
    ${dgWrap(costSVG(),"Capacity sized for the peak pays for the whole red area every day. Capacity that follows demand pays only for a thin margin above it. Illustrative numbers.")}`;},
   tip:"Rightsize before you commit. A one-year commitment to oversized servers locks the waste in for a year."},
  {t:"widget", w:"costsim", h:"Simulate: cut the bill for an online store", plain:"Switch levers on and off and watch the monthly bill. Some savings are free. Some are paid for by another pillar, and the widget tells you which.",
   intro:"The store costs $9,000 a month. Try to save at least 30% without weakening reliability, security or operations.",
   tip:"You can get past 40% using only the first five levers. The last two save money by quietly moving risk onto other pillars."},
  {t:"quiz", q:"Which of these changes lowers the bill without making any other pillar worse?", o:[
     "Running production in one Availability Zone instead of two",
     "Stopping dev and test environments outside working hours",
     "Turning off application logs",
     "Removing encryption to save on key management"], a:1,
   why:"Idle dev and test servers at night produce nothing, so stopping them is pure waste removed. One zone trades away reliability, no logs trades away operations and security, and no encryption trades away security."},
  {t:"quiz", q:"Your team wants to buy a one-year commitment discount for production compute. What should come first?", o:[
     "Rightsizing the servers, so you commit only to capacity you really need",
     "Buying a three-year commitment instead, for a bigger discount",
     "Moving all logs to archive storage",
     "Nothing; commitments are always the first step"], a:0,
   why:"A commitment discounts whatever you commit to, including waste. Rightsize first, then commit to the steady baseline that's left. A longer term increases the risk of paying for capacity you no longer need."}
]},

{ title:"Operational excellence", refs:["Pillar · OPS01–OPS07"], steps:[
  {t:"text", h:"Prepare, operate, evolve", wide:true, plain:"A good restaurant kitchen preps before service, runs service calmly with everyone knowing their station, and talks through what went wrong after closing. Operational excellence is that rhythm for software.", get html(){return `
    <p>The pillar's seven capabilities fall into three phases:</p>
    <div class="tw"><table><thead><tr><th>Phase</th><th>What it's about</th></tr></thead><tbody>
      <tr><td><b>Prepare</b></td><td>Adopt change flow processes with quality gates, mitigate deployment risks, and establish workload supportability for production.</td></tr>
      <tr><td><b>Operate</b></td><td>Observe from multiple perspectives, derive essential insights, and create an effective event response.</td></tr>
      <tr><td><b>Evolve</b></td><td>Learn and evolve from events, so the same problem doesn't come back.</td></tr>
    </tbody></table></div>
    <p>Concrete best practices from the change capability (OPS03): adopt a configuration, build and release pipeline (BP01), test and validate any and all changes (BP02), and fully automate integration and deployment (BP04).</p>
    ${dgWrap(pipeSVG(),"Each release is small, reaches a few users first, and can be undone automatically. A bad change costs minutes, not an evening.")}`;}},
  {t:"widget", w:"deploy", h:"Simulate: ship a bad release four ways", plain:"Every team eventually ships a bug. What separates a small incident from a big one is how much of your traffic the bug reaches before you notice, and how fast you can undo it.",
   intro:"The same broken release goes out with four different deployment methods. Compare how many users are hit and for how long.",
   tip:"Canary releases only protect you if the pipeline compares the new version's health against the old one and rolls back on its own. A canary that a human has to watch is just a slower rollout."},
  {t:"text", h:"Learning from events", plain:"A pilot who lands safely after an engine failure still files a report, so every other pilot learns from it. The goal is the lesson, not the blame.", html:`
    <p>The evolve phase turns incidents into improvements:</p>
    <ul>
      <li>Write a <b>post-incident analysis</b> for anything that hurt customers: what happened, why, and what you'll change.</li>
      <li>Keep it <b>blameless</b>. Ask what made the mistake easy to make, not who made it. People who fear blame hide the details you need.</li>
      <li>Turn the findings into <b>tracked work items</b> with owners, and check they get done.</li>
      <li>Share the lessons beyond the team that had the incident.</li>
    </ul>`,
   tip:"If the same alert fires every week and the fix is always manual, that's a sign the evolve step is missing."},
  {t:"quiz", q:"Releases often break production and take an hour to undo. Which change gives the biggest improvement?", o:[
     "Deploy less often, so there are fewer releases to break",
     "Require a senior engineer to approve every change",
     "Move releases through an automated pipeline with tests, small batches, health checks and automatic rollback",
     "Add more servers so the system can absorb errors"], a:2,
   why:"OPS03 is about pipelines, testing every change and full automation, and the pillar's deployment-risk capability is about limiting the blast radius. Deploying less often makes each release bigger and riskier. Manual approval doesn't catch what tests and health checks catch, and more servers don't fix a bug."}
]},

{ title:"Performance efficiency", refs:["Pillar · PERF01–PERF05"], steps:[
  {t:"text", h:"Five capabilities", wide:true, plain:"Picking the right vehicle matters more than driving it faster: a bicycle for the city, a lorry for a house move. Performance efficiency is picking and tuning the right resources for the job, and noticing when the job changes.", get html(){return `
    <div class="tw"><table><thead><tr><th>ID</th><th>Capability</th></tr></thead><tbody>
      <tr><td class="num">PERF01</td><td>Validate workload performance requirements</td></tr>
      <tr><td class="num">PERF02</td><td>Compute and hardware</td></tr>
      <tr><td class="num">PERF03</td><td>Data management</td></tr>
      <tr><td class="num">PERF04</td><td>Networking and content delivery</td></tr>
      <tr><td class="num">PERF05</td><td>Monitor, test and improve workload performance</td></tr>
    </tbody></table></div>
    <p>From PERF02: select the best compute options for your workload (BP01), configure and right-size compute resources (BP03), scale compute resources dynamically (BP04), and use hardware-based compute accelerators where they fit (BP05).</p>
    ${dgWrap(scaleSVG(),"Two levers for speed: serve repeat work from a cache close to users, and let a rule add servers when metrics show demand rising (and remove them after).")}`;},
   tip:"PERF01 comes first for a reason. Without a written target, like 'checkout responds in under 300 ms for 95% of requests', you can't tell whether any change helped."},
  {t:"widget", w:"scale", h:"Explore: fixed servers versus autoscaling", plain:"Traffic to most systems rises in the evening and falls at night. A fixed number of servers is always either too few at the peak or too many the rest of the day.",
   intro:"This is one day of traffic for the store. Try different fixed sizes, then switch to autoscaling, and compare overloaded hours with the server-hours you pay for.",
   tip:"Autoscaling serves performance and cost at the same time. It's one of the few best practices that helps both pillars at once."},
  {t:"quiz", q:"Checkout slows down every evening between 18:00 and 21:00 and is fast the rest of the day. The servers are a fixed size. What's the most efficient fix?", o:[
     "Double the fixed number of servers permanently",
     "Scale compute dynamically with demand, and scale up ahead of the known evening peak",
     "Move the database to a bigger instance",
     "Add a cache in front of the product images"], a:1,
   why:"PERF02-BP04 is to scale compute dynamically. Because the peak is predictable, scaling up a little before it avoids the minutes-long lag of reacting to load. Doubling permanently fixes the evening but pays for idle servers all night. The other two guess at a cause the symptoms don't point to."}
]},

{ title:"Sustainability", refs:["Pillar · sustainability"], steps:[
  {t:"text", h:"Of, in and through the cloud", plain:"Your landlord can insulate the building, but you still decide whether to leave the heating on with the windows open. AWS makes the data centers efficient; you decide how much you run in them.", html:`
    <ul>
      <li>AWS is responsible for sustainability <b>of</b> the cloud: efficient shared infrastructure, renewable power and water stewardship.</li>
      <li>You are responsible for sustainability <b>in</b> the cloud: how efficiently your workloads use resources.</li>
      <li>AWS also describes sustainability <b>through</b> the cloud: using cloud services to solve wider environmental problems.</li>
    </ul>
    <p>The pillar has four capabilities: <b>measure and monitor sustainability</b>, then three ways to reduce a workload's impact: <b>optimize resource provisioning</b>, <b>enhance workload efficiency</b>, and <b>optimize data and processing</b>. Its scope uses the Greenhouse Gas Protocol's Scopes 1 to 3.</p>`,
   tip:"Most sustainability wins are also cost wins: fewer idle servers, less stored data, smaller instances. That makes them easier to get approved."},
  {t:"widget", w:"sort_sus", h:"Sort it: does this reduce the workload's impact?", plain:"The cleanest server is the one you don't run. Most of sustainability is doing the same work with less hardware, for less time.",
   intro:"Decide whether each habit reduces the environmental impact of the workload.",
   tip:"Notice how many of these are the same moves you made in the cost module."},
  {t:"quiz", q:"Which of these is the customer's responsibility under the sustainability shared responsibility model?", o:[
     "Powering data centers with renewable energy",
     "Making the shared hardware in AWS data centers more efficient",
     "Water stewardship at AWS facilities",
     "Shutting down idle resources and deleting data nobody needs"], a:3,
   why:"Renewable power, efficient shared hardware and water use are sustainability of the cloud, which AWS handles. How much you provision, how long it runs and how much data you keep is sustainability in the cloud, which is yours."}
]},

{ title:"Reviews, the Well-Architected Tool and lenses", refs:["WA Tool","Lens Catalog"], steps:[
  {t:"text", h:"How a review works", wide:true, plain:"A review is like a health check-up: a set of standard questions, honest answers, a list of things to fix ranked by how much they matter, and a follow-up appointment.", get html(){return `
    <p>A Well-Architected Framework Review has three phases: <b>prepare</b>, <b>review</b> and <b>improve</b>. AWS stresses that it's a constructive conversation about architectural decisions, not an audit.</p>
    <ol>
      <li><b>Prepare</b>: pick the workload, get the people who build and run it in the room, and agree which pillars and lenses to cover.</li>
      <li><b>Review</b>: answer each question honestly, noting which best practices you follow. The answers produce <b>high risk issues (HRIs)</b> and <b>medium risk issues (MRIs)</b>.</li>
      <li><b>Improve</b>: list the risks, understand their business impact, choose solutions, prioritize, implement and track. Then repeat.</li>
    </ol>
    <p>AWS's suggested rhythm: prioritize the HRIs within two to three days of the review, start the improvement plan within a week, and give the plan a duration of 90 or 180 days.</p>
    ${dgWrap(reviewSVG({label:"An AWS Well-Architected review as a loop: prepare, review the questions, list high and medium risk issues, improve, then review again. The Well-Architected Tool and lenses feed it.", hot:2, center:"save a milestone, repeat",
   inputs:[["Well-Architected Tool","questions, milestones"],["Lenses","Serverless, SaaS, AI…"]],
   loop:[["1 · Prepare","workload, people, lenses"],["2 · Review","answer the questions"],["3 · Risks","HRIs and MRIs"],["4 · Improve","plan for 90 or 180 days"]]}),"Prepare, review, improve, then save a milestone and go round again.")}`;},
   tip:"The most common way reviews fail is answering how the system should work instead of how it does. An honest 'no' that gets fixed beats a hopeful 'yes'."},
  {t:"text", h:"The Well-Architected Tool and lenses", html:`
    <p>The <b>AWS Well-Architected Tool</b> provides a consistent process for reviewing and measuring your architecture. It's available at no cost in the AWS Management Console. In it you:</p>
    <ul>
      <li>Define a <b>workload</b> and answer the questions for it.</li>
      <li>See the resulting HRIs and MRIs and an <b>improvement plan</b>.</li>
      <li>Save a <b>milestone</b> after you finish the questions, and again after each round of improvements, so you can see progress over time.</li>
      <li>Apply <b>lenses</b>. The Well-Architected Framework lens is applied to every workload automatically. The Lens Catalog adds AWS-maintained lenses such as Serverless Applications, SaaS, Generative AI, Machine Learning, Data Analytics, IoT, SAP, DevOps, Migration, Government, Healthcare Industry and Financial Services Industry. You can also write <b>custom lenses</b> and share them across accounts.</li>
    </ul>
    <p>You can add up to five lenses at a time, and up to 20 to one workload. AWS also publishes newer lens guidance, for example an Agentic AI Lens, and in December 2026 added an AI-powered service called Well-Architected optimization that suggests changes, including infrastructure-as-code updates.</p>`,
   tip:"Lens lists change often. Check the Lens Catalog in the tool before a review instead of relying on any course, this one included."},
  {t:"widget", w:"review", h:"Simulate a mini review", plain:"Answer honestly for a system you know, or imagine a small online store. The review turns 'no' into high risk issues and 'partly' into medium ones, and orders the plan for you.",
   intro:"Eight questions in the spirit of the real review, one or two per pillar.",
   tip:"In a real review each question has several best practices to tick, and AWS determines the risk level. This simplified version maps 'no' to HRI and 'partly' to MRI so you can see how the improvement plan takes shape."},
  {t:"widget", w:"cards_tradeoffs", h:"Every fix has a price: trade-offs between pillars", plain:"Pillars pull against each other. A second Region makes you more reliable and costs more. Good architects say the trade-off out loud and pick on purpose.",
   intro:"Open each decision to see which pillar gains and which one pays.",
   tip:"Write the trade-off into the decision record. When someone asks in a year why there's no second Region, the answer is already there."},
  {t:"quiz", q:"A review of your store finds 3 high risk issues and 9 medium risk issues. What's the best next step?", o:[
     "Fix all 12 in the order the tool lists them, then close the review",
     "Ignore the medium risk issues; only high risk issues matter",
     "Re-answer the questions more optimistically to reduce the count",
     "Prioritize the high risk issues by business impact, build an improvement plan with owners, and save a milestone to compare against later"], a:3,
   why:"The improve phase is: understand impact, choose solutions, prioritize, implement and track, then repeat, with milestones to measure progress. Medium risks still matter; they just come after the high ones. Changing answers hides risk without removing it."}
]},

{ title:"Final review", refs:["All modules"], steps:[
  {t:"text", h:"The pillars on one architecture, revisited", wide:true, plain:"Same store, same pillars. Now you know what each one asks.", get html(){return storeRevisit();}},
  {t:"text", h:"How it all connects", wide:true, html:`
    <div class="chain"><span class="k">Cloud Foundations</span><b>→</b><span>Workload</span><b>→</b><span>6 pillars</span><b>→</b><span>Capabilities</span><b>→</b><span>Best practices</span><b>→</b><span class="k">Review</span><b>→</b><span class="x">HRIs and MRIs</span><b>→</b><span>Improvement plan</span><b>→</b><span>Milestone</span><b>→</b><span class="k">Review again</span></div>
    <p>Set up the foundations once for the organization. For each workload, walk the pillars, compare what you do with the best practices, and let the risks drive a plan. Save a milestone, fix the highest risks first, and review again.</p>
    <p>Across every pillar, the same handful of ideas kept coming back: automate changes, keep things simple, scale with demand, use temporary credentials, back up and test the restore, measure before you optimize, and say trade-offs out loud.</p>`},
  {t:"text", h:"Cheat sheet", html:`
    <dl class="glo">
      <dt>Availability</dt><dd>Percentage of time a workload is usable. 99.9% allows about 8 h 45 min of downtime a year.</dd>
      <dt>Chain vs copies</dt><dd>Dependencies multiply: A₁ × A₂. Independent copies: 1 − (1 − A)ⁿ.</dd>
      <dt>RTO / RPO</dt><dd>How long you can be down / how much data you can lose. Business decisions.</dd>
      <dt>DR strategies</dt><dd>Backup and restore, pilot light, warm standby, multi-site active/active: cheapest and slowest to most expensive and fastest.</dd>
      <dt>Shared responsibility</dt><dd>AWS secures the cloud; you secure what's in it. Permissions and data are always yours.</dd>
      <dt>Temporary credentials</dt><dd>Roles and short-lived tokens instead of long-lived keys (SEC02-BP02).</dd>
      <dt>Cloud financial management</dt><dd>Planning, tracking and optimizing cloud spend. Rightsize before you commit.</dd>
      <dt>Canary release</dt><dd>Send a small share of traffic to the new version and roll back automatically if it's worse.</dd>
      <dt>Lens</dt><dd>An extra question set for a technology or industry, such as Serverless or Generative AI.</dd>
      <dt>Milestone</dt><dd>A saved snapshot of a workload's review, to measure progress against.</dd>
    </dl>`},
  {t:"quiz", q:"A startup runs everything in one Availability Zone, with one long-lived admin key shared by the team and no budget alerts. A review finds risks in three pillars. Which first move addresses the highest risks across them?", o:[
     "Add a CDN for faster page loads",
     "Replace the shared key with individual identities and temporary credentials, spread production across two zones, and set budgets with alerts",
     "Rewrite the application in a faster language",
     "Buy a three-year commitment discount to lock in low prices"], a:1,
   why:"Those three fixes target the HRIs: a shared long-lived admin key (security), a single zone (reliability) and no spending visibility (cost). A CDN and a rewrite are performance work nobody asked for, and a three-year commitment before knowing usage risks locking in waste."},
  {t:"quiz", q:"Which statement about the framework is true?", o:[
     "Following every best practice is free, so there are no trade-offs",
     "A workload passes or fails a Well-Architected review",
     "The review is done once, at launch",
     "Pillars often pull against each other, so a good review makes those trade-offs explicit and decides on purpose"], a:3,
   why:"Reliability costs money, security adds latency, and cutting cost can remove safety margins. The review is a recurring conversation, not a pass/fail audit, and milestones exist precisely because you're expected to review again."},
  {t:"widget", w:"results", h:"Your results and next steps",
   intro:"Here's how you did, and a short checklist to run against one real workload. Tick items off as you go; it's saved in your browser."}
]}
];

const D = {
  cloud:{name:"AWS", zone:"Availability Zone", zones:"Availability Zones", edge:"CloudFront · AWS WAF", lb:"Elastic Load Balancing", app:"EC2 Auto Scaling", db:"Amazon RDS Multi-AZ", iam:"AWS IAM", obs:"Amazon CloudWatch",
    p:{rel:"Reliability",sec:"Security",cost:"Cost optimization",ops:"Operational excellence",perf:"Performance efficiency",sus:"Sustainability"}, mod:{rel:2,sec:3,cost:4,ops:5,perf:6,sus:7},
    overview:"One online store, the example used in every module. Each of the six pillars asks a different question about the same design. Underneath sits Cloud Foundations, set up once for the whole organization: accounts, identity, observability, networking and more. Press Next step to see which parts each pillar shapes."},
  P:{ops:"Operational excellence",sec:"Security",rel:"Reliability",perf:"Performance efficiency",cost:"Cost optimization",sus:"Sustainability"},
  sorters:{
    pillars:{labels:["Operational excellence","Security","Reliability","Performance efficiency","Cost optimization","Sustainability"],items:[
      ["OPS03-BP01 Adopt a configuration, build and release pipeline",0,"Change management through a pipeline is core operational excellence."],
      ["SEC02-BP02 Use temporary credentials",1,"Identity management is a security capability."],
      ["REL09-BP01 Identify and back up all data that needs to be backed up",2,"Backups sit in reliability's failure management area."],
      ["PERF02-BP01 Select the best compute options for your workload",3,"Choosing compute types is the performance pillar's compute capability."],
      ["COST01-BP01 Establish cloud budgets and forecasts",4,"Budgets and forecasts are part of cloud financial management, the first cost capability."],
      ["Run flexible batch jobs in the Region with the lower-carbon power supply",5,"Choosing where and when to run for lower environmental impact is sustainability."],
      ["PERF02-BP04 Scale your compute resources dynamically",3,"It also saves money, but AWS files it under performance efficiency."],
      ["REL13-BP01 Define recovery objectives for downtime and data loss",2,"RTO and RPO are reliability's disaster recovery targets."],
      ["SEC02-BP03 Store and use secrets securely",1,"Secrets handling is part of the security pillar's identity management."],
      ["OPS03-BP02 Test and validate any and all changes",0,"Testing every change before release is an operational excellence practice."]]},
    shared:{labels:["AWS","You"],items:[
      ["Physical security of the data centers",0,"Facilities are part of the cloud itself."],
      ["Patching the guest operating system on an EC2 instance",1,"On EC2 the operating system is yours to patch."],
      ["Security group (firewall) rules for your EC2 instances",1,"Network configuration of your instances is yours."],
      ["Patching the hardware and virtualization layer that run EC2",0,"The host and hypervisor are part of the cloud."],
      ["Deciding who can read objects in an S3 bucket",1,"IAM permissions are always the customer's, even on managed services."],
      ["Choosing encryption options for data in DynamoDB",1,"AWS offers the encryption; you choose and configure it."],
      ["Keeping the storage hardware behind S3 running",0,"The service's infrastructure is AWS's job."],
      ["Classifying which of your data is sensitive",1,"Only you know what your data means."]]},
    sus:{labels:["Reduces impact","Doesn't help"],items:[
      ["Delete old snapshots and data nobody has read in a year",0,"Stored data uses disks and power every day it exists."],
      ["Keep every server at peak size all day 'for headroom'",1,"Idle capacity still draws power. Scale with demand instead."],
      ["Let dev and test environments scale to zero at night",0,"Nothing runs, so nothing is consumed."],
      ["Store three extra copies of every log forever, just in case",1,"Retention without a purpose multiplies storage for no benefit."],
      ["Use managed services that share infrastructure across many customers",0,"Shared infrastructure runs at higher utilization than your own idle servers."],
      ["Run a large nightly batch at a fixed time, whatever the grid mix",1,"Flexible jobs can move to times or Regions with cleaner power."]]}
  },
  cards:{tradeoffs:[
    {t:"Add a warm standby in a second Region",r:[["Gains","Reliability: survives a full Region failure with an RTO in minutes.","g"],["Pays","Cost and sustainability: a second environment runs all the time.","b"]]},
    {t:"Encrypt everything with customer-managed keys",r:[["Gains","Security: you control key access and can revoke it.","g"],["Pays","Operational excellence: key policies, rotation and recovery to manage. Lose access to a key and you lose the data.","b"]]},
    {t:"Run batch jobs on spare (Spot) capacity",r:[["Gains","Cost: large discounts for interruptible work.","g"],["Pays","Reliability: instances can be reclaimed, so jobs must checkpoint and retry.","b"]]},
    {t:"Keep all logs for seven years",r:[["Gains","Security and compliance: a long audit trail.","g"],["Pays","Cost and sustainability: storage grows forever. Tier old logs to archive storage and set an end date.","b"]]},
    {t:"Put a content delivery network in front of the store",r:[["Gains","Performance: content served close to users. Often lowers cost too, by offloading the origin.","g"],["Pays","Operational excellence: cache rules and invalidation to manage; a bad cache rule can serve stale or private pages.","b"]]},
    {t:"Split the app into many small services",r:[["Gains","Performance and reliability: parts scale and fail independently.","g"],["Pays","Operational excellence: more deployments, more dashboards, more network calls to monitor.","b"]]}]},
  avail:{target:99.9,comps:[
    ["Load balancer",4,"Managed, already spread across zones",1],
    ["App servers",1,"One EC2 instance to start",1],
    ["Database",2,"Single-AZ to start",1],
    ["Payment provider API",3,"A third party you can't duplicate",1]],
    okMsg:"Notice which component now limits you. Usually it's the one you can't add copies of.",
    badMsg:"Find the weakest link in the chain and add an independent copy, for example in a second Availability Zone."},
  cost:{commit:"Buy a Savings Plan or Reserved Instances for steady compute and the database",archive:"an archive storage class"},
  deployNote:"The deployment-risk capability in operational excellence is about exactly this: limit how much a bad change can hurt, and make undoing it fast.",
  review:{intro:"Answer for a small online store, or for a workload you know.",planTitle:"Improvement plan, high risk first",high:"HRI",med:"MRI",qs:[
    ["rel","Does production run in at least two Availability Zones?","Run production across at least two Availability Zones so one zone failure doesn't take the store down."],
    ["rel","Have you restored from a backup in the last three months?","Schedule a restore test. An untested backup isn't a recovery plan."],
    ["sec","Do people and applications use temporary credentials instead of long-lived access keys?","Replace long-lived access keys with roles and temporary credentials."],
    ["sec","Is sensitive data encrypted at rest and in transit?","Turn on encryption at rest and TLS in transit for all sensitive data."],
    ["cost","Does every team see a budget and forecast for what it runs, with alerts?","Set budgets and forecasts per team, with alerts before overspend."],
    ["ops","Does every change go through an automated pipeline with tests and rollback?","Move deployments into a pipeline with automated tests, health checks and rollback."],
    ["perf","Does compute scale automatically with demand?","Add autoscaling on load, plus a scheduled scale-up before known peaks."],
    ["sus","Do you regularly delete data and resources nobody uses?","Add lifecycle rules and a monthly clean-up of unused resources."]]},
  checkTitle:"Well-Architected starter checklist for one workload",
  checklist:[
    "The workload has a named owner, written business goals, and an RTO and RPO agreed with the business",
    "Production runs in at least two Availability Zones, and every hard dependency is listed with its availability",
    "Backups exist for all important data, are encrypted, and a restore has been tested in the last quarter",
    "Every person and application uses its own identity with temporary credentials; no shared or long-lived keys",
    "Sensitive data is classified and encrypted at rest and in transit",
    "Security findings and unusual access raise alerts, and there's a practised incident response plan",
    "Every change goes through an automated pipeline with tests, small batches and automatic rollback",
    "Dashboards and alerts cover what customers experience, not only server health",
    "Each team has a budget and forecast with alerts; idle resources are cleaned up monthly",
    "Servers are rightsized before any commitment discount is bought",
    "Compute scales with demand, with scheduled capacity ahead of known peaks",
    "A Well-Architected review is saved as a milestone, and the next review is in the calendar"],
  readNext:[
    ["AWS Well-Architected Framework (current document)","https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"],
    ["AWS Well-Architected Tool user guide","https://docs.aws.amazon.com/wellarchitected/latest/userguide/well-architected.html"],
    ["The Lens Catalog","https://docs.aws.amazon.com/wellarchitected/latest/userguide/lens-catalog.html"],
    ["Availability and recovery objectives","https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html"],
    ["AWS Well-Architected home page","https://aws.amazon.com/architecture/well-architected/"]],
  goodMsg:"You have a solid working grasp of the AWS Well-Architected Framework. Next, run a review of one real workload in the Well-Architected Tool and save it as a milestone.",
  reviseMsg:"Review the modules where you missed questions. The reference chips next to each module show which capabilities to read in the AWS documentation."
};
/*@@WIDGETS@@*/
/* disaster recovery strategy picker */
W.dr=function(el){
  const ST=[
    ["Backup and restore","Hours","Up to a day","Back up data and infrastructure definitions. In a disaster, rebuild everything from the backups.",1],
    ["Pilot light","Minutes","Tens of minutes","Core data is replicated and always on. Compute is defined but switched off until you need it.",2],
    ["Warm standby","Seconds","Minutes","A scaled-down but fully working copy runs all the time and scales up on failover. Scaled to full size, it becomes a hot standby.",3],
    ["Multi-site active/active","Near zero","Near zero","Two or more sites serve traffic at the same time. Losing one shifts its load to the others.",4]];
  const RTO=["About a day","Tens of minutes","Minutes","Near zero"], RPO=["Hours","Minutes","Seconds","Near zero"];
  S.w.dr=S.w.dr||{rto:1,rpo:1,view:null};
  const v=S.w.dr, need=Math.max(v.rto,v.rpo), show=v.view==null?need:v.view, s=ST[show];
  el.innerHTML=`<div class="fields">
      <div class="field"><span class="wlabel">Recovery time objective (RTO)</span><div class="seg">${RTO.map((l,i)=>`<button type="button" class="${i===v.rto?"on":""}" data-k="rto" data-v="${i}">${l}</button>`).join("")}</div></div>
      <div class="field"><span class="wlabel">Recovery point objective (RPO)</span><div class="seg">${RPO.map((l,i)=>`<button type="button" class="${i===v.rpo?"on":""}" data-k="rpo" data-v="${i}">${l}</button>`).join("")}</div></div></div>
    <div class="notice ok"><b>Cheapest strategy that meets both: ${esc(ST[need][0])}.</b> ${need>0?"Anything cheaper misses at least one target.":"Anything more expensive would be paying for speed you don't need."}</div>
    <div class="stages">${ST.map((x,i)=>`<button type="button" class="stage ${i===show?"on":""}" data-i="${i}"><span class="s">${i===need?"Recommended":i<need?"Too slow":"Costs more"}</span><b>${esc(x[0])}</b></button>`).join("")}</div>
    <div class="detail"><p>${esc(s[3])}</p>
      <div class="stats"><div class="stat"><div class="v">${esc(s[1])}</div><div class="l">typical RPO</div></div><div class="stat"><div class="v">${esc(s[2])}</div><div class="l">typical RTO</div></div><div class="stat"><div class="v">${"$".repeat(s[4])}</div><div class="l">relative cost</div></div></div></div>`;
  el.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{v[b.dataset.k]=+b.dataset.v;v.view=null;save();W.dr(el);});
  el.querySelectorAll(".stage").forEach(b=>b.onclick=()=>{v.view=+b.dataset.i;save();W.dr(el);});
};
