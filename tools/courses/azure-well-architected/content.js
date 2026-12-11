const M = [
{ title:"Start here", refs:["No prerequisites"], steps:[
  {t:"text", h:"What you'll be able to do after this course", plain:"Before a bridge opens, engineers check it against a standard: load, wind, wear, cost of upkeep. The Azure Well-Architected Framework is that standard for a system running on Azure, written down as principles and checklists anyone on the team can use.", html:`
    <p>This course is for anyone who designs, builds or runs systems on Azure: developers, DevOps and platform engineers, architects, engineering managers and people preparing for cloud interviews. You don't need to have taken the Azure Well-Architected Review before.</p>
    <p>By the end you'll be able to:</p>
    <ul>
      <li><b>Explain</b> how the framework is organized: five pillars, design principles, design review checklists with codes such as RE:04, and trade-offs.</li>
      <li><b>Rate</b> a workload's flows by criticality, and set reliability targets with SLOs, RTO and RPO.</li>
      <li><b>Calculate</b> a composite availability target from the services a flow depends on.</li>
      <li><b>Weigh</b> the trade-offs between pillars the way Microsoft documents them, instead of treating every recommendation as free.</li>
      <li><b>Use</b> the Azure Well-Architected Review and Azure Advisor to find and track improvements.</li>
    </ul>`,
   tip:"Each module has at least one checkpoint question. Your first answer is the one that counts, and the explanation tells you why. Progress is saved in your browser, so you can leave and come back."},
  {t:"text", h:"The course on one page", wide:true, html:`
    <p>The framework in one sentence: <b>know what matters most in your workload, check every design decision against five pillars, say the trade-offs out loud, and keep improving.</b></p>
    <div class="map">
      <div class="part"><h4>Part I · The framework</h4><div class="sub">How it's built and the words it uses</div><ol start="1">
        <li>How the framework is built</li></ol></div>
      <div class="part"><h4>Part II · The five pillars</h4><div class="sub">One module per pillar, each with something to try</div><ol start="2">
        <li>Reliability</li><li>Security</li><li>Cost Optimization</li><li>Operational Excellence</li><li>Performance Efficiency</li></ol></div>
      <div class="part"><h4>Part III · Use it</h4><div class="sub">Trade-offs, reviews and your checklist</div><ol start="7">
        <li>Trade-offs between pillars</li><li>The Well-Architected Review and Azure Advisor</li><li>Final review, cheat sheet and checklist</li></ol></div>
    </div>`},
  {t:"widget", w:"store", h:"The pillars on one architecture", plain:"A building inspector walks around one house and asks different questions: will it stand, is it locked, what does it cost to heat, how easy is it to repair? The pillars do the same for one cloud design.", intro:"One online store on Azure. Start with the overview, then press Next step to light up what each pillar looks at.", tip:"Keep this picture in mind. Every module that follows zooms in on one pillar of this same store."},
  {t:"quiz", q:"What is the Azure Well-Architected Framework, in one line?", o:[
     "A set of principles, checklists and trade-off guidance for designing and improving the quality of a workload on Azure",
     "A list of Azure services you must use to pass a certification",
     "A billing discount for well-designed subscriptions",
     "A compliance standard that auditors use to certify workloads"], a:0,
   why:"The framework is guidance for making good architecture decisions and finding improvements. It doesn't mandate services, change your bill by itself, or certify anything."}
]},

{ title:"How the framework is built", refs:["Pillars","Design review checklists"], steps:[
  {t:"text", h:"Five pillars", plain:"A pillar is one lens on the same system. A house can be strong, safe, cheap to run, easy to maintain and comfortable, and each of those needs its own checks. Azure uses five lenses.", html:`
    <div class="pmap">
      <div><b>Reliability</b><span>Meet uptime and recovery targets by building redundancy and resiliency into the workload.</span></div>
      <div><b>Security</b><span>Protect the workload from attacks, keeping data confidential and intact.</span></div>
      <div><b>Cost Optimization</b><span>Keep an optimization mindset at every level, so spending stays within budget and matches value.</span></div>
      <div><b>Operational Excellence</b><span>Reduce production issues with holistic observability and automated, repeatable processes.</span></div>
      <div><b>Performance Efficiency</b><span>Meet demand by scaling horizontally, and test performance before production.</span></div>
    </div>
    <p>A <b>workload</b> is the thing you're designing: a set of application resources, data and supporting infrastructure that delivers a business goal, such as an online store or a claims-processing system.</p>`,
   tip:"Azure has five pillars, not six. Sustainability is covered as separate workload guidance rather than as a pillar, so don't be surprised when it's missing from the review."},
  {t:"text", h:"Principles, checklists and guides", wide:true, plain:"A cookbook has a philosophy in the introduction, then recipes with numbered steps. Each Azure pillar has the same shape: principles that explain the goal, then a numbered checklist you can actually tick off.", get html(){return `
    ${dgWrap(pillarsSVG({label:"The Azure Well-Architected Framework as a house: five pillars, each with design principles, a design review checklist, recommendation guides, trade-offs and a maturity model; workload guidance, service guides and tools around them.",
   roof:"Your workload: e.g. an online store",
   pillars:[[["Reliability"],"RE:01…"],[["Security"],"SE:01…"],[["Cost","Optimization"],"CO:01…"],[["Operational","Excellence"],"OE:01…"],[["Performance","Efficiency"],"PE:01…"]],
   detail:"Each pillar: design principles · review checklist (e.g. RE:04) · recommendation guides · trade-offs · maturity model",
   base:["Around the pillars","",["Workload guidance: AI, SaaS, mission-critical, HPC, sustainability","Service guides: pillar advice for individual Azure services","Tools: Well-Architected Review, Azure Advisor"]]}),"The framework as a house: five pillars, each with principles, a checklist, guides, trade-offs and a maturity model.")}
    <p>Checklist codes use the pillar's two letters and a number: <b>RE</b> reliability, <b>SE</b> security, <b>CO</b> cost optimization, <b>OE</b> operational excellence and <b>PE</b> performance efficiency. RE:04 is the fourth reliability item, about defining reliability and recovery targets. You'll see these codes throughout this course and in every Azure design review.</p>`;},
   tip:"In a design meeting, quoting the checklist code (\"this is an SE:09 problem\") lets everyone find the same guide in seconds."},
  {t:"text", h:"Words you'll hear in every review", html:`
    <dl class="glo">
      <dt>Workload</dt><dd>Application resources, data and supporting infrastructure that together deliver a business goal.</dd>
      <dt>Flow</dt><dd>A path through the workload. A <b>user flow</b> is something a user does (sign in, check out). A <b>system flow</b> is work the system does on its own (sync inventory, send logs).</dd>
      <dt>Criticality</dt><dd>How much a flow matters to the business: high, medium or low. It decides where you spend effort.</dd>
      <dt>SLO / SLI / SLA</dt><dd>Your target for a measure, the measure itself, and a contract with financial consequences if it's missed.</dd>
      <dt>RTO / RPO</dt><dd>The maximum acceptable time the workload can be unavailable, and the maximum acceptable amount of data loss measured in time.</dd>
      <dt>MTTR / MTBF</dt><dd>Mean time to recover from a failure, and mean time between failures.</dd>
      <dt>Trade-off</dt><dd>A gain in one pillar that costs something in another.</dd>
    </dl>`},
  {t:"widget", w:"sort_pillars", h:"Sort it: which pillar?", plain:"Every checklist item lives in one pillar, even if it helps others too. Sorting a few real ones is the quickest way to learn what each pillar cares about.",
   intro:"These are paraphrased items from the five design review checklists. Put each one in its pillar.",
   tip:"The code gives the answer away once you know it: RE, SE, CO, OE, PE. Try it without looking at the code first."},
  {t:"quiz", q:"Which of these is NOT one of the five pillars of the Azure Well-Architected Framework?", o:[
     "Reliability",
     "Operational Excellence",
     "Performance Efficiency",
     "Sustainability"], a:3,
   why:"Azure covers sustainability as workload guidance, not as a pillar. The five pillars are Reliability, Security, Cost Optimization, Operational Excellence and Performance Efficiency. (AWS and Google Cloud do have a sustainability pillar, which is why this trips people up.)"},
  {t:"quiz", q:"A colleague says a design \"fails RE:04\". What are they most likely pointing at?", o:[
     "A missing encryption setting",
     "A reliability checklist item: the workload has no clear reliability and recovery targets",
     "A budget alert that fired",
     "A failed deployment in the pipeline"], a:1,
   why:"RE is the reliability checklist, and RE:04 is about defining reliability and recovery targets such as SLOs, RTO and RPO. Encryption would be an SE item and budgets a CO item."}
]},

{ title:"Reliability", refs:["Pillar · RE:01–RE:10"], steps:[
  {t:"text", h:"Design principles and the checklist", plain:"A reliable bus service doesn't promise no breakdowns. It promises spare buses, a plan for when one fails, and a timetable it can actually keep.", html:`
    <p>The reliability pillar has five design principles: <b>design for business requirements</b>, <b>design for resilience</b>, <b>design for recovery</b>, <b>design for operations</b> and <b>keep it simple</b>.</p>
    <div class="tw"><table><thead><tr><th>Code</th><th>Checklist item, in short</th></tr></thead><tbody>
      <tr><td class="num">RE:01</td><td>Keep the design simple and efficient</td></tr>
      <tr><td class="num">RE:02</td><td>Identify user and system flows, and rate them by criticality</td></tr>
      <tr><td class="num">RE:03</td><td>Do failure mode analysis on each component and dependency</td></tr>
      <tr><td class="num">RE:04</td><td>Define reliability and recovery targets</td></tr>
      <tr><td class="num">RE:05</td><td>Add redundancy, especially for critical flows</td></tr>
      <tr><td class="num">RE:06</td><td>Scale in a timely and reliable way</td></tr>
      <tr><td class="num">RE:07</td><td>Build self-healing and self-preservation into the workload</td></tr>
      <tr><td class="num">RE:08</td><td>Test resiliency, including with chaos engineering</td></tr>
      <tr><td class="num">RE:09</td><td>Have disaster recovery plans, and test them</td></tr>
      <tr><td class="num">RE:10</td><td>Measure and model the workload's health</td></tr>
    </tbody></table></div>`},
  {t:"text", h:"Flows and criticality", wide:true, plain:"In a hospital, the emergency room gets a backup generator before the gift shop does. Rating flows by criticality is deciding which parts of your system get the generator.", get html(){return `
    <p>RE:02 asks you to list the workload's flows and rate each one, because you can't make everything equally reliable for a sensible price.</p>
    <div class="tw"><table><thead><tr><th>Criticality</th><th>What it means</th><th>Store example</th></tr></thead><tbody>
      <tr><td><span class="pill bad">High</span></td><td>Core to the business. Failure stops revenue or breaks a promise to customers.</td><td>Checkout and payment</td></tr>
      <tr><td><span class="pill warn">Medium</span></td><td>Important, but not directly customer-facing, or work that can safely be retried later.</td><td>Sending order confirmation emails</td></tr>
      <tr><td><span class="pill off">Low</span></td><td>Nice to have. Can be paused during an incident.</td><td>Customer satisfaction surveys, moving old logs</td></tr>
    </tbody></table></div>
    ${dgWrap(flowsSVG(),"Rate each flow, then spend reliability money where failure hurts most. Lower flows can queue, retry or pause.")}`;},
   tip:"Ask the business, not only the engineers. A flow that looks minor in the code, like a tax calculation, can be high criticality because of the law."},
  {t:"widget", w:"sort_flows", h:"Sort it: rate the store's flows", plain:"Give each flow the rating the business would give it. Ask yourself: if this stopped for an hour, what would it cost and who would notice?",
   intro:"Rate each flow of an online store as high, medium or low criticality.",
   tip:"High-criticality flows get redundancy and tight targets first. Low ones can be switched off during an incident to protect the high ones."},
  {t:"text", h:"Targets in numbers", wide:true, plain:"\"Three nines\" sounds like perfection, but it still allows about 43 minutes of downtime every month. Each extra nine allows ten times less.", get html(){return `
    <p>An <b>SLO</b> is the target you set, such as 99.9% of checkout requests succeeding over 30 days. An <b>SLA</b> is a contract, for example the one Microsoft publishes per Azure service, with financial consequences when it's missed.</p>
    <div class="tw"><table><thead><tr><th>Availability</th><th>Downtime per month</th><th>Downtime per year</th></tr></thead><tbody>
      <tr><td class="num">99%</td><td>7.2 hours</td><td>3.65 days</td></tr>
      <tr><td class="num">99.9%</td><td>43.2 minutes</td><td>8.76 hours</td></tr>
      <tr><td class="num">99.95%</td><td>21.6 minutes</td><td>4.38 hours</td></tr>
      <tr><td class="num">99.99%</td><td>4.32 minutes</td><td>52.56 minutes</td></tr>
      <tr><td class="num">99.999%</td><td>25.9 seconds</td><td>5.26 minutes</td></tr>
    </tbody></table></div>
    <p>A flow is only as available as everything it depends on, multiplied together. Microsoft's guidance works through an example where a flow depends on Azure Front Door, Azure Container Apps, Azure SQL Managed Instance and Azure Private Link: multiplying their published SLAs gives a composite of about 99.72%, lower than any single service.</p>
    ${dgWrap(availSVG(),"Chains multiply, so every extra hard dependency lowers the total. Independent copies multiply the chance of failure instead, so the pair is far more available than either copy.")}`;},
   tip:"Service SLAs change and differ by tier and configuration. Always check the current SLA for the exact SKU you use before you promise a number."},
  {t:"widget", w:"avail", h:"Calculate: the store's composite availability", plain:"A chain is as weak as its links multiplied together. A second copy of a weak link helps a lot. Copies of a link you don't control don't help at all.",
   intro:"The checkout flow needs all four of these. Change each part's availability and the number of independent copies (for example across availability zones), and compare the result with a 99.9% target.",
   tip:"Notice that the payment provider ends up as the limit, because you can't add a copy of someone else's API. That's where RE:07 comes in: design checkout to queue the payment and retry, rather than fail. The figures here are illustrative, not published Azure SLAs."},
  {t:"quiz", q:"The home page's product recommendations service is down, but checkout still works. What does a well-architected store do?", o:[
     "Hide the recommendations and keep the rest of the site working, because recommendations are a lower-criticality flow",
     "Take the whole site offline until recommendations are fixed",
     "Fail over the entire workload to another region",
     "Keep retrying the recommendations service as fast as possible until it responds"], a:0,
   why:"RE:07 is about self-preservation: degrade gracefully and protect the high-criticality flows. Taking everything down turns a small failure into a big one. A region failover is far too big a response, and aggressive retries can stop a struggling service from recovering."},
  {t:"quiz", q:"Which statement about SLOs and SLAs is correct?", o:[
     "They're two names for the same thing",
     "An SLA is your internal target; an SLO is a legal contract",
     "An SLO is your target for a measure; an SLA is a contract with financial consequences if it's missed",
     "An SLO only applies to databases"], a:2,
   why:"You set SLOs to guide engineering decisions. An SLA is a promise in a contract, such as Microsoft's per-service SLAs, with credits or penalties attached. Your SLO should usually be stricter than any SLA you offer customers."}
]},

{ title:"Security", refs:["Pillar · SE:01–SE:12"], steps:[
  {t:"text", h:"Design principles and the checklist", plain:"Good office security isn't one big lock. It's badges for staff, locked cupboards for valuables, cameras, and a plan for what to do when something goes missing.", html:`
    <p>The security pillar's design principles: <b>plan your security readiness</b>, <b>protect confidentiality</b>, <b>protect integrity</b>, <b>protect availability</b>, and <b>sustain and evolve your security posture</b>. Confidentiality, integrity and availability are the classic CIA triad.</p>
    <div class="tw"><table><thead><tr><th>Code</th><th>Checklist item, in short</th><th>Code</th><th>Checklist item, in short</th></tr></thead><tbody>
      <tr><td class="num">SE:01</td><td>Set a security baseline</td><td class="num">SE:07</td><td>Encrypt data</td></tr>
      <tr><td class="num">SE:02</td><td>Secure development lifecycle</td><td class="num">SE:08</td><td>Harden all components</td></tr>
      <tr><td class="num">SE:03</td><td>Classify and label data</td><td class="num">SE:09</td><td>Protect application secrets</td></tr>
      <tr><td class="num">SE:04</td><td>Segment and isolate</td><td class="num">SE:10</td><td>Monitor and detect threats</td></tr>
      <tr><td class="num">SE:05</td><td>Identity and access management</td><td class="num">SE:11</td><td>Test security regularly</td></tr>
      <tr><td class="num">SE:06</td><td>Control network ingress and egress</td><td class="num">SE:12</td><td>Prepare incident response</td></tr>
    </tbody></table></div>`},
  {t:"text", h:"Shared responsibility", wide:true, plain:"In a rented flat the landlord maintains the building and you lock your own door. The more furnished the flat, the more the landlord looks after, but your keys are always your problem.", get html(){return `
    <p>Microsoft secures the physical datacenters, network and hosts. What you're responsible for depends on the type of service:</p>
    <div class="tw"><table><thead><tr><th>Service type</th><th>Example</th><th>You also manage</th></tr></thead><tbody>
      <tr><td>Infrastructure (IaaS)</td><td>Azure Virtual Machines</td><td>The operating system and its patches, network rules, applications</td></tr>
      <tr><td>Platform (PaaS)</td><td>Azure App Service, Azure SQL Database</td><td>Application code, configuration and access settings. Microsoft patches the OS and platform.</td></tr>
      <tr><td>Software (SaaS)</td><td>Microsoft 365</td><td>How it's configured and who has access</td></tr>
    </tbody></table></div>
    <p>Whatever the service type, three things always stay with you: your <b>data</b>, the <b>accounts and identities</b> that access it, and the <b>devices</b> your people use.</p>
    ${dgWrap(sharedSVG({label:"Shared responsibility on Azure across IaaS, PaaS and SaaS: you always own data, identities and devices; Microsoft always secures hosts, network and datacenters; the operating system and application move to Microsoft as you go from IaaS to SaaS.", prov:"Microsoft",
   cols:[["IaaS","e.g. Virtual Machines"],["PaaS","e.g. App Service"],["SaaS","e.g. Microsoft 365"]],
   rows:["Data, identities, devices","Application code and settings","Operating system and patches","Hosts, network, datacenters"],
   cells:[["you","you","you"],["you","you","both"],["you","prov","prov"],["prov","prov","prov"]]}),"From IaaS to SaaS, Microsoft takes on more of the stack. Data, identities and devices always stay with you.")}`;},
   tip:"Use managed identities so Azure resources can reach each other without any secret in your code, and keep the secrets you can't avoid in Azure Key Vault."},
  {t:"widget", w:"sort_shared", h:"Sort it: Microsoft or you?", plain:"For each task, decide whether Microsoft does it as part of running Azure, or you do it as part of what you build on top.",
   intro:"Put each responsibility on the right side of the shared responsibility model.",
   tip:"If a task involves your data, your identities or your configuration, it's yours, even on a fully managed platform service."},
  {t:"quiz", q:"A developer stores a database connection string with a password in the app's settings file in the repository. Which checklist item addresses this most directly?", o:[
     "SE:11, test security regularly",
     "SE:04, segment and isolate",
     "SE:01, set a security baseline",
     "SE:09, protect application secrets: use a managed identity, or keep the secret in a store such as Azure Key Vault"], a:3,
   why:"SE:09 is about secrets. A managed identity removes the password entirely; a secret store keeps the ones you can't avoid out of code. Testing might find the problem, but it doesn't fix it."},
  {t:"quiz", q:"Your app runs on Azure App Service, a platform service. A vulnerability is announced in the underlying operating system. Who patches it?", o:[
     "You, the same as on a virtual machine",
     "Microsoft, because on a platform service it manages the OS; you still own your code, configuration, identities and data",
     "Nobody, because platform services can't be attacked",
     "Your customers, by updating their browsers"], a:1,
   why:"Moving from IaaS to PaaS moves OS patching to Microsoft. That's one of the security benefits of managed services. It doesn't move your data, identities or app code."}
]},

{ title:"Cost Optimization", refs:["Pillar · CO:01–CO:14"], steps:[
  {t:"text", h:"Design principles and the checklist", wide:true, plain:"Saving money isn't the goal; spending on purpose is. A good budget knows what each pound is for, and cuts the ones that aren't for anything.", get html(){return `
    <p>The cost pillar's design principles: <b>develop cost-management discipline</b>, <b>design with a cost-efficiency mindset</b>, <b>design for usage optimization</b>, <b>design for rate optimization</b>, and <b>monitor and optimize over time</b>.</p>
    <p>A few of its fourteen checklist items show the range:</p>
    <ul>
      <li><b>CO:01</b> Build a culture of financial responsibility.</li>
      <li><b>CO:02</b> Create and maintain a cost model.</li>
      <li><b>CO:03</b> Collect and review cost data daily, with alerts for anomalies.</li>
      <li><b>CO:04</b> Set spending guardrails.</li>
      <li><b>CO:05</b> Get the best rates from providers.</li>
      <li><b>CO:07</b> Remove legacy and underused components.</li>
      <li><b>CO:08</b> Optimize environment costs, for example dev and test.</li>
      <li><b>CO:12</b> Optimize scaling costs.</li>
      <li><b>CO:13</b> Optimize the personnel time spent on the workload.</li>
    </ul>
    ${dgWrap(costSVG(),"Capacity sized for the peak pays for the whole red area every day. Capacity that follows demand pays only for a thin margin above it. Illustrative numbers.")}`;},
   tip:"Usage optimization (use less) and rate optimization (pay less per unit) are separate levers. Do usage first, so you don't negotiate a great rate on something you didn't need."},
  {t:"widget", w:"costsim", h:"Simulate: cut the bill for an online store", plain:"Switch levers on and off and watch the monthly bill. Some savings are pure waste removed. Others are paid for by another pillar, and the widget tells you which.",
   intro:"The store costs $9,000 a month. Try to save at least 30% without weakening reliability, security or operations.",
   tip:"You can get past 40% with the first five levers alone. The last two save money by moving risk onto other pillars."},
  {t:"quiz", q:"Which change lowers the bill with no cost to any other pillar?", o:[
     "Moving production from two availability zones to one",
     "Turning off diagnostic logging",
     "Shutting down dev and test environments outside working hours",
     "Dropping to a lower database tier with no zone redundancy"], a:2,
   why:"Idle dev and test servers at night do no work, so stopping them is pure waste removed (CO:08). The other three trade away reliability or operational visibility. They might still be the right call, but they're trade-offs, not free savings."},
  {t:"quiz", q:"To save money, someone suggests removing the web application firewall from the store. What does Microsoft's guidance say about this kind of trade-off?", o:[
     "Always do it; cost comes first",
     "Do it only in production",
     "It's fine as long as you have backups",
     "Don't compromise on security to gain cost optimizations"], a:3,
   why:"The cost pillar's trade-off guidance is explicit: don't compromise security for cost savings. Find savings elsewhere, such as rightsizing, scheduling or better rates."}
]},

{ title:"Operational Excellence", refs:["Pillar · OE:01–OE:11"], steps:[
  {t:"text", h:"Design principles and the checklist", wide:true, plain:"A good kitchen has recipes everyone follows, ingredients prepped the same way every time, and a quick look at every plate before it leaves. Operational excellence is that discipline for software.", get html(){return `
    <p>Design principles: <b>embrace DevOps culture</b>, <b>establish development standards</b>, <b>evolve operations with observability</b>, <b>automate for efficiency</b>, and <b>adopt safe deployment practices</b>.</p>
    <div class="tw"><table><thead><tr><th>Code</th><th>Checklist item, in short</th></tr></thead><tbody>
      <tr><td class="num">OE:01</td><td>Define standards and a blameless culture</td></tr>
      <tr><td class="num">OE:02</td><td>Standardize operational tasks</td></tr>
      <tr><td class="num">OE:03</td><td>Formalize the software development lifecycle</td></tr>
      <tr><td class="num">OE:04</td><td>Use consistent development and quality-assurance practices</td></tr>
      <tr><td class="num">OE:05</td><td>Use infrastructure as code, preferably declarative</td></tr>
      <tr><td class="num">OE:06</td><td>Build pipelines for the supply chain of the workload</td></tr>
      <tr><td class="num">OE:07</td><td>Design and implement monitoring</td></tr>
      <tr><td class="num">OE:08</td><td>Establish incident management</td></tr>
      <tr><td class="num">OE:09</td><td>Automate testing</td></tr>
      <tr><td class="num">OE:10</td><td>Automate wherever it pays off</td></tr>
      <tr><td class="num">OE:11</td><td>Adopt safe deployment practices</td></tr>
    </tbody></table></div>
    ${dgWrap(pipeSVG(),"Each release is small, reaches a few users first, and can be undone automatically. A bad change costs minutes, not an evening.")}`;}},
  {t:"widget", w:"deploy", h:"Simulate: ship a bad release four ways", plain:"Every team eventually ships a bug. What separates a small incident from a big one is how much traffic sees it before you notice, and how fast you can undo it.",
   intro:"The same broken release goes out four ways. Compare how many users are hit and for how long.",
   tip:"OE:11 describes small, frequent releases, quality gates and progressive exposure. A canary is progressive exposure in its simplest form."},
  {t:"quiz", q:"Your team deploys by hand once a month, and each release touches dozens of features. Which change does OE:11 point to?", o:[
     "Small, frequent releases through a pipeline with quality gates and progressive exposure, starting with a small slice of users",
     "Release even less often, so there are fewer releases to break",
     "Add a second manual approval step",
     "Deploy only at night"], a:0,
   why:"Safe deployment is small changes, automated quality gates and exposing a change to a few users before everyone. Bigger, rarer releases mean more change per release and a harder rollback."},
  {t:"quiz", q:"OE:05 recommends infrastructure as code, preferably declarative. What's the main benefit of declarative over a script of commands?", o:[
     "It runs faster",
     "You describe the desired end state, so the same template produces the same environment every time and drift is easy to spot",
     "It doesn't need source control",
     "It removes the need for testing"], a:1,
   why:"Declarative templates (such as Bicep or Terraform) say what should exist; the tool works out how. That makes environments repeatable and reviewable. They still belong in source control and still need testing."}
]},

{ title:"Performance Efficiency", refs:["Pillar · PE:01–PE:12"], steps:[
  {t:"text", h:"Design principles and the checklist", wide:true, plain:"A restaurant sets a target, like food out within 15 minutes, then plans staff for Friday night, checks the timings, and keeps tuning. Performance efficiency is the same loop.", get html(){return `
    <p>Design principles: <b>negotiate realistic performance targets</b>, <b>design to meet capacity requirements</b>, <b>achieve and sustain performance</b>, and <b>improve efficiency through optimization</b>.</p>
    <p>Selected checklist items:</p>
    <ul>
      <li><b>PE:01</b> Define performance targets, tied to the workload's flows.</li>
      <li><b>PE:02</b> Plan capacity for expected demand, including peaks.</li>
      <li><b>PE:03</b> Select the right services and tiers.</li>
      <li><b>PE:04</b> Collect performance data.</li>
      <li><b>PE:05</b> Optimize scaling and partitioning.</li>
      <li><b>PE:06</b> Test performance in an environment that matches production.</li>
      <li><b>PE:09</b> Prioritize the performance of critical flows.</li>
      <li><b>PE:12</b> Continuously optimize performance.</li>
    </ul>
    ${dgWrap(scaleSVG(),"Two levers for speed: serve repeat work from a cache close to users, and let a rule add servers when metrics show demand rising (and remove them after).")}`;},
   tip:"Scaling out (more instances) is usually preferred over scaling up (a bigger instance): it has no ceiling and it helps reliability too."},
  {t:"widget", w:"scale", h:"Explore: fixed servers versus autoscaling", plain:"Traffic rises in the evening and falls at night. A fixed number of servers is always too few at the peak or too many the rest of the day.",
   intro:"One day of the store's traffic. Try fixed sizes, then switch to autoscaling, and compare overloaded hours with the server-hours you pay for.",
   tip:"Autoscaling helps two pillars at once: performance at the peak and cost the rest of the day. Many Azure services, such as App Service and Container Apps, can scale out on rules."},
  {t:"quiz", q:"Your team is about to start tuning the store for speed. According to PE:01, what should come first?", o:[
     "Buy the largest database tier available",
     "Add a cache in front of everything",
     "Rewrite the slowest service in a faster language",
     "Agree measurable performance targets for the key flows, such as checkout responding within a set time for most requests"], a:3,
   why:"Without a target you can't tell whether a change helped or when to stop. Targets come first, then measurement, then targeted fixes. The other options guess at a solution before knowing the problem."}
]},

{ title:"Trade-offs between pillars", refs:["Trade-offs per pillar"], steps:[
  {t:"text", h:"Why trade-offs are part of the framework", plain:"A car can be fast, safe and cheap to run, but rarely all three at the maximum. Choosing well means knowing what each choice takes from the others.", html:`
    <p>Every Azure pillar has a trade-offs page that lists how its recommendations affect the other four. A few patterns repeat:</p>
    <ul>
      <li><b>Redundancy costs money.</b> Extra replicas, zones and regions improve reliability and raise cost.</li>
      <li><b>More parts mean more to secure and operate.</b> Every replica is more surface area and more to monitor.</li>
      <li><b>Security controls add dependencies and latency.</b> A firewall, a key service or an identity provider in the request path is now something that must stay up.</li>
      <li><b>Cutting cost often cuts margins.</b> Cheaper tiers, fewer backups and less observability move risk elsewhere.</li>
    </ul>
    <p>The goal isn't to avoid trade-offs. It's to make them on purpose, write them down, and revisit them when the business changes.</p>`},
  {t:"widget", w:"cards_tradeoffs", h:"Every fix has a price", plain:"Open each decision to see which pillar gains and which one pays. These follow the trade-offs Microsoft documents for each pillar.",
   intro:"Click each decision to reveal the trade-off.",
   tip:"Record big trade-offs in a decision record: what you chose, what you gave up and why. Future you will be grateful."},
  {t:"quiz", q:"You add read replicas of the store's database in two more regions to improve reliability. Which security trade-off does Microsoft's guidance warn about?", o:[
     "Encryption stops working across regions",
     "Replicas can't use managed identities",
     "More copies of the data mean a larger surface area to protect and more places to keep configured correctly",
     "Replicas automatically make the data public"], a:2,
   why:"The reliability trade-offs page notes that redundancy increases the workload's surface area. Each replica needs the same access controls, encryption and monitoring as the original."},
  {t:"quiz", q:"You put a network firewall in front of the store's API. Which reliability trade-off does this create?", o:[
     "None; security controls never affect reliability",
     "The firewall becomes a critical dependency in the request path, so it needs its own redundancy and monitoring",
     "The API becomes faster",
     "The firewall removes the need for backups"], a:1,
   why:"The security trade-offs guidance calls out critical dependencies such as firewalls, certificate checks and identity services. If the firewall fails, the store fails, so it needs the same reliability care as the rest of the flow."}
]},

{ title:"The Well-Architected Review and Azure Advisor", refs:["Assessment","Azure Advisor"], steps:[
  {t:"text", h:"Two tools, two jobs", wide:true, plain:"A yearly health check asks you questions about your habits. A fitness tracker measures what you actually do every day. You want both: the review is the check-up, Advisor is the tracker.", get html(){return `
    <div class="tw"><table><thead><tr><th></th><th>Azure Well-Architected Review</th><th>Azure Advisor</th></tr></thead><tbody>
      <tr><td><b>What it is</b></td><td>A free, self-guided assessment: multiple-choice questions about your workload's design, per pillar.</td><td>A service that analyzes the resources you've actually deployed.</td></tr>
      <tr><td><b>What you get</b></td><td>An overall score, a score per pillar and recommendations linked to guidance. Signed in, you can save and share it, and export results to CSV.</td><td>Recommendations grouped by pillar, and an Advisor score that tracks how many you've acted on.</td></tr>
      <tr><td><b>When</b></td><td>At design time, before go-live, and periodically after. It takes roughly an hour.</td><td>Continuously, once resources exist.</td></tr>
      <tr><td><b>Blind spot</b></td><td>Only as honest as the answers.</td><td>Only sees what's deployed, not the design decisions and processes around it.</td></tr>
    </tbody></table></div>
    <p>There are also specialized versions of the review, such as one for mission-critical workloads and a go-live review for launches.</p>
    ${dgWrap(reviewSVG({label:"Azure reviews as a loop: the Well-Architected Review assesses the design and Azure Advisor analyzes deployed resources; recommendations are prioritized into the backlog, fixed, and assessed again.", hot:1, center:"repeat after big changes",
   inputs:[["Well-Architected Review","design-time questions"],["Azure Advisor","deployed resources"]],
   loop:[["1 · Assess","a score per pillar"],["2 · Recommend","linked to guidance"],["3 · Prioritize","into the backlog"],["4 · Fix, re-assess","track the score"]]}),"The review checks the design; Advisor checks what's deployed. Both feed one backlog.")}`;},
   tip:"Run the review with the people who build and run the workload, not alone. Disagreements about the answers are where the real risks hide."},
  {t:"widget", w:"review", h:"Simulate a mini review", plain:"Answer honestly for a system you know, or imagine a small online store. Each 'no' becomes a high-priority item and each 'partly' a medium one.",
   intro:"Eight questions in the spirit of the real assessment, across the five pillars.",
   tip:"The real assessment has many more questions and weights them differently. This simplified version shows how answers turn into a prioritized plan."},
  {t:"quiz", q:"You want to know which of your running virtual machines are underused and could be resized, without filling in a questionnaire. Which tool fits?", o:[
     "Azure Advisor, because it analyzes deployed resources and makes recommendations grouped by pillar",
     "The Azure Well-Architected Review, because it reads your subscription",
     "A design review checklist in a spreadsheet",
     "The Azure pricing calculator"], a:0,
   why:"Advisor looks at what's actually deployed and recommends changes such as resizing underused VMs. The Well-Architected Review is based on your answers, not on telemetry. The pricing calculator estimates costs before you deploy."}
]},

{ title:"Final review", refs:["All modules"], steps:[
  {t:"text", h:"The pillars on one architecture, revisited", wide:true, plain:"Same store, same pillars. Now you know what each one asks.", get html(){return storeRevisit();}},
  {t:"text", h:"How it all connects", wide:true, html:`
    <div class="chain"><span class="k">Business goals</span><b>→</b><span>Flows rated by criticality</span><b>→</b><span>Targets (SLO, RTO, RPO)</span><b>→</b><span>5 pillars</span><b>→</b><span>Design review checklists</span><b>→</b><span class="x">Trade-offs</span><b>→</b><span class="k">Review + Advisor</span><b>→</b><span>Improve and repeat</span></div>
    <p>Start from what the business needs, find the flows that matter most and set targets for them. Check the design against each pillar's checklist, decide the trade-offs on purpose, and use the Well-Architected Review and Azure Advisor to keep finding the next improvement.</p>`},
  {t:"text", h:"Cheat sheet", html:`
    <dl class="glo">
      <dt>Five pillars</dt><dd>Reliability, Security, Cost Optimization, Operational Excellence, Performance Efficiency.</dd>
      <dt>Checklist codes</dt><dd>RE, SE, CO, OE, PE plus a number, e.g. RE:04 reliability targets, SE:09 secrets, OE:11 safe deployment.</dd>
      <dt>Flow criticality</dt><dd>High (core business), medium (important, can be retried), low (can pause in an incident).</dd>
      <dt>Composite availability</dt><dd>Multiply the availability of every dependency in a flow. Four services can give a lower number than any one of them.</dd>
      <dt>SLO vs SLA</dt><dd>Your target vs a contract with financial consequences.</dd>
      <dt>Shared responsibility</dt><dd>Microsoft runs the platform; data, identities and devices are always yours.</dd>
      <dt>Usage vs rate optimization</dt><dd>Use less, then pay less per unit. Never trade away security for cost.</dd>
      <dt>Safe deployment</dt><dd>Small, frequent changes, quality gates and progressive exposure.</dd>
      <dt>Review vs Advisor</dt><dd>Questionnaire about the design vs analysis of deployed resources.</dd>
    </dl>`},
  {t:"quiz", q:"A team says: \"Everything in our store is equally important, so we'll make every component 99.99% available in three regions.\" What's the best response, using the framework?", o:[
     "Agree; more availability is always better",
     "Make everything 99% instead, to save money",
     "Skip reliability planning and rely on Azure's SLAs",
     "Rate the flows by criticality first, set targets per flow, and spend on redundancy where the high-criticality flows need it"], a:3,
   why:"RE:02 and RE:04 exist because uniform maximum reliability is expensive and usually unnecessary. Rating flows lets you put money where it matters. Relying only on provider SLAs ignores your own code, configuration and dependencies."},
  {t:"quiz", q:"Which pair correctly matches a pillar to one of its checklist items?", o:[
     "Cost Optimization: SE:07 encrypt data",
     "Operational Excellence: OE:05 use infrastructure as code",
     "Reliability: PE:01 define performance targets",
     "Security: CO:03 review cost data daily"], a:1,
   why:"The two-letter prefix names the pillar. OE:05 is operational excellence's infrastructure-as-code item. The others pair a pillar with another pillar's code."},
  {t:"widget", w:"results", h:"Your results and next steps",
   intro:"Here's how you did, and a short checklist to run against one real workload. Tick items off as you go; it's saved in your browser."}
]}
];

