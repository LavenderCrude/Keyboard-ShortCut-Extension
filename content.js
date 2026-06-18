let overlayVisible = false;

let altPressed = false;
let kPressed = false;

// Key Down
document.addEventListener('keydown', (e) => {
  const active = document.activeElement;

  const isTyping =
    active.tagName === 'INPUT' ||
    active.tagName === 'TEXTAREA' ||
    active.isContentEditable;

  // Allow shortcut inside our own search box
  const insideSearch = active.id === 'shortcut-search-box';

  // Ignore typing elsewhere
  if (isTyping && !insideSearch) return;

  // Track ALT
  if (e.key === 'Alt') {
    altPressed = true;
  }

  // Track K
  if (altPressed && e.key.toLowerCase() === 'k') {
    kPressed = true;
  }

  // ALT + K + J
  if (altPressed && kPressed && e.key.toLowerCase() === 'j') {
    e.preventDefault();

    if (overlayVisible) {
      removeOverlay();
      overlayVisible = false;
    } else {
      createOverlay();
      overlayVisible = true;
    }

    // Reset keys
    altPressed = false;
    kPressed = false;
  }

  // ESC close
  if (e.key === 'Escape') {
    removeOverlay();
    overlayVisible = false;
  }

  // TAB navigation
  if (overlayVisible && e.key === 'Tab') {
    e.preventDefault();

    if (e.shiftKey) {
      previousMatch();
    } else {
      nextMatch();
    }
  }

  // ENTER click
  if (overlayVisible && e.key === 'Enter') {
    e.preventDefault();

    clickCurrentMatch();
  }
});

// Key Up
document.addEventListener('keyup', (e) => {
  if (e.key === 'Alt') {
    altPressed = false;
  }

  if (e.key.toLowerCase() === 'k') {
    kPressed = false;
  }
});
