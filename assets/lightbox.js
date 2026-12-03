(() => {
  const lb = document.getElementById('lightbox'); if (!lb || !lb.showModal) return;
  const img = lb.querySelector('img');
  document.querySelectorAll('.thumb-btn').forEach(a => a.addEventListener('click', e => {
    e.preventDefault(); lb.classList.remove('sticker'); img.onload = null; img.style.width = ''; img.src = a.href; img.alt = a.dataset.alt; lb.showModal();
  }));
  lb.querySelector('.lb-close').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
})();
