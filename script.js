// Skill animation when visible
const options = {
    threshold: 0.3
};
 
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("active");
 
            // Animate bars only when the skills section appears
            let bars = document.querySelectorAll('.progress');
            bars.forEach(bar => {
                let value = bar.getAttribute('data-value');
                bar.style.width = value + "%";
            });
        }
    });
}, options);
 
// Reveal animations
const reveals = document.querySelectorAll('.reveal');
reveals.forEach(r => observer.observe(r));