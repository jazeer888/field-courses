const M = [
{ title:"Start here", refs:["No prerequisites"], steps:[
  {t:"text", h:"What you'll be able to do after this course", plain:"Every office checks badges at the door, and a badge is only handed out after someone has checked who you are. Software needs the same thing: a badge it can show, issued only after something trustworthy has checked which program it is. That badge is a workload identity.", html:`
    <p>This course is for developers, DevOps and platform engineers, SREs, security engineers and architects who run services that talk to each other, to databases and to cloud APIs. You don't need to have used SPIFFE or SPIRE before. Some comfort with containers and the idea of TLS helps; everything else is explained.</p>
    <p>By the end you'll be able to:</p>
    <ul>
      <li><b>Explain</b> why passwords, API keys and IP allowlists are a weak way for services to prove who they are, and what "workload identity" replaces them with.</li>
      <li><b>Read</b> a SPIFFE ID, and know what an SVID, a trust domain, a trust bundle and the Workload API are.</li>
      <li><b>Walk through</b> what SPIRE does behind the scenes, from a node booting to two services talking over mutual TLS, including attestation and automatic rotation.</li>
      <li><b>Design</b> registration entries and pick sensible certificate lifetimes.</li>
      <li><b>Connect</b> workloads to Kubernetes, a service mesh and cloud APIs without storing a single cloud key.</li>
      <li><b>Plan</b> a rollout as a platform team: trust domains, high availability, auto-registration and the pitfalls to avoid.</li>
    </ul>`,
   tip:"Each module has at least one checkpoint question. Your first answer is the one that counts, and the explanation tells you why. Progress is saved in your browser, so you can leave and come back."},
  {t:"text", h:"The course on one page", wide:true, html:`
    <p>The whole subject fits in one sentence: <b>instead of handing software a secret, let the platform vouch for what the software is, and give it a short-lived certificate that proves it.</b> The modules build that up in order.</p>
    <div class="map">
      <div class="part"><h4>Part I · Why</h4><div class="sub">The problem and the idea</div><ol start="1">
        <li>The problem: secrets everywhere</li><li>Workload identity, the idea</li></ol></div>
      <div class="part"><h4>Part II · How it works</h4><div class="sub">The standard and the software</div><ol start="3">
        <li>SPIFFE, the standard</li><li>SPIRE behind the scenes</li><li>Attestation and registration entries</li><li>Using identities: mTLS, JWTs and rotation</li></ol></div>
      <div class="part"><h4>Part III · In your architecture</h4><div class="sub">Platforms, clouds and rollout</div><ol start="7">
        <li>Kubernetes and service mesh</li><li>Cloud access and federation</li><li>The platform view</li><li>Final review</li></ol></div>
    </div>`},
  {t:"widget", w:"bigpic", h:"The big picture in six steps", plain:"Think of a secure office building. Reception checks your ID with a registry it trusts and gives you a badge that expires tonight. At each door a guard checks the badge is real, then checks the access list. Workload identity is the same, for software.", intro:"How a service proves who it is and gets access, end to end. Start with the overview, then press Next step.", tip:"Notice what's missing: no password, API key or IP allowlist anywhere in the picture. Identity comes from attestation, and access is decided by name."},
  {t:"quiz", q:"What is a workload identity, in one line?", o:[
     "A username and password created for each microservice",
     "A verifiable, short-lived identity given to running software after the platform has checked what that software is",
     "The IP address range a service is allowed to call from",
     "An API key stored in a secrets manager instead of a config file"], a:1,
   why:"A workload identity is issued to the running software itself, based on facts the platform can vouch for, and it expires on its own. A password, an IP range or an API key in a vault are all things the software holds or where it sits, not proof of what it is."}
]},

{ title:"The problem: secrets everywhere", refs:["Secrets sprawl","Real incidents"], steps:[
  {t:"text", h:"How services prove who they are today", plain:"Most services still prove who they are the way an office did before badges: there's a spare key under the doormat. Whoever finds the key is, as far as the door is concerned, you.", html:`
    <p>When service A calls service B, a database or a cloud API, B has to decide whether to trust the caller. Today that decision usually rests on one of these:</p>
    <div class="tw"><table><thead><tr><th>Method</th><th>What B really checks</th><th>The weakness</th></tr></thead><tbody>
      <tr><td><b>API key or password</b> in an environment variable or config file</td><td>"The caller knows this string"</td><td>Copies spread to repositories, logs, CI variables and laptops. Each copy works.</td></tr>
      <tr><td><b>Long-lived cloud access key</b></td><td>"The caller has this key pair"</td><td>Valid for months. Rotation is manual, risky, and often skipped.</td></tr>
      <tr><td><b>IP allowlist</b> or "inside the network"</td><td>"The packet came from this address"</td><td>Containers and autoscaling reuse IP addresses all the time. Anything that gets inside is trusted.</td></tr>
      <tr><td><b>Shared service account</b></td><td>"Someone on the team set this up"</td><td>No way to tell which service actually made a call.</td></tr>
    </tbody></table></div>
    <p>The SPIFFE overview spec puts it plainly: controls such as IP-based network policies struggle to scale in microservice and cloud environments.</p>`,
   tip:"A useful test for any credential: if a copy leaked right now, how would you find out, and how long would it keep working? For most static secrets the honest answers are 'we probably wouldn't' and 'until someone rotates it'."},
  {t:"text", h:"What actually goes wrong", plain:"Secrets leak the way house keys get lost: not through one dramatic theft, but through a thousand small copies made for convenience.", html:`
    <p>GitGuardian, a secrets-scanning vendor, publishes a yearly count. Its 2026 State of Secrets Sprawl report counted roughly <b>29 million</b> new secrets leaked on public GitHub during 2025, about a third more than the year before. The 2026 report also found that 64% of valid secrets first seen in 2022 had still not been revoked. These are the vendor's own figures, but the trend is clear.</p>
    <div class="tw"><table><thead><tr><th>Incident</th><th>What leaked</th><th>Lesson</th></tr></thead><tbody>
      <tr><td><b>Uber, 2016</b></td><td>Intruders used an access key an engineer had posted on a code-sharing site, and reached data on millions of riders and drivers (per the FTC's 2018 settlement).</td><td>A key in code is a key for anyone who reads the code.</td></tr>
      <tr><td><b>Toyota T-Connect, 2022</b></td><td>A contractor pushed source code with a hard-coded data-server key to a public repository in 2017. It was found almost five years later; about 296,000 customer email addresses were potentially exposed.</td><td>Static keys keep working for years after they leak.</td></tr>
      <tr><td><b>Cloudflare, November 2023</b></td><td>An attacker used one access token and three service-account credentials stolen in the earlier Okta compromise. They hadn't been rotated because they were wrongly thought to be unused.</td><td>Even careful teams lose track of long-lived credentials.</td></tr>
    </tbody></table></div>`,
   tip:"Notice that none of these needed a clever exploit. Each one was a valid credential used by the wrong party. Identity that expires on its own, and that can't be copied out of a file, removes that whole class of problem."},
  {t:"widget", w:"exposure", h:"Simulate: how long is a leaked credential useful?", plain:"A lost key matters far less if the lock changes itself every hour.", intro:"Pick a credential type. The chart compares how long a stolen copy keeps working, who has to replace it, and where copies tend to end up.", tip:"This is the core trade the rest of the course builds on: swap credentials that live for months and are rotated by people for credentials that live for an hour and are rotated by software."},
  {t:"text", h:"The bottom turtle: where does the first secret come from?", plain:"To open the safe you need a key. Where do you keep that key? In another safe, which needs another key. Sooner or later something has to be trusted without a key, or the stack never ends.", html:`
    <p>Moving API keys into a secrets manager such as HashiCorp Vault or a cloud secret store is a real improvement: one place, access logs, easier rotation. But the application still has to <b>log in to the secrets manager</b>, and that needs a credential too. Teams often call this "secret zero".</p>
    <p>The people who created SPIFFE wrote a book about it, <i>Solving the Bottom Turtle</i>, named after the old joke that the world rests on a turtle standing on another turtle, "turtles all the way down". Their answer is to stop the regress with <b>attestation</b>: instead of handing software a first secret, let something that already holds trust vouch for it.</p>
    <ul>
      <li>The cloud provider signs a document saying "this is VM i-0abc in account 1234".</li>
      <li>Kubernetes can confirm "this token belongs to a pod in namespace shop, service account checkout".</li>
      <li>The operating system kernel knows which process, running as which user, is on the other end of a local socket.</li>
    </ul>
    <p>Those facts can't be copied into a config file, because they are about where and how the software is running. Module 2 builds on that idea.</p>`},
  {t:"quiz", q:"Your team moved every API key into a secrets manager. What problem is still left?", o:[
     "None: secrets managers encrypt everything, so the problem is solved",
     "The keys are now stored in too few places",
     "The secrets manager makes services slower to start",
     "Each application still needs its own credential to log in to the secrets manager, so there is still a first secret to protect"], a:3,
   why:"A secrets manager centralizes secrets but doesn't remove the bootstrap problem: something has to authenticate the application to the secrets manager. That first credential, often called secret zero, is exactly what workload identity replaces with attestation."}
]},

{ title:"Workload identity, the idea", refs:["Identity vs secrets","Attestation"], steps:[
  {t:"text", h:"A passport, not a password", wide:true, plain:"A password is something you know, so anyone who learns it becomes you. A passport is issued only after someone checks your documents, it expires, and a border officer can check it's genuine without phoning your home country.", get html(){return `
    ${dgWrap(beforeAfterSVG(),"Left: whoever holds a copy is trusted. Right: the platform vouches, and the proof expires on its own.")}
    <p>People log in with a password plus a second factor, or through single sign-on. Software can't type a password or tap a phone, so it was handed long-lived secrets instead. <b>Workload identity</b> gives software the equivalent of a passport.</p>
    <p>A <b>workload</b> is a running piece of software: a container or Kubernetes pod, a process on a VM, a serverless function, a CI job. A workload identity has three properties:</p>
    <ol>
      <li><b>Issued after attestation.</b> Something trusted checks facts about the workload before it gets an identity.</li>
      <li><b>Short-lived and rotated automatically.</b> Minutes or hours, not months, and no person is involved in renewing it.</li>
      <li><b>Verifiable by anyone who needs to check it.</b> It's a signed document. A receiver checks the signature with public keys; it never needs to know a shared secret.</li>
    </ol>
    <div class="tw"><table><thead><tr><th></th><th>Static secret</th><th>Workload identity</th></tr></thead><tbody>
      <tr><td>How you get it</td><td>Someone creates it and copies it into config</td><td>The platform issues it after checking the workload</td></tr>
      <tr><td>Lifetime</td><td>Months or forever</td><td>Typically 5 minutes to 1 hour</td></tr>
      <tr><td>Rotation</td><td>A ticket, a script, a risky deploy</td><td>Automatic, continuous</td></tr>
      <tr><td>A copy leaks</td><td>Works until someone notices</td><td>Expires soon on its own</td></tr>
      <tr><td>Who called?</td><td>Whoever had the string</td><td>A named workload, cryptographically proven</td></tr>
    </tbody></table></div>`;}},
  {t:"text", h:"Attestation: proving who you are without a secret", plain:"In hospital nobody asks for your password. Admissions checked your ID once and put a wristband on you; every nurse after that reads the band. Attestation is the admissions desk.", html:`
    <p><b>Attestation</b> means collecting evidence about a workload from sources the workload can't fake, and checking it before issuing an identity. It happens in two layers:</p>
    <div class="tw"><table><thead><tr><th>Layer</th><th>Question</th><th>Typical evidence</th></tr></thead><tbody>
      <tr><td><b>Node attestation</b></td><td>Is this machine really ours?</td><td>A cloud-signed instance identity document, a Kubernetes service account token checked with the API server, a TPM hardware key</td></tr>
      <tr><td><b>Workload attestation</b></td><td>Which program on that machine is asking?</td><td>The calling process's user ID, its Kubernetes namespace and service account, its container image or labels</td></tr>
    </tbody></table></div>
    <p>Each layer builds on the one below: once a machine is trusted, the identity component running on it can be trusted to inspect the processes beside it.</p>
    <p>Keep two ideas apart from here on. <b>Authentication</b> answers "who is this?" and is what workload identity solves. <b>Authorization</b> answers "what may it do?" and is still your policy to write. A perfect identity for a service you shouldn't trust is still a service you shouldn't trust.</p>`,
   tip:"If you remember one word from this module, make it attestation. It's what turns 'whoever holds the key' into 'the program the platform says it is'."},
  {t:"widget", w:"sort_secret", h:"Sort it: static secret or attested identity?", plain:"Ask two questions of each credential: did a person put it there, and would a copy keep working next month?", intro:"For each credential, decide whether it's a static secret or an identity issued after attestation."},
  {t:"quiz", q:"Which of these is an example of attestation?", o:[
     "A developer pastes a database password into a Kubernetes Secret",
     "A service reads an API key from an environment variable at start-up",
     "Before issuing a certificate, the issuer asks Kubernetes which namespace and service account the calling pod runs as",
     "A firewall only allows traffic from the 10.0.0.0/8 range"], a:2,
   why:"Attestation gathers facts from a trusted source (here, Kubernetes) about the workload itself before issuing an identity. Pasting a password, reading an API key and trusting an IP range all rely on something the caller holds or where it sits."}
]},

{ title:"SPIFFE, the standard", refs:["SPIFFE-ID","X509-SVID","JWT-SVID","Workload API"], steps:[
  {t:"text", h:"SPIFFE in one sentence", plain:"SPIFFE is the passport format that every country agrees on. SPIRE is one passport office that issues them. You can change passport offices without changing what a passport looks like.", html:`
    <p><b>SPIFFE</b>, the Secure Production Identity Framework For Everyone, is a set of open specifications for identifying software workloads. It defines:</p>
    <ul>
      <li>the <b>SPIFFE ID</b>, a name for a workload;</li>
      <li>the <b>SVID</b> (SPIFFE Verifiable Identity Document), the signed document that proves a workload holds that name;</li>
      <li>the <b>trust bundle</b>, the public keys used to check SVIDs;</li>
      <li>the <b>Workload API</b>, the local endpoint where workloads collect their SVIDs;</li>
      <li><b>federation</b>, how separate trust domains learn each other's keys.</li>
    </ul>
    <p>SPIFFE and its reference implementation <b>SPIRE</b> both graduated in the Cloud Native Computing Foundation in 2022. Because SPIFFE is a standard, other tools issue or accept SPIFFE IDs too: Istio, Linkerd, Consul, cert-manager's csi-driver-spiffe, HashiCorp Vault and Google Cloud's managed workload identities among them.</p>`},
  {t:"text", h:"The SPIFFE ID", plain:"A SPIFFE ID is like a full postal address for a program: the country first (who vouches for it), then the street and house number (which program it is).", html:`
    <p>A SPIFFE ID is a URI with two parts:</p>
    <div class="formula">spiffe://<b>shop.example</b>/ns/shop/sa/checkout

trust domain:  shop.example
path:          /ns/shop/sa/checkout</div>
    <ul>
      <li>The <b>trust domain</b> names the authority that vouches for the ID: in practice one organization, environment or cluster group with its own signing keys. Use a domain you own (or a UUID), because trust domain names aren't centrally registered and two that collide can't be federated.</li>
      <li>The <b>path</b> names the workload. Its meaning is up to you. A common convention, which Istio requires, is <code>/ns/&lt;namespace&gt;/sa/&lt;service-account&gt;</code>.</li>
    </ul>
    <p>The rules are strict, so every library parses IDs the same way: the trust domain is lowercase letters, digits, dot, dash and underscore; path segments use letters, digits, dot, dash and underscore; there are no empty segments, no <code>.</code> or <code>..</code>, no trailing slash, and no port, user name, query or fragment.</p>`,
   tip:"Name workloads by what they are (namespace and service account, or team and service), not by where they run. Host names and IP addresses change; the identity shouldn't."},
  {t:"widget", w:"spiffeid", h:"Build and check a SPIFFE ID", plain:"Type a trust domain and a path, or pick an example. Every rule is checked as you type.", intro:"The rules come from the SPIFFE-ID specification. Try the invalid examples to see which rule each one breaks."},
  {t:"text", h:"SVIDs: the identity documents", wide:true, plain:"The SPIFFE ID is the name on the passport; the SVID is the passport itself, with the issuing office's stamp that anyone can check.", get html(){return `
    ${dgWrap(svidSVG(),"The SVID carries the name; the trust bundle lets anyone check the signature without a shared secret.")}
    <div class="tw"><table><thead><tr><th></th><th>X.509-SVID</th><th>JWT-SVID</th></tr></thead><tbody>
      <tr><td>What it is</td><td>An X.509 certificate and private key</td><td>A signed JSON Web Token</td></tr>
      <tr><td>Where the ID lives</td><td>In a URI Subject Alternative Name (exactly one)</td><td>In the <code>sub</code> claim, with a required audience (<code>aud</code>) and expiry (<code>exp</code>)</td></tr>
      <tr><td>Main use</td><td>Mutual TLS between services</td><td>When TLS ends at a proxy or load balancer, and for calling external APIs and clouds</td></tr>
      <tr><td>If stolen</td><td>Useless without the private key, which never leaves the workload</td><td>A bearer token: whoever holds it can replay it, so keep lifetimes very short</td></tr>
      <tr><td>SPIRE default lifetime</td><td>1 hour</td><td>5 minutes</td></tr>
    </tbody></table></div>
    <p>A <b>trust bundle</b> is the set of public keys and CA certificates for a trust domain. A receiver checks an SVID against the bundle of the trust domain named in it. No call to a central server is needed for each request.</p>
    <p>The specifications also define a newer document type, the <b>WIT-SVID</b> (Workload Identity Token). SPIRE 1.16 supports it experimentally; X.509 and JWT are what you'll meet in production today.</p>`;}},
  {t:"text", h:"The Workload API: identity without a first secret", plain:"Instead of a key under the doormat, there's a desk inside the building. You walk up, the desk clerk looks at who you are, and hands over today's badge. You never had to bring anything.", html:`
    <p>The <b>Workload API</b> is how a workload gets its SVIDs. It is a gRPC service, normally on a local Unix domain socket. Workloads find it through the <code>SPIFFE_ENDPOINT_SOCKET</code> environment variable, for example <code>unix:///run/spire/agent-sockets/api.sock</code>.</p>
    <ul>
      <li><b>The workload doesn't authenticate.</b> It has no secret to present on its first start. The server behind the socket identifies the caller out-of-band, by asking the kernel and the orchestrator who is on the other end.</li>
      <li><b>Updates are streamed.</b> The workload keeps the connection open and receives new SVIDs and bundles as they rotate.</li>
      <li><b>Requests must carry a special header</b> (<code>workload.spiffe.io: true</code>), so a server-side request forgery bug can't trick an app into fetching identities for an attacker.</li>
    </ul>
    <p>Main calls: <code>FetchX509SVID</code>, <code>FetchX509Bundles</code>, <code>FetchJWTSVID</code>, <code>FetchJWTBundles</code> and <code>ValidateJWTSVID</code>.</p>`,
   tip:"This is the answer to secret zero from module 1. The workload proves who it is by being who it is, and the socket is only reachable from the same machine."},
  {t:"quiz", q:"Where does an X.509-SVID carry the workload's SPIFFE ID?", o:[
     "In the certificate's Common Name",
     "In a DNS Subject Alternative Name",
     "In exactly one URI Subject Alternative Name",
     "In a separate file next to the certificate"], a:2,
   why:"The X509-SVID spec requires exactly one URI-type Subject Alternative Name holding the SPIFFE ID. DNS SANs may also be present for compatibility, and the subject is optional, but receivers read the identity from the URI SAN."},
  {t:"quiz", q:"A JWT-SVID turns up in a log file. Which two properties limit the damage most?", o:[
     "A short expiry, and an audience that names the one service it was meant for",
     "It is base64-encoded, and logs are rotated weekly",
     "The SPIFFE ID inside is long, and JWTs are signed",
     "It can only be used over HTTPS, and it contains no password"], a:0,
   why:"A JWT-SVID is a bearer token: whoever holds it can present it. A short exp (SPIRE defaults to 5 minutes) shrinks the window, and a single audience means another service should reject it. Encoding and signing don't stop replay."}
]},

{ title:"SPIRE behind the scenes", refs:["SPIRE 1.16","Server and agent"], steps:[
  {t:"text", h:"SPIRE: a head office and a desk on every floor", plain:"SPIRE is a passport office with a head office and a local desk in every building. Head office signs passports. The local desk looks at who's standing in front of it and hands over the right one.", html:`
    <p><b>SPIRE</b>, the SPIFFE Runtime Environment, is the reference implementation of SPIFFE and a graduated CNCF project. The latest release is v1.16.0 (November 2026). It has two parts:</p>
    <ul>
      <li><b>SPIRE Server</b>: the authority for one trust domain. It signs SVIDs (as its own certificate authority, or under an upstream CA such as Vault, AWS Private CA, Google CAS or cert-manager), stores <b>registration entries</b> in a SQL database (SQLite, MySQL or PostgreSQL), and checks node evidence.</li>
      <li><b>SPIRE Agent</b>: runs on every node. It attests the node to the server, attests local workloads, caches their SVIDs and serves the Workload API.</li>
    </ul>
    <p>Almost everything is a plugin: node attestors (<code>k8s_psat</code>, <code>aws_iid</code>, <code>gcp_iit</code>, <code>azure_msi</code>, <code>tpm_devid</code>, <code>x509pop</code>, <code>join_token</code> and more), workload attestors (<code>k8s</code>, <code>unix</code>, <code>docker</code>, <code>systemd</code>), key managers (disk, memory, AWS KMS, Vault, KMIP) and bundle publishers. That's how one design covers Kubernetes, VMs, bare metal and three clouds.</p>`},
  {t:"widget", w:"arch", h:"Explore the architecture", plain:"Click a box to see what that part does and why it exists.", intro:"One SPIRE Server, the platform it trusts, and a worker node running the SPIRE Agent next to two application pods."},
  {t:"widget", w:"flow", h:"Step through: from a booting node to an mTLS call", plain:"This is what happens behind your back every time a pod starts on a SPIRE-enabled cluster. Nine steps, all automatic.", intro:"Press Next step to follow the sequence. The diagram highlights the parts involved in each step.", tip:"Look at step 5 again. The pod sent nothing secret. Everything SPIRE knows about it came from the kernel and the kubelet, which is why there's no first secret to steal."},
  {t:"text", h:"Default lifetimes and how they're configured", plain:"Short-lived passports only work if renewal is automatic and early. SPIRE renews at half-time, so there's always a margin before anything expires.", html:`
    <div class="tw"><table><thead><tr><th>Setting (server config)</th><th>Default</th><th>Meaning</th></tr></thead><tbody>
      <tr><td><code>ca_ttl</code></td><td class="num">24h</td><td>Lifetime of the server's signing CA</td></tr>
      <tr><td><code>default_x509_svid_ttl</code></td><td class="num">1h</td><td>Lifetime of workload X.509-SVIDs</td></tr>
      <tr><td><code>default_jwt_svid_ttl</code></td><td class="num">5m</td><td>Lifetime of JWT-SVIDs</td></tr>
    </tbody></table></div>
    <p>The agent renews X.509-SVIDs at <b>half their lifetime</b> by default. If you set the optional <code>availability_target</code>, it renews when that much lifetime is left instead, which buys more room to survive a server outage. Individual registration entries can override the lifetimes.</p>
    <p>An abridged server configuration in HCL:</p>
    <div class="formula">server {
  trust_domain          = "shop.example"
  data_dir              = "/run/spire/data"
  ca_ttl                = "24h"
  default_x509_svid_ttl = "1h"
  default_jwt_svid_ttl  = "5m"
}
plugins {
  DataStore "sql" {
    plugin_data { database_type = "sqlite3"  connection_string = "/run/spire/data/datastore.sqlite3" }
  }
  NodeAttestor "k8s_psat" {
    plugin_data { clusters = { "prod-eu" = { service_account_allow_list = ["spire:spire-agent"] } } }
  }
  KeyManager "disk" { plugin_data { keys_path = "/run/spire/data/keys.json" } }
}</div>`,
   tip:"SQLite is fine for a lab. In production, run several servers on a shared MySQL or PostgreSQL database so one server going down doesn't stop renewals."},
  {t:"quiz", q:"A pod calls the Workload API for the first time. How does the SPIRE Agent work out which pod it is?", o:[
     "The pod sends its service account password in the request",
     "The agent gets the caller's process ID from the kernel, then asks the kubelet which pod owns that process and reads its namespace, service account and labels",
     "The agent looks up the caller's IP address in a table",
     "The SPIRE Server tells the agent which pods are about to call"], a:1,
   why:"Workload attestation is out-of-band: the kernel reports the process on the other end of the Unix socket, and the k8s attestor asks the kubelet for that pod's details. Those details become selectors. The pod never sends a secret, and IP addresses aren't used."}
]},

{ title:"Attestation and registration entries", refs:["Selectors","Registration entries"], steps:[
  {t:"text", h:"Node attestation: is this machine really ours?", plain:"Before the local desk can hand out badges, head office has to trust the desk. Node attestation is the desk proving which building it's in.", html:`
    <div class="tw"><table><thead><tr><th>Node attestor</th><th>Evidence the agent sends</th><th>Good for</th></tr></thead><tbody>
      <tr><td><code>k8s_psat</code></td><td>A projected service account token of the agent's pod; the server checks it with the Kubernetes API</td><td>Kubernetes clusters</td></tr>
      <tr><td><code>aws_iid</code>, <code>gcp_iit</code>, <code>azure_msi</code></td><td>The cloud's signed instance identity document or token</td><td>VMs in a public cloud</td></tr>
      <tr><td><code>tpm_devid</code></td><td>Proof of a key held in the machine's TPM chip</td><td>Bare metal and data centers</td></tr>
      <tr><td><code>x509pop</code>, <code>sshpop</code></td><td>Proof of possession of an existing certificate or SSH host key</td><td>Machines that already have one</td></tr>
      <tr><td><code>join_token</code></td><td>A one-time token created on the server</td><td>Labs and bootstrapping; it is a secret, so use it sparingly</td></tr>
    </tbody></table></div>
    <p>A successfully attested agent gets its own SPIFFE ID, for example <code>spiffe://shop.example/spire/agent/k8s_psat/prod-eu/&lt;node-uid&gt;</code>, plus node selectors such as <code>k8s_psat:cluster:prod-eu</code>.</p>`},
  {t:"text", h:"Workload attestation and selectors", plain:"Selectors are the facts written on the admissions form: which ward, which doctor, which patient number. The badge is only issued if the facts on the form match.", html:`
    <p>When a process calls the Workload API, the agent's workload attestors turn what they learn about it into <b>selectors</b>, written <code>type:value</code>:</p>
    <div class="tw"><table><thead><tr><th>Attestor</th><th>Example selectors</th></tr></thead><tbody>
      <tr><td><code>k8s</code></td><td><code>k8s:ns:shop</code> · <code>k8s:sa:checkout</code> · <code>k8s:pod-label:app:checkout</code> · <code>k8s:container-image:…</code> · <code>k8s:node-name:…</code></td></tr>
      <tr><td><code>unix</code></td><td><code>unix:uid:1001</code> · <code>unix:user:svc-orders</code> · <code>unix:gid:…</code></td></tr>
      <tr><td><code>docker</code></td><td><code>docker:label:com.example.name:orders</code> · <code>docker:env:ENVIRONMENT=prod</code> · <code>docker:image_config_digest:sha256:…</code></td></tr>
      <tr><td><code>systemd</code></td><td>The systemd unit the process belongs to</td></tr>
    </tbody></table></div>
    <p>Pick selectors an attacker can't easily satisfy. A namespace plus a service account is a common minimum on Kubernetes, because creating pods with that service account in that namespace is already a privileged action you control with RBAC.</p>`},
  {t:"text", h:"Registration entries: who gets which identity", plain:"A registration entry is a rule on the clerk's desk: 'anyone whose form says ward 3 and doctor Lee gets badge 3-Lee'.", html:`
    <p>A <b>registration entry</b> ties three things together:</p>
    <ul>
      <li>the <b>SPIFFE ID</b> to issue;</li>
      <li>the <b>parent ID</b>: the agent (or group of agents) allowed to hand it out;</li>
      <li>the <b>selectors</b> a workload must have. A workload matches only if it has <b>every</b> selector in the entry; extra selectors don't matter.</li>
    </ul>
    <div class="formula">spire-server entry create \\
  -parentID spiffe://shop.example/spire/agent/k8s_psat/prod-eu/&lt;node-uid&gt; \\
  -spiffeID spiffe://shop.example/ns/shop/sa/checkout \\
  -selector k8s:ns:shop \\
  -selector k8s:sa:checkout \\
  -x509SVIDTTL 3600</div>
    <p>If several entries match, the workload receives several SVIDs. The first one returned is its default; an entry's optional hint lets the workload pick a specific one. Each agent only receives the entries parented to it, so a compromised node can't request identities meant for other nodes.</p>
    <p>Writing entries by hand doesn't scale past a lab. Module 7 shows how Kubernetes creates them automatically.</p>`},
  {t:"widget", w:"match", h:"Match it: which identity does this pod get?", plain:"Change the pod's namespace, service account and label. Watch which entries light up, and notice what an unexpected pod gets: nothing.", intro:"The agent on this node holds four registration entries. A selector in green is present on the pod; one struck through in red is missing."},
  {t:"widget", w:"sort_attest", h:"Sort it: node attestation or workload attestation?", plain:"Node evidence is about the machine. Workload evidence is about one program running on it.", intro:"For each piece of evidence, decide which layer of attestation it belongs to."},
  {t:"quiz", q:"An entry has the selectors k8s:ns:shop and k8s:sa:checkout. Someone deploys a new pod into namespace shop using the default service account. What happens?", o:[
     "It gets the checkout identity, because the namespace matches",
     "It gets a temporary identity until an administrator approves it",
     "SPIRE copies the checkout SVID to it",
     "It gets no SVID from that entry, because not every selector matches"], a:3,
   why:"A workload must have every selector in an entry. The pod has k8s:ns:shop but not k8s:sa:checkout, so the entry doesn't match and the Workload API returns nothing for it. Services that require mTLS from checkout will refuse it."}
]},
{ title:"Using identities: mTLS, JWTs and rotation", refs:["Mutual TLS","go-spiffe","Rotation"], steps:[
  {t:"text", h:"Mutual TLS, explained simply", wide:true, plain:"Ordinary HTTPS is a shop showing you its licence; you never show yours. Mutual TLS is a members-only club: both of you show a card at the door before anyone talks.", get html(){return `
    <p>In ordinary TLS only the server proves who it is. In <b>mutual TLS (mTLS)</b> both sides present certificates. With SPIFFE, each side does three checks on the other:</p>
    <ol>
      <li><b>Is it genuine?</b> The certificate chains up to a key in the trust bundle and hasn't expired.</li>
      <li><b>Who is it?</b> Read the SPIFFE ID from the URI SAN.</li>
      <li><b>Is that ID allowed?</b> Compare it with policy: "payments accepts calls from spiffe://shop.example/ns/shop/sa/checkout".</li>
    </ol>
    ${dgWrap(mtlsSVG(),"Both ends show a certificate, and both ends run the same three checks.")}
    <p>The first two are authentication, handled by the TLS library. The third is authorization, and it is your decision. Keeping them separate is what lets a platform team run identity once while each service team owns its own access rules.</p>`;}},
  {t:"widget", w:"callsim", h:"Simulate: who may call payments?", plain:"Pick a caller, choose what payments allows, and switch federation on or off. Watch which check stops each request.", intro:"payments only accepts mTLS connections. Each request has to pass two checks: a genuine certificate, then an allowed identity.", tip:"Try 'self-made certificate'. Writing a SPIFFE ID into a certificate is easy; getting it signed by your trust domain's CA is not. That's why the ID can be trusted."},
  {t:"text", h:"Three ways applications use SVIDs", plain:"You can teach the app to show its own badge, hire a doorman to show it for the app, or leave the badge in the app's pocket every morning. All three work; they differ in how much the app has to change.", html:`
    <div class="tw"><table><thead><tr><th>Approach</th><th>How</th><th>When</th></tr></thead><tbody>
      <tr><td><b>Library in the app</b></td><td>go-spiffe (Go), plus libraries for Java, Python and others, talk to the Workload API and keep the certificate fresh in memory</td><td>Services you write, where you want identity-aware code</td></tr>
      <tr><td><b>Proxy or sidecar</b></td><td>Envoy fetches certificates from the SPIRE Agent over SDS (its secret discovery service) and does mTLS for the app; private keys never touch disk</td><td>Service meshes, apps you can't change</td></tr>
      <tr><td><b>Files on disk</b></td><td><code>spiffe-helper</code> writes the certificate, key and bundle to files and signals or restarts the app when they renew</td><td>Software that only reads certificate files, such as many databases and web servers</td></tr>
    </tbody></table></div>
    <p>A minimal Go client that only talks to one specific server identity:</p>
    <div class="formula">source, err := workloadapi.NewX509Source(ctx) // reads SPIFFE_ENDPOINT_SOCKET
if err != nil { log.Fatal(err) }
defer source.Close()

serverID := spiffeid.RequireFromString("spiffe://shop.example/ns/shop/sa/payments")
tlsCfg := tlsconfig.MTLSClientConfig(source, source, tlsconfig.AuthorizeID(serverID))

client := &amp;http.Client{Transport: &amp;http.Transport{TLSClientConfig: tlsCfg}}
resp, err := client.Get("https://payments:8443/charge")</div>
    <p>There is no certificate path and no renewal code. <code>X509Source</code> keeps a stream to the Workload API open and swaps in new certificates as they rotate.</p>`},
  {t:"widget", w:"rotation", h:"Explore: certificate lifetime and rotation", plain:"Shorter lifetimes shrink the window for a thief but mean more signing, and less time to fix a broken server before certificates expire.", intro:"Choose a lifetime and the size of your estate. The timeline shows one workload's certificates over a day.", tip:"The question to ask about any lifetime: if the SPIRE servers went down right now, how long until the first workload breaks? With 1-hour certificates renewed at half-life, roughly 30 minutes or more."},
  {t:"text", h:"When to use a JWT-SVID instead", plain:"A certificate proves identity on a direct line. When a message has to pass through a middleman who opens the envelope, you put a signed note inside instead.", html:`
    <p>mTLS proves identity between the two ends of one TLS connection. When a load balancer or API gateway terminates TLS in between, the backend never sees the caller's certificate. That's where a <b>JWT-SVID</b> fits: the caller fetches a JWT for a specific audience and sends it as <code>Authorization: Bearer …</code>.</p>
    <ul>
      <li>Always request a <b>single audience</b>, the service you're calling, so the token is useless elsewhere.</li>
      <li>Keep it <b>short-lived</b> (SPIRE's default is 5 minutes) and fetch a fresh one rather than caching it for long.</li>
      <li>Validate on the receiving side with the trust bundle, or by calling the Workload API's <code>ValidateJWTSVID</code>.</li>
    </ul>
    <p>JWT-SVIDs are also how workloads reach cloud APIs without keys, which is module 8.</p>`},
  {t:"quiz", q:"Your API gateway terminates TLS and forwards requests to the orders service. How should orders learn which workload made a request?", o:[
     "Have the caller send a JWT-SVID with orders as its audience, and validate it in orders",
     "Read the client certificate, because mTLS passes through gateways unchanged",
     "Trust the X-Forwarded-For header with the caller's IP address",
     "Give every caller the same shared API key"], a:0,
   why:"Once a gateway terminates TLS, the caller's certificate stops at the gateway. A JWT-SVID with a single audience travels inside the request and can be validated by the backend against the trust bundle. IP headers and shared keys bring back exactly the weaknesses from module 1."}
]},

{ title:"Kubernetes and service mesh", refs:["Helm charts","ClusterSPIFFEID","Istio · Linkerd"], steps:[
  {t:"text", h:"SPIRE on Kubernetes", wide:true, plain:"On Kubernetes, SPIRE moves in like any other tenant: the server as a small stateful app, an agent on every node, and a door into each pod for the Workload API.", get html(){return `
    <p>The SPIFFE project publishes hardened Helm charts (marked beta). A typical install:</p>
    <div class="formula">helm upgrade --install --create-namespace -n spire-mgmt spire-crds spire-crds \\
  --repo https://spiffe.github.io/helm-charts-hardened/
helm upgrade --install -n spire-mgmt spire spire \\
  --repo https://spiffe.github.io/helm-charts-hardened/ \\
  --set global.spire.trustDomain=shop.example \\
  --set global.spire.clusterName=prod-eu</div>
    ${dgWrap(k8sSVG(),"Highlighted: the parts you install. The controller turns your ClusterSPIFFEID rules into registration entries.")}
    <ul>
      <li><b>SPIRE Server</b> runs as a StatefulSet. <b>SPIRE Agent</b> runs as a DaemonSet, one per node, attesting with <code>k8s_psat</code>.</li>
      <li>The <b>SPIFFE CSI driver</b> (<code>csi.spiffe.io</code>) mounts the agent's Workload API socket into pods as a read-only volume, so pods don't need a hostPath mount.</li>
      <li><b>spire-controller-manager</b> watches pods and creates registration entries for you.</li>
    </ul>`;},
   tip:"Check the chart documentation for production values (database, replicas, upstream CA). The commands above are the shape of an install, not a production configuration."},
  {t:"text", h:"Auto-registration with ClusterSPIFFEID", plain:"Instead of filling in a form for every new employee, you write one rule: 'everyone hired into the payments team gets a payments badge'. New hires just get one.", html:`
    <p>A <b>ClusterSPIFFEID</b> is a Kubernetes custom resource that describes a whole family of registration entries. spire-controller-manager turns it into one entry per matching pod and removes the entry when the pod goes away.</p>
    <div class="formula">apiVersion: spire.spiffe.io/v1alpha1
kind: ClusterSPIFFEID
metadata:
  name: shop-workloads
spec:
  spiffeIDTemplate: "spiffe://{{ .TrustDomain }}/ns/{{ .PodMeta.Namespace }}/sa/{{ .PodSpec.ServiceAccountName }}"
  podSelector:
    matchLabels:
      identity: enabled</div>
    <p>Any pod labelled <code>identity: enabled</code> now gets an ID made from its namespace and service account, with no ticket and no manual entry. Related resources cover static entries (<code>ClusterStaticEntry</code>) and federation (<code>ClusterFederatedTrustDomain</code>).</p>
    <p>This is the platform-engineering move: a team ships a workload with the right label, and identity just works.</p>`},
  {t:"text", h:"Kubernetes' own workload identity", plain:"Kubernetes already gives each pod a staff card for its own building. SPIFFE gives a passport that works in every building, including the ones that aren't Kubernetes.", html:`
    <p>Kubernetes has improved its built-in identity a lot:</p>
    <ul>
      <li>Since v1.22, pods get <b>short-lived, auto-rotating service account tokens</b> through a projected volume. They are JWTs with a configurable audience, bound to the pod, and stop working when the pod is deleted.</li>
      <li>Recent Kubernetes versions stop creating legacy long-lived, Secret-based tokens automatically, and can clean up unused ones.</li>
      <li><b>Pod certificates</b> (KEP-4317) add native X.509 certificates for pods. The KEP lists alpha in v1.34, beta in v1.35 and stable in v1.37; check what your cluster version enables.</li>
    </ul>
    <p>Where SPIFFE still adds value: one identity format across Kubernetes, VMs, bare metal and several clusters; X.509 certificates built for mTLS; attestation beyond Kubernetes; and federation between trust domains.</p>`},
  {t:"text", h:"Service meshes and SPIFFE", plain:"A service mesh is a doorman stationed next to every service. The doorman needs a badge too, and in most meshes that badge is a SPIFFE ID.", html:`
    <div class="tw"><table><thead><tr><th>Mesh</th><th>How identity works</th></tr></thead><tbody>
      <tr><td><b>Istio</b></td><td>Workload IDs have the form <code>spiffe://&lt;trust-domain&gt;/ns/&lt;ns&gt;/sa/&lt;sa&gt;</code>. By default istiod is the CA; you can plug in SPIRE as the certificate source over Envoy SDS.</td></tr>
      <tr><td><b>Linkerd</b></td><td>Automatic mTLS with 24-hour proxy certificates tied to the service account. Since 2.15 it can extend the mesh to VMs and bare metal, using SPIRE-issued SPIFFE IDs.</td></tr>
      <tr><td><b>Consul</b></td><td>Its built-in CA issues SPIFFE-compatible certificates; a custom root CA must be a valid SPIFFE signing certificate.</td></tr>
    </tbody></table></div>
    <p>A mesh gives you mTLS without changing application code. SPIRE gives you identity that reaches beyond the mesh: VMs, other clusters and cloud APIs. Many platforms use both.</p>`},
  {t:"quiz", q:"Your platform team wants every new pod in the payments namespace to get an identity automatically, without anyone filing a ticket. What do you use?", o:[
     "A ClusterSPIFFEID that selects those pods, handled by spire-controller-manager",
     "A cron job that runs spire-server entry create every hour",
     "A join_token for each pod",
     "A shared certificate mounted into every pod in the namespace"], a:0,
   why:"ClusterSPIFFEID describes registration entries declaratively, and spire-controller-manager creates and removes entries as pods come and go. A cron job lags and drifts, join tokens are for node bootstrapping (and are secrets), and a shared certificate destroys per-workload identity."}
]},

{ title:"Cloud access and federation", refs:["OIDC federation","SPIFFE Federation","Keyless CI"], steps:[
  {t:"text", h:"Keyless cloud access", plain:"Instead of carrying a master key to the cloud's building, you show your passport at reception and get a visitor badge that stops working tonight.", html:`
    <p>Every major cloud now lets external workloads swap a token they already have for temporary cloud credentials, so no long-lived cloud key exists anywhere:</p>
    <div class="tw"><table><thead><tr><th>Mechanism</th><th>How it works</th></tr></thead><tbody>
      <tr><td><b>AWS IRSA</b></td><td>EKS publishes an OIDC issuer per cluster; pods exchange their service account JWT with STS (<code>AssumeRoleWithWebIdentity</code>)</td></tr>
      <tr><td><b>EKS Pod Identity</b></td><td>An agent on each node hands pods credentials for a role associated with their namespace and service account</td></tr>
      <tr><td><b>IAM Roles Anywhere</b></td><td>Workloads outside AWS present an X.509 certificate from a CA you registered as a trust anchor</td></tr>
      <tr><td><b>Google Cloud Workload Identity Federation</b></td><td>Pools and providers trust an external OIDC, SAML or X.509 issuer; Google's STS exchanges tokens (OAuth 2.0 token exchange)</td></tr>
      <tr><td><b>Microsoft Entra workload identity federation</b></td><td>A federated credential trusts an external issuer, subject and audience; SPIFFE/SPIRE is a documented scenario</td></tr>
      <tr><td><b>GitHub Actions OIDC</b></td><td>Each job gets a token from <code>token.actions.githubusercontent.com</code>; clouds trust it for that repository and environment</td></tr>
    </tbody></table></div>
    <p>SPIRE plugs into the OIDC-based ones through its <b>OIDC Discovery Provider</b>, which publishes the trust domain's JWT signing keys at a standard <code>/.well-known/openid-configuration</code> URL. To the cloud, SPIRE looks like any other identity provider.</p>`},
  {t:"widget", w:"fed", h:"Step through: a workload reaches a cloud API with no stored key", plain:"Five steps, and the only thing that ever existed was a five-minute token and a one-hour visitor badge.", intro:"The workload runs in your own cluster. It needs to read from a cloud storage bucket."},
  {t:"text", h:"What the cloud side looks like", plain:"The cloud keeps a guest list: 'a passport from shop.example's office, naming checkout, may use the reader role'.", html:`
    <p>On AWS, for example, the IAM role trusts your SPIRE OIDC issuer and names the exact SPIFFE ID that may assume it:</p>
    <div class="formula">{
  "Effect": "Allow",
  "Principal": { "Federated": "arn:aws:iam::111122223333:oidc-provider/oidc.shop.example" },
  "Action": "sts:AssumeRoleWithWebIdentity",
  "Condition": { "StringEquals": {
    "oidc.shop.example:aud": "aws",
    "oidc.shop.example:sub": "spiffe://shop.example/ns/shop/sa/checkout"
  } }
}</div>
    <p>CI pipelines follow the same idea. In GitHub Actions a job asks for an OIDC token with one permission, and the cloud role trusts tokens whose subject names the repository and environment:</p>
    <div class="formula">permissions:
  id-token: write
  contents: read
# cloud role trusts sub = "repo:acme/shop:environment:prod"</div>
    <p>That removes the most-leaked secret of all: cloud keys stored as CI variables.</p>`,
   tip:"Pin the audience and the full subject in the trust conditions. A role that trusts any token from your issuer, or any repository in an organization, is a shared password with extra steps."},
  {t:"text", h:"SPIFFE federation: trust across domains", wide:true, plain:"Two countries agree to recognise each other's passports. Neither issues passports for the other; they just exchange the stamps needed to check them.", get html(){return `
    <p>Different trust domains (a partner company, another business unit, a second cloud) each have their own SPIRE servers and keys. <b>Federation</b> lets them verify each other's SVIDs without merging:</p>
    <ul>
      <li>Each trust domain publishes its bundle at a <b>bundle endpoint</b>, an HTTPS URL. The <code>https_web</code> profile uses an ordinary web certificate; the <code>https_spiffe</code> profile uses an SVID and a bootstrap bundle.</li>
      <li>The other side polls the endpoint (the spec suggests every 5 minutes by default) to pick up key rotations.</li>
      <li>Registration entries list which foreign trust domains a workload should receive bundles for (<code>federatesWith</code>).</li>
    </ul>
    ${dgWrap(trustSVG(),"Each side keeps its own SPIRE and keys. Only the public bundles cross over.")}
    <p>Federation only shares the means to <b>verify</b>. Each side still writes its own authorization policy about which foreign IDs may do what.</p>`;}},
  {t:"widget", w:"sort_mech", h:"Sort it: which mechanism fits?", plain:"Choose the simplest thing that removes the stored key. You don't need SPIRE for everything.", intro:"For each scenario, pick the mechanism a platform team would most likely reach for first."},
  {t:"quiz", q:"Why do you register your SPIRE OIDC Discovery Provider URL with a cloud provider?", o:[
     "So the cloud can send audit logs back to SPIRE",
     "So SPIRE can create cloud users for each workload",
     "So workloads can download long-lived cloud keys from it",
     "So the cloud can fetch the trust domain's public keys and verify JWT-SVIDs on its own"], a:3,
   why:"The discovery document and its key set let the cloud's token service check a JWT-SVID's signature, audience and expiry without any shared secret. In exchange it issues short-lived cloud credentials. No cloud users or long-lived keys are created."}
]},

{ title:"The platform view", refs:["NIST SP 800-207A","Scaling SPIRE","Rollout"], steps:[
  {t:"text", h:"Identity as a platform service", plain:"Platform teams build paved roads so product teams don't have to. Identity is one of the cheapest roads to pave, and one of the most expensive to leave as gravel.", html:`
    <p>In a platform-engineering model, workload identity is a capability the platform provides, not something each team builds:</p>
    <ul>
      <li><b>On by default.</b> New services get an identity from the golden-path template: a label on the deployment, a ClusterSPIFFEID behind it.</li>
      <li><b>Easy to consume.</b> Approved libraries, a mesh or a sidecar, so teams don't hand-roll TLS.</li>
      <li><b>Policy as code.</b> Teams declare who may call them, by SPIFFE ID, in their own repository.</li>
      <li><b>Observable.</b> Dashboards and alerts for attestation failures and renewals that are running late.</li>
    </ul>
    <p>Uber published how it did this at scale (2023): SPIRE across roughly 4,500 services and more than 250,000 nodes spanning several clouds and its own data centers, with the agent baked into the standard OS image and Go and Java libraries on top.</p>
    <p>It also fits zero trust guidance. NIST SP 800-207A (2023) describes moving from network segmentation to <b>identity-based segmentation</b>: every service presents a short-lived, cryptographically verifiable identity, authenticated on every connection. It uses the SPIFFE ID and SVID as its example, and recommends layering identity policy on top of network policy rather than throwing network controls away.</p>`},
  {t:"widget", w:"stages_rollout", h:"Where are you on the road?", plain:"Nobody switches from secrets to SPIFFE in one go. Pick the stage that sounds like your organization today and see the next step.", intro:"A typical rollout path for a platform team. Click a stage."},
  {t:"widget", w:"cards_design", h:"Design decisions and pitfalls", plain:"Most SPIRE trouble comes from a handful of early decisions. Make them on purpose.", intro:"Open each card to see what to do in practice and the mistake to avoid."},
  {t:"text", h:"Where it's heading", plain:"The badge system is becoming a shared language: standards bodies, clouds and Kubernetes itself are all converging on the same ideas.", html:`
    <ul>
      <li><b>Standards.</b> The IETF's WIMSE working group (Workload Identity in Multi-System Environments) is turning these ideas into internet standards for workload identity across systems. Several drafts are in progress; none is a published RFC yet.</li>
      <li><b>Built into platforms.</b> Kubernetes pod certificates and Google Cloud's managed workload identities (SPIFFE-based X.509, in preview for GKE) bring SPIFFE-style identity into the platform itself.</li>
      <li><b>New SVID types.</b> The WIT-SVID, experimental in SPIRE 1.16, targets HTTP-level workload tokens.</li>
      <li><b>More kinds of workloads.</b> Batch jobs, CI pipelines and AI agents are all software that acts on its own, and recent IETF drafts treat them as workloads that need this same kind of identity.</li>
    </ul>`},
  {t:"quiz", q:"Your SPIRE servers are down for 20 minutes. X.509-SVIDs last 1 hour and are renewed at half-life. What happens to running workloads?", o:[
     "Every service fails immediately, because certificates are checked with the server on each request",
     "Workloads switch to their API keys until the servers return",
     "Nothing breaks yet: existing SVIDs stay valid and are checked against the bundle locally, and the agents retry renewals when the servers return",
     "All certificates are revoked and must be reissued by hand"], a:2,
   why:"Peers verify SVIDs locally against the trust bundle; there's no call to the server per request. With renewal at half-life, every certificate has at least about 30 minutes left when renewal starts, so a 20-minute outage is absorbed. A long outage, or a much shorter lifetime, is what breaks things, which is why high availability and lifetime choices go together."}
]},

{ title:"Final review", refs:["All modules"], steps:[
  {t:"text", h:"The big picture, revisited", wide:true, plain:"Same building, same badges. Now you know what every box is called and how each part works.", get html(){return `${dgWrap(bigSVG({all:true}),"1 attest · 2 issue the SVID · 3 present it · 4 verify it · 5 check policy · 6 respond. OIDC federation and Tornjak extend it beyond one cluster.")}
    <div class="tw"><table><thead><tr><th>Step</th><th>What happens</th><th>Module</th></tr></thead><tbody>
      <tr><td class="num">1</td><td>SPIRE attests the node and the workload with a platform it trusts</td><td>4, 5</td></tr>
      <tr><td class="num">2</td><td>The agent delivers a short-lived SVID over the Workload API</td><td>3, 4</td></tr>
      <tr><td class="num">3</td><td>The caller presents it: mTLS certificate or JWT-SVID</td><td>6</td></tr>
      <tr><td class="num">4</td><td>The receiver verifies it against the trust bundle</td><td>3, 6</td></tr>
      <tr><td class="num">5</td><td>Policy, written by SPIFFE ID, decides whether to allow it</td><td>6, 9</td></tr>
      <tr><td class="num">6</td><td>Allowed calls reach the service; everything else stops at the door</td><td>6</td></tr>
    </tbody></table></div>`;}},
  {t:"text", h:"How it all connects", wide:true, html:`
    <p>Read the chain left to right. Each idea exists because of the one before it.</p>
    <div class="chain"><span class="x">Static secrets leak</span><b>→</b><span>Attestation</span><b>→</b><span class="k">SPIFFE ID</span><b>→</b><span class="k">SVID</span><b>→</b><span>Workload API</span><b>→</b><span>mTLS · JWT</span><b>→</b><span>Auto rotation</span><b>→</b><span>Federation · cloud</span><b>→</b><span class="k">Platform service</span></div>
    <ul>
      <li><b>Problem:</b> secrets get copied and live too long; IP addresses say nothing about software.</li>
      <li><b>Attestation:</b> trust facts the platform vouches for, not strings the workload holds.</li>
      <li><b>SPIFFE:</b> one format for names (IDs), documents (SVIDs), keys (bundles) and delivery (Workload API).</li>
      <li><b>SPIRE:</b> server signs, agent attests and delivers; registration entries decide who gets what.</li>
      <li><b>Use:</b> mTLS for service to service, JWT-SVIDs through proxies and to clouds; rotation is automatic.</li>
      <li><b>Architecture:</b> auto-registration on Kubernetes, meshes, keyless cloud access, federation, and a platform team that makes it the default.</li>
    </ul>`},
  {t:"text", h:"Cheat sheet", wide:true, html:`
    <dl class="glo">
      <dt>Workload</dt><dd>A running piece of software: pod, container, VM process, function, CI job.</dd>
      <dt>Workload identity</dt><dd>A short-lived, verifiable identity issued to a workload after attestation.</dd>
      <dt>Attestation</dt><dd>Checking evidence from a trusted source (cloud, Kubernetes, kernel, TPM) before issuing identity. Node first, then workload.</dd>
      <dt>SPIFFE</dt><dd>The open standard: IDs, SVIDs, trust bundles, Workload API, federation.</dd>
      <dt>SPIRE</dt><dd>The reference implementation: a server (CA and registry) and an agent on every node.</dd>
      <dt>SPIFFE ID</dt><dd><code>spiffe://trust-domain/path</code>. The name of a workload.</dd>
      <dt>Trust domain</dt><dd>The authority behind a set of IDs, with its own signing keys. Use a domain you own.</dd>
      <dt>SVID</dt><dd>The signed proof of an ID. X.509-SVID for mTLS (default 1 h); JWT-SVID for bearer use (default 5 min).</dd>
      <dt>Trust bundle</dt><dd>A trust domain's public keys, used to verify its SVIDs locally.</dd>
      <dt>Workload API</dt><dd>Local socket where workloads fetch SVIDs with no secret; updates are streamed.</dd>
      <dt>Selector</dt><dd>A fact found during attestation, like <code>k8s:sa:checkout</code>.</dd>
      <dt>Registration entry</dt><dd>SPIFFE ID + parent + selectors. A workload must match every selector.</dd>
      <dt>ClusterSPIFFEID</dt><dd>Kubernetes resource that creates entries for matching pods automatically.</dd>
      <dt>mTLS</dt><dd>TLS where both sides present certificates. Authenticate with the bundle, authorize by SPIFFE ID.</dd>
      <dt>PEP</dt><dd>Policy enforcement point: the proxy, gateway or code in front of a service that verifies the caller's SVID and applies policy.</dd>
      <dt>Tornjak</dt><dd>Open-source management UI for SPIRE from the SPIFFE community: agents, entries and clusters in one view.</dd>
      <dt>OIDC Discovery Provider</dt><dd>Publishes SPIRE's JWT keys so clouds can trust JWT-SVIDs for keyless access.</dd>
      <dt>Federation</dt><dd>Exchanging trust bundles between trust domains through bundle endpoints.</dd>
    </dl>`},
  {t:"quiz", q:"A new service starts on a SPIRE-enabled cluster and calls payments over mTLS. Which sequence is right?", o:[
     "The service reads its certificate from a Kubernetes Secret, then payments checks its IP address",
     "The agent attests the pod through the kernel and kubelet, matches a registration entry, delivers an X.509-SVID over the Workload API; payments verifies it against the bundle and checks the SPIFFE ID against policy",
     "The service asks the SPIRE Server for a password, then uses it to log in to payments",
     "payments calls the SPIRE Server on every request to ask who the caller is"], a:1,
   why:"That's the whole flow from module 4: attestation, entry matching, delivery over the Workload API, then local verification against the bundle and an authorization decision on the ID. No Secrets, passwords or per-request calls to the server."},
  {t:"quiz", q:"A platform lead asks for the single biggest risk reduction from adopting workload identity. What's the best answer?", o:[
     "Long-lived, copyable secrets are replaced by short-lived identities issued after attestation and rotated automatically, so a leaked credential expires on its own",
     "Network firewalls are no longer needed",
     "Services become faster because TLS is removed",
     "Developers no longer need to write authorization rules"], a:0,
   why:"The core win is removing static secrets and the long exposure window they bring. Firewalls still add defense in depth (NIST 800-207A recommends layering), TLS is used more, not less, and authorization remains each service's decision."},
  {t:"widget", w:"results", h:"Your results and next steps", plain:"Here's how you did on every checkpoint, which modules to revisit, and a checklist to take to your own platform.", intro:"Scores come from your first answer to each checkpoint. Tick items off the checklist as you put them into practice; they're saved in your browser."}
]}
];

