// Registra plugin
gsap.registerPlugin(ScrollTrigger);

// NAVBAR shrink on scroll leggero
gsap.to(".site-header", {
  scrollTrigger: {
    trigger: "body",
    start: "top top",
    end: "bottom top",
    scrub: true
  },
  backgroundColor: "rgba(5,6,10,0.96)",
  height: 56,
  duration: 0.3
});

// Animazione HERO
gsap.from(".hero-kicker", {
  y: 20,
  opacity: 0,
  duration: 0.6,
  delay: 0.2
});

gsap.from(".hero-title", {
  y: 30,
  opacity: 0,
  duration: 0.8,
  delay: 0.35
});

gsap.from(".hero-subtitle", {
  y: 20,
  opacity: 0,
  duration: 0.7,
  delay: 0.5
});

gsap.from(".hero-actions", {
  y: 20,
  opacity: 0,
  duration: 0.7,
  delay: 0.65
});

gsap.from(".hero-meta span", {
  y: 18,
  opacity: 0,
  duration: 0.5,
  delay: 0.8,
  stagger: 0.08
});

// Effetto floating sulla card preview
gsap.to("[data-animate='float']", {
  y: -8,
  duration: 3,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});

// Animazioni di sezione con ScrollTrigger
const upElements = gsap.utils.toArray("[data-animate='up']");
upElements.forEach(el => {
  gsap.to(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 80%",
      toggleActions: "play none none reverse"
    },
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power2.out"
  });
});

const fadeElements = gsap.utils.toArray("[data-animate='fade']");
fadeElements.forEach(el => {
  gsap.to(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
      toggleActions: "play none none reverse"
    },
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: "power2.out"
  });
});

const cardElements = gsap.utils.toArray("[data-animate='card']");
cardElements.forEach(el => {
  gsap.to(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
      toggleActions: "play none none reverse"
    },
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: "power2.out"
  });
});

const lineElements = gsap.utils.toArray("[data-animate='line']");
lineElements.forEach(el => {
  gsap.to(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
      toggleActions: "play none none reverse"
    },
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power2.out"
  });
});

// Scroll morbido per i link della navbar (nel caso il browser non lo faccia già)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    const targetId = link.getAttribute("href");
    if (targetId.length > 1) {
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 70,
          behavior: "smooth"
        });
      }
    }
  });
});