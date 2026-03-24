// Handle contact form submission
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Get form data
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const subject = document.getElementById("subject").value;
      const message = document.getElementById("message").value;

      // Validate form
      if (!name || !email || !subject || !message) {
        alert("Please fill in all fields");
        return;
      }

      // Create contact message object
      const contactMessage = {
        id: "MSG-" + Date.now(),
        name: name,
        email: email,
        subject: subject,
        message: message,
        timestamp: new Date().toISOString(),
      };

      // Save to localStorage
      let savedMessages =
        JSON.parse(localStorage.getItem("contactMessages")) || [];
      savedMessages.push(contactMessage);
      localStorage.setItem("contactMessages", JSON.stringify(savedMessages));

      // Show success message
      showSuccessMessage();

      // Reset form
      contactForm.reset();
    });
  }
});

// Show success message
function showSuccessMessage() {
  const formWrapper = document.querySelector(".contact-form-wrapper");
  const successDiv = document.createElement("div");
  successDiv.className = "success-message";
  successDiv.innerHTML = `
    <div style="
      background-color: #4caf50;
      color: white;
      padding: 1.5rem;
      border-radius: 5px;
      text-align: center;
      margin-bottom: 1.5rem;
      animation: slideDown 0.3s ease;
    ">
      <h3 style="margin: 0 0 0.5rem 0;">✅ Message Sent Successfully!</h3>
      <p style="margin: 0; font-size: 0.95rem;">
        Thank you for reaching out. We'll get back to you within 24 hours.
      </p>
    </div>
  `;

  formWrapper.insertBefore(successDiv, formWrapper.firstChild);

  // Remove success message after 5 seconds
  setTimeout(() => {
    successDiv.remove();
  }, 5000);
}

// Add animation styles
const style = document.createElement("style");
style.innerHTML = `
  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);
