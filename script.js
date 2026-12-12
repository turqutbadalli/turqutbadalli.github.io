
// Smooth navigation
document.querySelectorAll('.navbar nav a').forEach(link => {
    link.addEventListener('click', function () {
        document.querySelectorAll('.navbar nav a').forEach(item => {
            item.classList.remove('active');
        });

        this.classList.add('active');
    });
});

// Simple scroll animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

console.log("Welcome to Turqut Badalli's portfolio!");
