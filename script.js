const form = document.getElementById("registerForm");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");
const togglePassBtn = document.getElementById("togglePass");
const strengthFill = document.getElementById("strengthFill");
const successBanner = document.getElementById("successBanner");

const rules = {
  len: document.getElementById("rule-len"),
  upper: document.getElementById("rule-upper"),
  num: document.getElementById("rule-num"),
  spec: document.getElementById("rule-spec"),
};

function setStatus(groupId, msgId, isValid, text) {
  const group = document.getElementById(groupId);
  const msg = document.getElementById(msgId);
  group.classList.remove("valid", "invalid");
  group.classList.add(isValid ? "valid" : "invalid");
  if (msg) msg.textContent = text;
}

function validateUsername() {
  const val = usernameInput.value.trim();
  const validPattern = /^[a-zA-Z0-9_]{3,20}$/;
  if (val.length < 3) {
    setStatus("group-username", "msg-username", false, "Username must be at least 3 characters.");
    return false;
  }
  if (!validPattern.test(val)) {
    setStatus("group-username", "msg-username", false, "Only letters, numbers, and underscores allowed.");
    return false;
  }
  setStatus("group-username", "msg-username", true, "Username looks good!");
  return true;
}

function validateEmail() {
  const val = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(val)) {
    setStatus("group-email", "msg-email", false, "Please enter a valid email (e.g. name@domain.com).");
    return false;
  }
  setStatus("group-email", "msg-email", true, "Valid email address.");
  return true;
}

function validatePassword() {
  const val = passwordInput.value;
  const hasLen = val.length >= 8;
  const hasUpper = /[A-Z]/.test(val);
  const hasNum = /[0-9]/.test(val);
  const hasSpec = /[!@#$%^&*(),.?":{}|<>_\-]/.test(val);

  rules.len.classList.toggle("met", hasLen);
  rules.upper.classList.toggle("met", hasUpper);
  rules.num.classList.toggle("met", hasNum);
  rules.spec.classList.toggle("met", hasSpec);

  const score = [hasLen, hasUpper, hasNum, hasSpec].filter(Boolean).length;
  strengthFill.style.width = `${score * 25}%`;
  strengthFill.style.background =
    score <= 1 ? "#ef4444" : score === 2 ? "#f59e0b" : score === 3 ? "#38bdf8" : "#10b981";

  const isValid = score === 4;
  const group = document.getElementById("group-password");
  group.classList.remove("valid", "invalid");
  group.classList.add(isValid ? "valid" : "invalid");

  if (confirmInput.value.length > 0) validateConfirm();
  return isValid;
}

function validateConfirm() {
  const pass = passwordInput.value;
  const conf = confirmInput.value;
  if (!conf) {
    setStatus("group-confirm", "msg-confirm", false, "Please re-enter your password.");
    return false;
  }
  if (pass !== conf) {
    setStatus("group-confirm", "msg-confirm", false, "Passwords do not match.");
    return false;
  }
  setStatus("group-confirm", "msg-confirm", true, "Passwords match!");
  return true;
}

usernameInput.addEventListener("input", validateUsername);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", validatePassword);
confirmInput.addEventListener("input", validateConfirm);

togglePassBtn.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  confirmInput.type = isHidden ? "text" : "password";
  togglePassBtn.textContent = isHidden ? "Hide" : "Show";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  successBanner.classList.remove("show");

  const uOk = validateUsername();
  const eOk = validateEmail();
  const pOk = validatePassword();
  const cOk = validateConfirm();

  if (uOk && eOk && pOk && cOk) {
    successBanner.classList.add("show");
  }
});