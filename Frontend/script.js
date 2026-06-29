document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // LOGIN PROTECTION (FIXED)
  // =========================
  if (window.location.pathname.includes("analyzeproject.html")) {
    const isLoggedIn = localStorage.getItem("userLoggedIn");

    if (!isLoggedIn) {
      alert("Please login first to analyze ideas");
      window.location.href = "login.html";
      return;
    }
  }

  // =========================
  // SIGNUP
  // =========================
  const signupForm = document.getElementById("signupForm");

  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const fullName = document.getElementById("fullName").value;
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      // store email safely
      localStorage.setItem("userEmail", email);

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

  // =========================
  // LOGIN
  // =========================
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = loginForm.querySelector("input[type='email']").value;

      localStorage.setItem("userLoggedIn", "true");
      localStorage.setItem("userEmail", email);

      alert("Login successful");
      window.location.href = "analyzeproject.html";
    });
  }

  // =========================
  // ANALYZE PROJECT
  // =========================
  const startupForm = document.getElementById("startupForm");

  if (startupForm) {
    startupForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const userEmail = localStorage.getItem("userEmail");

      const startupName = document.getElementById("startupName").value;
      const budget = document.getElementById("budget").value;
      const audience = document.getElementById("audience").value;
      const idea = document.getElementById("idea").value;

      try {
        const res = await fetch("http://127.0.0.1:5000/api/ideas", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userEmail,
            startupName,
            budget,
            audience,
            idea
          })
        });

        const data = await res.json();

        document.getElementById("score1").innerText = data.successScore + "%";
        document.getElementById("score2").innerText = data.marketPotential + "%";
        document.getElementById("score3").innerText = data.riskLevel + "%";
        document.getElementById("score4").innerText = data.growthChance + "%";

        alert("AI Analysis Completed");

        document.getElementById("results").scrollIntoView({
          behavior: "smooth"
        });

        startupForm.reset();

        loadProjects();

      } catch (err) {
        console.log(err);
        alert("Analysis failed");
      }
    });
  }

  // =========================
  // LOAD PROJECTS
  // =========================
  async function loadProjects() {
    const projectGrid = document.getElementById("projectGrid");
    if (!projectGrid) return;

    try {
      const userEmail = localStorage.getItem("userEmail");

      const res = await fetch(
        `http://127.0.0.1:5000/api/ideas?email=${userEmail}`
      );

      const ideas = await res.json();

      projectGrid.innerHTML = "";

      ideas.forEach((item) => {
        projectGrid.innerHTML += `
          <div class="project-card">
            <i class="fa-solid fa-rocket"></i>
            <h3>${item.startupName}</h3>
            <p>${item.idea}</p>
            <p>Success: ${item.successScore}%</p>
          </div>
        `;
      });

    } catch (err) {
      console.log(err);
    }
  }

  loadProjects();
});