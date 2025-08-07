const passwordInput = document.getElementById("password");
const strengthBar = document.getElementById("strength-bar");
const feedback = document.getElementById("feedback");
const toggle = document.getElementById("toggle");
const copyBtn = document.getElementById("copy");

const checklistItems = {
  length: document.getElementById("length"),
  uppercase: document.getElementById("uppercase"),
  lowercase: document.getElementById("lowercase"),
  number: document.getElementById("number"),
  special: document.getElementById("special")
};

passwordInput.addEventListener("input", () => {
  const password = passwordInput.value;
  let strength = 0;

  if (password.length >= 8) {
    strength++;
    checklistItems.length.style.color = "green";
  } else {
    checklistItems.length.style.color = "gray";
  }

  if (/[A-Z]/.test(password)) {
    strength++;
    checklistItems.uppercase.style.color = "green";
  } else {
    checklistItems.uppercase.style.color = "gray";
  }

  if (/[a-z]/.test(password)) {
    strength++;
    checklistItems.lowercase.style.color = "green";
  } else {
    checklistItems.lowercase.style.color = "gray";
  }

  if (/\d/.test(password)) {
    strength++;
    checklistItems.number.style.color = "green";
  } else {
    checklistItems.number.style.color = "gray";
  }

  if (/[\W_]/.test(password)) {
    strength++;
    checklistItems.special.style.color = "green";
  } else {
    checklistItems.special.style.color = "gray";
  }

  switch (strength) {
    case 0:
    case 1:
      strengthBar.style.background = "red";
      feedback.textContent = "Very Weak ❌";
      break;
    case 2:
      strengthBar.style.background = "orange";
      feedback.textContent = "Weak ⚠️";
      break;
    case 3:
      strengthBar.style.background = "yellow";
      feedback.textContent = "Moderate 🟡";
      break;
    case 4:
      strengthBar.style.background = "lightgreen";
      feedback.textContent = "Strong 💪";
      break;
    case 5:
      strengthBar.style.background = "green";
      feedback.textContent = "Very Strong 🔒";
      break;
  }
});

toggle.addEventListener("change", () => {
  passwordInput.type = toggle.checked ? "text" : "password";
});

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(passwordInput.value).then(() => {
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 1500);
  });
});