const D = {
  sorters:{
    secret:{labels:["Static secret","Attested identity"], items:[
      ["An API key in an environment variable",0,"Someone created it and copied it in; any copy works for as long as the key is valid."],
      ["An X.509 certificate issued after the platform confirmed the pod's namespace and service account, valid for one hour",1,"Issued after attestation, short-lived, and rotated by software."],
      ["A database password stored in a Kubernetes Secret",0,"A Secret is just storage; the password is still a long-lived shared string."],
      ["A JWT-SVID fetched from the Workload API with a 5-minute expiry",1,"Issued on request to an attested workload and expires within minutes."],
      ["An SSH private key baked into a VM image",0,"Every VM built from the image shares the same key, possibly for years."],
      ["A cloud access key saved as a CI variable",0,"One of the most commonly leaked credentials; it works anywhere until rotated."],
      ["A Kubernetes projected service account token bound to one pod",1,"Short-lived, audience-scoped, and invalid once the pod is deleted."],
      ["A GitHub Actions OIDC token exchanged for one job's cloud credentials",1,"The cloud trusts the issuer and checks which repository and environment the job belongs to."]]},
    attest:{labels:["Node attestation","Workload attestation"], items:[
      ["An AWS instance identity document signed by AWS",0,"It proves which VM the agent runs on."],
      ["The Kubernetes service account of the pod calling the Workload API (k8s:sa)",1,"It describes one workload on the node."],
      ["The Unix user ID of the calling process",1,"Found by the agent from the kernel for the process on the socket."],
      ["A one-time join token given to the agent at install",0,"It bootstraps trust in the machine (and is itself a secret to handle carefully)."],
      ["A projected service account token of the SPIRE Agent's own pod (k8s_psat)",0,"It proves the agent's node to the server, checked with the Kubernetes API."],
      ["The container image of the calling pod",1,"A property of the workload, used as a selector."],
      ["A key held in the machine's TPM chip (tpm_devid)",0,"Hardware-rooted proof of the machine itself."]]},
    mech:{labels:["Cloud's own pod identity","OIDC federation from SPIRE","CI OIDC token","SPIFFE federation"], items:[
      ["Pods on EKS need an S3 bucket, and everything runs on AWS",0,"IRSA or EKS Pod Identity solve this natively; no extra system needed."],
      ["Workloads in your on-premises cluster need a Google Cloud bucket",1,"Workload Identity Federation can trust SPIRE's OIDC issuer and accept JWT-SVIDs."],
      ["A deploy pipeline must push images to a cloud registry without stored keys",2,"The CI system's own OIDC token is exchanged for short-lived credentials per job."],
      ["Your services must call a partner company's services over mTLS",3,"Exchange trust bundles through bundle endpoints; each side keeps its own SPIRE."],
      ["A VM in your data center needs Azure Key Vault",1,"Microsoft Entra workload identity federation lists SPIFFE/SPIRE as a supported issuer."],
      ["GKE pods in one project need BigQuery",0,"GKE Workload Identity Federation covers this directly."],
      ["Two clusters with different trust domains must authenticate each other",3,"Federate the trust domains so each side can verify the other's SVIDs."]]}
  },
  stages:{
    rollout:[
      {s:"Stage 0",t:"Secrets everywhere",pill:"Most common starting point",cls:"bad",p:"Passwords and API keys in environment variables and config, cloud keys in CI, trust based on network location.",ul:["Inventory credentials: which services hold what, and who rotates it","Turn on secret scanning for repositories and CI logs","Pick one painful credential as the first target"],ulh:"Next steps"},
      {s:"Stage 1",t:"Secrets centralized",pill:"Better, not solved",cls:"warn",p:"Secrets live in a secrets manager with access logs, but each app still needs a credential to reach it, and many secrets are still long-lived.",ul:["Replace cloud keys in CI with the CI system's OIDC tokens","Use the cloud's native pod identity (IRSA, EKS Pod Identity, GKE or Entra federation) for in-cloud access","Set a lifetime goal: nothing long-lived for new services"],ulh:"Next steps"},
      {s:"Stage 2",t:"Platform-issued identity",pill:"The turning point",cls:"ok",p:"SPIRE (or a mesh) gives every new workload a SPIFFE ID by default through the golden path. Secrets remain for legacy systems.",ul:["Install SPIRE with high availability and an upstream CA or KMS-backed keys","Auto-register with ClusterSPIFFEID; agree an ID naming scheme","Use the identity to log in to the secrets manager, removing secret zero"],ulh:"Next steps"},
      {s:"Stage 3",t:"mTLS and identity policy",pill:"Zero trust inside",cls:"ok",p:"Service-to-service traffic uses mTLS, and services authorize callers by SPIFFE ID rather than network location.",ul:["Roll out mTLS service by service, with permissive mode first if your mesh supports it","Keep network policies as a second layer","Alert on attestation failures and late renewals"],ulh:"Next steps"},
      {s:"Stage 4",t:"Keyless and federated",pill:"The goal",cls:"ok",p:"Cloud access through OIDC federation, partners and other trust domains through SPIFFE federation; static secrets are rare, tracked exceptions.",ul:["Federate SPIRE's OIDC issuer with every cloud you use","Federate trust domains for cross-org or cross-cluster calls","Review and retire the last static credentials"],ulh:"Keep it there"}]
  },
  cards:{
    design:[
      {t:"Trust domain design",s:"How many, and what to call them",btn:"Show advice",r:[["In practice","Use a domain you own (prod.shop.example). Common splits: one per environment, or per large organizational boundary. Fewer is simpler.","g"],["Pitfall","Generic names like 'prod' or 'cluster.local' that collide with someone else's, which makes federation impossible later.","b"]]},
      {t:"High availability",s:"The SPIRE Server is your CA",btn:"Show advice",r:[["In practice","Run several servers on a shared SQL database, or nested SPIRE so lower tiers keep working if the top tier is down. Size the database: it is the usual bottleneck.","g"],["Pitfall","A single server on SQLite in production. When it stops, renewals stop.","b"]]},
      {t:"Lifetimes and outage budget",s:"Shorter isn't always better",btn:"Show advice",r:[["In practice","Start with the defaults (1 h X.509, 5 min JWT). Use availability_target or longer lifetimes only where you need to ride out longer server outages.","g"],["Pitfall","Very short certificates with no HA: a brief outage becomes a full one.","b"]]},
      {t:"Registration sprawl",s:"Thousands of hand-written entries",btn:"Show advice",r:[["In practice","Generate entries declaratively (ClusterSPIFFEID, or your deployment tooling) and review the templates, not each entry.","g"],["Pitfall","Manual entry create commands in runbooks, drifting from what's actually deployed.","b"]]},
      {t:"Protect the signing keys",s:"Whoever has them can mint any identity",btn:"Show advice",r:[["In practice","Keep CA keys in a KMS or HSM, or chain to an upstream CA you already protect. Lock down who can create registration entries.","g"],["Pitfall","Treating the SPIRE Server like any other app, with broad admin access.","b"]]},
      {t:"Bootstrapping agents",s:"Node attestation choice",btn:"Show advice",r:[["In practice","Prefer platform evidence: k8s_psat, cloud instance identity, TPM. They need no secret handed to the node.","g"],["Pitfall","join_token everywhere: it quietly brings back a first secret.","b"]]},
      {t:"Clocks and observability",s:"Short lifetimes need good time",btn:"Show advice",r:[["In practice","Run NTP everywhere and monitor clock drift. Alert when renewals fail or certificates get close to expiry, long before they do.","g"],["Pitfall","Finding out about rotation failures when services start refusing each other.","b"]]}]
  },
  goodMsg:"Strong result. You can explain workload identity, read SPIFFE IDs and SVIDs, follow SPIRE's flow and plan a rollout. Pick one credential in your own estate and replace it.",
  reviseMsg:"Good start. Revisit the modules in the table below where you missed a checkpoint, especially attestation, registration entries and the cloud federation flow.",
  checkTitle:"Starter checklist for your platform",
  checklist:[
    "List every long-lived credential your services use, and who rotates each one",
    "Replace cloud keys in CI with OIDC tokens from your CI system",
    "Use your cloud's native pod identity for in-cloud access",
    "Agree a trust domain name you own and a SPIFFE ID naming scheme",
    "Try SPIRE in a test cluster with the hardened Helm charts and one ClusterSPIFFEID",
    "Move one service-to-service call to mTLS with authorization by SPIFFE ID",
    "Use workload identity to log in to your secrets manager, removing secret zero",
    "Plan SPIRE high availability, key protection and renewal alerts before production"],
  readNext:[
    ["SPIFFE overview",'https://spiffe.io/docs/latest/spiffe-about/overview/'],
    ["SPIRE concepts",'https://spiffe.io/docs/latest/spire-about/spire-concepts/'],
    ["The SPIFFE specifications",'https://github.com/spiffe/spiffe/tree/main/standards'],
    ["Solving the Bottom Turtle (book)",'https://spiffe.io/book/'],
    ["Tutorial: keyless AWS access with SPIRE OIDC federation",'https://spiffe.io/docs/latest/keyless/oidc-federation-aws/'],
    ["NIST SP 800-207A: zero trust for cloud-native applications",'https://csrc.nist.gov/pubs/sp/800/207/a/final'],
    ["Uber: our journey adopting SPIFFE/SPIRE at scale",'https://www.uber.com/en-US/blog/our-journey-adopting-spiffe-spire/'],
    ["SPIFFE/SPIRE case studies",'https://spiffe.io/docs/latest/spire-about/case-studies/']]
};

