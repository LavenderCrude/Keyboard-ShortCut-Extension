function createOverlay() {
  if (document.getElementById('shortcut-search-box')) return;

  const container = document.createElement('div');
  container.id = 'shortcut-overlay';

  const input = document.createElement('input');

  input.id = 'shortcut-search-box';

  input.type = 'text';

  input.placeholder = 'Search links/buttons...';

  // FORCE styles directly
  input.style.color = '#000';
  input.style.background = 'rgba(255,255,255,0.35)';
  input.style.webkitTextFillColor = '#000';

  container.appendChild(input);

  document.body.appendChild(container);

  input.focus();

  // Search while typing
  input.addEventListener('input', (e) => {
    searchElements(e.target.value);
  });
}

function removeOverlay() {
  const overlay = document.getElementById('shortcut-overlay');

  if (overlay) {
    overlay.remove();
  }

  clearHighlights();
}
