document.addEventListener("DOMContentLoaded", () => {
  // Branded logo preloader: dismiss after the page assets finish loading.
  const preloader = document.getElementById("sitePreloader");
  const hidePreloader = () => {
    if (!preloader || preloader.classList.contains("is-hidden")) return;
    preloader.classList.add("is-hidden");
    window.setTimeout(() => preloader.remove(), 650);
  };
  if (document.readyState === "complete") hidePreloader();
  else window.addEventListener("load", hidePreloader, { once: true });
  // Keep the page usable if a third-party asset is slow or unavailable.
  window.setTimeout(hidePreloader, 3500);

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Close the mobile navigation after a section link is selected.
  document.querySelectorAll("#mainNav .nav-link, #mainNav .nav-cta").forEach(link => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("mainNav");
      if (menu && menu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // The static website uses an email-compose handoff; no backend is required.
  const form = document.getElementById("enquiryForm");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = encodeURIComponent("Website Enquiry - Al Motmayz Building Materials LLC");
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nCompany: ${data.get("company") || "Not provided"}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nCategory: ${data.get("category") || "Not specified"}\n\nRequirements:\n${data.get("message")}`
      );
      window.location.href = `mailto:sales@ambmllc.com?subject=${subject}&body=${body}`;
    });
  }

  // Featured products horizontal slider controls.
  const productTrack = document.getElementById("productSlider");
  const productPrev = document.querySelector(".product-prev");
  const productNext = document.querySelector(".product-next");
  if (productTrack && productPrev && productNext) {
    const scrollAmount = () => Math.max(280, Math.round(productTrack.clientWidth * 0.78));
    productPrev.addEventListener("click", () => productTrack.scrollBy({ left: -scrollAmount(), behavior: "smooth" }));
    productNext.addEventListener("click", () => productTrack.scrollBy({ left: scrollAmount(), behavior: "smooth" }));
  }


  // Reveal the back-to-top control after the visitor scrolls down.
  const backToTop = document.querySelector(".back-to-top");
  const updateBackToTop = () => {
    if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 420);
  };
  updateBackToTop();
  window.addEventListener("scroll", updateBackToTop, { passive: true });

  // Respect the visitor's reduced-motion preference by disabling auto-rotation.
  const heroCarousel = document.getElementById("mainHeroSlider");
  if (heroCarousel && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches && window.bootstrap) {
    bootstrap.Carousel.getOrCreateInstance(heroCarousel, { interval: false, ride: false }).pause();
  }

});
