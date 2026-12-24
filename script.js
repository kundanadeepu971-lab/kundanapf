 // Replace the sample projects and links with your own.
const projects = [
  {
    title: "Smart Waste Management System",
    description: "Report waste and track collection status.",
    tech: "React, Node.js, Express.js, MongoDB",
    live: "https://women-support-awareness-portal-1.onrender.com",
    github: "https://github.com/kundanadeepu971-lab/Smart-Waste-Management-System1.git"
  },
  {
    title: "Income & Expense Tracker",
    description: "Record income and manage daily expenses.",
    tech: "HTML, CSS, JavaScript",
    live: "https://milestone-1-income-and-expense-trac.vercel.app/",
    github: "https://github.com/kundanadeepu971-lab/-Income-Expense-Tracker-.git"
  },
  {
    title: "Storefront",
    description: "Browse products in a responsive storefront.",
    tech: "React, CSS",
    live: "https://ecommerce-storefront-opal.vercel.app//",
    github: "https://github.com/kundanadeepu971-lab/ecommerce-store.git"
  },
  {
    title: "Task Management system",
    description: "Organize and manage daily tasks.",
    tech: "Node.js, MongoDB",
    live: "https://task-management-api-yq5w.onrender.com/?utm_source=chatgpt.com",
    github: "https://github.com/kundanadeepu971-lab"
  }
];

const list = document.getElementById("project-list");
projects.forEach((project, index) => {
  const card = document.createElement("article");
  card.className = "project";
  const number = document.createElement("p");
  number.className = "number";
  number.textContent = "PROJECT " + String(index + 1).padStart(2, "0");
  const title = document.createElement("h3");
  title.textContent = project.title;
  const description = document.createElement("p");
  description.textContent = project.description;
  const tech = document.createElement("p");
  tech.textContent = "Technologies: " + project.tech;
  const links = document.createElement("div");
  links.className = "project-links";
  [["Live Website ↗", project.live], ["GitHub ↗", project.github]].forEach(([label, url]) => {
    const link = document.createElement("a");
    link.textContent = label;
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    links.append(link);
  });
  card.append(number, title, description, tech, links);
  list.append(card);
});
document.getElementById("year").textContent = new Date().getFullYear();
const menu = document.getElementById("menu");
const nav = document.getElementById("nav-links");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }
});