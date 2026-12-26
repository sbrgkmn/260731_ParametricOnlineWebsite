const choices = document.querySelector('.choices');
const hero = document.querySelector('.hero');
const caption = document.querySelector('#caption');
const variations = {
  timber: hero.alt,
  concrete: 'A concrete diamond lattice beside the water in daylight',
  bronze: 'A bronze diagrid tower lit from within at dusk'
};
choices.hidden = false;
for (const button of choices.children) {
  button.onclick = () => {
    const name = button.dataset.image;
    for (const item of choices.children) item.setAttribute('aria-pressed', String(item === button));
    hero.src = './' + name + '.webp';
    hero.alt = variations[name];
    caption.textContent = name === 'bronze' ? 'AI-generated concept' : 'Rhino geometry in an AI-generated setting';
  };
}

const form = document.querySelector('form');
const submit = form.querySelector('button');
const label = submit.querySelector('span');
const statusLine = document.querySelector('[role=status]');
const again = document.querySelector('#again');
if (window.fetch && window.URLSearchParams && URL.createObjectURL) {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const body = new URLSearchParams(new FormData(form));
    submit.disabled = true;
    label.textContent = 'Preparing your file…';
    statusLine.className = '';
    statusLine.textContent = '';
    try {
      const response = await fetch(form.action, {method:'POST', credentials:'omit', body});
      if (response.status === 400) {
        statusLine.className = 'error';
        statusLine.textContent = 'Check your email address and try again.';
        form.elements.email.focus();
        return;
      }
      if (!response.ok || !response.headers.get('Content-Type')?.startsWith('application/octet-stream')) throw Error();
      const file = await response.blob();
      const size = Number(response.headers.get('X-Definition-Bytes'));
      if (!file.size || (size && file.size !== size)) throw Error();
      again.href = URL.createObjectURL(file);
      again.hidden = false;
      form.reset();
      form.hidden = true;
      statusLine.textContent = 'Your file is ready. Open it in Grasshopper to get started.';
      again.focus();
      again.click();
    } catch (error) {
      if (error instanceof TypeError) {
        form.submit();
      } else {
        statusLine.className = 'error';
        statusLine.textContent = 'The download is unavailable right now. Please try again in a moment.';
      }
    } finally {
      submit.disabled = false;
      label.textContent = 'Download free definition';
    }
  });
}
