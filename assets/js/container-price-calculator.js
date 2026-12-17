(() => {
  const root = document.querySelector('.container-calculator');
  if (!root) return;
  const ui = JSON.parse(root.dataset.strings);
  const decimal = new Intl.NumberFormat(ui.locale, {minimumFractionDigits: 2, maximumFractionDigits: 2});

  const managedControlPlaneFee = 4900;
  const controlPlaneStorageGb = 240;
  const controlPlaneStoragePrice = 3.60;
  const minWorkers = 3;
  const maxWorkers = 10;

  const cpSizes = {
    c4r8: { label: '4 vCPU / 8 GB', monthly: 760 },
    c8r16: { label: '8 vCPU / 16 GB', monthly: 1520 },
    c16r32: { label: '16 vCPU / 32 GB', monthly: 3040 }
  };

  const workerCatalog = [
    { id: 'b2.c4r8', label: 'Standard · 4 vCPU / 8 GB', monthly: 760 },
    { id: 'b2.c4r16', label: 'Standard · 4 vCPU / 16 GB', monthly: 1200 },
    { id: 'b2.c8r16', label: 'Standard · 8 vCPU / 16 GB', monthly: 1520 },
    { id: 'b2.c8r32', label: 'Standard · 8 vCPU / 32 GB', monthly: 2400 },
    { id: 'b2.c16r32', label: 'Standard · 16 vCPU / 32 GB', monthly: 3040 },
    { id: 'l2.c4r8.100', label: ui.localDisk + ' · 4 vCPU / 8 GB · 100 GB NVMe', monthly: 860 },
    { id: 'l2.c4r8.500', label: ui.localDisk + ' · 4 vCPU / 8 GB · 500 GB NVMe', monthly: 1260 },
    { id: 'l2.c4r8.1000', label: ui.localDisk + ' · 4 vCPU / 8 GB · 1000 GB NVMe', monthly: 1760 },
    { id: 'l2.c8r16.100', label: ui.localDisk + ' · 8 vCPU / 16 GB · 100 GB NVMe', monthly: 1620 },
    { id: 'l2.c8r16.500', label: ui.localDisk + ' · 8 vCPU / 16 GB · 500 GB NVMe', monthly: 2020 },
    { id: 'l2.c8r16.1000', label: ui.localDisk + ' · 8 vCPU / 16 GB · 1000 GB NVMe', monthly: 2520 },
    { id: 'l2.c16r32.100', label: ui.localDisk + ' · 16 vCPU / 32 GB · 100 GB NVMe', monthly: 3140 },
    { id: 'l2.c16r32.500', label: ui.localDisk + ' · 16 vCPU / 32 GB · 500 GB NVMe', monthly: 3540 },
    { id: 'l2.c16r32.1000', label: ui.localDisk + ' · 16 vCPU / 32 GB · 1000 GB NVMe', monthly: 4040 },
    { id: 'gpu.l2.c4r16.125.a2', label: 'GPU · 4 vCPU / 16 GB · 125 GB NVMe · 1x A2', monthly: 3345 },
    { id: 'gpu.l2.c8r32.250.a2', label: 'GPU · 8 vCPU / 32 GB · 250 GB NVMe · 1x A2', monthly: 4670 },
    { id: 'gpu.b2.c4r8.a2', label: 'GPU · 4 vCPU / 8 GB · 1x A2', monthly: 2780 },
    { id: 'gpu.b2.c8r16.a2', label: 'GPU · 8 vCPU / 16 GB · 1x A2', monthly: 3540 }
  ];

  const state = {
    cpNodes: 3,
    cpSize: 'c4r8',
    storageType: 'none',
    storageGb: 100,
    workers: [{ id: 'b2.c4r8', qty: minWorkers }]
  };

  function track(action, name) {
    if (window._paq && window._paq.push) {
      window._paq.push(['trackEvent', 'Calculator', action, name]);
    }
  }

  function money(value, suffix) {
    return value.toLocaleString(ui.locale, { maximumFractionDigits: 0 }) + ' SEK' + (suffix || '');
  }

  function findWorker(id) {
    return workerCatalog.find(function (item) { return item.id === id; }) || workerCatalog[0];
  }

  function workerCount() {
    return state.workers.reduce(function (sum, worker) { return sum + worker.qty; }, 0);
  }

  function workerTotal() {
    return state.workers.reduce(function (sum, worker) {
      return sum + findWorker(worker.id).monthly * worker.qty;
    }, 0);
  }

  function storageRate() {
    return state.storageType === 'fast' ? 3.60 : 1.20;
  }

  function storageTotal() {
    if (state.storageType === 'none') return 0;
    return state.storageGb * storageRate();
  }

  const get = selector => root.querySelector(selector);
  const list = get('[data-worker-list]');
  const cpSelect = get('[data-cp-size]');
  const capacity = get('[data-storage-gb]');
  const addButton = get('[data-add-worker]');

  // Keep the native menu and let long configurations wrap in the closed control.
  function setSize(select, item) {
    select.nextElementSibling.textContent = item.label;
    const cost = document.createElement('small');
    cost.textContent = money(item.monthly, ui.perNode);
    select.nextElementSibling.append(cost);
  }

  function addOption(select, id, item) {
    const price = money(item.monthly, ui.perNode);
    const option = new Option(item.label + ' · ' + price, id);
    option.dataset.size = item.label;
    option.dataset.price = price;
    select.add(option);
  }

  function change(name) {
    update();
    track('Container Config Change', name);
  }

  function renderWorkers() {
    list.replaceChildren();
    state.workers.forEach((worker, index) => {
      const row = get('[data-worker-template]').content.firstElementChild.cloneNode(true);
      const select = row.querySelector('select');
      const minus = row.querySelector('[data-worker-minus]');
      const plus = row.querySelector('[data-worker-plus]');
      const remove = row.querySelector('[data-worker-remove]');
      const number = index + 1;
      select.setAttribute('aria-label', ui.instance + ' ' + number);
      minus.setAttribute('aria-label', ui.minus + ' ' + number);
      plus.setAttribute('aria-label', ui.plus + ' ' + number);
      remove.setAttribute('aria-label', ui.remove + ' ' + number);
      workerCatalog.forEach(item => addOption(select, item.id, item));
      select.value = worker.id;
      setSize(select, findWorker(worker.id));

      select.addEventListener('change', () => {
        worker.id = select.value;
        setSize(select, findWorker(worker.id));
        change('Worker flavor');
      });

      // Keep the controls in place for repeated clicks and keyboard navigation.
      minus.addEventListener('click', () => {
        worker.qty--;
        change('Worker quantity');
      });
      plus.addEventListener('click', () => {
        worker.qty++;
        change('Worker quantity');
      });
      remove.addEventListener('click', () => {
        state.workers.splice(index, 1);
        renderWorkers();
        change('Worker row removed');
        const next = list.children[index] || list.lastElementChild;
        next.querySelector('select').focus();
      });
      list.append(row);
    });
  }

  function update() {
    const cpNodeCost = state.cpNodes * cpSizes[state.cpSize].monthly;
    const cp = managedControlPlaneFee + cpNodeCost + controlPlaneStorageGb * controlPlaneStoragePrice;
    const workers = workerTotal();
    const storage = storageTotal();
    const estimate = cp + workers + storage;
    const count = workerCount();

    Array.from(list.children).forEach((row, i) => {
      const qty = state.workers[i].qty;
      row.querySelector('[data-qty]').textContent = qty;
      row.querySelector('[data-worker-minus]').disabled = count <= minWorkers || qty <= 1;
      row.querySelector('[data-worker-plus]').disabled = count >= maxWorkers;
      const remove = row.querySelector('[data-worker-remove]');
      remove.hidden = state.workers.length === 1;
      remove.disabled = count - qty < minWorkers;
    });
    addButton.disabled = count >= maxWorkers;
    get('[data-storage-gb-row]').hidden = state.storageType === 'none';
    get('[data-storage-step="-100"]').disabled = !state.storageGb;
    get('[data-unit-price]').textContent = decimal.format(storageRate()) + ' ' + ui.unitPrice;
    get('[data-total]').textContent = Math.round(estimate).toLocaleString(ui.locale);
    get('[data-hourly]').textContent = ui.hourly.replace('%s', decimal.format(estimate / 720));
    get('[data-cp-total]').textContent = money(cp);
    get('[data-worker-total]').textContent = money(workers);
    get('[data-storage-total]').textContent = money(storage);
    get('[data-cp-share]').setAttribute('stroke-dasharray', (100 * cp / estimate) + ' 100');
    get('[data-nodes-share]').setAttribute('stroke-dasharray', (100 * (cp + workers) / estimate) + ' 100');
    root.dispatchEvent(new CustomEvent('clusterestimate', {
      detail: { cpNodes: state.cpNodes, cpNodeCost, count, storageType: state.storageType, storageGb: state.storageGb, costs: [cp, workers, storage] }
    }));
    get('[data-cp-cost]').textContent = state.cpNodes + ' × ' + money(cpSizes[state.cpSize].monthly);
  }

  Object.entries(cpSizes).forEach(([id, item]) => addOption(cpSelect, id, item));
  cpSelect.addEventListener('change', () => {
    state.cpSize = cpSelect.value;
    setSize(cpSelect, cpSizes[state.cpSize]);
    change('Control plane size');
  });

  root.querySelectorAll('[name="container-cp-nodes"]').forEach(input => {
    input.addEventListener('change', () => {
      state.cpNodes = Number(input.value);
      change('Control plane nodes');
    });
  });
  root.querySelectorAll('[name="container-storage-type"]').forEach(input => {
    input.addEventListener('change', () => {
      state.storageType = input.value;
      change('Storage type');
    });
  });
  capacity.addEventListener('input', () => {
    state.storageGb = Math.max(0, capacity.valueAsNumber || 0);
    change('Storage capacity');
  });
  capacity.addEventListener('blur', () => {
    capacity.value = state.storageGb;
  });
  root.querySelectorAll('[data-storage-step]').forEach(button => {
    button.addEventListener('click', () => {
      state.storageGb = Math.max(0, state.storageGb + Number(button.dataset.storageStep));
      capacity.value = state.storageGb;
      change('Storage capacity');
    });
  });
  addButton.addEventListener('click', () => {
    state.workers.push({ id: 'b2.c4r8', qty: 1 });
    renderWorkers();
    change('Worker row added');
    list.lastElementChild.querySelector('select').focus();
  });
  root.querySelectorAll('[data-calculator-cta]').forEach(link => {
    link.addEventListener('click', () => track('Container CTA', link.dataset.calculatorCta));
  });

  const explain = get('.kc-explain');
  const method = get('#kc-method');
  explain.addEventListener('click', () => {
    method.hidden = !method.hidden;
    explain.setAttribute('aria-expanded', String(!method.hidden));
  });

  get('[data-fee]').textContent = money(managedControlPlaneFee);
  get('[data-disk-cost]').textContent = money(controlPlaneStorageGb * controlPlaneStoragePrice);
  get('[data-disk-size]').textContent = controlPlaneStorageGb;
  get('[name="container-cp-nodes"][value="' + state.cpNodes + '"]').checked = true;
  get('[name="container-storage-type"][value="' + state.storageType + '"]').checked = true;
  cpSelect.value = state.cpSize;
  setSize(cpSelect, cpSizes[state.cpSize]);
  capacity.value = state.storageGb;
  renderWorkers();
  update();
  get('.kc-panel').hidden = false;
})();
