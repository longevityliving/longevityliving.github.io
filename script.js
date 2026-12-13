(() => {
  const form = document.getElementById('ebook-form');
  if (!form) return;

  const endpoint = 'https://script.google.com/macros/s/AKfycby7Vf5dQJyqHWx2bH-xaILIT0m7HStM_WbpPexDLsip2gk_b1l2N4haPprXc5qubACJ/exec';
  const emailInput = document.getElementById('email');
  const submitButton = form.querySelector('button[type="submit"]');
  const successMessage = document.getElementById('form-message');
  const errorMessage = document.getElementById('form-error');
  const defaultButtonText = submitButton.textContent;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    successMessage.hidden = true;
    errorMessage.hidden = true;
    submitButton.disabled = true;
    submitButton.textContent = 'Sending…';

    try {
      const formData = new FormData();
      formData.append('email', emailInput.value.trim());
      const response = await fetch(endpoint, { method: 'POST', body: formData });
      if (!response.ok) throw new Error('Email submission failed');
      form.hidden = true;
      successMessage.hidden = false;
    } catch (error) {
      errorMessage.hidden = false;
      submitButton.disabled = false;
      submitButton.textContent = defaultButtonText;
    }
  });
})();
