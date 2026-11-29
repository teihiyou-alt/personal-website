const { brand, hero, profile, projects, experience, education } = window.portfolio;
const byId = (id) => document.getElementById(id);
const defaultLanguage = "zh-CN";
const preferenceKey = "frame-archive-language";
const languageButtons = [...document.querySelectorAll("[data-language]")];
const grid = byId("projects");
const filters = byId("filters");

let language = preferredLanguage();
let activeCategory = null;

function preferredLanguage() {
  const queryLanguage = new URL(location.href).searchParams.get("lang");
  if (Object.hasOwn(siteText, queryLanguage)) return queryLanguage;
  try {
    const saved = localStorage.getItem(preferenceKey);
    if (Object.hasOwn(siteText, saved)) return saved;
  } catch {
    // Local file previews may not have access to browser storage.
  }
  return defaultLanguage;
}

function localized(value, locale = language) {
  if (typeof value === "string") return value;
  return value?.[locale] || value?.[defaultLanguage] || value?.en || value?.ja || "";
}

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function renderProfile() {
  const name = localized(profile.name);
  const role = localized(profile.role);
  document.title = name + " — " + siteText[language].website;
  byId("profile-name").textContent = name;
  byId("profile-role").textContent = role;
  byId("profile-role").hidden = !role;
  byId("profile-bio").textContent = localized(profile.bio);

  const email = byId("email");
  if (profile.email) {
    email.href = "mailto:" + profile.email;
    email.textContent = profile.email;
    email.hidden = false;
  }

  const socials = byId("socials");
  socials.replaceChildren();
  profile.socials.forEach(({ label, url }) => {
    const item = element("li");
    const link = element("a", "", localized(label));
    link.href = url;
    item.append(link);
    socials.append(item);
  });
  byId("contact-note").hidden = Boolean(profile.email || profile.socials.length);
}

function renderProject(project, copy) {
  const title = localized(project.title);
  const contribution = localized(project.contribution);
  const article = element("article", "project-card");
  if (project.featured) article.classList.add("project-featured");
  if (project.image) {
    const image = element("img", "project-image");
    image.alt = localized(project.alt);
    image.loading = "lazy";
    image.src = project.image;
    article.append(image);
  }

  const body = element("div", "project-body");
  const meta = element("div", "project-meta");
  meta.append(element("span", "category", localized(project.category)));
  if (project.sample) meta.append(element("span", "sample", copy.sample));
  body.append(meta, element("h3", "project-title", title));
  body.append(element("p", "project-summary", localized(project.description)));
  if (contribution) {
    body.append(element("p", "project-role", copy.contribution + " · " + contribution));
  }

  if (project.technologies?.length) {
    const tags = element("ul", "technologies");
    tags.setAttribute("aria-label", copy.technologies);
    project.technologies.forEach((technology) => tags.append(element("li", "", localized(technology))));
    body.append(tags);
  }

  const actions = element("div", "project-actions");
  Object.entries(copy.links).forEach(([key, label]) => {
    const url = project.links?.[key];
    if (url) {
      const link = element("a", "project-link", label);
      link.href = url;
      link.setAttribute("aria-label", title + " · " + label);
      actions.append(link);
    } else if (project.sample && Object.hasOwn(project.links ?? {}, key)) {
      actions.append(element("span", "placeholder-link", copy.pendingLink(label)));
    }
  });
  if (actions.childElementCount) body.append(actions);
  article.append(body);
  return article;
}

function renderProjects(copy) {
  grid.replaceChildren();
  filters.replaceChildren();
  const categories = new Map();
  const cards = projects.map((project) => {
    const article = renderProject(project, copy);
    const category = localized(project.category, defaultLanguage);
    if (category) categories.set(category, localized(project.category));
    grid.append(article);
    return { article, category };
  });

  if (!cards.length) grid.append(element("p", "muted", copy.noProjects));
  filters.hidden = categories.size < 2;

  function applyFilter() {
    let count = 0;
    cards.forEach((card) => {
      card.article.hidden = activeCategory !== null && card.category !== activeCategory;
      if (!card.article.hidden) count++;
    });
    byId("work-status").textContent = copy.count(count);
  }

  if (!filters.hidden) {
    [[null, copy.all], ...categories].forEach(([category, label]) => {
      const button = element("button", "", label);
      button.type = "button";
      button.setAttribute("aria-pressed", String(category === activeCategory));
      button.addEventListener("click", () => {
        filters.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
        button.setAttribute("aria-pressed", "true");
        activeCategory = category;
        applyFilter();
      });
      filters.append(button);
    });
  }
  applyFilter();
}

const recentRole = [...experience]
  .sort((a, b) => (b.start ?? "").localeCompare(a.start ?? ""))
  .find((entry) => entry.role);
const highestEducation = education.find((entry) => entry.highest && entry.degree)
  ?? education.find((entry) => entry.degree);

function renderAbout() {
  const facts = {
    "about-degree": [highestEducation?.school, highestEducation?.degree],
    "about-role": [recentRole?.organization, recentRole?.role],
  };
  for (const [id, fields] of Object.entries(facts)) {
    const value = fields.map((field) => localized(field)).filter(Boolean).join(" · ");
    const fact = byId(id);
    fact.textContent = value;
    fact.parentElement.hidden = !value;
  }
}

function renderLanguage() {
  const copy = siteText[language];
  document.documentElement.lang = language;
  document.querySelector('meta[name="description"]').content = copy.description;
  document.querySelectorAll("[data-text]").forEach((node) => {
    node.textContent = copy[node.dataset.text];
  });
  document.querySelectorAll("[data-label]").forEach((node) => {
    node.setAttribute("aria-label", copy[node.dataset.label]);
  });
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
  renderProfile();
  renderProjects(copy);
  renderAbout();
}

document.querySelectorAll("[data-brand]").forEach((node) => {
  node.textContent = brand;
});
byId("hero-image").src = hero.image;
languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.language === language) return;
    language = button.dataset.language;
    try {
      localStorage.setItem(preferenceKey, language);
    } catch {
      // Switching still works if storage is disabled.
    }
    if (location.protocol === "http:" || location.protocol === "https:") {
      const url = new URL(location.href);
      url.searchParams.set("lang", language);
      history.replaceState(null, "", url);
    }
    renderLanguage();
  });
});
renderLanguage();

const heroSection = document.querySelector(".hero");
if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  heroSection.addEventListener("pointermove", (event) => {
    const bounds = heroSection.getBoundingClientRect();
    heroSection.style.setProperty("--move-x", ((event.clientX - bounds.left) / bounds.width - .5) * 16 + "px");
    heroSection.style.setProperty("--move-y", ((event.clientY - bounds.top) / bounds.height - .5) * 12 + "px");
  });
  heroSection.addEventListener("pointerleave", () => {
    heroSection.style.removeProperty("--move-x");
    heroSection.style.removeProperty("--move-y");
  });
}
