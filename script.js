// Animated role text
const roleElement = document.getElementById("typed-role");
const roles = ["2nd Year BSIT Student", "Aspiring Web Developer", "Love Sketching/Drawing"];
let roleIndex = 0;
let letterIndex = roles[0].length;
let deleting = false;

function typeRole() {
  const current = roles[roleIndex];
  if (!deleting) {
    letterIndex++;
    roleElement.textContent = current.slice(0, letterIndex);
    if (letterIndex >= current.length) {
      deleting = true;
      setTimeout(typeRole, 1500);
      return;
    }
  } else {
    letterIndex--;
    roleElement.textContent = current.slice(0, letterIndex);
    if (letterIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 55 : 95);
}
setTimeout(typeRole, 1500);

// Update the footer year automatically
document.getElementById("year").textContent = new Date().getFullYear();

// Highlight the navigation item based on the visible section
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { threshold: 0.45 });
sections.forEach(section => observer.observe(section));
