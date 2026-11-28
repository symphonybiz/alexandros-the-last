const videoLink = document.querySelector('#video-launch');
const videoTemplate = document.querySelector('#video-embed');
const hasWebOrigin = ['https:', 'http:'].includes(window.location.protocol);

videoLink.addEventListener('click', (event) => {
  // YouTube requires a web referrer. A file preview can use the direct link.
  if (!hasWebOrigin || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return;
  }

  event.preventDefault();
  const player = videoTemplate.content.firstElementChild.cloneNode(true);
  videoLink.replaceWith(player);
  player.focus();
});
