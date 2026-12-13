// GET HTML ELEMENTS

const loginForm = document.getElementById("loginForm");

const registerForm = document.getElementById("registerForm");

// SHOW SIGN UP FORM

document.getElementById("showRegister").addEventListener("click", (e) => {
  e.preventDefault();

  loginForm.classList.add("hidden");

  registerForm.classList.remove("hidden");
});

// SHOW LOGIN FORM

document.getElementById("showLogin").addEventListener("click", (e) => {
  e.preventDefault();

  registerForm.classList.add("hidden");

  loginForm.classList.remove("hidden");
});

// LOGIN FORM

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("loginUsername").value;

  const password = document.getElementById("loginPassword").value;

  try {
    const response = await fetch("/login", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        username,
        password,
      }),
    });

    const result = await response.json();

    document.getElementById("loginMessage").textContent = result.message;

    if (result.success) {
      // Redirect after successful login
      window.location.href = "https://msdigitals.online";
    } else if (result.message.includes("Sign Up")) {
      loginForm.classList.add("hidden");
      registerForm.classList.remove("hidden");

      document.getElementById("registerUsername").value = username;
    }
  } catch (error) {
    console.log(error);
  }
});

// REGISTER FORM

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("registerUsername").value;

  const password = document.getElementById("registerPassword").value;

  try {
    const response = await fetch("/register", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        username,
        password,
      }),
    });

    const result = await response.json();

    document.getElementById("registerMessage").textContent = result.message;

    if (result.success) {
      registerForm.reset();

      registerForm.classList.add("hidden");

      loginForm.classList.remove("hidden");

      document.getElementById("loginUsername").value = username;
    }
  } catch (error) {
    console.log(error);
  }
});
