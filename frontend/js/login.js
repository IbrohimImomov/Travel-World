const API_URL = "/api";

const form = document.querySelector("#loginForm");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const loginButton = document.querySelector("#loginButton");
const messageElement = document.querySelector("#loginMessage");

form.addEventListener("submit", async (event) => {
event.preventDefault();

const email = emailInput.value.trim();
const password = passwordInput.value;

messageElement.textContent = "";
messageElement.className = "";

loginButton.disabled = true;
loginButton.textContent = "Tekshirilmoqda...";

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
    data.message || "Tizimga kirishda xatolik yuz berdi."
  );
}

if (!data.token) {
  throw new Error("Server javobida token topilmadi.");
}

// Bronlar sahifasi foydalanadigan tokenni saqlaymiz.
localStorage.setItem("token", data.token);

if (data.user) {
  localStorage.setItem("user", JSON.stringify(data.user));
}

messageElement.textContent =
  "Kirish muvaffaqiyatli! Bronlaringiz ochilmoqda.";
messageElement.className = "success";

window.location.href = "my-bookings.html";


} catch (error) {
console.error("Login xatosi:", error);


messageElement.textContent =
  error.message || "Server bilan bog‘lanib bo‘lmadi.";

messageElement.className = "error";


} finally {
loginButton.disabled = false;
loginButton.textContent = "Kirish";
}
});