const projects = [
  {
    title: "E-Commerce App",
    desc:  "Full-stack shopping platform with cart, auth, and Stripe payments.",
    tags:  ["React", "Node.js", "MongoDB"],
    link:  "https://github.com"
  },
  {
    title: "Weather Dashboard",
    desc:  "Real-time weather app using OpenWeather API with 7-day forecast.",
    tags:  ["JavaScript", "REST API", "CSS Grid"],
    link:  "https://github.com"
  },
  {
    title: "Task Manager",
    desc:  "Drag-and-drop Kanban board with local storage persistence.",
    tags:  ["Vue.js", "Vuex", "SCSS"],
    link:  "https://github.com"
  },
  {
    title: "Portfolio v1",
    desc:  "My first portfolio — built with vanilla HTML, CSS, and JS.",
    tags:  ["HTML", "CSS", "JavaScript"],
    link:  "https://github.com"
  }
];

// Render project cards
const grid = document.getElementById("projectsGrid");
projects.forEach(({ title, desc, tags, link }) => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <h3>${title}</h3>
    <p>${desc}</p>
    <div class="card-tags">${tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
  `;
  card.addEventListener("click", () => window.open(link, "_blank"));
  grid.appendChild(card);
});

// Sticky nav active link highlight
const sections = document.querySelectorAll("section[id]");
const navLinks  = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.remove("active"));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add("active");
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));

// Contact form
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  e.target.reset();
  const msg = document.getElementById("formMsg");
  msg.classList.remove("hidden");
  setTimeout(() => msg.classList.add("hidden"), 4000);
});
