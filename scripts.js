/* i should probably comment on this as well, because i dont fully understand what this does. this code is a mixture of scanning through basically every result on google for "github pages form to google sheets" and being on call with a friend who has a degree in this kind of thing for like, 2 hours. i definitely couldnt have done it alone, i understand now why you advised against something like this for this project, and i really underestimated how hard it would be and thought it would be a fantastic fit for the site. next time, im just gonna try to figure out something to do instead instead of being cocky. at least it works, i guess. it was also really funny when i changed the status messages from "submit" "yes" and "no" to actual responsive messages, didnt test, committed and pushed confidently, only for it to immediately break because of course it did. backslashes are important. i should know that i literally mod video games. */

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