/*@@WIDGETS@@*/
/* SPIRE on one Kubernetes node. hl = {nodes:[keys], arrows:[keys]}; pick = clickable nodes */
function spireSVG(hl,pick){
  hl=hl||{nodes:[],arrows:[]};
  const n=k=>hl.nodes.includes(k), a=k=>hl.arrows.includes(k);
  return `<svg viewBox="0 0 720 430" role="img" aria-label="SPIRE architecture: SPIRE Server, the platform, and a node running the SPIRE Agent and two pods">${MK("sp")}
  ${node("server",20,20,250,112,"SPIRE Server",["Certificate authority (CA)","Registration entries","Trust bundle"],n("server"),pick)}
  ${node("platform",470,20,230,90,"Platform",["Kubernetes API, or the","cloud's identity document"],n("platform"),pick)}
  <rect class="zone" x="10" y="190" width="700" height="228" rx="16"/><text class="zl" x="26" y="214">Worker node</text>
  ${node("agent",30,232,210,120,"SPIRE Agent",["Attests workloads","Caches SVIDs","Serves Workload API"],n("agent"),pick)}
  ${node("kubelet",30,368,210,40,"kubelet",[],n("kubelet"),pick)}
  ${node("checkout",372,232,140,82,"checkout",["pod · sa checkout"],n("checkout"),pick)}
  ${node("payments",566,232,134,82,"payments",["pod · sa payments"],n("payments"),pick)}
  ${arrow("sp","M150 228 L150 140",a("attest"),"1 · prove node",96,182)}
  ${arrow("sp","M182 140 L182 228",a("issue"),"SVIDs + entries",258,170)}
  ${arrow("sp","M276 70 L462 66",a("verify"),"check proof",370,58)}
  ${arrow("sp","M366 270 L248 270",a("call"),"Workload API",307,262)}
  ${arrow("sp","M248 300 L366 300",a("svid"),"X.509-SVID",307,322)}
  ${arrow("sp","M120 358 L120 366",a("pid"),"",0,0)}
  ${arrow("sp","M520 273 L558 273",a("mtls"),"",0,0,true)}
  ${a("mtls")?`<text class="al on" x="539" y="342" text-anchor="middle">mTLS</text>`:""}
  ${a("pid")?`<text class="al on" x="262" y="392">"Who is process 4182?"</text>`:""}
  </svg>`;
}

