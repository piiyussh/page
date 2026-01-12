let email = document.getElementById("email");
let password = document.getElementById("password");
let emailError = document.getElementById("emailError");
let passError = document.getElementById("passError");
let success = document.getElementById("success");

function validateEmail() {
  let val = email.value;

  if (val.length > 3 && val.includes("@") && val.includes(".")) {
    emailError.innerText = "";
  } else {
    emailError.innerText =
      "Make sure email is more than 3 characters and has @ and .";
  }

  checkAllGood();
}

function validatePassword() {
  let val = password.value;

  if (val.length > 8) {
    passError.innerText = "";
  } else {
    passError.innerText =
      "Make sure password is more than 8 characters.";
  }

  checkAllGood();
}

function checkAllGood() {
  if (
    email.value.length > 3 &&
    email.value.includes("@") &&
    email.value.includes(".") &&
    password.value.length > 8
  ) {
    success.innerText = "All good to go";
  } else {
    success.innerText = "";
  }
}

function submitForm() {
  if (success.innerText !== "All good to go") {
    alert("Fix errors first");
    return;
  }

  let confirmBox = confirm("Do you want to submit?");

  if (confirmBox) {
    alert("Successful signup!");
  } else {
    email.value = "";
    password.value = "";
    emailError.innerText = "";
    passError.innerText = "";
    success.innerText = "";
  }
}
