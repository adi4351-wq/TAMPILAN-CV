// Smooth scrolling for navigation (if we add nav later)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

// Add animation to skill tags on hover
const skills = document.querySelectorAll(".skill");
skills.forEach((skill) => {
  skill.addEventListener("mouseenter", () => {
    skill.style.transform = "scale(1.1)";
    skill.style.transition = "transform 0.3s ease";
  });
  skill.addEventListener("mouseleave", () => {
    skill.style.transform = "scale(1)";
  });
});

// Animate sections on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document.querySelectorAll("section").forEach((section) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(20px)";
  section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(section);
});

// Typing effect for the tagline
const tagline = document.querySelector(".tagline");
const text = tagline.textContent;
tagline.textContent = "";
let i = 0;

function typeWriter() {
  if (i < text.length) {
    tagline.textContent += text.charAt(i);
    i++;
    setTimeout(typeWriter, 50);
  }
}

// Start typing effect when page loads
window.addEventListener("load", () => {
  setTimeout(typeWriter, 1000);
});

// Add a subtle parallax effect to the header
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  const scrolled = window.pageYOffset;
  const rate = scrolled * -0.5;
  header.style.transform = `translateY(${rate}px)`;
});

// Profile picture hover effect
const profilePic = document.querySelector(".profile-pic");
profilePic.addEventListener("mouseenter", () => {
  profilePic.style.transform = "scale(1.05) rotate(5deg)";
  profilePic.style.transition = "transform 0.3s ease";
});
profilePic.addEventListener("mouseleave", () => {
  profilePic.style.transform = "scale(1) rotate(0deg)";
});
