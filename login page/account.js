const createAccountForm = document.getElementById("create-account-form");
const btnLogin = document.getElementById("button-type");
const inputPassword = document.getElementById("input-password");
const inputConfirmPassword = document.getElementById("input-confirm-password");
const selectGender = document.getElementById("gender");

function validateForm() {
  const formData = createAccountForm.querySelectorAll("input, select");
  for (let input of formData) {
    if (input.value.trim() === "") {
      alert("All fields are required");
      return false;
    }
  }
  return true;
}

function validatePassword() {
  if (inputPassword.value.length < 6) {
    alert("Password can't be less than 6 characters");
    return false;
  }
  if (!/[A-Z]/.test(inputPassword.value)) {
    alert("Password must contain at least one uppercase letter");
    return false;
  }
  if (!/[a-z]/.test(inputPassword.value)) {
    alert("Password must contain at least one lowercase letter");
    return false;
  }
  if (!/[0-9]/.test(inputPassword.value)) {
    alert("Password must contain at least one number");
    return false;
  }
  return true;
}

function validatePasswordMatch() {
  if (inputPassword.value !== inputConfirmPassword.value) {
    alert("Passwords do not match");
    return false;
  }
  return true;
}

function genderSelect() {
  const selectedGender = selectGender.value;
  if (selectedGender === "") {
    alert("Please select a gender");
    return false;
  }
  if (selectedGender === "animal") {
    alert("Why do you choose to be an animal?");
    return false;
  }
  return true;
}

function handleSubmit(event) {
  event.preventDefault();

  const isFormValid = validateForm();
  const isPasswordValid = validatePassword();
  const isPasswordMatch = validatePasswordMatch();
  const isGenderSelected = genderSelect();

  if (isFormValid && isPasswordValid && isPasswordMatch && isGenderSelected) {
    alert("Account created successfully!");
    createAccountForm.reset();
  }
}

btnLogin.addEventListener("click", handleSubmit);
