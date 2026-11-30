(() => {
  const solutions = Array.isArray(window.PRACTICE_SOLUTIONS)
    ? window.PRACTICE_SOLUTIONS
    : [];
  const pageSize = 10;
  const collections = [...new Set(solutions.map((solution) => solution.collection))];
  const state = {
    collection: "All",
    page: 0,
    query: "",
  };

  const elements = {
    today: document.querySelector("#today"),
    total: document.querySelector("#stat-total"),
    competitive: document.querySelector("#stat-competitive"),
    leetcode: document.querySelector("#stat-leetcode"),
    collections: document.querySelector("#stat-collections"),
    filters: document.querySelector("#filters"),
    search: document.querySelector("#solution-search"),
    list: document.querySelector("#solution-list"),
    resultCount: document.querySelector("#result-count"),
    emptyState: document.querySelector("#empty-state"),
    reset: document.querySelector("#reset-filters"),
    collectionList: document.querySelector("#collection-list"),
    pageLabel: document.querySelector("#page-label"),
    previous: document.querySelector("#previous-page"),
    next: document.querySelector("#next-page"),
  };

  const numberFormat = new Intl.NumberFormat();
  const formatCount = (count) => numberFormat.format(count);

  function renderSummary() {
    const competitiveCount = solutions.filter(
      (solution) => solution.collection === "Competitive programming",
    ).length;
    const leetcodeCount = solutions.filter(
      (solution) => solution.collection === "LeetCode",
    ).length;

    elements.total.textContent = formatCount(solutions.length);
    elements.competitive.textContent = formatCount(competitiveCount);
    elements.leetcode.textContent = formatCount(leetcodeCount);
    elements.collections.textContent = formatCount(collections.length);
    const now = new Date();
    elements.today.dateTime = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");
    elements.today.textContent = new Intl.DateTimeFormat(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
    }).format(now);
  }

  function renderFilters() {
    const labels = ["All", ...collections];
    elements.filters.replaceChildren();

    for (const label of labels) {
      const button = document.createElement("button");
      button.className = "filter-button";
      button.type = "button";
      button.textContent = label;
      button.setAttribute("aria-pressed", String(state.collection === label));
      button.addEventListener("click", () => {
        state.collection = label;
        state.page = 0;
        renderFilters();
        renderSolutions();
      });
      elements.filters.append(button);
    }
  }

  function renderCollections() {
    elements.collectionList.replaceChildren();

    for (const collection of collections) {
      const count = solutions.filter((solution) => solution.collection === collection).length;
      const percentage = solutions.length === 0 ? 0 : (count / solutions.length) * 100;
      const row = document.createElement("div");
      row.className = "collection-row";

      const heading = document.createElement("div");
      heading.className = "collection-row-heading";

      const label = document.createElement("span");
      label.textContent = collection;

      const value = document.createElement("strong");
      value.textContent = formatCount(count);

      const track = document.createElement("div");
      track.className = "collection-track";
      track.setAttribute("role", "meter");
      track.setAttribute("aria-label", `${collection} solution files`);
      track.setAttribute("aria-valuemin", "0");
      track.setAttribute("aria-valuemax", String(solutions.length));
      track.setAttribute("aria-valuenow", String(count));

      const fill = document.createElement("div");
      fill.className = "collection-fill";
      fill.style.width = `${percentage}%`;
      track.append(fill);

      const caption = document.createElement("p");
      caption.className = "collection-caption";
      caption.textContent = `${percentage.toFixed(1)}% of the indexed files`;

      heading.append(label, value);
      row.append(heading, track, caption);
      elements.collectionList.append(row);
    }
  }

  function matchingSolutions() {
    const query = state.query.trim().toLocaleLowerCase();

    return solutions.filter((solution) => {
      const matchesCollection =
        state.collection === "All" || solution.collection === state.collection;
      const matchesQuery =
        !query ||
        `${solution.title} ${solution.collection} ${solution.path}`
          .toLocaleLowerCase()
          .includes(query);

      return matchesCollection && matchesQuery;
    });
  }

  function createSolutionRow(solution) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.className = "solution-row";
    link.href = solution.href;
    link.target = "_blank";
    link.rel = "noreferrer";

    const symbol = document.createElement("span");
    symbol.className = "solution-symbol";
    symbol.setAttribute("aria-hidden", "true");
    symbol.textContent = solution.collection === "LeetCode" ? "LC" : "C++";

    const copy = document.createElement("span");
    copy.className = "solution-copy";

    const title = document.createElement("span");
    title.className = "solution-title";
    title.textContent = solution.title;

    const collection = document.createElement("span");
    collection.className = "solution-collection";
    collection.textContent = solution.collection;

    const open = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    open.setAttribute("viewBox", "0 0 24 24");
    open.setAttribute("aria-hidden", "true");
    open.classList.add("solution-open");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M14 5h5v5M19 5l-8 8M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5");
    open.append(path);

    copy.append(title, collection);
    link.append(symbol, copy, open);
    item.append(link);
    return item;
  }

  function renderSolutions() {
    const matches = matchingSolutions();
    const pageCount = Math.ceil(matches.length / pageSize);
    state.page = Math.min(state.page, Math.max(pageCount - 1, 0));
    const start = state.page * pageSize;
    const pageItems = matches.slice(start, start + pageSize);

    elements.resultCount.textContent = `${formatCount(matches.length)} ${
      matches.length === 1 ? "solution file" : "solution files"
    }`;
    elements.list.replaceChildren(...pageItems.map(createSolutionRow));
    elements.list.hidden = matches.length === 0;
    elements.emptyState.hidden = matches.length !== 0;
    elements.pageLabel.textContent =
      pageCount === 0 ? "" : `Page ${state.page + 1} of ${pageCount}`;
    elements.previous.disabled = state.page === 0;
    elements.next.disabled = state.page >= pageCount - 1;
    elements.previous.hidden = pageCount <= 1;
    elements.next.hidden = pageCount <= 1;
    elements.pageLabel.hidden = pageCount <= 1;
  }

  elements.search.addEventListener("input", (event) => {
    state.query = event.currentTarget.value;
    state.page = 0;
    renderSolutions();
  });

  elements.reset.addEventListener("click", () => {
    state.collection = "All";
    state.query = "";
    state.page = 0;
    elements.search.value = "";
    renderFilters();
    renderSolutions();
    elements.search.focus();
  });

  elements.previous.addEventListener("click", () => {
    if (state.page > 0) {
      state.page -= 1;
      renderSolutions();
    }
  });

  elements.next.addEventListener("click", () => {
    const pageCount = Math.ceil(matchingSolutions().length / pageSize);
    if (state.page < pageCount - 1) {
      state.page += 1;
      renderSolutions();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "/" &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      document.activeElement !== elements.search
    ) {
      event.preventDefault();
      elements.search.focus();
    }
  });

  renderSummary();
  renderFilters();
  renderCollections();
  renderSolutions();
})();
