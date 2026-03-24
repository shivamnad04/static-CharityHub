// Form state
let currentStep = 1;
let verificationStatus = {
  document: false,
  identity: false,
  email: false,
  terms: false,
};

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  setupCharacterCounters();
  setupEmojiSelector();
  setupFormValidation();
  setupCheckboxes();
});

// Character Counters
function setupCharacterCounters() {
  const causeName = document.getElementById("causeName");
  const description = document.getElementById("description");

  causeName.addEventListener("input", () => {
    document.getElementById("causeNameCount").textContent =
      causeName.value.length;
  });

  description.addEventListener("input", () => {
    document.getElementById("descriptionCount").textContent =
      description.value.length;
  });
}

// Emoji Selector
function setupEmojiSelector() {
  const emojiButtons = document.querySelectorAll(".emoji-btn");
  const emojiInput = document.getElementById("categoryEmoji");
  const categoryInput = document.getElementById("category");

  emojiButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      emojiButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      emojiInput.value = btn.dataset.emoji;
      categoryInput.value = btn.dataset.category;
    });
  });
}

// Form Validation
function setupFormValidation() {
  const form = document.getElementById("raiseFundsForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
  });
}

// Checkbox Handling
function setupCheckboxes() {
  const agreeTerms = document.getElementById("agreeTerms");
  const agreeData = document.getElementById("agreeData");

  agreeTerms.addEventListener("change", updateTermsStatus);
  agreeData.addEventListener("change", updateTermsStatus);
}

// Update Terms Status
function updateTermsStatus() {
  const agreeTerms = document.getElementById("agreeTerms").checked;
  const agreeData = document.getElementById("agreeData").checked;

  if (agreeTerms && agreeData) {
    verificationStatus.terms = true;
    document.getElementById("termsStatus").textContent = "Agreed";
    document.getElementById("termsStatus").classList.add("verified");
    document.getElementById("termsStatus").classList.remove("verified");
  } else {
    verificationStatus.terms = false;
    document.getElementById("termsStatus").textContent = "Not agreed";
    document.getElementById("termsStatus").classList.remove("verified");
  }
  updateSubmitButton();
}

// Step Navigation
function nextStep(current) {
  if (validateStep(current)) {
    currentStep = current + 1;
    showStep(currentStep);
  }
}

function prevStep(current) {
  currentStep = current - 1;
  showStep(currentStep);
}

