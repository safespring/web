// Keep the worksheet in the current document. Do not send or persist answers.
(() => {
  const sheet = document.querySelector('.guide-worksheet');
  if (!sheet) return;
  const answers = [...sheet.querySelectorAll('textarea')];
  const boxes = [...sheet.querySelectorAll('input[type="checkbox"]')];
  const meter = sheet.querySelector('.guide-meter');
  const actions = sheet.querySelector('.guide-actions');

  function update() {
    const checked = boxes.filter(box => box.checked).length;
    meter.querySelector('progress').value = checked;
    meter.querySelector('output').textContent = checked + ' / ' + boxes.length;
  }

  function preparePrint() {
    for (const field of answers) {
      field.nextElementSibling.textContent = field.value;
    }
  }

  sheet.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  window.addEventListener('beforeprint', preparePrint);
  window.addEventListener('afterprint', () => {
    document.body.classList.remove('guide-print-sheet');
    for (const field of answers) field.nextElementSibling.textContent = '';
  });
  actions.addEventListener('click', event => {
    const button = event.target.closest('button[data-print]');
    if (!button) return;
    document.body.classList.toggle('guide-print-sheet', button.dataset.print === 'worksheet');
    preparePrint();
    window.print();
  });
  update();
  meter.hidden = actions.hidden = false;
})();
