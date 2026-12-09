// These controls only print the worksheet. No contact form or submission handler.
(() => {
  const sheet = document.querySelector('.guide-worksheet');
  if (!sheet) return;
  const actions = sheet.querySelector('.guide-actions');
  const fields = [...sheet.querySelectorAll('.guide-field')].map(wrapper => {
    const input = wrapper.querySelector('textarea');
    input.addEventListener('focus', () => wrapper.classList.add('is-focused'));
    input.addEventListener('blur', () => wrapper.classList.remove('is-focused'));
    return { input, answer: wrapper.querySelector('.guide-answer') };
  });

  function preparePrint() {
    for (const { input, answer } of fields) answer.textContent = input.value;
  }

  window.addEventListener('beforeprint', preparePrint);
  window.addEventListener('afterprint', () => {
    document.body.classList.remove('guide-print-sheet');
    for (const { answer } of fields) answer.textContent = '';
  });
  actions.addEventListener('click', event => {
    const button = event.target.closest('button[data-print]');
    if (!button) return;
    document.body.classList.toggle('guide-print-sheet', button.dataset.print === 'worksheet');
    preparePrint();
    window.print();
  });
  actions.hidden = false;
})();