const D = {
  cloud:{name:"Azure", zone:"Availability zone", zones:"availability zones", edge:"Azure Front Door + WAF", lb:"Application Gateway", app:"VM Scale Sets", db:"Azure SQL Database", iam:"Microsoft Entra ID", obs:"Azure Monitor",
    p:{rel:"Reliability",sec:"Security",cost:"Cost Optimization",ops:"Operational Excellence",perf:"Performance Efficiency"}, mod:{rel:2,sec:3,cost:4,ops:5,perf:6},
    overview:"One online store, the example used in every module. Each of the five pillars asks a different question about the same design, and module 7 shows how improving one can cost another. Press Next step to see which parts each pillar shapes."},
  P:{rel:"Reliability",sec:"Security",cost:"Cost Optimization",ops:"Operational Excellence",perf:"Performance Efficiency"},
  sorters:{
    pillars:{labels:["Reliability","Security","Cost Optimization","Operational Excellence","Performance Efficiency"],items:[
      ["RE:05 Add redundancy, especially for critical flows",0,"Redundancy is the core reliability tool."],
      ["SE:09 Protect application secrets",1,"Secrets handling is a security checklist item."],
      ["CO:03 Review cost data daily, with alerts for anomalies",2,"Watching spend and anomalies is cost optimization."],
      ["OE:05 Use infrastructure as code, preferably declarative",3,"Repeatable, automated environments are operational excellence."],
      ["PE:05 Optimize scaling and partitioning",4,"Scaling to meet demand is performance efficiency."],
      ["RE:08 Test resiliency, including with chaos engineering",0,"Breaking things on purpose to prove recovery is reliability."],
      ["SE:03 Classify and label sensitive data",1,"Knowing what's sensitive is the start of data protection."],
      ["CO:08 Optimize environment costs, such as dev and test",2,"Right-sizing non-production environments is cost optimization."],
      ["OE:11 Adopt safe deployment practices",3,"Small releases and progressive exposure are operational excellence."],
      ["PE:01 Define performance targets",4,"Targets are the first step of performance efficiency."]]},
    flows:{labels:["High","Medium","Low"],items:[
      ["Checkout and payment",0,"No checkout, no revenue."],
      ["Customer sign-in",0,"Customers can't buy or see their orders without it."],
      ["Browsing and searching the product catalog",0,"If customers can't find products, they can't buy them."],
      ["Sending order confirmation emails",1,"Important, but it can be queued and retried a few minutes later."],
      ["Syncing stock levels with the warehouse",1,"Important for accuracy, not directly customer-facing, and safe to retry."],
      ["Nightly sales report for the finance team",1,"Internal and important, but a delay of hours is acceptable."],
      ["Customer satisfaction survey after delivery",2,"Nice to have; it can be paused during an incident."],
      ["Moving old application logs to archive storage",2,"A background task that can wait."]]},
    shared:{labels:["Microsoft","You"],items:[
      ["Physical security of Azure datacenters",0,"Facilities are part of the platform."],
      ["The physical network and hosts",0,"Microsoft runs the hardware for every service type."],
      ["Patching the OS on an Azure virtual machine",1,"On IaaS the operating system is yours."],
      ["Patching the OS under Azure App Service",0,"On a platform service Microsoft manages the OS."],
      ["Deciding which accounts can sign in to the app",1,"Accounts and identities are always yours."],
      ["Classifying and protecting your customers' data",1,"Data is always yours, on every service type."],
      ["Network security group rules on your virtual machines",1,"Network configuration of your resources is yours."],
      ["Securing the laptops your staff use to manage Azure",1,"Devices are always on the customer side."]]}
  },
  cards:{tradeoffs:[
    {t:"Run the database in three regions",r:[["Gains","Reliability: survives a full region outage.","g"],["Pays","Cost: three copies to pay for. Security: more surface area to protect. Performance: replication can add write latency.","b"]]},
    {t:"Choose cheaper tiers without zone redundancy",r:[["Gains","Cost: a lower monthly bill.","g"],["Pays","Reliability: one zone failure can take the flow down.","b"]]},
    {t:"Cut diagnostic logs and metrics to save on storage",r:[["Gains","Cost: less data to ingest and keep.","g"],["Pays","Operational Excellence: slower diagnosis when something breaks. Security: less evidence after an incident.","b"]]},
    {t:"Add a web application firewall and network segmentation",r:[["Gains","Security: blocks common attacks and limits how far an intruder can move.","g"],["Pays","Cost: extra services. Reliability: one more critical dependency in the path. Performance: a little added latency.","b"]]},
    {t:"Require several approvals for every production change",r:[["Gains","Security: fewer unreviewed changes.","g"],["Pays","Operational Excellence: slower, larger releases, which are riskier to ship.","b"]]},
    {t:"Scale in aggressively to the minimum instance count",r:[["Gains","Cost: pay only for what's busy.","g"],["Pays","Performance: slow responses while new instances start, and flapping if the rules are too tight.","b"]]}]},
  avail:{target:99.9,comps:[
    ["Global entry point",4,"A managed global load balancer such as Azure Front Door",1],
    ["App servers",1,"One virtual machine to start",1],
    ["Database",2,"A single-zone database to start",1],
    ["Payment provider API",3,"A third party you can't duplicate",1]],
    okMsg:"Look at which part limits you now. It's usually the one you can't add copies of.",
    badMsg:"Find the weakest link and add an independent copy, for example in a second availability zone."},
  cost:{commit:"Buy Azure Reservations or a savings plan for steady compute and the database",archive:"the Archive access tier"},
  deployNote:"OE:11 asks for exactly this: small releases, quality gates and progressive exposure, so a bad change reaches few users and is easy to undo.",
  review:{intro:"Answer for a small online store, or for a workload you know.",planTitle:"Improvement plan, highest priority first",high:"High",med:"Medium",qs:[
    ["rel","Have you rated your user and system flows by criticality?","Map the workload's flows and rate each one high, medium or low (RE:02)."],
    ["rel","Do high-criticality flows run across availability zones?","Add zone redundancy to the components behind high-criticality flows (RE:05)."],
    ["sec","Do apps reach other Azure resources with managed identities instead of stored secrets?","Switch to managed identities and move remaining secrets into Key Vault (SE:05, SE:09)."],
    ["sec","Is there a practised security incident response plan?","Write and rehearse a security incident response plan (SE:12)."],
    ["cost","Is cost data reviewed regularly, with budgets and anomaly alerts?","Set budgets and anomaly alerts, and review cost data regularly (CO:03, CO:04)."],
    ["ops","Is all infrastructure defined as code and deployed through a pipeline?","Move infrastructure to declarative templates deployed by a pipeline (OE:05, OE:06)."],
    ["ops","Do releases go out progressively, with automated rollback?","Adopt progressive exposure with health checks and automatic rollback (OE:11)."],
    ["perf","Are there measurable performance targets for the key flows?","Agree performance targets for each high-criticality flow (PE:01)."]]},
  checkTitle:"Azure Well-Architected starter checklist for one workload",
  checklist:[
    "The workload's user and system flows are listed and rated high, medium or low",
    "Each high-criticality flow has an SLO, an RTO and an RPO agreed with the business",
    "The composite availability of each critical flow is calculated from its dependencies' current SLAs",
    "Components behind critical flows are spread across availability zones, and a disaster recovery plan has been tested",
    "Apps use managed identities; any remaining secrets are in Key Vault",
    "Sensitive data is classified, encrypted at rest and in transit, and access is least privilege",
    "Infrastructure is defined as code and deployed through a pipeline with quality gates",
    "Releases go out progressively, with health checks and automatic rollback",
    "Budgets and cost anomaly alerts are set, and dev and test environments are shut down when idle",
    "Performance targets exist for critical flows and are tested before production",
    "Big trade-offs are written down in decision records",
    "The Well-Architected Review has been taken and Azure Advisor recommendations are reviewed regularly"],
  readNext:[
    ["Azure Well-Architected Framework","https://learn.microsoft.com/en-us/azure/well-architected/"],
    ["Reliability pillar","https://learn.microsoft.com/en-us/azure/well-architected/reliability/"],
    ["Security pillar","https://learn.microsoft.com/en-us/azure/well-architected/security/"],
    ["Azure Well-Architected Review (assessment)","https://learn.microsoft.com/en-us/assessments/azure-architecture-review/"],
    ["Azure Advisor overview","https://learn.microsoft.com/en-us/azure/advisor/advisor-overview"]],
  goodMsg:"You have a solid working grasp of the Azure Well-Architected Framework. Next, take the Azure Well-Architected Review for one real workload with its team.",
  reviseMsg:"Review the modules where you missed questions. The reference chips next to each module show which checklist to read on Microsoft Learn."
};
/*@@WIDGETS@@*/
