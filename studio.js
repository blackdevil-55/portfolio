const studio = document.querySelector('.studio');
const mode = document.querySelector('#mode');
const progress = document.querySelector('#progress');
const stops = [...document.querySelectorAll('.studio-stop')];
const stopLinks = [...document.querySelectorAll('.studio-toolbar nav a')];

function updateProgress() {
  const readingLine = window.innerHeight * 0.4;
  let current = 0;
  stops.forEach((stop, index) => {
    if (stop.getBoundingClientRect().top <= readingLine) current = index;
  });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    current = stops.length - 1;
  }
  progress.value = current;
  stopLinks.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

mode.hidden = false;
progress.hidden = false;
mode.addEventListener('click', () => {
  const current = stops[progress.value];
  const reading = studio.classList.toggle('reading-mode');
  mode.setAttribute('aria-pressed', String(reading));
  current.scrollIntoView({ behavior: 'instant' });
  updateProgress();
});
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
window.addEventListener('load', updateProgress);
updateProgress();

const demo = document.querySelector('#demo');
const result = document.querySelector('#demo-result');
const steps = document.querySelectorAll('#demo-steps li');
demo.hidden = false;
demo.addEventListener('click', () => {
  const complete = steps[0].hasAttribute('data-complete');
  steps.forEach((step) => step.toggleAttribute('data-complete', !complete));
  result.textContent = complete
    ? 'Ready for another sample inquiry.'
    : 'Sample lead recorded and confirmation queued. No email was sent.';
  demo.textContent = complete ? 'Run sample inquiry' : 'Reset demo';
});
