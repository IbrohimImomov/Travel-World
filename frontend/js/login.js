const API_URL = "/api";

const form = document.querySelector("#loginForm");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const loginButton = document.querySelector("#loginButton");
const messageElement = document.querySelector("#loginMessage");

const t = (key) =>
  window.TravelWorldI18n?.t(key) || key;

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  messageElement.textContent = "";
  messageElement.className = "";

  loginButton.disabled = true;
  loginButton.textContent = t("authChecking");

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        data.message || t("authLoginError")
      );
    }

    if (!data.token) {
      throw new Error(t("authTokenMissing"));
    }

    localStorage.setItem("token", data.token);

    if (data.user) {
      localStorage.setItem("user", JSON.stringify(data.user));
    }

    messageElement.textContent = t("authLoginSuccess");
    messageElement.className = "success";

    window.location.href = "my-bookings.html";

  } catch (error) {
    console.error("Login xatosi:", error);

    messageElement.textContent =
      error.message || t("authServerError");

    messageElement.className = "error";

  } finally {
    loginButton.disabled = false;
    loginButton.textContent = t("authLoginButton");
  }
});