/* the whole system on one page: identity, request, policy check, response */
function bigSVG(hl){
  hl=hl||{};
  const n=k=>hl.all||(hl.nodes||[]).includes(k), a=k=>hl.all||(hl.arrows||[]).includes(k);
  return `<svg viewBox="0 0 760 474" role="img" aria-label="The big picture: SPIRE attests a workload with the platform and gives it an SVID; the workload calls a service; a policy enforcement point verifies the SVID and checks policy; the service responds. SPIRE also federates with a cloud provider and is managed through Tornjak.">${MK("bp")}
  ${node("policies",395,14,170,58,"Policies",["who may call what"],n("policies"))}
  ${node("workload",20,136,224,86,"checkout",["your workload: a pod,","container or VM"],n("workload"))}
  ${node("pep",428,136,104,86,"PEP",["checks every","request"],n("pep"))}
  ${node("service",540,136,200,86,"payments",["the service being called"],n("service"))}
  ${node("spire",90,290,510,72,"SPIRE",["Issues and verifies workload identity"],n("spire"))}
  ${node("tornjak",630,296,110,60,"Tornjak",["admin UI"],n("tornjak"))}
  ${node("platform",20,404,320,62,"Platform that vouches",["Kubernetes API or cloud identity document"],n("platform"))}
  ${node("cloud",440,404,300,62,"Cloud provider",["trusts SPIRE through OIDC federation"],n("cloud"))}
  ${arrow("bp","M210 400 L210 366",a("attest"),"1 · attest",222,388,true,"start")}
  ${arrow("bp","M110 286 L110 226",a("svid"),"2 · SVID",100,262,false,"end")}
  ${arrow("bp","M248 166 L422 166",a("req"),"3 · request + SVID",335,156)}
  ${arrow("bp","M480 226 L480 286",a("verify"),"4 · verify the SVID",490,280,false,"start")}
  ${arrow("bp","M480 76 L480 132",a("policy"),"5 · is this ID allowed?",490,108,false,"start")}
  ${arrow("bp","M660 226 L660 250 L170 250 L170 226",a("rsp"),"6 · response",330,243)}
  ${arrow("bp","M560 366 L560 400",a("fed"),"OIDC federation",572,388,false,"start")}
  <path class="ar ${a("admin")?"on":""}" d="M604 326 L626 326"/>
  </svg>`;
}

