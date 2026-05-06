const darkModeToggle = document.getElementById('darkModeToggle');
const bodyElement = document.body;


window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    bodyElement.classList.add('light-mode');
  }
});


darkModeToggle.addEventListener('click', () => {
  bodyElement.classList.toggle('light-mode');

  if (bodyElement.classList.contains('light-mode')) {
    localStorage.setItem('theme', 'light');
  } else {
    localStorage.removeItem('theme');
  }
});


let vantaEffect = null;

window.addEventListener("load", () => {
  vantaEffect = VANTA.NET({
    el: "#vanta-bg",
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    color: 0x007bff,         
    backgroundColor: 0x111111,
    points: 10.0,       
    maxDistance: 20.0,       
    spacing: 15.0
  });
});


window.addEventListener('unload', () => {
  if (vantaEffect) vantaEffect.destroy();
});

const socialIcons = document.querySelectorAll('.social-icons a img');

socialIcons.forEach(icon => {
  icon.addEventListener('mouseenter', () => {
    icon.style.transform = 'scale(1.5)';
    icon.style.transition = 'transform 0.3s ease';
  });
  icon.addEventListener('mouseleave', () => {
    icon.style.transform = 'scale(1)';
  });
});
