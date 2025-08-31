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