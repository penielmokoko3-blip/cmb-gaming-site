document.documentElement.classList.add('js');
const menu = document.getElementById('menu'), nav = document.getElementById('nav');
const toggle = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); } });
menu.addEventListener('click', () => toggle(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.tagName === 'A') toggle(false); });
const form = document.getElementById('form'), status = document.getElementById('status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const d = new FormData(form), mode = e.submitter ? e.submitter.value : 'mail';
  const to = 'congomarketbridgecmb243@gmail.com', subject = 'CMB - ' + d.get('subject');
  const body = `${d.get('message')}\n\n${d.get('name')}\n${d.get('company')}`;
  const q = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  if (mode === 'copy') {
    try { await navigator.clipboard.writeText(`${to}\n${subject}\n\n${body}`); status.textContent = form.dataset.copied; }
    catch { status.textContent = form.dataset.fail; }
    return;
  }
  if (mode === 'gmail') window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${to}&${q.replace('subject=', 'su=')}`, '_blank', 'noopener');
  else { const a = document.createElement('a'); a.href = `mailto:${to}?${q}`; a.click(); }
  status.textContent = form.dataset.ok;
});
const io = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }));
document.querySelectorAll('.r').forEach(el => io.observe(el));
