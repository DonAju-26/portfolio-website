const roleTarget = document.getElementById("dynamic-role");

if (roleTarget) {
  const roles = [
    "a creative developer",
    "a frontend learner",
    "a computer science student",
    "a bold web designer"
  ];

  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function animateRole() {
    const currentRole = roles[roleIndex];
    const nextText = deleting
      ? currentRole.slice(0, characterIndex--)
      : currentRole.slice(0, characterIndex++);

    roleTarget.textContent = nextText;

    let delay = deleting ? 45 : 90;

    if (!deleting && nextText === currentRole) {
      delay = 1400;
      deleting = true;
    } else if (deleting && nextText === "") {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      characterIndex = 0;
      delay = 220;
    }

    window.setTimeout(animateRole, delay);
  }

  animateRole();
}

const revealItems = document.querySelectorAll(".reveal");
if (revealItems.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

const skillBars = document.querySelectorAll(".skill-fill");
if (skillBars.length) {
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width;
          skillObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.35
    }
  );

  skillBars.forEach((bar) => skillObserver.observe(bar));
}

const root = document.documentElement;
window.addEventListener("pointermove", (event) => {
  root.style.setProperty("--cursor-x", `${event.clientX}px`);
  root.style.setProperty("--cursor-y", `${event.clientY}px`);
});

const sparkField = document.querySelector(".spark-field");
if (sparkField) {
  for (let index = 0; index < 18; index += 1) {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.style.left = `${Math.random() * 100}%`;
    spark.style.animationDuration = `${5 + Math.random() * 5}s`;
    spark.style.animationDelay = `${Math.random() * 4}s`;
    sparkField.appendChild(spark);
  }
}

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.getElementById("site-nav");
if (menuToggle && siteNav) {
  const navLinks = siteNav.querySelectorAll("a");

  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
if (form && formStatus) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "Thanks for visiting. Connect this form to a mail service when you're ready.";
    form.reset();
  });
}

const yearTarget = document.getElementById("year");
if (yearTarget) {
  yearTarget.textContent = new Date().getFullYear();
}
