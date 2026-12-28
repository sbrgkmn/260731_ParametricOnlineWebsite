const choices = document.querySelector('.choices');
const hero = document.querySelector('.hero');
const caption = document.querySelector('#caption');
const variations = {
  render:hero.alt,before:'Original Rhino model with a twenty-meter roof',
  after:'Revised Rhino model with four additional meters of roof over the pool'
};
choices.hidden = false;
for (const button of choices.children) {
  button.onclick = () => {
    const name = button.dataset.image;
    for (const item of choices.children) item.setAttribute('aria-pressed', String(item === button));
    hero.src = './' + name + '.webp';
    hero.alt = variations[name];
    caption.textContent = name === 'render' ? 'AI-generated concept' : 'Rhino 8 viewport';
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
      link.download = 'Pavilion-Studio.zip';
      link.href = URL.createObjectURL(file);
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      again.hidden = false;
      form.reset();
      form.hidden = true;
      statusLine.textContent = 'Your file is ready. Extract the ZIP and open Guide.md to get started.';
      again.disabled = false;
      again.focus();
    } catch {
      statusLine.className = 'error';
      statusLine.textContent = 'The download is unavailable right now. Please try again in a moment.';
    } finally {
      again.disabled = false;
      submit.disabled = false;
      label.textContent = 'Download free exercise';
    }
  }
}

async function showFilms(){
  const endpoint = new URL(form.action);
  const response = await fetch(endpoint.origin + '/watch' + endpoint.pathname, {credentials:'omit'});
  if(!response.ok) return;
  const films=await response.json();
  const boxes=document.querySelectorAll('.films > div');
  let pending=Infinity;
  films.forEach(({at,id},i)=>{
    if(!id){
      pending=Math.min(pending,Date.parse(at)-Date.now());
      return;
    }
    if(!/^[A-Za-z0-9_-]{11}$/.test(id) || boxes[i].querySelector('iframe')) return;
    const player=document.createElement('iframe');
    player.title=boxes[i].querySelector('h2').textContent;
    player.loading='lazy';
    player.src='https://www.youtube-nocookie.com/embed/'+id;
    player.allowFullscreen=true;
    const link=document.createElement('a');
    link.textContent='Watch on YouTube ↗';
    link.href='https://youtu.be/'+id;
    boxes[i].querySelector('p').replaceChildren(player,link);
  });
  if(Number.isFinite(pending)) setTimeout(()=>showFilms().catch(()=>{}),Math.min(86400000,Math.max(60000,pending+2000)));
}
showFilms().catch(()=>{});
