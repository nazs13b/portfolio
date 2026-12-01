// Workflow library: real screenshots from my GoHighLevel accounts and n8n server.
// Client names are left out; industries only.
const WF = [
  { k: "n8n", img: "n8n-proposal-agents", t: "Five-agent proposal reviewer", ind: "Solar & battery retail", tag: "19 nodes",
    meta: ["n8n", "OpenAI", "GoHighLevel API", "PDF parsing"],
    what: "When a rep uploads a customer proposal, a team of five AI specialists reads it and checks every part before it goes out.",
    steps: [
      "The CRM fires a webhook with the proposal link.",
      "The PDF is downloaded and its text extracted.",
      "A Quote agent checks pricing and line items, then the contact record is updated.",
      "Battery and PV agents check the battery size and the solar maths.",
      "A switch sends solar jobs to a Panel agent and skips it for battery-only jobs.",
      "An Inverter agent checks phase and compatibility.",
      "The verdict, pass or a list of fixes, is posted back to the CRM."
    ],
    why: "Mistakes are caught before the customer sees the quote, and reps get a clear fix list instead of a cancelled job later." },

  { k: "n8n", img: "n8n-ai-caller-booking", t: "AI caller that books mid-call", ind: "Home services", tag: "13 nodes",
    meta: ["n8n", "Voice AI", "Google Calendar", "OpenAI"],
    what: "The tool my AI voice agent uses while it is still on the phone, so the appointment exists before the call ends.",
    steps: [
      "The voice agent sends the time the customer asked for, like “Thursday arvo”.",
      "An AI time converter turns that into an exact date and time.",
      "The calendar is checked for that slot.",
      "If it is free, the appointment is booked and the agent is told “confirmed”.",
      "If not, the day's events are pulled and a code step finds the gaps.",
      "An AI re-scheduler picks the closest free time and hands it back, so the agent can offer it straight away."
    ],
    why: "No “we'll call you back to book”. The lead is booked while they are still keen." },

  { k: "n8n", img: "n8n-pipeline-router", t: "AI pipeline router", ind: "Solar & battery retail", tag: "29 nodes",
    meta: ["n8n", "OpenAI", "GoHighLevel API", "5 routes"],
    what: "Reads what actually happened with a lead and moves the deal to the stage it really belongs in, with the fields to match.",
    steps: [
      "A CRM event (new message, call note, form) arrives by webhook.",
      "Two filters drop noise and events that need no action.",
      "An AI agent reads the conversation and finds the right contact.",
      "The contact is updated with what the AI learned.",
      "A second AI agent decides where the deal stands.",
      "A five-way switch routes it: each route finds the opportunity, moves the stage and updates the contact."
    ],
    why: "The pipeline stays honest without reps dragging cards around, so the numbers managers look at are real." },

  { k: "n8n", img: "n8n-batch-dialer", t: "CRM batch dialer", ind: "Solar & battery retail", tag: "11 nodes",
    meta: ["n8n", "Voice AI", "GoHighLevel API", "Loop + wait"],
    what: "Works through a whole pipeline stage in small paced batches and starts an AI call for each lead.",
    steps: [
      "A webhook starts a run for one pipeline stage.",
      "All opportunities in that stage are fetched; if there are none, it stops.",
      "A limit takes the next small batch.",
      "Each lead gets an AI call started through the voice API.",
      "The opportunity and contact are marked as called.",
      "A wait spaces out the calls, then the loop moves to the next batch until the stage is done."
    ],
    why: "Hundreds of old leads get a call without anyone sitting on a dialer, and the phone lines never get flooded." },

  { k: "n8n", img: "n8n-conversation-summary", t: "Conversation summariser", ind: "Solar & battery retail", tag: "7 nodes",
    meta: ["n8n", "OpenAI", "Conversations API"],
    what: "Turns a long SMS and email history into a one-paragraph briefing for the rep before they call.",
    steps: [
      "A button in the CRM calls the webhook with the contact.",
      "The conversation is found and every message pulled.",
      "A code step cleans and orders the thread.",
      "The Summariser AI writes the briefing: what they want, objections, next step.",
      "The summary is posted back onto the contact."
    ],
    why: "A rep picking up someone else's lead is ready in ten seconds instead of scrolling for ten minutes." },

  { k: "ghl", img: "ghl-lead-routing", t: "Lead routing by business hours", ind: "Solar & battery retail", tag: "Advanced builder",
    meta: ["GoHighLevel", "Round robin", "Webhooks", "266 workflows in this account"],
    what: "When a lead replies, it decides who should own it right now, based on whether it is unassigned, the day and the time.",
    steps: [
      "Trigger: the customer replies.",
      "If nobody owns the lead yet, the day of the week is checked.",
      "Weekday work hours, after hours and weekends each take their own branch.",
      "The lead is assigned to the right person for that time.",
      "After a short wait, the owner is checked again.",
      "The deal is created or updated in the right pipeline and a webhook starts the AI qualifier."
    ],
    why: "Every reply has an owner in seconds, and nothing waits over a weekend without a plan." },

  { k: "ghl", img: "ghl-ai-reply-handoff", t: "AI hand-off on reply", ind: "Electrical contractor", tag: "207 enrolled",
    meta: ["GoHighLevel", "SMS", "WhatsApp", "AI qualifier"],
    what: "Hands a lead to my AI qualifier the moment they reply to the first SMS or WhatsApp message.",
    steps: [
      "Trigger: a reply to the SMS intro or the WhatsApp intro.",
      "Replies like STOP are filtered out.",
      "The opportunity is created or updated.",
      "If the lead is assigned to the AI user, a webhook sends it to the AI qualifier.",
      "Everyone else stays with their human rep."
    ],
    why: "Leads get a real answer in seconds, day or night, and reps only step in once the lead is qualified." },

  { k: "ghl", img: "ghl-voice-ai-trigger", t: "Voice AI on every new lead", ind: "Electrical contractor", tag: "Instant call",
    meta: ["GoHighLevel", "Voice AI", "Webhook"],
    what: "Calls every new lead with an AI voice agent within seconds of them landing in the pipeline.",
    steps: [
      "Trigger: a new opportunity in the AI Qualifying pipeline, New Lead stage.",
      "A webhook starts the AI phone call with the lead's details."
    ],
    why: "Speed to lead. The first business to call usually wins the job, and this one calls in seconds." },

  { k: "ghl", img: "ghl-contract-chaser", t: "Contract chaser", ind: "Electrical contractor", tag: "1,187 enrolled",
    meta: ["GoHighLevel", "Stale deals", "SMS", "Email"],
    what: "Chases quotes that have gone quiet so no signed job slips through the cracks.",
    steps: [
      "Trigger: a deal has sat in the Quoted stage for 3 days.",
      "The customer gets a friendly SMS check-in.",
      "An email follows with the quote link.",
      "A second version of this workflow runs again at 7 days."
    ],
    why: "Over a thousand quotes followed up without a rep having to remember any of them." },

  { k: "ghl", img: "ghl-new-lead-ai-call", t: "New lead intro + AI call", ind: "Outdoor construction", tag: "67 enrolled",
    meta: ["GoHighLevel", "Email", "Voice AI", "Branching"],
    what: "Sends the right intro to every new lead and has the AI agent call the ones that came from ads.",
    steps: [
      "Trigger: a new contact is created.",
      "A short wait lets the source tags land.",
      "Leads tagged as inbound calls get the inbound intro email.",
      "Social and marketing leads get their own intro email.",
      "Then the AI voice agent calls them to qualify and book."
    ],
    why: "Each lead hears the right message for how they found the business, and ad leads are called while they still remember the ad." },

  { k: "ghl", img: "ghl-servicem8-sync", t: "CRM to ServiceM8 job sync", ind: "Outdoor construction", tag: "35 enrolled",
    meta: ["GoHighLevel", "ServiceM8", "Webhook"],
    what: "Pushes booked sales appointments into ServiceM8 so the field team sees them in the tool they already use.",
    steps: [
      "Trigger: a deal is created in, or moved to, Appointment Booked.",
      "A webhook sends the job and customer details to ServiceM8."
    ],
    why: "Sales and the field team work off one schedule, with no double entry." },

  { k: "ghl", img: "ghl-reminder-yes-no", t: "Y/N appointment reminders", ind: "Outdoor construction", tag: "SMS",
    meta: ["GoHighLevel", "Calendars", "SMS"],
    what: "Reminds customers before their consult and lets them confirm with a single letter.",
    steps: [
      "Trigger: an appointment is booked in the sales calendar.",
      "Wait until 1 hour before.",
      "Send a reminder that asks the customer to reply Y or N.",
      "Wait until 5 minutes before.",
      "Send a final reminder. Replies are forwarded to the owner by a sister workflow."
    ],
    why: "Fewer no-shows, and the owner knows who is coming before he drives out." },

  { k: "ghl", img: "ghl-compliance-handover", t: "Compliance call handover", ind: "Solar & battery retail", tag: "4 triggers",
    meta: ["GoHighLevel", "Pipelines", "Conditions"],
    what: "Keeps the compliance team's two call rounds in sync with the sales pipeline.",
    steps: [
      "Four triggers watch the compliance stages: call 1 ready or cancelled, call 2 ready or cancelled.",
      "A condition checks which stage the deal came from.",
      "The matching branch updates the opportunity so it moves to the right next stage."
    ],
    why: "Sales, compliance and install always see the same status, without anyone moving cards by hand." },

  { k: "ghl", img: "ghl-appt-reminders", t: "Booking confirmation + reminders", ind: "My own agency", tag: "26 enrolled",
    meta: ["GoHighLevel", "Calendars", "Email"],
    what: "Confirms every demo booking and reminds the prospect in the days and hours before.",
    steps: [
      "Trigger: a customer books an appointment (two calendars feed in).",
      "A confirmation email goes out straight away.",
      "Wait, reminder email, wait, reminder email.",
      "A separate branch sends a final reminder close to the time."
    ],
    why: "More booked demos actually turn up." }
];

