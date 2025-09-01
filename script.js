// Scrolls
document.querySelectorAll('a[data-target]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('data-target');

    if (targetId === "About") {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const target = document.getElementById(targetId);
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }

    history.replaceState(null, null, ' ');
  });
});

// Mobile
const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobileMenu");
    const closeBtn = document.getElementById("closeBtn");

    hamburger.addEventListener("click", () => {
      mobileMenu.style.left = "0";
    });

    closeBtn.addEventListener("click", () => {
      mobileMenu.style.left = "-100%";
    });

    document.querySelectorAll(".mobile_menu a").forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.style.left = "-100%";
      });
    });