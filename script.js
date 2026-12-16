// AUCTYRA barbershop demo — configure these details before showing a live booking flow.
const WHATSAPP_NUMBER = "10000000000"; // International format, digits only. Replace with the shop's number.
const SHOP_PHONE = "+10000000000";     // Replace with the shop's phone number.

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".nav-right");
menuButton.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuButton.classList.toggle("active", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mobileNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mobileNav.classList.remove("open");
  menuButton.classList.remove("active");
  menuButton.setAttribute("aria-expanded", "false");
}));

const message = encodeURIComponent("Hello! I'd like to ask about booking an appointment at The Gentlemen's Club.");
document.querySelectorAll(".whatsapp-link").forEach(link => {
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
});
document.querySelectorAll(".phone-link").forEach(link => link.href = `tel:${SHOP_PHONE}`);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal, .service-row, .barber-card, .gallery-item").forEach(item => {
  item.classList.add("reveal");
  observer.observe(item);
});