(function () {
  const grid = document.getElementById("libGrid");
  if (!grid) return;
  const io = window.__pfIO;
  WF.forEach((w, i) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "wf rv";
    el.dataset.k = w.k;
    el.style.setProperty("--d", (i % 3) * 90 + "ms");
    const dark = w.k === "n8n";
    el.innerHTML =
      `<figure class="shot ${dark ? "shot--dark" : "shot--light"}"><figcaption class="bar"><i></i><i></i><i></i><span>${dark ? "n8n" : "GoHighLevel"}</span></figcaption>` +
      `<div class="pane"><img loading="lazy" src="assets/wf/${w.img}.webp" alt="${w.t} workflow screenshot"></div></figure>` +
      `<div class="k"><span>${w.ind}</span><span class="accent">${w.tag}</span></div>` +
      `<h4>${w.t}</h4><p>${w.what}</p><span class="open">See how it works</span>`;
    el.addEventListener("click", () => openViewer(i));
    grid.appendChild(el);
    if (document.documentElement.classList.contains("static")) el.classList.add("in-view");
    else if (io) io.observe(el);
  });

  document.querySelectorAll(".lib-tabs button").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".lib-tabs button").forEach(x => x.setAttribute("aria-selected", String(x === b)));
    const f = b.dataset.f;
    grid.querySelectorAll(".wf").forEach(w => { w.hidden = !(f === "all" || w.dataset.k === f); });
  }));

  const dlg = document.getElementById("viewer");
  function openViewer(i) {
    const w = WF[i], dark = w.k === "n8n";
    document.getElementById("vShot").className = "shot " + (dark ? "shot--dark" : "shot--light");
    document.getElementById("vBar").textContent = (dark ? "n8n" : "GoHighLevel") + " · " + w.t;
    const img = document.getElementById("vImg");
    img.src = `assets/wf/${w.img}.webp`; img.alt = w.t + " workflow screenshot";
    document.getElementById("vEyebrow").textContent = w.ind;
    document.getElementById("vTitle").textContent = w.t;
    document.getElementById("vMeta").innerHTML = `<span class="hl">${w.tag}</span>` + w.meta.map(m => `<span>${m}</span>`).join("");
    document.getElementById("vWhat").textContent = w.what;
    document.getElementById("vSteps").innerHTML = w.steps.map(s => `<li>${s}</li>`).join("");
    document.getElementById("vWhy").textContent = w.why;
    if (window.lenis) window.lenis.stop();
    dlg.showModal();
  }
  dlg.addEventListener("close", () => { if (window.lenis) window.lenis.start(); });
  dlg.querySelector(".v-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  const m = location.search.match(/[?&]open=(\d+)/);
  if (m && WF[+m[1]]) openViewer(+m[1]);
})();
