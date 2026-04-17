const text = "Data Analyst";
const typewriter = document.getElementById('typewriter');
let i = 0;

function type() {
    if (i < text.length) {
        typewriter.textContent += text.charAt(i);
        i++;
        setTimeout(type, 100);
    }
}

// Optional: Multiple roles
const roles = ["Data Analyst", "Problem Solver", "Visual Storyteller"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeExtended() {
    const typewriter = document.getElementById('typewriter');
    if (!typewriter) return;

    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typewriter.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriter.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 150;

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
    }

    setTimeout(typeExtended, typeSpeed);
}

// Theme Toggle Logic
function initTheme() {
    const toggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;

    toggleBtn.addEventListener('click', () => {
        const isDark = body.getAttribute('data-theme') === 'dark';
        if (isDark) {
            body.removeAttribute('data-theme');
            themeIcon.textContent = '🌙';
        } else {
            body.setAttribute('data-theme', 'dark');
            themeIcon.textContent = '☀️';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    typeExtended();
    initTheme();
});

