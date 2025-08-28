const forgetEmail = document.getElementById("email");
const forgetButton = document.querySelector("button[type='submit']");

function validateForgetEmail() {
  const emailValue = forgetEmail.value.trim();
  if (emailValue === "") {
    return "Email cannot be empty";
  }
  if (!emailValue.includes("@")) {
    return "Invalid email format";
  } else {
    return "valid Email";
  }
}

function validateForgetButton(event) {
  event.preventDefault();
  const errorMessage = validateForgetEmail();
  if (errorMessage !== "valid Email") {
    alert(errorMessage);
  } else {
    alert("Password recovery email sent!");
  }
}
forgetButton.addEventListener("click", validateForgetButton);
