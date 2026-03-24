// Get cause data from URL parameters or sessionStorage
let causeData = null;
let allCauses = [];

document.addEventListener("DOMContentLoaded", () => {
  loadCauseData();
  setupAmountButtons();
  setupCustomAmount();
  setupPaymentMethodSelection();
  updateDonationSummary(); // Initialize summary with default amount
});

// Load cause data from URL or sessionStorage
function loadCauseData() {
  const params = new URLSearchParams(window.location.search);
  let causeIndex = params.get("cause");

  // Try to get from sessionStorage first
  let storedCause = sessionStorage.getItem("selectedCause");
  if (storedCause) {
    causeData = JSON.parse(storedCause);
    sessionStorage.removeItem("selectedCause"); // Clear after use
    displayCauseData(); // Display immediately after loading
  } else if (causeIndex !== null) {
    // Load all causes and find by index
    loadAllCauses().then(() => {
      if (parseInt(causeIndex) < allCauses.length) {
        causeData = allCauses[parseInt(causeIndex)];
        displayCauseData();
      }
    });
    return;
  }

  if (causeData) {
    displayCauseData();
  }
}

// Load all causes from JSON and localStorage
async function loadAllCauses() {
  try {
    // Load from cause.json
    const response = await fetch("/data/cause.json");
    if (response.ok) {
      allCauses = await response.json();
    }

    // Load from localStorage
    const customCauses = JSON.parse(localStorage.getItem("customCauses")) || [];
    allCauses = allCauses.concat(customCauses);
  } catch (error) {
    console.error("Error loading causes:", error);
  }
}

// Display cause data on the page
function displayCauseData() {
  if (!causeData) return;

  const progress = Math.min(
    (causeData.raisedAmount / causeData.goalAmount) * 100,
    100,
  );

  // Update sidebar
  document.getElementById("causeEmoji").textContent = causeData.categoryEmoji;
  document.getElementById("causeTitleSidebar").textContent =
    causeData.causeName;
  document.getElementById("orgNameSidebar").textContent =
    causeData.organizationName;
  document.getElementById("goalSidebar").textContent =
    "$" + causeData.goalAmount.toLocaleString();
  document.getElementById("raisedSidebar").textContent =
    "$" + causeData.raisedAmount.toLocaleString();
  document.getElementById("progressSidebar").textContent =
    Math.round(progress) + "%";
  document.getElementById("progressFillSidebar").style.width = progress + "%";
  document.getElementById("descriptionSidebar").textContent =
    causeData.description;
  document.getElementById("emailSidebar").textContent = causeData.contactEmail;

  // Format date
  const createdDate = new Date(causeData.createdDate || new Date());
  document.getElementById("dateSidebar").textContent =
    createdDate.toLocaleDateString();

  // Update confirmation fields (for later)
  document.getElementById("confirmCauseName").textContent = causeData.causeName;
}

// Amount Button Setup
function setupAmountButtons() {
  document.querySelectorAll(".amount-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      document
        .querySelectorAll(".amount-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("customAmount").value = btn.dataset.amount;
      updateDonationSummary();
    });
  });
}

// Custom Amount Handling
function setupCustomAmount() {
  document.getElementById("customAmount").addEventListener("input", () => {
    document
      .querySelectorAll(".amount-btn")
      .forEach((b) => b.classList.remove("active"));
    updateDonationSummary();
  });
}

// Update Summary
function updateDonationSummary() {
  const amount = parseFloat(document.getElementById("customAmount").value) || 0;
  const fee = Math.round(amount * 0.02 * 100) / 100;
  const total = amount + fee;

  document.getElementById("summaryAmount").textContent =
    "$" + amount.toFixed(2);
  document.getElementById("summaryFee").textContent = "$" + fee.toFixed(2);
  document.getElementById("summaryTotal").textContent = "$" + total.toFixed(2);
}

// Payment Method Selection
function setupPaymentMethodSelection() {
  document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const method = radio.value;
      document.getElementById("creditCardFields").classList.remove("active");

      if (method === "credit-card") {
        document.getElementById("creditCardFields").classList.add("active");
      }
    });
  });
}

// Format card number
document.getElementById("cardNumber")?.addEventListener("input", function (e) {
  let value = e.target.value.replace(/\s/g, "");
  let formattedValue = value.replace(/(\d{4})/g, "$1 ").trim();
  e.target.value = formattedValue.slice(0, 19);
});

// Format expiry date
document.getElementById("cardExpiry")?.addEventListener("input", function (e) {
  let value = e.target.value.replace(/\D/g, "");
  if (value.length >= 2) {
    value = value.slice(0, 2) + "/" + value.slice(2, 4);
  }
  e.target.value = value;
});

