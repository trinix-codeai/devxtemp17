const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const liveActivities = [
  "Someone just matched in Barcelona",
  "Dinner group formed in Bangkok (3 spots left)",
  "Sarah is looking for a hiking buddy in Peru",
  "2 new travelers joined Lisbon this hour",
  "Museum meetup planned in Rome for tomorrow"
];

const onboardingData = [
  {
    title: "Welcome",
    content: "So you are traveling solo. Amazing. Let us find your people."
  },
  {
    title: "Your Travel Style",
    content: "Choose your vibe: Slow and steady, Adventure seeker, City explorer, Nature lover, Foodie first, Culture vulture."
  },
  {
    title: "Your Comfort Zone",
    content: "Set how social you want this trip to feel."
  },
  {
    title: "Your Upcoming Trips",
    content: "Add destinations and dates to start matching in minutes."
  },
  {
    title: "Your Profile",
    content: "Upload a warm photo, add a short bio, and pick interests."
  },
  {
    title: "Verification",
    content: "Phone and ID verification helps you get 3x more connections."
  },
  {
    title: "Your First Match",
    content: "Great news: based on your Bali trip, we found 3 potential travel buddies."
  }
];

function initThemeToggle() {
  const toggle = document.getElementById("theme-toggle");
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggle.textContent = document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
  });
}

function initLiveActivity() {
  const list = document.getElementById("live-activity-list");
  if (!list || prefersReducedMotion) return;
  let index = 0;
  setInterval(() => {
    index = (index + 1) % liveActivities.length;
    const first = list.firstElementChild;
    if (first) first.remove();
    const item = document.createElement("li");
    item.textContent = liveActivities[index];
    list.appendChild(item);
  }, 3200);
}

function initTestimonials() {
  const quotes = Array.from(document.querySelectorAll("[data-quote]"));
  const dotsHost = document.querySelector(".dots");
  if (!quotes.length || !dotsHost) return;

  let activeIndex = 0;

  function renderActive(index) {
    quotes.forEach((q, i) => q.classList.toggle("active", i === index));
    dotsHost.querySelectorAll("button").forEach((btn, i) => {
      btn.classList.toggle("active", i === index);
      btn.setAttribute("aria-selected", String(i === index));
    });
  }

  quotes.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.role = "tab";
    dot.setAttribute("aria-label", `View testimonial ${i + 1}`);
    dot.addEventListener("click", () => {
      activeIndex = i;
      renderActive(activeIndex);
    });
    dotsHost.appendChild(dot);
  });

  renderActive(activeIndex);
  if (prefersReducedMotion) return;

  setInterval(() => {
    activeIndex = (activeIndex + 1) % quotes.length;
    renderActive(activeIndex);
  }, 4200);
}

function initOnboarding() {
  const stepEls = Array.from(document.querySelectorAll(".onboarding-steps li"));
  const title = document.getElementById("onboarding-title");
  const content = document.getElementById("onboarding-content");
  const prevBtn = document.getElementById("prev-step");
  const nextBtn = document.getElementById("next-step");
  const comfortBlock = document.getElementById("comfort-zone-block");
  if (!stepEls.length || !title || !content || !prevBtn || !nextBtn || !comfortBlock) return;

  let step = 0;
  const max = onboardingData.length - 1;

  function updateStep() {
    stepEls.forEach((el, i) => el.classList.toggle("active", i === step));
    title.textContent = onboardingData[step].title;
    content.textContent = onboardingData[step].content;
    comfortBlock.hidden = step !== 2;
    prevBtn.disabled = step === 0;
    nextBtn.textContent = step === max ? "Finish" : "Next Step";
  }

  prevBtn.addEventListener("click", () => {
    step = Math.max(0, step - 1);
    updateStep();
  });

  nextBtn.addEventListener("click", () => {
    step = Math.min(max, step + 1);
    updateStep();
  });

  const range = document.getElementById("social-range");
  const label = document.getElementById("social-label");
  const labels = {
    "1": "Occasional coffee",
    "2": "Balanced",
    "3": "Full immersion"
  };
  range?.addEventListener("input", (event) => {
    const value = event.target.value;
    if (label) label.textContent = labels[value];
  });

  updateStep();
}

function initTabs(selector, dataAttr) {
  const tabs = Array.from(document.querySelectorAll(selector));
  if (!tabs.length) return;
  const applyFilter = (key) => {
    const cards = document.querySelectorAll(`[data-${dataAttr}-type]`);
    cards.forEach((card) => {
      card.style.display = card.dataset[`${dataAttr}Type`] === key ? "" : "none";
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const key = tab.dataset[dataAttr];
      applyFilter(key);
    });
  });

  const active = tabs.find((tab) => tab.classList.contains("active"));
  if (active) applyFilter(active.dataset[dataAttr]);
}

function initCheckIn() {
  const safeBtn = document.getElementById("safe-btn");
  const status = document.getElementById("checkin-status");
  if (!safeBtn || !status) return;
  safeBtn.addEventListener("click", () => {
    status.textContent = "You are safe. Your buddies know.";
    safeBtn.textContent = "Checked in";
    safeBtn.classList.remove("heartbeat");
  });
}

function initHearts() {
  document.querySelectorAll(".icon-heart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const isFilled = btn.classList.toggle("filled");
      btn.classList.add("pop");
      btn.textContent = isFilled ? "♥" : "♡";
      setTimeout(() => btn.classList.remove("pop"), 260);
    });
  });
}

initThemeToggle();
initLiveActivity();
initTestimonials();
initOnboarding();
initTabs("[data-match-tab]", "match");
initTabs("[data-forum-tab]", "forum");
initCheckIn();
initHearts();
