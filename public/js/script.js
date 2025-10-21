const toggleBtn = document.getElementById('toggle-btn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

toggleBtn.addEventListener('click', () => {
  if (window.innerWidth <= 768) {
    // Móvil: mostrar/ocultar sidebar con overlay
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
  } else {
    // Desktop: colapsar/expandir sidebar
    sidebar.classList.toggle('collapsed');
  }
});

overlay.addEventListener('click', () => {
  sidebar.classList.remove('active');
  overlay.classList.remove('active');
});
