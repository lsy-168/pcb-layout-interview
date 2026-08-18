(function () {
  "use strict";

  const sidebar = document.getElementById("sidebar");
  const navList = document.getElementById("nav-list");
  const content = document.getElementById("content");
  const searchInput = document.getElementById("search");
  const totalCount = document.getElementById("total-count");
  const categoryCount = document.getElementById("category-count");
  const menuToggle = document.getElementById("menu-toggle");
  const noResults = document.getElementById("no-results");

  let activeCategory = "all";
  let openCards = new Set();

  function init() {
    totalCount.textContent = `${QUESTIONS.length} 道题`;
    categoryCount.textContent = `${CATEGORIES.length} 个分类`;
    buildNav();
    renderQuestions();
    bindEvents();
  }

  function buildNav() {
    const allItem = document.createElement("a");
    allItem.href = "#all";
    allItem.className = "nav-category active";
    allItem.dataset.category = "all";
    allItem.innerHTML = `全部题目 <span class="nav-count">${QUESTIONS.length}</span>`;
    navList.appendChild(allItem);

    CATEGORIES.forEach((cat) => {
      if (cat.count === 0) return;
      const a = document.createElement("a");
      a.href = `#${cat.id}`;
      a.className = "nav-category";
      a.dataset.category = cat.id;
      a.innerHTML = `${cat.name} <span class="nav-count">${cat.count}</span>`;
      navList.appendChild(a);
    });
  }

  function getFilteredQuestions() {
    const term = searchInput.value.trim().toLowerCase();
    return QUESTIONS.filter((q) => {
      const matchCategory = activeCategory === "all" || q.category === activeCategory;
      if (!matchCategory) return false;
      if (!term) return true;
      const catName = CATEGORIES.find((c) => c.id === q.category)?.name || "";
      const text = `${q.question} ${q.answer} ${q.keyPoint} ${catName}`.toLowerCase();
      return text.includes(term);
    });
  }

  function renderQuestions() {
    const filtered = getFilteredQuestions();
    content.innerHTML = "";

    if (filtered.length === 0) {
      noResults.classList.remove("hidden");
      return;
    }
    noResults.classList.add("hidden");

    const grouped = {};
    filtered.forEach((q) => {
      if (!grouped[q.category]) grouped[q.category] = [];
      grouped[q.category].push(q);
    });

    const order =
      activeCategory === "all"
        ? CATEGORIES.map((c) => c.id)
        : [activeCategory];

    order.forEach((catId) => {
      const items = grouped[catId];
      if (!items || items.length === 0) return;

      const cat = CATEGORIES.find((c) => c.id === catId);
      const section = document.createElement("section");
      section.className = "category-section";
      section.id = `section-${catId}`;

      const header = document.createElement("div");
      header.className = "category-header";
      header.innerHTML = `<h2>${cat.name}</h2><span class="category-badge">${items.length} 题</span>`;
      section.appendChild(header);

      items.forEach((q, idx) => {
        section.appendChild(createCard(q, idx + 1));
      });

      content.appendChild(section);
    });
  }

  function createCard(q, num) {
    const card = document.createElement("div");
    card.className = "question-card";
    card.dataset.id = q.id;

    const isOpen = openCards.has(q.id) || searchInput.value.trim() !== "";
    if (isOpen) card.classList.add("open");

    card.innerHTML = `
      <div class="q-header" role="button" aria-expanded="${isOpen}">
        <span class="q-number">${q.id}</span>
        <span class="q-title">${escapeHtml(q.question)}</span>
        <span class="q-toggle">▼</span>
      </div>
      <div class="q-body">
        <div class="answer-label">参考答案</div>
        <div class="answer-content">${q.answer}</div>
        <div class="key-point">${escapeHtml(q.keyPoint)}</div>
      </div>
    `;

    card.querySelector(".q-header").addEventListener("click", () => {
      card.classList.toggle("open");
      if (card.classList.contains("open")) {
        openCards.add(q.id);
      } else {
        openCards.delete(q.id);
      }
    });

    return card;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function setActiveCategory(cat) {
    activeCategory = cat;
    document.querySelectorAll(".nav-category").forEach((el) => {
      el.classList.toggle("active", el.dataset.category === cat);
    });
    renderQuestions();
    if (sidebar.classList.contains("open")) {
      sidebar.classList.remove("open");
    }
  }

  function bindEvents() {
    navList.addEventListener("click", (e) => {
      const link = e.target.closest(".nav-category");
      if (!link) return;
      e.preventDefault();
      setActiveCategory(link.dataset.category);
    });

    searchInput.addEventListener("input", () => {
      renderQuestions();
    });

    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });

    document.addEventListener("click", (e) => {
      if (
        sidebar.classList.contains("open") &&
        !sidebar.contains(e.target) &&
        e.target !== menuToggle
      ) {
        sidebar.classList.remove("open");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