W.bigpic=function(el){
  const ST=[
    {all:true,h:"The whole system on one page",p:"Every box and arrow here gets its own module later. Press Next step to walk through it once, slowly. You don't need to remember the names yet, only the order: check, issue, present, verify, decide, answer."},
    {n:["spire","platform"],a:["attest"],h:"Attest: SPIRE checks the workload with someone it already trusts",p:"Before handing out an identity, SPIRE asks a trusted source about the workload: the Kubernetes API, or the cloud's signed identity document for the machine. Think of a passport office checking your birth certificate with the registry. The workload never types in a password."},
    {n:["spire","workload"],a:["svid"],h:"Issue: the workload receives its identity",p:"SPIRE gives checkout an SVID, a short-lived certificate (or token) that says spiffe://shop.example/ns/shop/sa/checkout. It lasts about an hour and is renewed automatically, so there is nothing long-lived to steal.",code:"spiffe://shop.example/ns/shop/sa/checkout   valid 1 h"},
    {n:["workload","pep"],a:["req"],h:"Present: checkout calls payments and shows its SVID",p:"With mutual TLS the certificate is presented during the connection itself. Through a gateway it can travel as a JWT in the request header. Either way, the caller proves who it is on every call."},
    {n:["pep","spire"],a:["verify"],h:"Verify: is the SVID genuine?",p:"A policy enforcement point (PEP) sits in front of payments: a sidecar proxy such as Envoy, an API gateway, or a few lines in the service itself. It checks the SVID's signature against SPIRE's trust bundle and that it hasn't expired. The bundle is cached locally, so this doesn't mean a call to SPIRE on every request."},
    {n:["pep","policies"],a:["policy"],h:"Decide: is this identity allowed?",p:"A genuine identity isn't automatically a welcome one. The PEP looks up policy written in terms of SPIFFE IDs, not IP addresses: 'spiffe://shop.example/ns/shop/sa/checkout may call POST /charge'. This is identity-based access control.",code:"allow  spiffe://shop.example/ns/shop/sa/checkout  →  POST /charge"},
    {n:["service","workload"],a:["rsp"],h:"Answer: allowed requests reach the service",p:"If both checks pass, payments handles the request and responds. If either fails, the PEP rejects the call before it ever reaches the payments code. A stolen API key, an unknown pod or a forged certificate all stop here."},
    {n:["spire","cloud","tornjak"],a:["fed","admin"],h:"Beyond one cluster",p:"The same identity reaches further. Through OIDC federation a cloud provider trusts SPIRE's tokens, so checkout can call cloud APIs with no stored cloud key (module 8). Tornjak is an open-source management UI from the SPIFFE community, used to view and manage SPIRE agents and registration entries."}];
  stepFlow(el,"bp",bigSVG,ST);
};

