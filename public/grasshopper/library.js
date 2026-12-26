for (const item of document.querySelectorAll('article')) {
  const choices = item.querySelector('.variations');
  const stage = item.querySelector('.stage');
  const poster = stage.querySelector('.render');
  const play = stage.querySelector('.play');
  const video = stage.querySelector('video');
  const close = stage.querySelector('.close');
  const caption = item.querySelector('.caption');
  let credit = caption.textContent;
  function toggle(active) {
    stage.classList.toggle('playing', active);
    video.hidden = close.hidden = !active;
    play.hidden = poster.hidden = active;
    caption.textContent = active ? video.getAttribute('aria-label') + ' · No audio' : credit;
    if (!active) video.pause();
  }
  if (choices) {
    choices.hidden = false;
    for (const button of choices.children) {
      button.addEventListener('click', () => {
        for (const other of choices.children) other.setAttribute('aria-pressed', String(button === other));
        poster.src = button.querySelector('img').src;
        poster.alt = button.dataset.alt;
        credit = button.dataset.credit;
        toggle(false);
      });
    }
  }
  play.addEventListener('click', async event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    for (const other of document.querySelectorAll('video')) if (other !== video) other.pause();
    toggle(true);
    video.focus();
    try {
      await video.play();
    } catch (err) {
      if (err.name !== 'AbortError' && !video.hidden) {
        toggle(false);
        caption.textContent = 'This browser could not play the preview.';
        const link = document.createElement('a');
        link.href = play.href;
        link.textContent = ' Open the MP4';
        link.style.textDecoration = 'underline';
        caption.append(link);
      }
    }
  });
  function stop() {
    toggle(false);
    play.focus();
  }
  close.addEventListener('click', stop);
  stage.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !video.hidden && !document.fullscreenElement) stop();
  });
}
