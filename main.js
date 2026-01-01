const languageBox = document.querySelector(".language");
const dropdown = document.querySelector(".dropdown");
const selectedLanguage = document.getElementById("selected-language");
const items = document.querySelectorAll(".dropdown li");

/* Toggle dropdown */
languageBox.addEventListener("click", () => {
    dropdown.style.display =
        dropdown.style.display === "block" ? "none" : "block";
});

/* Select language */
items.forEach(item => {
    item.addEventListener("click", () => {
        selectedLanguage.textContent = item.dataset.lang;
        dropdown.style.display = "none";
    });
});

/* Close dropdown when clicking outside */
document.addEventListener("click", (e) => {
    if (!languageBox.contains(e.target)) {
        dropdown.style.display = "none";
    }
});


/* Hamburger Menu */
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".menus");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

document.querySelectorAll(".menus ul li a").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));

/* Dark Mode Toggle Logic */
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const toggleSvg = themeToggle.querySelector('svg');

// Sun Icon HTML
const sunIcon = `
  <circle cx="12" cy="12" r="5"></circle>
  <line x1="12" y1="1" x2="12" y2="3"></line>
  <line x1="12" y1="21" x2="12" y2="23"></line>
  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
  <line x1="1" y1="12" x2="3" y2="12"></line>
  <line x1="21" y1="12" x2="23" y2="12"></line>
  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
`;

// Moon Icon HTML
const moonIcon = `
  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
`;

function setIcon(isDark) {
    if (isDark) {
        toggleSvg.innerHTML = sunIcon;
    } else {
        toggleSvg.innerHTML = moonIcon;
    }
}

// Check saved preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    setIcon(true);
} else {
    setIcon(false);
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        setIcon(isDark);
    });
}


  const emailInput = document.getElementById("newsletterEmail");
  const btn = document.getElementById("newsletterBtn");
  const msg = document.getElementById("newsletterMsg");

  btn.addEventListener("click", () => {
    const email = emailInput.value.trim();

    if (email === "") {
      msg.textContent = "Fadlan geli email.";
      msg.style.color = "red";
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      msg.textContent = "Email sax ah geli.";
      msg.style.color = "red";
      return;
    }

    // Success
    msg.textContent = "Waad ku mahadsan tahay isdiiwaangelinta!";
    msg.style.color = "green";

    emailInput.value = "";
  });