// Show Step
function showStep(step) {
  document.querySelectorAll(".form-step").forEach((el) => {
    el.classList.remove("active");
  });

  document.querySelectorAll(".progress-step").forEach((el) => {
    el.classList.remove("active", "completed");
  });

  document.getElementById("formStep" + step).classList.add("active");
  document.getElementById("step" + step).classList.add("active");

  // Mark previous steps as completed
  for (let i = 1; i < step; i++) {
    document.getElementById("step" + i).classList.add("completed");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Validate Step
function validateStep(step) {
  const form = document.getElementById("raiseFundsForm");

  if (step === 1) {
    const causeName = document.getElementById("causeName").value.trim();
    const description = document.getElementById("description").value.trim();
    const emoji = document.getElementById("categoryEmoji").value.trim();
    const orgName = document.getElementById("organizationName").value.trim();

    if (!causeName || !description || !emoji || !orgName) {
      alert("Please fill all required fields in Step 1");
      return false;
    }

    if (causeName.length < 5) {
      alert("Cause name must be at least 5 characters");
      return false;
    }

    if (description.length < 20) {
      alert("Description must be at least 20 characters");
      return false;
    }

    return true;
  }

  if (step === 2) {
    const goalAmount = parseFloat(document.getElementById("goalAmount").value);
    const email = document.getElementById("contactEmail").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const deadline = document.getElementById("deadline").value;

    if (isNaN(goalAmount) || goalAmount < 100) {
      alert("Goal amount must be at least $100");
      return false;
    }

    if (!email || !email.includes("@")) {
      alert("Please enter a valid email address");
      return false;
    }

    if (!phone) {
      alert("Please enter a phone number");
      return false;
    }

    if (!deadline) {
      alert("Please set a campaign deadline");
      return false;
    }

    const selectedDate = new Date(deadline);
    const today = new Date();
    if (selectedDate <= today) {
      alert("Deadline must be in the future");
      return false;
    }

    return true;
  }

  if (step === 3) {
    const agreeTerms = document.getElementById("agreeTerms").checked;
    const agreeData = document.getElementById("agreeData").checked;

    if (!agreeTerms || !agreeData) {
      alert("Please agree to all terms and conditions");
      return false;
    }

    if (
      !verificationStatus.document ||
      !verificationStatus.identity ||
      !verificationStatus.email
    ) {
      alert("Please complete all verifications before submitting");
      return false;
    }

    return true;
  }

  return true;
}

// Document Verification
function verifyDocument() {
  const docInput = document.getElementById("orgDocument");

  if (!docInput.files.length) {
    alert("Please select a document file");
    return;
  }

  // Simulate verification
  showVerificationProcess("docIcon", "docStatus", () => {
    verificationStatus.document = true;
    document.querySelector('[id="docStatus"]').textContent = "Verified";
    document.querySelector('[id="docStatus"]').classList.add("verified");
    const item = document
      .querySelector('[id="docStatus"]')
      .closest(".verification-item");
    item.classList.add("verified");
    updateSubmitButton();
    updateStatusBar();
  });
}

// Identity Verification
function verifyIdentity() {
  const idInput = document.getElementById("identityProof");

  if (!idInput.files.length) {
    alert("Please select an identity document");
    return;
  }

  // Simulate verification
  showVerificationProcess("idIcon", "idStatus", () => {
    verificationStatus.identity = true;
    document.getElementById("idStatus").textContent = "Verified";
    document.getElementById("idStatus").classList.add("verified");
    const item = document
      .getElementById("idStatus")
      .closest(".verification-item");
    item.classList.add("verified");
    updateSubmitButton();
    updateStatusBar();
  });
}

// Send Verification Code
function sendVerificationCode() {
  const email = document.getElementById("contactEmail").value;

  if (!email) {
    alert("Please enter your email in Step 2 first");
    return;
  }

  // Simulate email sent
  showVerificationProcess("emailIcon", "emailStatus", () => {
    verificationStatus.email = true;
    document.getElementById("emailStatus").textContent = "Verified";
    document.getElementById("emailStatus").classList.add("verified");
    const item = document
      .getElementById("emailStatus")
      .closest(".verification-item");
    item.classList.add("verified");
    updateSubmitButton();
    updateStatusBar();
  });
}

// Show Verification Process Animation
function showVerificationProcess(iconId, statusId, callback) {
  const icon = document.getElementById(iconId);
  const status = document.getElementById(statusId);

  // Start animation
  icon.textContent = "⏳";
  status.textContent = "Verifying...";
  status.classList.add("pending");
  status.classList.remove("verified");

  // Simulate process (1.5 seconds)
  setTimeout(() => {
    icon.textContent = "✓";
    callback();
  }, 1500);
}

// Update Submit Button
function updateSubmitButton() {
  const submitBtn = document.getElementById("submitBtn");
  const allVerified =
    verificationStatus.document &&
    verificationStatus.identity &&
    verificationStatus.email &&
    verificationStatus.terms;

  submitBtn.disabled = !allVerified;
}

// Update Status Bar
function updateStatusBar() {
  const verifiedCount = Object.values(verificationStatus).filter(
    (v) => v,
  ).length;
  const totalCount = Object.keys(verificationStatus).length;
  const percentage = (verifiedCount / totalCount) * 100;

  document.getElementById("statusProgress").style.width = percentage + "%";
  document.getElementById("statusText").textContent =
    `${verifiedCount}/${totalCount} items verified`;
}

// Submit Form
function submitForm() {
  if (!validateStep(3)) {
    return;
  }

  // Collect form data
  const formData = {
    causeName: document.getElementById("causeName").value,
    description: document.getElementById("description").value,
    organizationName: document.getElementById("organizationName").value,
    category: document.getElementById("category").value,
    categoryEmoji: document.getElementById("categoryEmoji").value,
    goalAmount: parseFloat(document.getElementById("goalAmount").value),
    raisedAmount:
      parseFloat(document.getElementById("raisedAmount").value) || 0,
    contactEmail: document.getElementById("contactEmail").value,
    contactPhone: document.getElementById("contactPhone").value,
    deadline: document.getElementById("deadline").value,
    createdDate: new Date().toISOString(),
    campaignId: "CAMP-" + Date.now(),
  };

  // Save to localStorage (persistent client-side storage)
  let savedCauses = JSON.parse(localStorage.getItem("customCauses")) || [];
  savedCauses.push(formData);
  localStorage.setItem("customCauses", JSON.stringify(savedCauses));

  // Attempt to sync with backend/JSON file (for real applications)
  syncCauseToBackend(formData);

  // Show success page
  showSuccessPage(formData);
}

// Sync cause to backend (if backend is available)
function syncCauseToBackend(formData) {
  // In a real application, this would send data to a backend API
  // to persist to the cause.json file or database
  fetch("/api/causes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  }).catch((error) => {
    // Backend not available, data is still saved in localStorage
    console.log("Backend sync not available, using localStorage only");
  });
}

// Show Success Page
function showSuccessPage(formData) {
  // Populate success details
  document.getElementById("successCauseName").textContent =
    formData.categoryEmoji + " " + formData.causeName;
  document.getElementById("successOrganization").textContent =
    formData.organizationName;
  document.getElementById("successGoal").textContent =
    "$" + formData.goalAmount.toLocaleString();
  document.getElementById("successCampaignId").textContent =
    formData.campaignId;

  // Move to step 4
  currentStep = 4;
  showStep(4);
}
