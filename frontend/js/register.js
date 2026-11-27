const form = document.querySelector("#registerForm");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const button = document.querySelector("#registerButton");
const message = document.querySelector("#message");

const t = (key) =>
  window.TravelWorldI18n?.t(key) || key;

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  button.disabled = true;
  button.textContent = t("authRegistering");
  message.textContent = "";
  message.className = "";

  try {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        password: passwordInput.value
      })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        data.message || t("authRegisterError")
      );
    }

    if (!data.token) {
      throw new Error(t("authRegisterTokenMissing"));
    }

    localStorage.setItem("token", data.token);

    if (data.user) {
      localStorage.setItem("user", JSON.stringify(data.user));
    }

    message.textContent = t("authRegisterSuccess");
    message.className = "success";

    window.location.href = "index.html";

  } catch (error) {
    message.textContent =
      error.message || t("authServerError");

    message.className = "error";

  } finally {
    button.disabled = false;
    button.textContent = t("authRegisterButton");
  }
});