/* static secret vs workload identity, side by side */
function beforeAfterSVG(){
  const L=(x,y,t,s)=>`<g class="no">${node("x",x,y,320,62,t,[s],false)}</g>`;
  return `<svg viewBox="0 0 760 330" role="img" aria-label="Left: a static secret is created by a person, copied to many places, and any copy works for months. Right: with workload identity the platform checks the workload, a short-lived SVID is delivered to that workload only, and it expires within the hour.">${MK("ba")}
  <rect class="zone" x="10" y="10" width="360" height="306" rx="16"/><text class="zl" x="28" y="36">Today: a static secret</text>
  <rect class="zone" x="390" y="10" width="360" height="306" rx="16"/><text class="zl" x="408" y="36">With workload identity</text>
  ${L(30,52,"1 · Someone creates a key","and pastes it into config")}
  ${L(30,142,"2 · Copies spread","Git · CI variables · laptops · logs")}
  ${L(30,232,"3 · Any copy works","for months, until someone rotates it")}
  ${node("g1",410,52,320,62,"1 · The platform checks it",["attestation: no secret involved"],true)}
  ${node("g2",410,142,320,62,"2 · A short-lived SVID",["delivered to that workload only"],true)}
  ${node("g3",410,232,320,62,"3 · It expires within the hour",["renewed automatically; copies go stale"],true)}
  ${arrow("ba","M190 118 L190 138",false,"",0,0)}${arrow("ba","M190 208 L190 228",false,"",0,0)}
  ${arrow("ba","M570 118 L570 138",true,"",0,0)}${arrow("ba","M570 208 L570 228",true,"",0,0)}
  </svg>`;
}

/* what is inside an X.509-SVID, and how a receiver checks it */
function svidSVG(){
  const row=(y,l,v,acc)=>`<text class="s" x="44" y="${y}">${esc(l)}</text><text class="m${acc?" acc":""}" x="44" y="${y+19}">${esc(v)}</text>`;
  return `<svg viewBox="0 0 760 300" role="img" aria-label="An X.509-SVID holds the SPIFFE ID in its URI SAN, names the SPIRE CA as issuer, is valid for one hour and contains a public key whose private key stays with the workload. The receiver checks it with the trust bundle.">${MK("sv")}
  <g data-k="card" class="on"><rect class="box" x="20" y="16" width="450" height="268" rx="14"/></g>
  <text class="t" x="44" y="46">X.509-SVID</text><text class="s" x="148" y="46">a certificate, checkout's passport</text>
  ${row(78,"Subject Alternative Name (URI): the SPIFFE ID","spiffe://shop.example/ns/shop/sa/checkout",true)}
  ${row(128,"Issuer","SPIRE CA for shop.example")}
  ${row(178,"Valid","10:00 to 11:00  (1 hour, renewed at 10:30)")}
  ${row(228,"Public key","its private key never leaves the workload")}
  ${node("bundle",540,16,200,92,"Trust bundle",["public keys of","shop.example"],false)}
  ${node("recv",540,192,200,92,"payments",["checks the signature","with the bundle"],false)}
  ${arrow("sv","M640 112 L640 186",false,"verify with",652,154,false,"start")}
  ${arrow("sv","M474 238 L534 238",true,"",0,0)}
  <text class="al on" x="504" y="228" text-anchor="middle">shown</text>
  </svg>`;
}

/* mutual TLS: both sides present SVIDs, each runs three checks */
function mtlsSVG(){
  return `<svg viewBox="0 0 760 306" role="img" aria-label="checkout and payments exchange certificates. Each side runs three checks: is it genuine, who is it, and is it allowed. The first two are authentication by the TLS library; the third is authorization by your policy.">${MK("mt")}
  ${node("a",20,24,210,84,"checkout",["SVID …/sa/checkout"],true)}
  ${node("b",530,24,210,84,"payments",["SVID …/sa/payments"],true)}
  ${arrow("mt","M236 54 L524 54",true,"checkout's certificate",380,46)}
  ${arrow("mt","M524 86 L236 86",true,"payments' certificate",380,108)}
  <text class="al" x="380" y="146" text-anchor="middle">Each side then checks the other:</text>
  <text class="zl" x="20" y="184">Authentication · the TLS library does this</text>
  <text class="zl" x="530" y="184">Authorization · your rule</text>
  ${node("c1",20,196,230,92,"1 · Genuine?",["chains to the trust bundle","and has not expired"],false)}
  ${node("c2",270,196,230,92,"2 · Who is it?",["read the SPIFFE ID","from the URI SAN"],false)}
  ${node("c3",530,196,210,92,"3 · Allowed?",["may checkout call","payments? Policy says."],true)}
  </svg>`;
}

/* SPIRE laid out on Kubernetes */
function k8sSVG(){
  return `<svg viewBox="0 0 760 316" role="img" aria-label="In a Kubernetes cluster, spire-controller-manager reads ClusterSPIFFEID rules and writes registration entries to the SPIRE Server StatefulSet. On each node the SPIRE Agent DaemonSet attests to the server and serves the Workload API socket, which the SPIFFE CSI driver mounts into your pods.">${MK("k8")}
  <rect class="zone" x="10" y="10" width="740" height="296" rx="16"/><text class="zl" x="28" y="36">Kubernetes cluster</text>
  ${node("srv",30,52,220,74,"spire-server",["StatefulSet · CA + entries"],true)}
  ${node("scm",290,52,250,74,"spire-controller-manager",["watches pods, writes entries"],false)}
  ${node("csid",580,52,150,74,"ClusterSPIFFEID",["your rule"],false)}
  ${arrow("k8","M576 89 L546 89",false,"",0,0)}
  ${arrow("k8","M286 89 L256 89",false,"",0,0)}
  <rect class="zone" x="30" y="160" width="700" height="130" rx="14"/><text class="zl" x="48" y="184">Every node</text>
  ${node("agent",50,200,200,70,"spire-agent",["DaemonSet"],true)}
  ${node("csi",290,200,190,70,"SPIFFE CSI driver",["mounts the socket"],false)}
  ${node("pod",520,200,190,70,"your pod",["SPIFFE_ENDPOINT_SOCKET"],true)}
  ${arrow("k8","M140 130 L140 196",true,"attest · SVIDs",152,148,true,"start")}
  ${arrow("k8","M254 235 L286 235",false,"",0,0)}
  ${arrow("k8","M484 235 L516 235",false,"",0,0)}
  </svg>`;
}

