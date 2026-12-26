const choices = document.querySelector('.choices');
const hero = document.querySelector('.hero');
const caption = document.querySelector('#caption');
const variations = {
  timber: 'A curved timber diagrid pavilion in a sunlit woodland clearing',
  concrete: 'A concrete diamond lattice beside the water in daylight',
  bronze: hero.alt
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
  let previous;
  again.onclick = () => download(previous);
  form.addEventListener('submit', event => {
    event.preventDefault();
    download(new URLSearchParams(new FormData(form)));
  });
  async function download(body) {
    if (submit.disabled) return;
    again.disabled = true;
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
      previous = body;
      const link = document.createElement('a');
      link.download = 'Circular-Diagrid.gh';
      link.href = URL.createObjectURL(file);
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      again.hidden = false;
      form.reset();
      form.hidden = true;
      statusLine.textContent = 'Your file is ready. Open it in Grasshopper to get started.';
      again.disabled = false;
      again.focus();
    } catch {
      statusLine.className = 'error';
      statusLine.textContent = 'The download is unavailable right now. Please try again in a moment.';
    } finally {
      again.disabled = false;
      submit.disabled = false;
      label.textContent = 'Download free definition';
    }
  }
}
