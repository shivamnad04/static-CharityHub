// Global state
let allCauses = [];
let filteredCauses = [];
let activeCategories = [];
let searchQuery = "";
let sortBy = "newest";

// Initialize page on load
document.addEventListener("DOMContentLoaded", async () => {
  await loadAllCauses();
  setupCategoryChips();
  setupEventListeners();
  displayCauses(filteredCauses);
});

// Load all causes from JSON and localStorage
async function loadAllCauses() {
  try {
    let causes = [];

    // Load from cause.json
    try {
      const response = await fetch("/data/cause.json");
      if (response.ok) {
        const jsonCauses = await response.json();
        causes = causes.concat(jsonCauses);
      }
    } catch (error) {
      console.log("Could not load cause.json:", error);
    }

    // Load from localStorage (user-created causes)
    const customCauses = JSON.parse(localStorage.getItem("customCauses")) || [];
    causes = causes.concat(customCauses);

    allCauses = causes;
    filteredCauses = causes;
  } catch (error) {
    console.error("Error loading causes:", error);
  }
}

// Extract unique categories from causes
function getUniqueCategories() {
  const categories = new Set();
  allCauses.forEach((cause) => {
    if (cause.category) {
      categories.add(cause.category);
    }
  });
  return Array.from(categories).sort();
}

// Setup category filter chips
function setupCategoryChips() {
  const chipsContainer = document.getElementById("categoryChips");
  const categories = getUniqueCategories();

  chipsContainer.innerHTML = "";

  // Add "All" chip
  const allChip = document.createElement("button");
  allChip.className = "chip active";
  allChip.textContent = "All Causes";
  allChip.dataset.category = "all";
  allChip.addEventListener("click", () => filterByCategory(allChip));
  chipsContainer.appendChild(allChip);

  // Add category chips
  categories.forEach((category) => {
    const chip = document.createElement("button");
    chip.className = "chip";

    // Find emoji for this category
    const causeWithCategory = allCauses.find((c) => c.category === category);
    const emoji = causeWithCategory ? causeWithCategory.categoryEmoji : "📌";

    chip.textContent = `${emoji} ${category}`;
    chip.dataset.category = category;
    chip.addEventListener("click", () => filterByCategory(chip));
    chipsContainer.appendChild(chip);
  });
}

// Filter by category
function filterByCategory(chipElement) {
  const category = chipElement.dataset.category;

  // Remove active class from all chips
  document
    .querySelectorAll(".chip")
    .forEach((chip) => chip.classList.remove("active"));

  // Add active class to clicked chip
  chipElement.classList.add("active");

  if (category === "all") {
    activeCategories = [];
  } else {
    activeCategories = [category];
  }

  applyFilters();
}

// Setup event listeners
function setupEventListeners() {
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const sortFilter = document.getElementById("sortFilter");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");

  // Search functionality
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase();
    clearSearchBtn.style.display = searchQuery ? "block" : "none";
    applyFilters();
  });

  // Clear search
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.style.display = "none";
    applyFilters();
  });

  // Sort functionality
  sortFilter.addEventListener("change", (e) => {
    sortBy = e.target.value;
    applyFilters();
  });

  // Reset filters
  resetFiltersBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.style.display = "none";
    sortFilter.value = "newest";
    sortBy = "newest";
    activeCategories = [];
    document.querySelectorAll(".chip").forEach((chip) => {
      chip.classList.remove("active");
    });
    document.querySelector('[data-category="all"]').classList.add("active");
    applyFilters();
  });
}

// Apply all filters and search
function applyFilters() {
  let results = allCauses;

  // Apply search filter
  if (searchQuery) {
    results = results.filter(
      (cause) =>
        cause.causeName.toLowerCase().includes(searchQuery) ||
        cause.description.toLowerCase().includes(searchQuery) ||
        cause.organizationName.toLowerCase().includes(searchQuery) ||
        (cause.category && cause.category.toLowerCase().includes(searchQuery)),
    );
  }

  // Apply category filter
  if (activeCategories.length > 0) {
    results = results.filter((cause) =>
      activeCategories.includes(cause.category),
    );
  }

  // Apply sorting
  results = sortCauses(results);

  filteredCauses = results;
  displayCauses(filteredCauses);
  updateResultCount();
}

// Sort causes based on selected option
function sortCauses(causes) {
  const sorted = [...causes];

  switch (sortBy) {
    case "newest":
      sorted.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));
      break;
    case "most-funded":
      sorted.sort((a, b) => b.raisedAmount - a.raisedAmount);
      break;
    case "least-funded":
      sorted.sort((a, b) => a.raisedAmount - b.raisedAmount);
      break;
    case "closest-goal":
      sorted.sort(
        (a, b) =>
          (b.raisedAmount / b.goalAmount) * 100 -
          (a.raisedAmount / a.goalAmount) * 100,
      );
      break;
  }

  return sorted;
}

// Display causes in grid
function displayCauses(causes) {
  const causesGrid = document.getElementById("causesGrid");
  const noResults = document.getElementById("noResults");

  causesGrid.innerHTML = "";

  if (causes.length === 0) {
    noResults.style.display = "block";
    return;
  }

  noResults.style.display = "none";

  causes.forEach((cause) => {
    const progressPercentage = Math.min(
      (cause.raisedAmount / cause.goalAmount) * 100,
      100,
    );

    const causeCard = document.createElement("div");
    causeCard.className = "cause-card";
    causeCard.innerHTML = `
      <div class="cause-image">${cause.categoryEmoji || "📌"}</div>
      <div class="cause-content">
        <h3>${cause.causeName}</h3>
        <p>${cause.description}</p>
        <div class="cause-meta">
          <div class="goal-info">
            <span>Goal</span>
            <span>$${cause.goalAmount.toLocaleString()}</span>
          </div>
          <div class="raised-info">
            <span>Raised</span>
            <span>$${cause.raisedAmount.toLocaleString()}</span>
          </div>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${progressPercentage}%"></div>
        </div>
        <p class="organization"><strong>By:</strong> ${cause.organizationName}</p>
        <button class="donate-btn">Donate Now</button>
      </div>
    `;

    causesGrid.appendChild(causeCard);

    // Add event listener to donate button
    const donateBtn = causeCard.querySelector(".donate-btn");
    donateBtn.addEventListener("click", () => {
      openDonationPage(cause);
    });
  });
}

// Update result count
function updateResultCount() {
  const resultCount = document.getElementById("resultCount");
  resultCount.textContent = filteredCauses.length;
}

// Open donation page in new tab
function openDonationPage(cause) {
  // Store cause data in sessionStorage for retrieval on the next page
  sessionStorage.setItem("selectedCause", JSON.stringify(cause));

  // Open donation page in new tab
  window.open("/donation.html", "_blank");
}
