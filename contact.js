const inquiry = document.querySelector('#inquiry');
const draft = document.querySelector('#draft');
const message = document.querySelector('#message');

inquiry.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(inquiry);
  message.value = [
    'Hi Dhanunjay,',
    '',
    'I’m interested in ' + fields.get('service') + '.',
    fields.get('details'),
    '',
    fields.get('name') + ' | ' + fields.get('email')
  ].join('\n');
  draft.hidden = false;
  message.focus();
  message.select();
});
