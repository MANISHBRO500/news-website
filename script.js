const imageFallbacks = {
  india: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80",
  world: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80"
};

// Add new articles here. Use dateFromOffset(0) for today or a fixed date like "2026-05-20".
const newsStories = [
  {
    id: "india-policy-today",
    title: "Parliament desk tracks a new public welfare discussion",
    category: "india",
    place: "New Delhi, India",
    date: dateFromOffset(0),
    summary: "Lawmakers opened a fresh policy debate around citizen services, state coordination, and budget priorities.",
    body: "The discussion puts public delivery, local governance, and citizen access at the center of the political conversation. NewsBank will keep tracking the policy route as committees and ministries respond.",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "world-diplomacy-today",
    title: "Global leaders prepare for a climate and trade dialogue",
    category: "world",
    place: "World Affairs Desk",
    date: dateFromOffset(0),
    summary: "Diplomacy teams are watching climate finance, supply chains, and regional cooperation in the next round of talks.",
    body: "The meeting is expected to connect economic policy with public climate commitments. Several countries are likely to push for clearer timelines and more transparent funding promises.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "india-election-yesterday",
    title: "State election teams review booth-level planning",
    category: "india",
    place: "Lucknow, India",
    date: dateFromOffset(-1),
    summary: "Regional officials reviewed voter assistance, polling station readiness, and digital information updates.",
    body: "The review focused on smoother queues, clearer public notices, and stronger coordination between district teams before the next political calendar heats up.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "world-economy-yesterday",
    title: "World economy brief weighs food prices and shipping routes",
    category: "world",
    place: "Global Markets Desk",
    date: dateFromOffset(-1),
    summary: "Analysts are watching transport costs, food inflation, and central bank signals across major economies.",
    body: "Trade routes and energy prices remain key signals for households and governments. The next policy responses may influence both domestic budgets and international aid planning.",
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "india-civic-two-days",
    title: "Cities test new civic dashboards for local services",
    category: "india",
    place: "Bengaluru, India",
    date: dateFromOffset(-2),
    summary: "Urban teams are experimenting with public dashboards for roads, water, grievance tracking, and local spending.",
    body: "The dashboards could make city governance easier to follow if data is updated consistently and citizens can see whether complaints move from filing to resolution.",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "world-security-two-days",
    title: "International brief follows regional security talks",
    category: "world",
    place: "Global Security Desk",
    date: dateFromOffset(-2),
    summary: "Envoys are comparing border stability, humanitarian access, and communication channels after a week of tense statements.",
    body: "The talks are still early, but observers say steady communication can reduce escalation risk and keep humanitarian priorities visible during political pressure.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
  }
];

const dateFilter = document.querySelector("#dateFilter");
const categoryFilter = document.querySelector("#categoryFilter");
const todayButton = document.querySelector("#todayButton");
const newsGrid = document.querySelector("#newsGrid");
const emptyState = document.querySelector("#emptyState");
const resultSummary = document.querySelector("#resultSummary");
const todayLabel = document.querySelector("#todayLabel");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const shortcutButtons = document.querySelectorAll("[data-category-shortcut]");

function toDateInputValue(date) {
  const copy = new Date(date);
  copy.setMinutes(copy.getMinutes() - copy.getTimezoneOffset());
  return copy.toISOString().slice(0, 10);
}

function dateFromOffset(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return toDateInputValue(date);
}

function prettyDate(dateValue) {
  const [year, month, day] = dateValue.split("-").map(Number);
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date(year, month - 1, day));
}

function getAllStories() {
  return [...newsStories].sort((a, b) => {
    if (a.date === b.date) {
      return b.id.localeCompare(a.id);
    }
    return b.date.localeCompare(a.date);
  });
}

function createTag(text, className = "") {
  return `<span class="tag ${className}">${text}</span>`;
}

function renderStoryCard(story, index = 0) {
  const image = story.image || imageFallbacks[story.category] || imageFallbacks.india;
  const categoryLabel = story.category === "india" ? "India" : "World";

  return `
    <article class="news-card" style="animation-delay: ${index * 80}ms">
      <div class="news-content">
        <div class="tag-row">
          ${createTag(categoryLabel, story.category)}
          ${createTag(prettyDate(story.date), "date")}
        </div>
        <h3>${escapeHtml(story.title)}</h3>
        <p>${escapeHtml(story.summary)}</p>
        <p class="story-body">${escapeHtml(story.body)}</p>
        <p class="place">${escapeHtml(story.place || "NewsBank Desk")}</p>
      </div>
      <img class="article-image" src="${escapeHtml(image)}" alt="${escapeHtml(story.title)}" loading="lazy">
    </article>
  `;
}

function renderFeatureCard(story) {
  const image = story.image || imageFallbacks[story.category];

  return `
    <article class="feature-card reveal">
      <img src="${escapeHtml(image)}" alt="${escapeHtml(story.title)}" loading="lazy">
      <div class="news-content">
        <div class="tag-row">
          ${createTag(story.category === "india" ? "India" : "World", story.category)}
          ${createTag(prettyDate(story.date), "date")}
        </div>
        <h3>${escapeHtml(story.title)}</h3>
        <p>${escapeHtml(story.summary)}</p>
      </div>
    </article>
  `;
}

function renderNews() {
  const dateValue = dateFilter.value;
  const categoryValue = categoryFilter.value;
  const allStories = getAllStories();
  const filtered = allStories.filter((story) => {
    const matchesDate = story.date === dateValue;
    const matchesCategory = categoryValue === "all" || story.category === categoryValue;
    return matchesDate && matchesCategory;
  });

  newsGrid.innerHTML = filtered.map(renderStoryCard).join("");
  emptyState.hidden = filtered.length > 0;

  const categoryCopy = categoryValue === "all" ? "all desks" : `${categoryValue} desk`;
  const storyWord = filtered.length === 1 ? "story" : "stories";
  resultSummary.textContent = `${filtered.length} ${storyWord} for ${prettyDate(dateValue)} in ${categoryCopy}`;

  renderCategoryStrips(allStories);
  syncShortcutButtons(categoryValue);
}

function renderCategoryStrips(allStories) {
  const latestIndia = allStories.filter((story) => story.category === "india").slice(0, 3);
  const latestWorld = allStories.filter((story) => story.category === "world").slice(0, 3);

  document.querySelector("#indiaStrip").innerHTML = latestIndia.map(renderFeatureCard).join("");
  document.querySelector("#worldStrip").innerHTML = latestWorld.map(renderFeatureCard).join("");
  observeReveals();
}

function syncShortcutButtons(category) {
  shortcutButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.categoryShortcut === category);
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function observeReveals() {
  const revealItems = document.querySelectorAll(".reveal:not(.visible)");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  revealItems.forEach((item) => observer.observe(item));
}

function setInitialDates() {
  const today = toDateInputValue(new Date());
  dateFilter.value = today;
  todayLabel.textContent = `Today: ${prettyDate(today)}`;
}

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

dateFilter.addEventListener("change", renderNews);
categoryFilter.addEventListener("change", renderNews);
todayButton.addEventListener("click", () => {
  dateFilter.value = toDateInputValue(new Date());
  renderNews();
});

shortcutButtons.forEach((button) => {
  button.addEventListener("click", () => {
    categoryFilter.value = button.dataset.categoryShortcut;
    renderNews();
  });
});

setInitialDates();
renderNews();
observeReveals();
