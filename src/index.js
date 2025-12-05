import "./styles/comeau_reset.css";
import "./styles/styles.css";

(function () {
  const form = document.querySelector("form");
  const email = document.getElementById("email");
  const emailError = email.nextElementSibling;
  const country = document.getElementById("country");
  const countryError = country.nextElementSibling;
  const zipCode = document.getElementById("zipcode");
  const zipCodeError = zipCode.nextElementSibling;
  const password = document.getElementById("password");
  const passwordError = password.nextElementSibling;
  const confirmation = document.getElementById("confirmation");
  const confirmationError = confirmation.nextElementSibling;

  form.addEventListener("submit", (event) => {
    if (!form.checkValidity()) {
        event.preventDefault()
    }
  })

  function showEmailError() {
    if (email.validity.valueMissing) {
      emailError.textContent = "Please enter an email address";
    } else if (email.validity.typeMismatch) {
      emailError.textContent = "Entered value must be an email address";
    } else if (email.validity.tooShort) {
      emailError.textContent = `
      Email should be at least ${email.minlength} characters long; 
      you only entered ${email.value.length}!`;
    }
    emailError.className = "error active";
  }

  email.addEventListener("input", () => {
    if (email.validity.valid || email.value === "") {
      emailError.textContent = "";
      emailError.className = "error";
    } else {
      showEmailError();
    }
  });

  function showCountryError() {
    if (country.validity.valueMissing) {
      countryError.textContent = "Please enter your country of residence";
      countryError.className = "error active";
    } else if (country.validity.tooShort) {
      countryError.textContent = "Please enter at least 4 characters...";
      countryError.className = "error active";
    }
  }
  country.addEventListener("input", () => {
    if (country.validity.valid) {
      countryError.textContent = "";
      countryError.className = "error";
    } else {
      showCountryError();
    }
  });

  function showZipCodeError() {
    if (zipCode.validity.valueMissing) {
      zipCodeError.textContent = "Please enter a zipcode";
      zipCodeError.className = "error active";
    } else if (zipCode.validity.patternMismatch)
      zipCodeError.textContent = "Please enter a valid zipcode";
    zipCodeError.className = "error active";
  }
  zipCode.addEventListener("input", () => {
    if (zipCode.validity.valid) {
      zipCodeError.textContent = "";
      zipCodeError.className = "error";
    } else {
      showZipCodeError();
    }
  });

  function showPasswordError() {
    if (password.validity.valueMissing) {
      passwordError.textContent = "Please enter a password";
      passwordError.className = "error active";
    } else if (password.validity.patternMismatch) {
      passwordError.textContent =
        "Password must contain at least one digit, one lowercase letter, one uppercase letter, one special character, and be 8-16 characters long.";
      passwordError.className = "error active";
    }
  }
  password.addEventListener("input", () => {
    if (password.validity.valid) {
      passwordError.textContent = "";
      passwordError.className = "error";
    } else {
      showPasswordError();
      showConfirmationError();
    }
  });

  function showConfirmationError() {
    if (confirmation.value !== password.value) {
      confirmation.setCustomValidity("error");
      confirmationError.textContent = "Passwords must match!";
      confirmationError.className = "error active";
    }
  }

  confirmation.addEventListener("input", () => {
    if (confirmation.value === password.value) {
      confirmation.setCustomValidity("");
      confirmationError.textContent = "";
      confirmationError.className = "error";
    } else if (confirmation.value !== "") {
      showConfirmationError();
    }
  });
})();
