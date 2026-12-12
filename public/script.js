const form = document.getElementById("registerForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;

  const password = document.getElementById("password").value;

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

    document.getElementById("message").textContent = result.message;

    if (response.ok) {
      form.reset();
    }
  } catch (error) {
    console.log(error);

    document.getElementById("message").textContent = "Something went wrong";
  }
});
