const loginEmail = document.getElementById("input-email");
const loginPassword = document.getElementById("input-password");
const loginButton = document.querySelector("button[type='submit']");

function validateEmail() {
  const emailPattern = loginEmail.value.trim();
  if (emailPattern === "") {
    return "Email or Phone Number cannot be empty";
  }
  if (!emailPattern.includes("@")) {
    return "Invalid email format";
  } else {
    return "Valid email";
  }
}

function validatePassword() {
  const passwordPattern = loginPassword.value.trim();
  if (passwordPattern === "") {
    return "password can't be empty";
  }
  if (passwordPattern.length < 6) {
    return "Password must be at least 6 characters long";
  }
  if (!/[A-Z]/.test(passwordPattern)) {
    return "Password must contain at least one uppercase letter";
  }
  if (!/\d/.test(passwordPattern)) {
    return "Password must contain at least one number";
  } else {
    return "Valid password";
  }
}

function validateButton(event) {
  event.preventDefault();

  const emailValidation = validateEmail();
  const passwordValidation = validatePassword();

  if (emailValidation !== "Valid email") {
    alert(emailValidation);
  }
  if (passwordValidation !== "Valid password") {
    alert(passwordValidation);
  }
  if (
    emailValidation === "Valid email" &&
    passwordValidation === "Valid password"
  ) {
    alert("Login Successful");
  }
}
loginButton.addEventListener("click", validateButton);
