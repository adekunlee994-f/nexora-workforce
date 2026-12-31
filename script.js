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
  const message = [
    'Hello NEXORA Workforce Solutions, I would like to make an enquiry.',
    '',
    'Name: ' + data.get('name'),
    'Email: ' + data.get('email'),
    'Enquiry type: ' + data.get('type'),
    '',
    'Message:',
    data.get('message')
  ].join('\\n');
  const url = 'https://wa.me/2347040388876?text=' + encodeURIComponent(message);
  document.querySelector('.form-status').textContent = 'Opening WhatsApp with your enquiry. Review the message and tap Send.';
  window.open(url, '_blank', 'noopener');
});