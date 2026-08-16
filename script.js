// --- Mobil Menü Mantığı ---
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const body = document.querySelector("body");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
    // Menü açıkken scroll'u engelle
    body.style.overflow = navLinks.classList.contains("active") ? "hidden" : "auto";
});

// Linke tıklayınca menüyü kapat
document.querySelectorAll(".nav-links li a").forEach(n => n.addEventListener("click", () => {
    navLinks.classList.remove("active");
    hamburger.classList.remove("active");
    body.style.overflow = "auto";
}));

// --- Navbar Scroll Efekti ---
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// --- Scroll Reveal (Aşağı kaydırdıkça belirme efekti) ---
function reveal(){
    var reveals = document.querySelectorAll('.reveal');
    for(var i = 0; i < reveals.length; i++){
        var windowheight = window.innerHeight;
        var revealtop = reveals[i].getBoundingClientRect().top;
        var revealpoint = 100; // Biraz daha erken belirmesi için düşürüldü

        if(revealtop < windowheight - revealpoint){
            reveals[i].classList.add('active');
        }
    }
}
window.addEventListener('scroll', reveal);
reveal(); // Sayfa yüklendiğinde de kontrol et

// --- İstatistik Sayacı Animasyonu ---
const counters = document.querySelectorAll('.counter');
let hasCounted = false;
const speed = 100; // Hız artırıldı

const runCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 20);
            } else {
                // Binlik ayırıcı ekle (Örn: 1500 -> 1.500)
                counter.innerText = target.toLocaleString('tr-TR'); 
            }
        };
        updateCount();
    });
};

window.addEventListener('scroll', () => {
    const statsSection = document.querySelector('.stats');
    const position = statsSection.getBoundingClientRect().top;
    const screenPosition = window.innerHeight;

    if (position < screenPosition && !hasCounted) {
        runCounters();
        hasCounted = true;
    }
});

// --- Footer Yıl ---
document.getElementById("year").textContent = new Date().getFullYear();

// --- Hero Bölümü İçin Partikül Efekti (Işıl Işıl His İçin) ---
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        let particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Rastgele boyut (2px - 6px)
        let size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Rastgele yatay pozisyon
        particle.style.left = `${Math.random() * 100}vw`;
        
        // Rastgele animasyon süresi ve gecikme
        let duration = Math.random() * 10 + 5; // 5s - 15s
        let delay = Math.random() * 5;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        
        container.appendChild(particle);
    }
}

// Sayfa yüklendiğinde partikülleri oluştur
window.onload = () => {
    createParticles();
};