let clickableElements = [];
let matchedElements = [];
let currentIndex = 0;

// Visible check
function isVisible(el) {
  return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
}

// Extract text
function getElementText(el) {
  return (
    el.innerText ||
    el.textContent ||
    el.value ||
    el.getAttribute('aria-label') ||
    el.getAttribute('title') ||
    ''
  ).trim();
}

// Scan clickable elements
function scanClickableElements() {
  clickableElements = [];

  const allElements = document.querySelectorAll('*');

  allElements.forEach((el) => {
    const style = window.getComputedStyle(el);

    const isClickable =
      el.tagName === 'A' ||
      el.tagName === 'BUTTON' ||
      (el.tagName === 'DIV' && (el.onclick || style.cursor === 'pointer')) ||
      el.onclick ||
      el.getAttribute('role') === 'button' ||
      style.cursor === 'pointer';
    if (!isClickable) return;

    const text = getElementText(el);

    if (text.length === 0) return;

    if (text.length > 80) return;

    if (!isVisible(el)) return;

    clickableElements.push({
      element: el,
      text: text.toLowerCase(),
    });
  });

  console.log('Scanned:', clickableElements.length);
}

// Remove all highlights
function clearHighlights() {
  clickableElements.forEach((item) => {
    item.element.classList.remove('shortcut-highlight');

    item.element.classList.remove('shortcut-selected');

    // Remove fake hover
    item.element.dispatchEvent(
      new MouseEvent('mouseleave', {
        bubbles: true,
      })
    );
  });
}

// Search elements
function searchElements(query) {
  clearHighlights();

  matchedElements = [];

  currentIndex = 0;

  if (!query) return;

  const lowerQuery = query.toLowerCase();

  clickableElements.forEach((item) => {
    if (item.text.includes(lowerQuery)) {
      matchedElements.push(item.element);

      item.element.classList.add('shortcut-highlight');
    }
  });

  highlightCurrent();
}

// Highlight current selected item
function highlightCurrent() {
  matchedElements.forEach((el) => {
    el.classList.remove('shortcut-selected');

    // Remove old hover
    el.dispatchEvent(
      new MouseEvent('mouseleave', {
        bubbles: true,
      })
    );
  });

  if (matchedElements.length === 0) return;

  const current = matchedElements[currentIndex];

  // Trigger website's native hover
  current.dispatchEvent(
    new MouseEvent('mouseenter', {
      bubbles: true,
    })
  );

  // Fallback style
  current.classList.add('shortcut-selected');

  current.scrollIntoView({
    behavior: 'smooth',
    block: 'center',
  });
}

// Next result
function nextMatch() {
  if (matchedElements.length === 0) return;

  currentIndex++;

  if (currentIndex >= matchedElements.length) {
    currentIndex = 0;
  }

  highlightCurrent();
}

// Previous result
function previousMatch() {
  if (matchedElements.length === 0) return;

  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = matchedElements.length - 1;
  }

  highlightCurrent();
}

// Click current selected
function clickCurrentMatch() {
  if (matchedElements.length === 0) return;

  matchedElements[currentIndex].click();
}

// Initial scan
scanClickableElements();
