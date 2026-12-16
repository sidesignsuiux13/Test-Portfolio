const motion = matchMedia('(prefers-reduced-motion: reduce)');
let scrolling;
function configureScroll() {
  scrolling?.destroy();
  scrolling = motion.matches || !window.Lenis ? null : new Lenis({
    autoRaf: true, smoothWheel: true, anchors: true, allowNestedScroll: true
  });
  document.documentElement.classList.toggle('smooth-wheel', Boolean(scrolling));
}
configureScroll();
motion.addEventListener('change', configureScroll);

const contact = document.createElement('dialog');
contact.className = 'email-dialog';
contact.setAttribute('aria-labelledby', 'email-heading');
contact.innerHTML = `<button class="dismiss" aria-label="Close contact popup">×</button>
<h2 id="email-heading">Contact me.</h2>
<p class="email-address">sidesignsux@gmail.com</p>
<button class="pill copy-email">Copy email</button>
<p class="email-status" role="status"></p>`;
document.body.append(contact);
const address = contact.querySelector('.email-address');
const status = contact.querySelector('.email-status');
function openContact() {
  status.textContent = '';
  contact.showModal();
  scrolling?.stop();
  contact.querySelector('.copy-email').focus();
}
document.querySelectorAll('[data-contact]').forEach(button => button.addEventListener('click', openContact));
contact.querySelector('.dismiss').onclick = () => contact.close();
contact.onclose = () => {
  scrolling?.start();
  if (location.hash === '#contact') history.replaceState(null, '', location.pathname + location.search);
};
contact.onclick = event => {
  if (event.target !== contact) return;
  const bounds = contact.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) contact.close();
};
contact.querySelector('.copy-email').onclick = async () => {
  try {
    await navigator.clipboard.writeText(address.textContent);
    status.textContent = 'Email copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = document.execCommand('copy') ? 'Email copied.' : 'Select and copy the email address.';
  }
};
if (location.hash === '#contact') openContact();
