import { addCopyButtons } from "./prompt-copy.js";
import { domainLabels, domainClasses, levelLabels } from "../utils/labels.ts";

const initialized = new WeakSet();

const technicalLabels = {
  technical: "Tekniske skills",
  "non-technical": "Ikke-tekniske skills",
};

const purposeLabels = {
  create: "Lage og sette opp",
  review: "Gjennomgå og kvalitetssikre",
  plan: "Planlegge og forstå",
  learn: "Lære og forbedre arbeidsform",
};

function parseArray(value, context) {
  try {
    const parsed = JSON.parse(value || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn(`Could not parse ${context}`, error);
    return [];
  }
}

 export function initSkillBrowser(root) {
   if (initialized.has(root)) return;

  const config = JSON.parse(root.dataset.config || "{}");

  const {
    domains = [],
    levels = [],
    technicalOptions = [],
    purposes = [],
    workAreas = [],
    workAreaLabels = {},
    tags = [],
    tagCounts = {},
    hidden = [],
  } = config;

   function get(id) {
     const element = root.querySelector(`#${id}`);
 
     if (!element) {
       throw new Error(`Skill browser: missing #${id}`);
     }
 
     return element;
   }

  const searchInput = get("search");
  const grid = get("grid");
  const resultCount = get("result-count");
  const resetButton = get("reset-filters");
  const noResults = get("no-results");

  const overlay = get("modal-overlay");
  const modalTitle = get("modal-title");
  const modalBadges = get("modal-badges");
  const modalBody = get("modal-body");
  const modalClose = get("modal-close");

  const state = {
    search: "",
    domain: "ALL",
    level: "ALL",
    technical: "ALL",
    purpose: "ALL",
    tags: new Set(),
    workAreas: new Set(),
  };

  // Parse metadata once, rather than on every filter change.
  const cards = Array.from(
    root.querySelectorAll(".usecase-card"),
    (element) => ({
      element,
      slug: element.dataset.slug,
      search: (element.dataset.search || "").toLowerCase(),
      domain: element.dataset.domain,
      level: element.dataset.level,
      technical: element.dataset.technical,
      purpose: element.dataset.purpose,
      source: element.dataset.source,
      tags: parseArray(element.dataset.tags, "skill tags"),
      workAreas: parseArray(
        element.dataset.workarea,
        "work areas"
      ),
    })
  );

  const cardsBySlug = new Map(
    cards.map((card) => [card.slug, card])
  );

  function matches(card) {
    const textMatches =
      !state.search || card.search.includes(state.search);

    const categoriesMatch = [
      "domain",
      "level",
      "technical",
      "purpose",
    ].every(
      (group) =>
        state[group] === "ALL" ||
        card[group] === state[group]
    );

    const tagsMatch =
      state.tags.size === 0 ||
      [...state.tags].some((tag) => card.tags.includes(tag));

    const workAreasMatch =
      state.workAreas.size === 0 ||
      [...state.workAreas].some((area) =>
        card.workAreas.includes(area)
      );

    return (
      textMatches &&
      categoriesMatch &&
      tagsMatch &&
      workAreasMatch
    );
  }

  function render() {
    let visible = 0;

    cards.forEach((card) => {
      const show = matches(card);
      card.element.style.display = show ? "" : "none";
      if (show) visible++;
    });

    resultCount.textContent =
      `Viser ${visible} av ${cards.length} skills`;

    const active =
      Boolean(state.search) ||
      ["domain", "level", "technical", "purpose"].some(
        (group) => state[group] !== "ALL"
      ) ||
      state.tags.size > 0 ||
      state.workAreas.size > 0;

    resetButton.hidden = !active;
    noResults.style.display = visible === 0 ? "" : "none";
  }

   function buildFilters(containerId, values, group) {
     const container = root.querySelector(`#${containerId}`);
     if (!container) return;
      const labelElement = container.querySelector('.filter-group__label, .filter-card__label, .filter-row__label');
     container.innerHTML = '';
     if (labelElement) {
       container.appendChild(labelElement);
     }
 
     function addChip(value, labelText) {
      const button = document.createElement("button");

      button.type = "button";
      button.className =
        "chip" + (value === "ALL" ? " is-active" : "");
      button.dataset.group = group;
      button.dataset.value = value;
       button.textContent = labelText;
      button.setAttribute(
        "aria-pressed",
        String(value === "ALL")
      );

      container.appendChild(button);
    }

    addChip("ALL", "Alle");

    values.forEach((item) => {
      addChip(
        typeof item === "string" ? item : item.value,
        typeof item === "string" ? item : item.label
      );
    });

    container.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;

      const chip = event.target.closest(".chip");
      if (!chip || !container.contains(chip)) return;

      const value = chip.dataset.value;
      state[group] = state[group] === value ? "ALL" : value;

      updateChips();
      render();
    });
  }

  function updateChips() {
    root.querySelectorAll(".chip[data-group]").forEach((chip) => {
      const active =
        state[chip.dataset.group] === chip.dataset.value;

      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
  }

  buildFilters("filter-domain", domains, "domain");

  buildFilters(
    "filter-level",
    levels.map((value) => ({
      value,
      label: levelLabels[value] || value,
    })),
    "level"
  );

  buildFilters(
    "filter-technical",
    technicalOptions.map((value) => ({
      value,
      label: technicalLabels[value] || value,
    })),
    "technical"
  );

  buildFilters(
    "filter-purpose",
    purposes.map((value) => ({
      value,
      label: purposeLabels[value] || value,
    })),
    "purpose"
  );

  // A single implementation for both multi-select dropdowns.
  function createDropdown({
    prefix,
    values,
    selected,
    labelFor,
    counts,
    title,
    emptyMessage,
  }) {
    if (!root.querySelector(`#${prefix}-list`)) return null;
    const list = get(`${prefix}-list`);
    const trigger = get(`${prefix}-trigger`);
    const panel = get(`${prefix}-panel`);
    const search = get(`${prefix}-search`);
    const pills = get(`${prefix}-pills`);

    function close() {
      panel.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    }

    function renderList() {
      list.replaceChildren();

      const query = search.value.trim().toLowerCase();
      let count = 0;

      values.forEach((value) => {
        const label = labelFor(value);
        if (!label.toLowerCase().includes(query)) return;

        count++;

        const row = document.createElement("label");
        row.className = "tag-dropdown__item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = selected.has(value);

        const text = document.createElement("span");
        text.textContent = label;

        const number = document.createElement("small");
        number.textContent = `(${counts[value] || 0})`;

        checkbox.addEventListener("change", () => {
          if (checkbox.checked) {
            selected.add(value);
          } else {
            selected.delete(value);
          }

          renderPills();
          render();
        });

        row.append(checkbox, text, number);
        list.appendChild(row);
      });

      if (count === 0) {
        const message = document.createElement("div");
        message.className = "filter-empty";
        message.textContent = emptyMessage;
        list.appendChild(message);
      }
    }

    function renderPills() {
      pills.replaceChildren();

      selected.forEach((value) => {
        const pill = document.createElement("span");
        pill.className = "tag-pill";
        pill.append(document.createTextNode(labelFor(value)));

        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "×";
        remove.setAttribute(
          "aria-label",
          `Fjern ${labelFor(value)}`
        );

        remove.addEventListener("click", () => {
          selected.delete(value);
          refresh();
          render();
        });

        pill.appendChild(remove);
        pills.appendChild(pill);
      });

      trigger.textContent = selected.size
        ? `${title} (${selected.size}) ▼`
        : `${title} ▼`;
    }

    function refresh() {
      renderList();
      renderPills();
    }

    trigger.addEventListener("click", () => {
      const open = !panel.classList.contains("is-open");
      panel.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));

      if (open) {
        search.value = "";
        renderList();
        search.focus();
      }
    });

    search.addEventListener("input", renderList);

    // Root-level listeners avoid lingering document listeners
    // when Astro replaces this page.
    root.addEventListener("click", (event) => {
      if (
        !panel.contains(event.target) &&
        !trigger.contains(event.target)
      ) {
        close();
      }
    });

    root.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        panel.classList.contains("is-open")
      ) {
        close();
        trigger.focus();
        event.stopPropagation();
      }
    });

    close();
    refresh();

    return { refresh, close };
  }

  const workAreaCounts = Object.fromEntries(
    workAreas.map((area) => [
      area,
      cards.filter((card) => card.workAreas.includes(area)).length,
    ])
  );

  const tagDropdown = createDropdown({
    prefix: "tag",
    values: tags,
    selected: state.tags,
    labelFor: (tag) => tag,
    counts: tagCounts,
    title: "Tags",
    emptyMessage: "Ingen tags matcher",
  });

  const workAreaDropdown = createDropdown({
    prefix: "workarea",
    values: workAreas,
    selected: state.workAreas,
    labelFor: (area) => workAreaLabels[area] || area,
    counts: workAreaCounts,
    title: "Arbeidsområder",
    emptyMessage: "Ingen arbeidsområder matcher",
  });

  const advancedToggle = root.querySelector("#toggle-advanced");
  const advancedPanel = root.querySelector("#toolbar-advanced");

  if (advancedToggle && advancedPanel) {
        advancedToggle.addEventListener("click", () => {
      const open = advancedPanel.classList.toggle("is-open");

      const textSpan = advancedToggle.querySelector(".btn-toggle-filters__text");
      if (textSpan) {
        textSpan.textContent = open ? "Færre filtre" : "Flere filtre";
      }
      advancedToggle.setAttribute("aria-expanded", String(open));
    });
  }

  let lastFocused = null;
  let previousOverflow = "";
  let modalOpen = false;

  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "modal-title");

  function addBadge(text, className) {
    const badge = document.createElement("span");
    badge.className = `badge ${className}`;
    badge.textContent = text;
    modalBadges.appendChild(badge);
  }

  function openModal(slug, type) {
    const template = root.querySelector(
      `#${CSS.escape(`${type}-modal-${slug}`)}`
    );

    if (!(template instanceof HTMLTemplateElement)) return;

    const card = cardsBySlug.get(slug);
    const title =
      card?.element.querySelector("h3")?.textContent || "";

    modalTitle.textContent =
      type === "guide"
        ? title
          ? `Oppsett: ${title}`
          : "Oppsettveiledning"
        : title;

    modalBadges.replaceChildren();

    if (type === "guide") {
      addBadge("🔧 Oppsettveiledning", "badge--setup");
    } else if (card) {
      if (!hidden.includes("domain")) {
        addBadge(
          domainLabels[card.domain] || card.domain || "",
          domainClasses[card.domain] || "badge--neutral"
        );
      }

      const levelClass = Object.hasOwn(levelLabels, card.level)
        ? `badge--level-${card.level}`
        : "badge--neutral";

      if (!hidden.includes("level")) {
        addBadge(
          levelLabels[card.level] || card.level || "",
          levelClass
        );
      }

      if (card.source === "nav") {
        addBadge("NAV-opprinnelse", "badge--source-nav");
      }

      if (card.source === "uio") {
        addBadge("UiO", "badge--source-uio");
      }

      if (!hidden.includes("workarea")) {
        card.workAreas.forEach((area) => {
          addBadge(workAreaLabels[area] || area, "badge--wa");
        });
      }
    }

    modalBody.replaceChildren(template.content.cloneNode(true));
    addCopyButtons(modalBody);

    if (!modalOpen) {
      lastFocused = document.activeElement;
      previousOverflow = document.body.style.overflow;
    }

    modalOpen = true;
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    if (!modalOpen) return;

    modalOpen = false;
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = previousOverflow;

    if (lastFocused instanceof HTMLElement && lastFocused.isConnected) {
      lastFocused.focus();
    }
  }

  searchInput.addEventListener("input", () => {
    state.search = searchInput.value.trim().toLowerCase();
    render();
  });

  grid.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const button = event.target.closest("[data-action]");
    if (!button || !grid.contains(button)) return;

    if (button.dataset.action === "open-skill") {
      openModal(button.dataset.slug, "skill");
    }

    if (button.dataset.action === "open-guide") {
      openModal(button.dataset.slug, "guide");
    }
  });

  modalClose.addEventListener("click", closeModal);
  get("modal-close-2").addEventListener("click", closeModal);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal();
  });

  root.addEventListener("keydown", (event) => {
    if (!modalOpen) return;

    if (event.key === "Escape") {
      closeModal();
      return;
    }

    if (event.key !== "Tab") return;

    const focusable = Array.from(
      overlay.querySelectorAll(
        'a[href], button, input, select, textarea, ' +
        '[tabindex]:not([tabindex="-1"])'
      )
    ).filter(
      (element) =>
        !element.matches(":disabled") &&
        element.tabIndex >= 0 &&
        element.getClientRects().length > 0
    );

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  resetButton.addEventListener("click", () => {
    state.search = "";
    state.domain = "ALL";
    state.level = "ALL";
    state.technical = "ALL";
    state.purpose = "ALL";
    state.tags.clear();
    state.workAreas.clear();

    searchInput.value = "";
    const tagSearch = root.querySelector("#tag-search");
    const workAreaSearch = root.querySelector("#workarea-search");
    if (tagSearch) tagSearch.value = "";
    if (workAreaSearch) workAreaSearch.value = "";

    updateChips();
    tagDropdown?.refresh();
    workAreaDropdown?.refresh();
    tagDropdown?.close();
    workAreaDropdown?.close();
    render();
  });

  // Restore scroll before ClientRouter replaces the page.
  document.addEventListener("astro:before-swap", closeModal, {
    once: true,
  });

  initialized.add(root);
  render();
}