/* two trust domains federated */
function trustSVG(){
  return `<svg viewBox="0 0 760 304" role="img" aria-label="Two trust domains, shop.example and partner.example, each run their own SPIRE Server. The servers exchange trust bundles through bundle endpoints, workloads receive both bundles, and checkout and billing can authenticate each other over mTLS.">${MK("tf")}
  <rect class="zone" x="10" y="10" width="340" height="284" rx="16"/><text class="zl lc" x="28" y="36">Trust domain: shop.example</text>
  <rect class="zone" x="410" y="10" width="340" height="284" rx="16"/><text class="zl lc" x="428" y="36">Trust domain: partner.example</text>
  ${node("s1",30,52,300,74,"SPIRE Server",["own keys · bundle endpoint"],true)}
  ${node("s2",430,52,300,74,"SPIRE Server",["own keys · bundle endpoint"],true)}
  ${node("w1",30,204,300,74,"checkout",["spiffe://shop.example/…"],false)}
  ${node("w2",430,204,300,74,"billing",["spiffe://partner.example/…"],false)}
  ${arrow("tf","M334 80 L426 80",true,"",0,0)}${arrow("tf","M426 104 L334 104",true,"",0,0)}
  <text class="al on" x="380" y="70" text-anchor="middle">bundles</text>
  ${arrow("tf","M334 240 L426 240",true,"mTLS",380,230,true)}
  ${arrow("tf","M180 130 L180 200",false,"SVID + both bundles",192,170,false,"start")}
  ${arrow("tf","M580 130 L580 200",false,"SVID + both bundles",592,170,false,"start")}
  </svg>`;
}

/* ---------- explore the architecture: click a component ---------- */
W.arch=function(el){
  const INFO={
    server:["SPIRE Server","The authority for one trust domain. It holds the signing keys (it is the certificate authority, unless you plug in an upstream CA such as Vault or a cloud CA), stores registration entries in a SQL database, checks the evidence agents send, and signs every SVID. Run several servers on a shared database for high availability."],
    platform:["The platform","Something the server already trusts to vouch for machines: the Kubernetes API (it can confirm a service account token is genuine), or a cloud's signed instance identity document on AWS, Azure or Google Cloud. SPIRE never takes a machine's word for who it is."],
    agent:["SPIRE Agent","One per node, usually a DaemonSet on Kubernetes. It proves its own node to the server, receives the registration entries meant for that node, pre-fetches the matching SVIDs, and serves the Workload API on a local Unix socket. When a process calls, it works out who the caller is and hands over the right identity."],
    kubelet:["kubelet","The Kubernetes node agent. SPIRE's k8s workload attestor asks it which pod a process belongs to, then reads the pod's namespace, service account, labels and images. Those facts become selectors such as k8s:ns:shop."],
    checkout:["checkout pod","An ordinary workload. It holds no password and no key file. At start it connects to the Workload API socket, receives its X.509-SVID and the trust bundle, and keeps the stream open so new certificates arrive before old ones expire."],
    payments:["payments pod","Another workload with its own SVID. When checkout connects, payments checks checkout's certificate against the trust bundle, reads the SPIFFE ID inside it, and decides whether that ID is allowed to call."]};
  S.w.arch=S.w.arch||"agent";
  const k=S.w.arch;
  el.innerHTML=`<div class="dg">${spireSVG({nodes:[k],arrows:[]},true)}</div>
    <p class="dgcap">Click any box in the diagram.<span class="dghint"> Swipe the diagram sideways to see all of it.</span></p>
    <div class="stepnote"><b>${esc(INFO[k][0])}</b><span>${esc(INFO[k][1])}</span></div>
    <div class="seg" role="group" aria-label="Components">${Object.keys(INFO).map(x=>`<button type="button" class="${x===k?"on":""}" data-k="${x}">${esc(INFO[x][0])}</button>`).join("")}</div>`;
  const pickK=x=>{S.w.arch=x;save();W.arch(el);};
  el.querySelectorAll(".pick").forEach(g=>{g.onclick=()=>pickK(g.dataset.k);g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pickK(g.dataset.k);}};});
  el.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>pickK(b.dataset.k));
  focusDg(el);
};

/* ---------- step-through: from a booting node to an mTLS call ---------- */
W.flow=function(el){
  const ST=[
    {n:["server"],a:[],h:"The server starts",p:"The SPIRE Server creates (or receives from an upstream CA) its signing keys and publishes the trust bundle: the public keys anyone in the trust domain uses to check an SVID."},
    {n:["agent"],a:["attest"],h:"The agent proves which node it is on",p:"The agent sends platform evidence to the server. On Kubernetes with the k8s_psat attestor that is a projected service account token; on AWS it can be the signed instance identity document. Nothing here was typed in by a person.",code:"agent ID: spiffe://shop.example/spire/agent/k8s_psat/prod-eu/<node-uid>"},
    {n:["server","platform"],a:["verify"],h:"The server checks the evidence with the platform",p:"The server asks the platform whether the proof is genuine and learns facts about the node (cluster, node name, and so on). These become node selectors. A fake or replayed proof fails here."},
    {n:["agent"],a:["issue"],h:"The agent gets its own identity and its work list",p:"The server issues the agent an SVID of its own and sends the registration entries the agent is responsible for. The agent then asks for the matching workload SVIDs in advance and caches them."},
    {n:["checkout","agent"],a:["call"],h:"A pod starts and asks: who am I?",p:"The checkout process connects to the Workload API, a Unix socket mounted into the pod. It sends no password: on a brand-new pod there is nothing secret to send. That is the whole point."},
    {n:["agent","kubelet"],a:["pid"],h:"The agent works out who is calling",p:"The kernel tells the agent the caller's process ID. The k8s workload attestor asks the kubelet which pod owns that process and reads its namespace, service account, labels and images.",code:"k8s:ns:shop   k8s:sa:checkout   k8s:pod-label:app:checkout"},
    {n:["agent","checkout"],a:["svid"],h:"Selectors match an entry: here is your SVID",p:"The discovered selectors include every selector of the entry for spiffe://shop.example/ns/shop/sa/checkout, so the agent streams back that X.509-SVID, its private key and the trust bundle. The key is created for this workload; it never sits in a config file or a Git repository.",code:"URI SAN: spiffe://shop.example/ns/shop/sa/checkout   valid 1 h"},
    {n:["checkout","payments"],a:["mtls"],h:"Two services meet with mutual TLS",p:"Checkout calls payments. Both present their SVIDs. Each side checks the other's certificate against the trust bundle, then reads the SPIFFE ID and asks: is this caller allowed? Traffic is encrypted and both ends are authenticated."},
    {n:["agent","checkout"],a:["svid"],h:"Rotation happens on its own",p:"By default the agent renews an X.509-SVID at half its lifetime (30 minutes for the default 1 hour) and pushes the new one down the open stream. No restart, no ticket, no one gets paged. A copy stolen an hour ago is already useless."}];
  stepFlow(el,"flow",spireSVG,ST);
};

/* ---------- how long is a leaked credential useful? ---------- */
W.exposure=function(el){
  const C=[
    ["API key in a config file, never rotated",null,"A person, if anyone notices","Config file, Git history, laptops"],
    ["Cloud access key rotated every 90 days",90*1440,"A person or a scheduled job","Secret store, CI variables, copies"],
    ["Database password rotated monthly",30*1440,"A person or a scheduled job","Secret store, app config"],
    ["X.509-SVID, SPIRE default lifetime",60,"The SPIRE Agent, automatically","Workload memory (or a file it controls)"],
    ["JWT-SVID, SPIRE default lifetime",5,"The SPIRE Agent, on request","Workload memory, one request at a time"]];
  const v=S.w.ex==null?0:S.w.ex, c=C[v], MAX=365*1440;
  const scale=m=>m==null?100:Math.max(2,Math.log10(m)/Math.log10(MAX)*100);
  const span=m=>m==null?"until someone notices":dur(m);
  el.innerHTML=`<div class="seg" role="group" aria-label="Credential">${C.map((x,i)=>`<button type="button" class="${i===v?"on":""}" data-i="${i}">${esc(x[0].split(",")[0])}</button>`).join("")}</div>
    <div class="tl">${C.map((x,i)=>`<div class="tlrow ${i===v?"on":""}"><b>${esc(x[0])}</b><div class="tlbar"><i class="${x[1]==null?"":x[1]<=60?"ok":x[1]<=1440?"warn":""}" style="width:${scale(x[1])}%"></i></div><span class="v">${x[1]==null?"∞":dur(x[1])}</span></div>`).join("")}
      <div class="tlaxis"><span></span><div><span>1 min</span><span>1 h</span><span>1 day</span><span>1 year</span></div><span></span></div></div>
    <div class="stats"><div class="stat"><div class="v">${esc(span(c[1]))}</div><div class="l">worst case: a stolen copy keeps working</div></div>
      <div class="stat"><div class="v" style="font-size:17px">${esc(c[2])}</div><div class="l">who replaces it</div></div>
      <div class="stat"><div class="v" style="font-size:17px">${esc(c[3])}</div><div class="l">where copies end up</div></div></div>
    <div class="notice ${c[1]==null?"bad":c[1]<=60?"ok":"warn"}">${c[1]==null?"<b>The worst case.</b> The key works until a human finds the leak and rotates it, and every copy (backups, laptops, old CI logs) works too.":c[1]<=60?"<b>Short-lived and automatic.</b> A copy taken from logs or a memory dump expires within the hour, and nobody had to remember to rotate anything.":"<b>Better, but still long.</b> Weeks of use for an attacker, and rotation is a job someone has to own and not break."}</div>
    <p style="font-size:13px;color:var(--muted)">Bar lengths use a log scale. Short lifetimes limit a stolen copy; they don't stop an attacker who still controls the machine, which is why attestation and least privilege matter too.</p>`;
  el.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{S.w.ex=+b.dataset.i;save();W.exposure(el);});
};

