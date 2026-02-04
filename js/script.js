// THEME TOGGLE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.className);
});

// Load saved theme
document.body.className = localStorage.getItem("theme") || "";


// ADD TO CART
document.getElementById("addToCartBtn").addEventListener("click", () => {
  document.getElementById("cartMessage").textContent = "✅ Product added to cart!";
});


// IMAGE FALLBACK
document.getElementById("productImage").onerror = function () {
  this.src = "https://via.placeholder.com/300x200?text=Image+Unavailable";
};


// FORM VALIDATION
const form = document.getElementById("registrationForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

function showError(input, message, errorId) {
  document.getElementById(errorId).textContent = message;
  input.classList.add("invalid");
}

function clearError(input, errorId) {
  document.getElementById(errorId).textContent = "";
  input.classList.remove("invalid");
}

function validateName() {
  if (fullName.value.trim() === "") {
    showError(fullName, "Full name is required", "nameError");
    return false;
  }
  clearError(fullName, "nameError");
  return true;
}

function validateEmail() {
  const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!pattern.test(email.value.trim())) {
    showError(email, "Enter a valid email", "emailError");
    return false;
  }
  clearError(email, "emailError");
  return true;
}

function validatePassword() {
  if (password.value.length < 8) {
    showError(password, "Password must be 8+ characters", "passwordError");
    return false;
  }
  clearError(password, "passwordError");
  return true;
}

function validateConfirmPassword() {
  if (confirmPassword.value !== password.value) {
    showError(confirmPassword, "Passwords do not match", "confirmPasswordError");
    return false;
  }
  clearError(confirmPassword, "confirmPasswordError");
  return true;
}

// Blur events
fullName.addEventListener("blur", validateName);
email.addEventListener("blur", validateEmail);
password.addEventListener("blur", validatePassword);
confirmPassword.addEventListener("blur", validateConfirmPassword);

// Submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const isValid =
    validateName() &
    validateEmail() &
    validatePassword() &
    validateConfirmPassword();

  if (isValid) {
    form.reset();
    document.getElementById("formSuccess").textContent = "🎉 Registration successful!";
  }
});


// PASSWORD TOGGLE
document.querySelectorAll(".toggle-password").forEach(btn => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.target);
    input.type = input.type === "password" ? "text" : "password";
  });
});
