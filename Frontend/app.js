const BASE_URL = "http://localhost:5000/api";

// ─── HELPERS ───
function getToken() {
    return localStorage.getItem("token");
}
function saveToken(token) {
    localStorage.setItem("token", token);
}
function logout() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
}

document.addEventListener("DOMContentLoaded", () => {
  
  // LOGIN PROTECTION
  if (window.location.pathname.includes("analyzeproject.html")) {
    const isLoggedIn = localStorage.getItem("userLoggedIn");

    if (!isLoggedIn) {
      alert("Please login first");
      window.location.href = "login.html";
      return;
    }
  }

  // ==========================================
  // SHOW LOGOUT BUTTON IF LOGGED IN
  // ==========================================
  const token = getToken();
  const navAuthButtons = document.querySelector(".nav-auth-buttons");

  if (token && navAuthButtons) {
    navAuthButtons.innerHTML = `
      <button class="nav-btn-outline" onclick="logout()">
        <i class="fa-solid fa-right-from-bracket"></i> Logout
      </button>
    `;
  }

  // SIGNUP FORM
  const signupForm = document.getElementById("signupForm");

  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const fullName = document.getElementById("fullName").value;
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      try {
        const res = await fetch("http://127.0.0.1:5000/api/signup", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            fullName,
            email,
            password
          })
        });

        const data = await res.json();

        console.log(data);

        alert("Signup successful");

        signupForm.reset();

        window.location.href = "login.html";

      } catch (err) {
        console.log(err);
        alert("Server error");
      }
    });
  }

// LOGIN FORM (IMP)
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      localStorage.setItem("userLoggedIn", "true");
      localStorage.setItem("token", "loggedIn");   // ← add this line

      alert("Login successful");

      window.location.href = "analyzeproject.html";
    });
  }
});