// Next Donation Step
function nextDonationStep(current) {
  if (validateDonationStep(current)) {
    showDonationStep(current + 1);
  }
}

// Previous Donation Step
function prevDonationStep(current) {
  showDonationStep(current - 1);
}

// Show Donation Step
function showDonationStep(step) {
  document.querySelectorAll(".donation-step").forEach((el) => {
    el.classList.remove("active");
  });

  document.querySelectorAll(".progress-step").forEach((el) => {
    el.classList.remove("active", "completed");
  });

  // Map step number to step name
  let stepName = "";
  if (step === 1) stepName = "stepAmount";
  else if (step === 2) stepName = "stepDetails";
  else if (step === 3) stepName = "stepPayment";
  else if (step === 4) stepName = "stepConfirmation";

  document.getElementById(stepName)?.classList.add("active");

  // Update progress
  document.querySelectorAll(".donation-step").forEach((el) => {
    if (el.classList.contains("active")) {
      // Step is now active
    }
  });

  // Mark previous steps as completed
  const stepIds = [
    "donationStep1",
    "donationStep2",
    "donationStep3",
    "donationStep4",
  ];
  for (let i = 0; i < step - 1; i++) {
    document.getElementById(stepIds[i])?.classList.add("completed");
  }
  document.getElementById(stepIds[step - 1])?.classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Validate Donation Step
function validateDonationStep(step) {
  if (step === 1) {
    const amount =
      parseFloat(document.getElementById("customAmount").value) || 0;
    if (amount <= 0) {
      alert("Please enter a valid donation amount");
      return false;
    }
    if (amount > 1000000) {
      alert("Maximum donation amount is $1,000,000");
      return false;
    }
    return true;
  }

  if (step === 2) {
    const name = document.getElementById("donorName").value.trim();
    const email = document.getElementById("donorEmail").value.trim();

    if (!name || name.length < 3) {
      alert("Please enter your full name");
      return false;
    }

    if (!email || !email.includes("@")) {
      alert("Please enter a valid email address");
      return false;
    }

    return true;
  }

  if (step === 3) {
    const method = document.querySelector(
      'input[name="paymentMethod"]:checked',
    )?.value;

    if (!method) {
      alert("Please select a payment method");
      return false;
    }

    if (method === "credit-card") {
      const cardNumber = document
        .getElementById("cardNumber")
        .value.replace(/\s/g, "");
      const expiry = document.getElementById("cardExpiry").value;
      const cvc = document.getElementById("cardCVC").value;

      if (cardNumber.length < 15) {
        alert("Please enter a valid card number");
        return false;
      }

      if (expiry.length < 5) {
        alert("Please enter a valid expiry date (MM/YY)");
        return false;
      }

      if (cvc.length < 3) {
        alert("Please enter a valid CVC");
        return false;
      }
    }

    return true;
  }

  return true;
}

// Process Donation
function processDonation(button) {
  if (!validateDonationStep(3)) {
    return;
  }

  // Simulate payment processing
  showPaymentProcessing(button);
}

// Show Payment Processing
function showPaymentProcessing(button) {
  const originalText = button.textContent;

  button.disabled = true;
  button.textContent = "Processing... 💳";

  // Simulate processing delay
  setTimeout(() => {
    // Generate transaction ID
    const transactionId =
      "TXN-" + Math.random().toString(36).substr(2, 9).toUpperCase();
    const amount =
      parseFloat(document.getElementById("customAmount").value) || 0;
    const fee = Math.round(amount * 0.02 * 100) / 100;
    const total = amount + fee;

    // Update confirmation page
    document.getElementById("confirmAmount").textContent =
      "$" + amount.toFixed(2);
    document.getElementById("confirmTotal").textContent =
      "$" + total.toFixed(2);
    document.getElementById("confirmTransactionId").textContent = transactionId;
    document.getElementById("confirmDateTime").textContent =
      new Date().toLocaleString();

    // Save donation record to localStorage
    saveDonationRecord(transactionId, amount, fee);

    // Show success page
    showDonationStep(4);

    button.disabled = false;
    button.textContent = originalText;
  }, 2000);
}

// Save Donation Record
function saveDonationRecord(transactionId, amount, fee) {
  const donation = {
    transactionId: transactionId,
    causeId: causeData.causeName,
    organizationName: causeData.organizationName,
    donorName: document.getElementById("donorName").value,
    donorEmail: document.getElementById("donorEmail").value,
    amount: amount,
    platformFee: fee,
    totalAmount: amount + fee,
    paymentMethod: document.querySelector('input[name="paymentMethod"]:checked')
      .value,
    isAnonymous: document.getElementById("anonymousDonation").checked,
    receiveUpdates: document.getElementById("receiveUpdates").checked,
    donatedAt: new Date().toISOString(),
  };

  // Save to localStorage
  let donations = JSON.parse(localStorage.getItem("donations")) || [];
  donations.push(donation);
  localStorage.setItem("donations", JSON.stringify(donations));

  // Update the cause's raised amount
  updateCauseAmount(amount);
}

// Update Cause Amount
function updateCauseAmount(amount) {
  // Update custom causes
  let customCauses = JSON.parse(localStorage.getItem("customCauses")) || [];
  customCauses = customCauses.map((cause) => {
    if (cause.causeName === causeData.causeName) {
      cause.raisedAmount = (cause.raisedAmount || 0) + amount;
    }
    return cause;
  });
  localStorage.setItem("customCauses", JSON.stringify(customCauses));

  // In a real app, you would also update the JSON file on the server
}

// Download Receipt
function downloadReceipt() {
  const transactionId = document.getElementById(
    "confirmTransactionId",
  ).textContent;
  const amount = document.getElementById("confirmAmount").textContent;
  const total = document.getElementById("confirmTotal").textContent;
  const date = document.getElementById("confirmDateTime").textContent;
  const causeName = document.getElementById("confirmCauseName").textContent;
  const donorName = document.getElementById("donorName").value;
  const donorEmail = document.getElementById("donorEmail").value;

  const receiptHTML = `
    <html>
      <head>
        <title>Donation Receipt</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; background: #f8f9fa; }
          .receipt { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
          .header { text-align: center; border-bottom: 2px solid #667eea; padding-bottom: 20px; margin-bottom: 30px; }
          .logo { font-size: 28px; margin-bottom: 10px; }
          .welcome-text { color: #666; font-size: 16px; }
          .section { margin-bottom: 30px; }
          .section-title { font-weight: bold; color: #333; margin-bottom: 15px; border-bottom: 1px solid #e0e0e0; padding-bottom: 10px; }
          .detail-row { display: flex; justify-content: space-between; margin-bottom: 10px; padding: 8px 0; }
          .detail-row .label { color: #666; }
          .detail-row .value { font-weight: bold; color: #333; }
          .total-section { background: #f0f4ff; padding: 20px; border-radius: 8px; }
          .thank-you { text-align: center; color: #4caf50; font-size: 14px; margin-top: 30px; }
          .footer { text-align: center; color: #999; font-size: 12px; margin-top: 40px; border-top: 1px solid #e0e0e0; padding-top: 20px; }
        </style>
      </head>
      <body>
        <div class="receipt">
          <div class="header">
            <div class="logo">🤝 CharityHub</div>
            <div class="welcome-text">Donation Receipt</div>
          </div>

          <div class="section">
            <div class="section-title">Donation Details</div>
            <div class="detail-row"><span class="label">Campaign:</span><span class="value">${causeName}</span></div>
            <div class="detail-row"><span class="label">Donation Amount:</span><span class="value">${amount}</span></div>
            <div class="detail-row"><span class="label">Platform Fee (2%):</span><span class="value">${(parseFloat(total) - parseFloat(amount)).toFixed(2)}</span></div>
            <div class="detail-row"><span class="label">Total Charged:</span><span class="value">${total}</span></div>
          </div>

          <div class="section">
            <div class="section-title">Transaction Information</div>
            <div class="detail-row"><span class="label">Transaction ID:</span><span class="value">${transactionId}</span></div>
            <div class="detail-row"><span class="label">Date & Time:</span><span class="value">${date}</span></div>
            <div class="detail-row"><span class="label">Status:</span><span class="value">✓ Completed</span></div>
          </div>

          <div class="section">
            <div class="section-title">Donor Information</div>
            <div class="detail-row"><span class="label">Name:</span><span class="value">${donorName}</span></div>
            <div class="detail-row"><span class="label">Email:</span><span class="value">${donorEmail}</span></div>
          </div>

          <div class="thank-you">
            ✅ Thank you for your generous donation!<br>
            Your contribution will make a real difference.
          </div>

          <div class="footer">
            For questions, contact support@charityhub.com<br>
            &copy; 2025 CharityHub. All rights reserved.
          </div>
        </div>
      </body>
    </html>
  `;

  const element = document.createElement("a");
  element.setAttribute(
    "href",
    "data:text/html;charset=utf-8," + encodeURIComponent(receiptHTML),
  );
  element.setAttribute("download", `CharityHub-Receipt-${transactionId}.html`);
  element.style.display = "none";
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}
