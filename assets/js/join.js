// Resizes the HelloAsso membership form to its content.
window.addEventListener('message', (event) => {
  if (!event.data || !event.data.height) return;
  const frame = document.getElementById('haWidget');
  const height = Number(event.data.height);
  if (frame && height > 0) frame.style.height = height + 'px';
});