/* ---------- build and check a SPIFFE ID ---------- */
W.spiffeid=function(el){
  const P=[["shop.example","/ns/shop/sa/checkout"],["Shop.Example","/billing"],["shop.example:8443","/api"],["shop.example","/ns//sa/web"],["shop.example","/payments/"],["shop.example","/team/../admin"],["shop.example","/orders?id=7"],["prod.acme-corp.internal","/region/eu/payments"]];
  S.w.sid=S.w.sid||{td:P[0][0],p:P[0][1]};
  const v=S.w.sid;
  el.innerHTML=`<div class="fields"><div class="field"><label for="sidTd">Trust domain</label><input id="sidTd" autocomplete="off" spellcheck="false" value="${esc(v.td)}"></div>
    <div class="field"><label for="sidP">Path</label><input id="sidP" autocomplete="off" spellcheck="false" value="${esc(v.p)}"></div></div>
    <div><div class="wlabel" style="margin-bottom:6px">Try an example</div><div class="presets">${P.map((x,i)=>`<button type="button" data-i="${i}">${esc("spiffe://"+x[0]+x[1])}</button>`).join("")}</div></div>
    <div id="sidOut"></div>`;
  const out=el.querySelector("#sidOut");
  function check(){
    const td=v.td, p=v.p, R=[];
    const id="spiffe://"+td+p, bytes=new TextEncoder().encode(id).length;
    R.push([td.length>0,"Trust domain is not empty"]);
    R.push([!/[A-Z]/.test(td),"Trust domain is lowercase"]);
    R.push([!/[:@]/.test(td),"No port or user name in the trust domain (no : or @)"]);
    R.push([/^[a-z0-9._-]*$/i.test(td.replace(/[:@]/g,"")),"Trust domain uses only letters, digits, dot, dash and underscore"]);
    R.push([new TextEncoder().encode(td).length<=255,"Trust domain is at most 255 bytes"]);
    R.push([!/[?#]/.test(p),"No query (?) or fragment (#)"]);
    R.push([p===""||p.startsWith("/"),"Path is empty or starts with /"]);
    const segs=p===""?[]:p.slice(1).split("/");
    R.push([p===""||!segs.some(x=>x===""),"No empty segments (no // and no trailing /)"]);
    R.push([!segs.some(x=>x==="."||x===".."),"No . or .. segments"]);
    R.push([segs.every(x=>/^[A-Za-z0-9._-]*$/.test(x.replace(/[?#].*$/,""))),"Path segments use only letters, digits, dot, dash and underscore"]);
    R.push([bytes<=2048,"Whole ID is at most 2048 bytes ("+bytes+" now)"]);
    const ok=R.every(r=>r[0]);
    out.innerHTML=`<div class="idout">spiffe://<span class="td">${esc(td)}</span>${esc(p)}</div>
      <ul class="rules" style="margin-top:12px">${R.map(r=>`<li><span class="pill ${r[0]?"ok":"bad"}">${r[0]?"pass":"fail"}</span><span>${esc(r[1])}</span></li>`).join("")}</ul>
      <div class="notice ${ok?"ok":"bad"}" style="margin-top:12px">${ok?(p===""?"<b>Valid, but it names the whole trust domain.</b> A workload's certificate needs a path; an ID with no path identifies the trust domain itself.":"<b>Valid SPIFFE ID.</b> The trust domain says who vouches for it; the path is yours to design, for example by namespace and service account."):"<b>Not a valid SPIFFE ID.</b> SPIFFE libraries reject it, so no peer would accept a certificate carrying it."}</div>`;
  }
  check();
  el.querySelector("#sidTd").oninput=e=>{v.td=e.target.value;save();check();};
  el.querySelector("#sidP").oninput=e=>{v.p=e.target.value;save();check();};
  el.querySelectorAll(".presets button").forEach(b=>b.onclick=()=>{const x=P[+b.dataset.i];v.td=x[0];v.p=x[1];save();W.spiffeid(el);});
};

/* ---------- which registration entry matches this workload? ---------- */
W.match=function(el){
  const E=[
    ["spiffe://shop.example/ns/shop/sa/checkout",["k8s:ns:shop","k8s:sa:checkout"]],
    ["spiffe://shop.example/ns/shop/sa/payments",["k8s:ns:shop","k8s:sa:payments"]],
    ["spiffe://shop.example/ns/shop/sa/payments/canary",["k8s:ns:shop","k8s:sa:payments","k8s:pod-label:track:canary"]],
    ["spiffe://shop.example/dev/sandbox",["k8s:ns:dev"]]];
  const NS=["shop","dev"], SA=["checkout","payments","default"], TR=["stable","canary"];
  S.w.mt=S.w.mt||{ns:0,sa:0,tr:0};
  const v=S.w.mt;
  const sel=[`k8s:ns:${NS[v.ns]}`,`k8s:sa:${SA[v.sa]}`,`k8s:pod-label:track:${TR[v.tr]}`];
  const hits=E.filter(e=>e[1].every(x=>sel.includes(x)));
  const seg=(k,list,lbl)=>`<div class="field"><span class="wlabel">${lbl}</span><div class="seg">${list.map((x,i)=>`<button type="button" class="${i===v[k]?"on":""}" data-k="${k}" data-i="${i}">${esc(x)}</button>`).join("")}</div></div>`;
  el.innerHTML=`<div class="fields">${seg("ns",NS,"Namespace")}${seg("sa",SA,"Service account")}${seg("tr",TR,"Label track")}</div>
    <div><div class="wlabel" style="margin-bottom:6px">Selectors the agent discovers for this pod</div><div class="sels">${sel.map(x=>`<span class="sel y">${esc(x)}</span>`).join("")}</div></div>
    <div><div class="wlabel" style="margin-bottom:6px">Registration entries on this node</div><div class="entries">${E.map(e=>{const hit=hits.includes(e);return `<div class="entry ${hit?"hit":""}"><span class="id">${esc(e[0])}</span><div class="sels">${e[1].map(x=>`<span class="sel ${sel.includes(x)?"y":"n"}">${esc(x)}</span>`).join("")}</div></div>`;}).join("")}</div></div>
    <div class="notice ${hits.length?"ok":"bad"}">${hits.length===0?"<b>No identity.</b> No entry has all of its selectors present, so the Workload API has nothing to give this pod. Anything that requires mTLS will refuse it. A pod deployed by an attacker with the default service account ends up here.":hits.length===1?`<b>One identity:</b> ${esc(hits[0][0])}.`:`<b>${hits.length} identities.</b> Every entry whose selectors are all present matches, so the pod receives one SVID per entry. The first one returned is the default; an entry's optional hint lets the workload pick another.`}</div>`;
  el.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{v[b.dataset.k]=+b.dataset.i;save();W.match(el);});
};

/* ---------- certificate lifetime and rotation ---------- */
W.rotation=function(el){
  const T=[[5,"5 min"],[60,"1 h (default)"],[720,"12 h"],[1440,"24 h"]], N=[200,2000,20000];
  S.w.rt=S.w.rt||{t:1,n:1};
  const v=S.w.rt, ttl=T[v.t][0], n=N[v.n];
  const renewEvery=ttl/2, perDay=Math.round(1440/renewEvery), perSec=n*perDay/86400;
  const certs=[]; for(let s=0,i=0;s<1440&&i<400;s+=renewEvery,i++) certs.push([s,Math.min(1440,s+ttl),i%2]);
  el.innerHTML=`<div class="fields"><div class="field"><span class="wlabel">X.509-SVID lifetime</span><div class="seg">${T.map((x,i)=>`<button type="button" class="${i===v.t?"on":""}" data-k="t" data-i="${i}">${x[1]}</button>`).join("")}</div></div>
      <div class="field"><span class="wlabel">Workloads in the trust domain</span><div class="seg">${N.map((x,i)=>`<button type="button" class="${i===v.n?"on":""}" data-k="n" data-i="${i}">${x.toLocaleString("en-US")}</button>`).join("")}</div></div></div>
    <div><div class="wlabel" style="margin-bottom:6px">One workload, one day: each bar is a certificate; each line is a renewal</div>
      <div class="day24">${perDay<=96?certs.map(c=>`<span class="cert ${c[2]?"alt":""}" style="left:${c[0]/1440*100}%;width:${(c[1]-c[0])/1440*100}%"></span><span class="tick" style="left:${c[0]/1440*100}%"></span>`).join(""):`<span class="cert" style="left:0;width:100%"></span><span class="cert alt" style="left:0;width:100%"></span>`}</div>
      <div class="dayax"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div></div>
    <div class="stats"><div class="stat"><div class="v">every ${dur(renewEvery)}</div><div class="l">the agent renews (at half the lifetime)</div></div>
      <div class="stat"><div class="v">${perDay}</div><div class="l">renewals per workload per day</div></div>
      <div class="stat"><div class="v">${perSec<1?perSec.toFixed(2):Math.round(perSec)}/s</div><div class="l">signatures the servers make, on average</div></div>
      <div class="stat"><div class="v">${dur(ttl)}</div><div class="l">longest a stolen copy works</div></div></div>
    <div class="notice ${ttl<=5?"warn":ttl<=60?"ok":"warn"}">${ttl<=5?"<b>Very short.</b> Tiny window for a thief, but many more signatures, and a server outage of a few minutes starts breaking workloads. Clock differences between machines matter more too.":ttl<=60?"<b>The default balance.</b> A stolen certificate is useless within the hour, the signing load is modest, and the servers can be down for about half an hour before anything expires.":"<b>Long lifetime.</b> Fewer signatures and more room for a server outage, but a stolen certificate works for most of a day. Teams choose this mostly to survive outages, not for security."}</div>
    <p style="font-size:13px;color:var(--muted)">Assumes renewal at half the lifetime, SPIRE's default for X.509-SVIDs. Load is spread across all servers. Illustrative numbers.</p>`;
  el.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{v[b.dataset.k]=+b.dataset.i;save();W.rotation(el);});
};

/* ---------- who may call payments? ---------- */
W.callsim=function(el){
  const C=[
    ["checkout","spiffe://shop.example/ns/shop/sa/checkout","shop"],
    ["reporting","spiffe://shop.example/ns/shop/sa/reporting","shop"],
    ["partner billing","spiffe://partner.example/billing","partner"],
    ["pod with a stolen API key","(no certificate)","none"],
    ["self-made certificate","spiffe://shop.example/ns/shop/sa/checkout","forged"]];
  S.w.cs=S.w.cs||{c:0,fed:0,pol:0};
  const v=S.w.cs, c=C[v.c];
  const POL=[["Only checkout",["spiffe://shop.example/ns/shop/sa/checkout"]],["checkout + partner billing",["spiffe://shop.example/ns/shop/sa/checkout","spiffe://partner.example/billing"]],["Anyone in shop.example",["*shop"]]];
  const pol=POL[v.pol][1];
  let tls,tlsMsg,az=null,azMsg="";
  if(c[2]==="none"){tls=false;tlsMsg="No client certificate. The handshake fails before any request is read, so the API key is never even looked at.";}
  else if(c[2]==="forged"){tls=false;tlsMsg="The certificate claims checkout's ID, but it isn't signed by a key in any trust bundle payments holds. Anyone can write an ID into a certificate; only the trust domain's CA can sign it.";}
  else if(c[2]==="partner"&&!v.fed){tls=false;tlsMsg="Signed by partner.example's CA, which payments doesn't trust yet. Without federation there is no bundle to check it against.";}
  else {tls=true;tlsMsg=c[2]==="partner"?"Signed by partner.example, whose bundle payments receives through federation. The certificate is genuine.":"Signed by shop.example's CA and still within its lifetime. The certificate is genuine.";}
  if(tls){az=pol.includes(c[1])||(pol.includes("*shop")&&c[2]==="shop");azMsg=az?`${c[1]} is on the allow list.`:`${c[1]} is a genuine identity, but the policy doesn't allow it to call payments.`;}
  const ok=tls&&az;
  const seg=(k,list,lbl)=>`<div class="field"><span class="wlabel">${lbl}</span><div class="seg">${list.map((x,i)=>`<button type="button" class="${i===v[k]?"on":""}" data-k="${k}" data-i="${i}">${esc(x)}</button>`).join("")}</div></div>`;
  el.innerHTML=`${seg("c",C.map(x=>x[0]),"Caller")}
    <div class="fields">${seg("pol",POL.map(x=>x[0]),"payments allows")}${seg("fed",["Off","On"],"Federation with partner.example")}</div>
    <div class="idout">caller presents: ${esc(c[1])}</div>
    <div class="checks">
      <div class="chk"><span class="pill ${tls?"ok":"bad"}">${tls?"pass":"fail"}</span><span><b>1 · Is the certificate genuine?</b> ${esc(tlsMsg)}</span></div>
      <div class="chk ${tls?"":"skip"}"><span class="pill ${az==null?"off":az?"ok":"bad"}">${az==null?"skipped":az?"pass":"fail"}</span><span><b>2 · Is this identity allowed?</b> ${tls?esc(azMsg):"Never reached."}</span></div></div>
    <div class="notice ${ok?"ok":"bad"}">${ok?"<b>Request accepted.</b> Authenticated by certificate, authorized by SPIFFE ID. No shared secret anywhere.":"<b>Request refused.</b> "+(tls?"Authentication worked; authorization said no. That's the split you want: knowing who is calling is separate from deciding what they may do.":"Refused at the TLS handshake, before your application code runs.")}</div>`;
  el.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{v[b.dataset.k]=+b.dataset.i;save();W.callsim(el);});
};

/* ---------- keyless access to a cloud API through federation ---------- */
function fedSVG(hl){
  const n=k=>hl.n.includes(k), a=k=>hl.a.includes(k);
  return `<svg viewBox="0 0 720 360" role="img" aria-label="A workload exchanges a JWT-SVID for short-lived cloud credentials">${MK("fd")}
  ${node("wl",20,40,200,96,"Workload",["in your cluster","holds no cloud key"],n("wl"),false)}
  ${node("agent",20,230,200,96,"SPIRE",["Agent + Server","OIDC Discovery Provider"],n("agent"),false)}
  ${node("sts",490,40,210,96,"Cloud token service",["AWS STS, Google STS,","Microsoft Entra ID"],n("sts"),false)}
  ${node("api",490,230,210,96,"Cloud API",["e.g. an object","storage bucket"],n("api"),false)}
  ${arrow("fd","M110 224 L110 142",a("jwt"),"1 · JWT-SVID",158,190)}
  ${arrow("fd","M226 80 L482 80",a("send"),"2 · present JWT",354,70)}
  ${arrow("fd","M482 118 L230 250",a("keys"),"3 · fetch public keys",356,168)}
  ${arrow("fd","M482 100 L230 100",a("creds"),"4 · temporary credentials",354,124)}
  ${arrow("fd","M220 130 L486 250",a("use"),"5 · call the API",400,232)}
  </svg>`;
}
W.fed=function(el){
  const ST=[
    {n:["wl","agent"],a:["jwt"],h:"Ask for a JWT-SVID with the cloud as audience",p:"The workload asks the Workload API for a short-lived JWT-SVID whose audience is the cloud's token service. The JWT's subject is the workload's SPIFFE ID."},
    {n:["wl","sts"],a:["send"],h:"Present it to the cloud's token service",p:"The workload sends the JWT to the cloud's token exchange: AWS STS (AssumeRoleWithWebIdentity), Google Cloud's Security Token Service through Workload Identity Federation, or Microsoft Entra ID through a federated credential."},
    {n:["sts","agent"],a:["keys"],h:"The cloud checks the signature itself",p:"Ahead of time, an admin registered your SPIRE OIDC Discovery Provider URL with the cloud as a trusted identity provider. The cloud fetches the public signing keys from it and verifies the JWT, its audience and its expiry. It also checks the subject against the role or binding's conditions."},
    {n:["sts","wl"],a:["creds"],h:"Temporary cloud credentials come back",p:"If the subject is allowed, the token service returns credentials that expire on their own, typically within an hour. Nothing long-lived was created, stored or copied."},
    {n:["wl","api"],a:["use"],h:"Call the cloud API",p:"The workload uses the temporary credentials as usual. Cloud audit logs show the role used, and the role's trust conditions name the exact SPIFFE ID allowed to use it."}];
  const v=S.w.fd==null?0:S.w.fd, s=ST[v];
  el.innerHTML=`<div class="dg">${fedSVG({n:s.n,a:s.a})}</div>
    <div class="stepper"><button class="btn" type="button" data-d="-1" ${v===0?"disabled":""}>Previous</button><button class="btn primary reveal" type="button" data-d="1">${v===ST.length-1?"Start again":"Next step"}</button><span class="pos">${v+1} / ${ST.length}</span></div>
    <p class="dgcap dghint">Swipe the diagram sideways to see all of it.</p>
    <div class="stepnote"><b>${v+1}. ${esc(s.h)}</b><span>${esc(s.p)}</span></div>`;
  el.querySelectorAll(".stepper .btn").forEach(b=>b.onclick=()=>{const d=+b.dataset.d;S.w.fd=d>0&&v===ST.length-1?0:Math.max(0,v+d);save();W.fed(el);});
  focusDg(el);
};
