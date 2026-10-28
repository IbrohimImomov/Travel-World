const form = document.querySelector("#registerForm");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const button = document.querySelector("#registerButton");
const message = document.querySelector("#message");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  button.disabled = true;
  button.textContent = "Ro'yxatdan o'tilmoqda...";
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
        data.message || "Ro'yxatdan o'tish amalga oshmadi."
      );
    }

    if (!data.token) {
      throw new Error("Server token qaytarmadi.");
    }

    localStorage.setItem("token", data.token);

    if (data.user) {
      localStorage.setItem("user", JSON.stringify(data.user));
    }

    message.textContent = "Ro'yxatdan o'tish muvaffaqiyatli!";
    message.className = "success";

    window.location.href = "index.html";
  } catch (error) {
    message.textContent =
      error.message || "Server bilan bog'lanib bo'lmadi.";
    message.className = "error";
  } finally {
    button.disabled = false;
    button.textContent = "Ro'yxatdan o'tish";
  }
});