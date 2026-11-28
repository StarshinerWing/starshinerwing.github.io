const scriptURL = 'https://script.google.com/macros/s/AKfycbzFADi1MC-cgMzcL3gm53g8XTaNEzD4iFKvKdquawzkEKFH1jlsLUhYj_QHvdhmcCXH/exec';
  const form = document.getElementById('contact-form');
  const status = document.getElementById('status');

  form.addEventListener('submit', e => {
    e.preventDefault();
    status.textContent = 'Submitting form...';
    fetch(scriptURL, { method: 'POST', body: new FormData(form) })
      .then(() => {
        status.textContent = 'Message sent to inbox! I\'ll get to it when I can!';
        form.reset();
      })
      .catch(() => {
        status.textContent = 'There was a problem submitting your message. Please contact me another way and I\'ll get to it when I can!';
      });
  });
