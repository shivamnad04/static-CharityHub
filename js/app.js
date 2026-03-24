// Load causes from JSON and localStorage
async function loadAndDisplayCauses() {
  try {
    let allCauses = [];

    // Load from cause.json
    try {
      const response = await fetch("/data/cause.json");
      if (response.ok) {
        const jsonCauses = await response.json();
        allCauses = allCauses.concat(jsonCauses);
      }
    } catch (error) {
      console.log("Could not load cause.json:", error);
    }

    // Load from localStorage (user-created causes)
    const customCauses = JSON.parse(localStorage.getItem("customCauses")) || [];
    allCauses = allCauses.concat(customCauses);

    // Display only top 3 causes in preview grid on landing page
    displayCausePreview(allCauses.slice(0, 3));
  } catch (error) {
    console.error("Error loading causes:", error);
  }
}

// Display top 3 causes as preview on landing page
function displayCausePreview(causes) {
  const previewGrid = document.getElementById("previewGrid");
  if (!previewGrid) return; // Exit if not on landing page

  previewGrid.innerHTML = "";

  if (causes.length === 0) {
    previewGrid.innerHTML =
      '<p style="grid-column: 1/-1; text-align: center; color: #999; padding: 2rem;">No causes available yet. Be the first to create one!</p>';
    return;
  }

  causes.forEach((cause, index) => {
    const progressPercentage = Math.min(
      (cause.raisedAmount / cause.goalAmount) * 100,
      100,
    );

    const causeCard = document.createElement("div");
    causeCard.className = "cause-card";
    causeCard.innerHTML = `
      <div class="cause-image">${cause.categoryEmoji}</div>
      <div class="cause-content">
        <h3>${cause.causeName}</h3>
        <p>${cause.description}</p>
        <div class="cause-meta">
          <span>Goal: $${cause.goalAmount.toLocaleString()}</span>
          <span>Raised: $${cause.raisedAmount.toLocaleString()}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${progressPercentage}%"></div>
        </div>
        <p style="font-size: 0.9rem; color: #667eea; margin-bottom: 1rem">
          <strong>Hosted by:</strong> ${cause.organizationName}
        </p>
        <button class="donate-btn" data-cause-index="${index}">Donate Now</button>
      </div>
    `;

    previewGrid.appendChild(causeCard);

    // Add event listener to donate button
    const donateBtn = causeCard.querySelector(".donate-btn");
    donateBtn.addEventListener("click", () => {
      openDonationPage(cause);
    });
  });
}

// Open donation page in new tab
function openDonationPage(cause) {
  // Store cause data in sessionStorage for retrieval on the next page
  sessionStorage.setItem("selectedCause", JSON.stringify(cause));

  // Open donation page in new tab
  window.open("/donation.html", "_blank");
}

// Load and display causes when page loads
document.addEventListener("DOMContentLoaded", loadAndDisplayCauses);
