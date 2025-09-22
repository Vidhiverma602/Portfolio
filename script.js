const PROFILE = {
  name: "Vidhi Verma",
  email: "vidhiverma602@gmail.com",
  phone: "+91 9354156883",
  github: "https://github.com/Vidhiverma602",
  linkedin: "https://www.linkedin.com/in/vidhi-verma-a8b30733b/",
};

const PROJECTS = [
  {
    id: "parkinson-detection",
    title: "Parkinson Detection using Spiral Images",
    tech: "Python, Machine Learning, OpenCV, Scikit-learn",
    summary:
      "A machine learning model to detect early-stage Parkinson’s disease using spiral drawing images.",
    details: `
      ◦ Developed a machine learning model to detect early-stage Parkinson’s disease using spiral drawing images.<br>
      ◦ Preprocessed datasets containing samples from both healthy individuals and Parkinson’s patients for feature extraction.<br>
      ◦ Trained and tested classifiers to distinguish between healthy and Parkinson-affected drawings with high accuracy.<br>
      ◦ Applied image processing techniques (OpenCV) for noise reduction and feature enhancement.<br>
      ◦ Designed the system for early diagnosis support to assist healthcare professionals.<br>`,
    link: "https://github.com/Vidhiverma602/Early-Parkinson-detection-", // You can update this with a project link later
  },
  {
    id: "chat-app",
    title: "Real-Time Chat Application",
    tech: "React.js, Tailwind CSS, React Router, Socket.IO, JWT",
    summary:
      "Production-ready full-stack web application with real-time messaging and user authentication.",
    details: `
      ◦ Built a responsive frontend using React.js, Tailwind CSS, and React Router.<br>
      ◦ Integrated Socket.IO for real-time messaging and online presence detection.<br>
      ◦ Implemented secure JWT-based authentication and role-based access control.<br>
      ◦ Created user/group chat rooms, message history, and typing indicators.<br>
      ◦ Enabled dark mode, message search/filter, and user profile updates.<br>
      ◦ Improved performance using efficient state management and API optimization.<br>`,
    link: "https://github.com/Vidhiverma602/Real_Time_ChatVV/tree/master",
  },
  {
    id: "idle-kill",
    title: "IdleKill - Cross-Platform Idle Process Terminator",
    tech: "C, Linux API, Windows API",
    summary:
      "A cross-platform system utility in C that monitors and terminates idle applications.",
    details: `
      ◦ Designed and developed a cross-platform system utility in C that monitors running processes and automatically terminates idle applications after a predefined threshold.<br>
      ◦ Implemented real-time tracking of active windows using platform-specific APIs.<br>
      ◦ Built custom data structures including priority queues, hash maps, and circular queues to manage process metadata and idle durations.<br>
      ◦ Integrated a terminal-based UI to display active process list with idle time.<br>
      ◦ Added platform-specific notification and auto-kill features for resource optimization.<br>
      ◦ Achieved compatibility with both Windows and Linux using conditional compilation.<br>`,
    link: "https://github.com/Vidhiverma602/Idle-Kill-",
  },
  {
    id: "ransomware-sim",
    title: "Ransomware Simulation Project (Academic)",
    tech: "Python, PyCrypto, Tkinter",
    summary:
      "Academic simulation to study file encryption workflows and cybersecurity defenses.",
    details: `
      ◦ Simulated a ransomware attack to study encryption and cybersecurity defenses.<br>
      ◦ Used Fernet encryption (cryptography module) to encrypt user files and simulate threat behavior.<br>
      ◦ Created a user-friendly GUI using Tkinter to mimic real ransomware<br>.
      ◦ Implemented safe decryption to restore original data for educational purposes.<br>
      ◦ Presented project to demonstrate risks and countermeasures in cybersecurity.<br>`,
    link: "https://github.com/vid123ver/-RANSOMWARE_project",
  },
];

// footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Inject projects
const projectList = document.getElementById("projectList");
PROJECTS.forEach((p) => {
  const el = document.createElement("article");
  el.className = "project reveal";
  el.innerHTML = `
    <h3 style="margin:0">${p.title}</h3>
    <div style="color:var(--muted);font-size:13px;margin-top:6px">${
      p.tech
    }</div>
    <p style="margin-top:10px;color:var(--muted)">${p.summary}</p>
    <div style="margin-top:12px;display:flex;gap:8px;justify-content:flex-end">
      <button data-id="${p.id}" class="btn ghost">Details</button>
      <a class="btn" href="${p.link || "#"}" target="_blank">View Code</a>
    </div>`;
  projectList.appendChild(el);
});

// Modal
document.getElementById("projectList").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  const id = btn.getAttribute("data-id");
  const p = PROJECTS.find((x) => x.id === id);
  document.getElementById("modalContent").innerHTML = `
    <h2 style="margin-top:0">${p.title}</h2>
    <p style="color:var(--muted)">${p.details}</p>
    <p style="margin-top:12px;color:var(--muted)">Tech stack: ${p.tech}</p>`;
  document.getElementById("modal").style.display = "flex";
});
document
  .getElementById("closeModal")
  .addEventListener(
    "click",
    () => (document.getElementById("modal").style.display = "none")
  );

// Contact form
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert(
    "Thanks! This is a demo contact form. Wire it to an email service or backend to receive messages."
  );
  e.target.reset();
});

// Navigation highlight + scroll
const links = Array.from(document.querySelectorAll("[data-link]"));
function setActive(hash) {
  links.forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === hash)
  );
}
function go(hash) {
  location.hash = hash;
  const el = document.querySelector(hash);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  setActive(hash);
}
links.forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    const h = a.getAttribute("href");
    go(h);
  })
);
if (location.hash) setActive(location.hash);
else setActive("#home");

// reveal on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ESC to close modal
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape")
    document.getElementById("modal").style.display = "none";
});
