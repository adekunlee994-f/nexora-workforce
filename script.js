const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('enquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`NEXORA website enquiry — ${data.get('type')}`);
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nEnquiry type: ${data.get('type')}\n\nMessage:\n${data.get('message')}`);
  document.querySelector('.form-status').textContent = 'Your email app will open with the enquiry prepared. Add NEXORA’s business email when it is available.';
  window.location.href = `mailto:hello@nexoraworkforce.com?subject=${subject}&body=${body}`;
});