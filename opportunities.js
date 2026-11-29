const opportunities = [
  ["Outlier", "https://outlier.ai/", "ai"],
  ["Prolific", "https://www.prolific.com/", "research"],
  ["Mercor", "https://www.mercor.com/", "ai"],
  ["Scale AI", "https://scale.com/", "ai"],
  ["Mindrift", "https://mindrift.ai/", "ai"],
  ["Toloka", "https://toloka.ai/", "microtask"],
  ["Clickworker", "https://www.clickworker.com/", "microtask"],
  ["Handshake AI", "https://joinhandshake.com/ai", "ai"],
  ["Appen CrowdGen", "https://crowdgen.com/", "ai"],
  ["DataAnnotation", "https://www.dataannotation.tech/", "ai"],
  ["TELUS Digital AI", "https://www.telusinternational.ai/", "ai"],
  ["Alignerr", "https://alignerr.com/", "ai"],
  ["Lionbridge", "https://www.lionbridge.com/", "ai"],
  ["LXT AI", "https://www.lxt.ai/", "ai"],
  ["CloudResearch", "https://www.cloudresearch.com/", "research"],
  ["OneForma", "https://www.oneforma.com/", "ai"],
  ["Neevo", "https://neevo.defined.ai/", "ai"],
  ["OpenTrain AI", "https://opentrain.ai/", "ai"],
  ["Amazon Mechanical Turk", "https://www.mturk.com/", "microtask"],
  ["Hive Micro", "https://hivemicro.com/", "microtask"],
  ["Labelbox", "https://labelbox.com/", "ai"],
  ["Surge AI", "https://www.surgehq.ai/", "ai"],
  ["Microworkers", "https://www.microworkers.com/", "microtask"],
  ["UserInterviews", "https://www.userinterviews.com/", "research"],
  ["UserTesting", "https://www.usertesting.com/", "testing"],
  ["Testlio", "https://testlio.com/", "testing"],
  ["Respondent", "https://www.respondent.io/", "research"],
  ["PlaytestCloud", "https://www.playtestcloud.com/", "testing"],
  ["Fiverr", "https://www.fiverr.com/", "freelance"],
  ["Upwork", "https://www.upwork.com/", "freelance"],
  ["Turing", "https://www.turing.com/", "freelance"],
  ["Welocalize", "https://www.welocalize.com/", "ai"],
  ["DeepL Careers", "https://www.deepl.com/careers", "careers"]
];

const profiles = {
  ai: {
    type: "AI training & data tasks",
    detail: "Prepare a profile highlighting relevant subject, language, or evaluation experience. Skills assessments or project-specific screening may apply."
  },
  research: {
    type: "Research studies",
    detail: "Complete an accurate participant profile. Study screeners and demographic criteria determine eligibility for each study."
  },
  microtask: {
    type: "Microtasks",
    detail: "Complete your worker profile and any qualification checks. Available task types may depend on location and platform assessments."
  },
  testing: {
    type: "Product & usability testing",
    detail: "Check supported devices and languages. Practice tests, screeners, or a sample recording may be required for some opportunities."
  },
  freelance: {
    type: "Freelance roles",
    detail: "Prepare a complete skills profile and relevant portfolio or work history. Client selection, screening, and role requirements vary."
  },
  careers: {
    type: "Company careers",
    detail: "Prepare a CV and relevant work history. Role-specific interviews, skills assessments, and work-authorization checks may apply."
  }
};

const commonRequirements = [
  "Check the platform’s minimum-age and country eligibility rules before applying.",
  "Use an email address and phone number you control; complete identity checks only if the official platform requests them.",
  "Tax and payout details may be needed before paid work. Use only payment methods shown in the official account."
];

const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
}[character]));

document.querySelector("#jobList").innerHTML = opportunities.map(([name, url, category]) => {
  const profile = profiles[category];
  if (!profile) throw new Error(`Unknown opportunity category: ${category}`);
  return `<article class="job-card">
    <a class="job-link" href="${url}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)}<span aria-hidden="true">↗</span></a>
    <p class="job-type">${escapeHtml(profile.type)}</p>
    <details class="requirements-details">
      <summary>Account &amp; application checklist</summary>
      <p>${escapeHtml(profile.detail)}</p>
      <ul>${commonRequirements.map((requirement) => `<li>${escapeHtml(requirement)}</li>`).join("")}</ul>
    </details>
  </article>`;
}).join("");
