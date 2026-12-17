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

  // One shared listbox. The native selects own the values and change events.
  const sizeMenu = document.createElement('div');
  sizeMenu.id = 'kc-size-menu';
  sizeMenu.popover = 'auto';
  sizeMenu.setAttribute('role', 'listbox');
  if (sizeMenu.showPopover) get('.kc-panel').append(sizeMenu);
  let openSize, activeSize, search = '', clearSearch;
  function setupSizeMenu(select) {
    if (!sizeMenu.showPopover) return;
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'kc-size-trigger';
    trigger.setAttribute('role', 'combobox');
    trigger.setAttribute('aria-label', select.getAttribute('aria-label'));
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', sizeMenu.id);
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    select.parentElement.append(trigger);
    trigger.popoverTargetElement = sizeMenu;
    trigger.addEventListener('click', event => {
      event.preventDefault();
      if (openSize?.trigger === trigger) sizeMenu.hidePopover();
      else showSizes(trigger, select);
    });
    trigger.addEventListener('keydown', event => sizeKey(event, trigger, select));
  }

  function focusSize(row) {
    (row.querySelector('.kc-size-trigger') || row.querySelector('select')).focus();
  }

  function positionSizes() {
    if (!openSize) return;
    const box = openSize.trigger.getBoundingClientRect();
    const below = innerHeight - box.bottom - 16;
    const above = box.top - 16;
    const width = Math.min(innerWidth - 24, Math.max(box.width, 360));
    sizeMenu.style.width = width + 'px';
    const height = Math.min(348, sizeMenu.scrollHeight + 2);
    const up = below < height && above > below;
    Object.assign(sizeMenu.style, {
      left: Math.max(12, Math.min(box.right - width, innerWidth - width - 12)) + 'px',
      maxHeight: Math.min(348, Math.max(above, below)) + 'px',
      top: up ? 'auto' : box.bottom + 6 + 'px',
      bottom: up ? innerHeight - box.top + 6 + 'px' : 'auto'
    });
  }
  function highlightSize(index) {
    const { rows, trigger } = openSize;
    rows[activeSize]?.classList.remove('kc-active');
    activeSize = Math.max(0, Math.min(index, rows.length - 1));
    const row = rows[activeSize];
    row.classList.add('kc-active');
    trigger.setAttribute('aria-activedescendant', row.id);
    const top = row.offsetTop - (row.parentElement.querySelector('.kc-size-heading') ? 44 : 5);
    const bottom = row.offsetTop + row.offsetHeight + 5;
    if (top < sizeMenu.scrollTop) sizeMenu.scrollTop = top;
    else if (bottom > sizeMenu.scrollTop + sizeMenu.clientHeight) sizeMenu.scrollTop = bottom - sizeMenu.clientHeight;
  }
  function commitSize(index) {
    const { select, trigger } = openSize;
    sizeMenu.hidePopover();
    if (select.selectedIndex !== index) {
      select.selectedIndex = index;
      select.dispatchEvent(new Event('change', {bubbles: true}));
    }
    trigger.focus({preventScroll: true});
  }
  function showSizes(trigger, select) {
    if (openSize) sizeMenu.hidePopover();
    sizeMenu.replaceChildren();
    sizeMenu.setAttribute('aria-label', trigger.getAttribute('aria-label'));
    let category, section = sizeMenu;
    const rows = [...select.options].map((option, i) => {
      const parts = option.dataset.size.split(' · ');
      const group = parts.length > 1 ? parts.shift() : '';
      if (group && group !== category) {
        category = group;
        section = document.createElement('div');
        section.setAttribute('role', 'group');
        section.setAttribute('aria-label', group);
        sizeMenu.append(section);
        const heading = document.createElement('div');
        heading.className = 'kc-size-heading';
        heading.setAttribute('aria-hidden', 'true');
        heading.textContent = group;
        section.append(heading);
      }
      const row = document.createElement('div');
      row.id = 'kc-size-' + i;
      row.setAttribute('role', 'option');
      row.setAttribute('aria-selected', option.selected);
      row.setAttribute('aria-label', option.textContent);
      const spec = document.createElement('span');
      spec.textContent = parts.shift();
      if (parts.length) {
        const extras = document.createElement('small');
        extras.textContent = parts.join(' · ');
        spec.append(extras);
      }
      const price = document.createElement('span');
      price.textContent = option.dataset.price;
      row.append(spec, price);
      row.addEventListener('click', () => commitSize(i));
      section.append(row);
      return row;
    });
    openSize = { trigger, select, rows };
    trigger.setAttribute('aria-expanded', 'true');
    trigger.focus({preventScroll: true});
    sizeMenu.showPopover();
    positionSizes();
    const selected = rows[select.selectedIndex];
    sizeMenu.scrollTop = selected.parentElement === sizeMenu ? 0 : selected.parentElement.offsetTop - 5;
    highlightSize(select.selectedIndex);
    window.addEventListener('resize', positionSizes);
    window.addEventListener('scroll', positionSizes);
  }
  sizeMenu.addEventListener('beforetoggle', event => {
    if (event.newState !== 'closed' || !openSize) return;
    openSize.trigger.setAttribute('aria-expanded', 'false');
    openSize.trigger.removeAttribute('aria-activedescendant');
    openSize = null;
    search = '';
    window.removeEventListener('resize', positionSizes);
    window.removeEventListener('scroll', positionSizes);
  });

  function sizeKey(event, trigger, select) {
    const { key } = event;
    if (key === 'Tab' || key === 'Escape') {
      if (openSize) sizeMenu.hidePopover();
      return;
    }
    const typing = key.length === 1 && key !== ' ' && !event.ctrlKey && !event.metaKey && !event.altKey;
    if (!typing && !['ArrowUp', 'ArrowDown', 'Home', 'End', 'Enter', ' '].includes(key)) return;
    event.preventDefault();
    if (!openSize) {
      showSizes(trigger, select);
      if (key === 'Enter' || key === ' ') return;
    }
    if (key === 'Enter' || key === ' ') return commitSize(activeSize);
    if (typing) {
      clearTimeout(clearSearch);
      search += key.toLowerCase();
      clearSearch = setTimeout(() => { search = ''; }, 650);
      const match = [...select.options].findIndex(o => o.textContent.toLowerCase().startsWith(search));
      if (match >= 0) highlightSize(match);
      return;
    }
    const targets = {ArrowUp: activeSize - 1, ArrowDown: activeSize + 1, Home: 0, End: select.length - 1};
    highlightSize(targets[key]);
  }

  const svg = (parent, tag, attrs) => {
    const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
    parent.append(element);
    return element;
  };
  const group = (parent, x, y) => svg(parent, 'g', { transform: 'translate(' + x + ' ' + y + ')' });
  const path = (parent, d, fill, stroke = 'none', width = 1) =>
    svg(parent, 'path', { d, fill, stroke, 'stroke-width': width });
  const text = (parent, x, y, value, size = 13, anchor = 'middle', weight = 600) => {
    const label = svg(parent, 'text', { x, y, 'font-size': size, 'text-anchor': anchor, 'font-weight': weight });
    label.textContent = value;
    return label;
  };
  // Current instance IDs encode the configured vCPUs and RAM (c4r8 etc.).
  function nodeSizes(cpNodes) {
    const nodes = [];
    function add(id, quantity) {
      const match = id.match(/c(\d+)r(\d+)/);
      if (!match) return;
      for (let i = 0; i < quantity; i++) nodes.push({cpu: +match[1], ram: +match[2]});
    }
    add(state.cpSize, cpNodes);
    for (const worker of state.workers) add(worker.id, worker.qty);
    return nodes;
  }

  // Angles follow configured capacity. Keep separators narrower than tiny slices.
  function arc(chart, x, y, radius, width, start, sweep, color) {
    const gap = Math.min(3.2, sweep * .22);
    const point = angle => {
      const radians = angle * Math.PI / 180;
      return [x + radius * Math.cos(radians), y + radius * Math.sin(radians)];
    };
    const from = point(start + gap / 2);
    const to = point(start + sweep - gap / 2);
    const large = sweep - gap > 180 ? 1 : 0;
    return path(chart, 'M' + from + 'A' + radius + ' ' + radius + ' 0 ' + large + ' 1 ' + to, 'none', color, width);
  }

  // Each half has its own scale: a node's share of its group's CPU or RAM.
  function roleRings(chart, metrics, nodes, cpNodes, nodeTip) {
    const defs = svg(chart, 'defs', {});
    // Match the ring's outer radius and lift the arc to keep the top gap.
    svg(defs, 'path', { id: 'kc-role-label-arc', d: 'M-72 -10A72 72 0 0 1 72 -10' });
    const roles = [
      { key: 'cp', label: ui.control, start: 0, end: cpNodes, arcClass: 'kc-control-arc' },
      { key: 'workers', label: ui.workers, start: cpNodes, end: nodes.length, arcClass: 'kc-worker-arc' }
    ];
    roles.forEach(({ key, label, start, end, arcClass }, index) => {
      const ring = group(chart, index ? 270 : 90, 101);
      const heading = text(ring, 0, 0, '', 16);
      svg(heading, 'textPath', { href: '#kc-role-label-arc', startOffset: '50%' }).textContent = label;
      path(ring, 'M-44 0H44', 'none', '#C4E2F5');
      metrics.forEach(metric => {
        const cpu = metric.key === 'cpu';
        let angle = 180;
        for (let i = start; i < end; i++) {
          const sweep = 180 * nodes[i][metric.key] / metric[key];
          // Mirror the bottom arc so the same node starts on the left in both halves.
          if (!cpu) angle -= sweep;
          const segment = arc(ring, 0, 0, 65, 14, angle, sweep, cpu ? '#3C9BCD' : '#32CD32');
          segment.setAttribute('class', arcClass);
          nodeTip(segment, nodes[i], i);
          if (cpu) angle += sweep;
        }
        // Darker than the arcs for readable labels on Cloud Blue.
        const labels = svg(ring, 'g', { fill: cpu ? '#195F8C' : '#1D791D' });
        text(labels, 0, cpu ? -24 : 25, metric[key], 24, 'middle', 700);
        text(labels, 0, cpu ? -7 : 42, metric.unit, 13);
      });
    });
  }

  function renderRings(count) {
    const chart = get('.kc-visual');
    chart.replaceChildren();
    const { cpNodes, storageType, storageGb } = state;
    const nodes = nodeSizes(cpNodes);
    const storage = storageType === 'none' ? ui.none :
      storageGb.toLocaleString(ui.locale) + ' GB ' + (storageType === 'fast' ? 'SSD' : 'HDD');
    if (nodes.length !== cpNodes + count) {
      const message = ui.missing;
      chart.setAttribute('aria-label', message);
      text(chart, 180, 100, message);
      return;
    }
    const metrics = [
      { key: 'cpu', unit: 'vCPU' },
      { key: 'ram', unit: 'GB RAM' }
    ].map(metric => {
      const sum = list => list.reduce((value, node) => value + node[metric.key], 0);
      const cp = sum(nodes.slice(0, cpNodes));
      const workers = sum(nodes.slice(cpNodes));
      return { ...metric, cp, workers, total: cp + workers };
    });
    const [cpu, ram] = metrics;
    const summaries = [
      cpNodes + ' ' + ui.controlNodes.toLowerCase() + ', ' + cpu.cp + ' vCPU, ' + ram.cp + ' GB RAM',
      count + ' ' + ui.workers.toLowerCase() + ', ' + cpu.workers + ' vCPU, ' + ram.workers + ' GB RAM',
      ui.total + ' ' + cpu.total + ' vCPU, ' + ram.total + ' GB RAM',
      ui.extra + ' ' + storage
    ];
    chart.setAttribute('aria-label', summaries.join('. '));
    function nodeTip(parent, node, i) {
      const name = i < cpNodes ? ui.controlNode + ' ' + (i + 1) : ui.worker + ' ' + (i - cpNodes + 1);
      svg(parent, 'title', {}).textContent = name + ' · ' + node.cpu + ' vCPU / ' + node.ram + ' GB RAM';
    }

    roleRings(chart, metrics, nodes, cpNodes, nodeTip);
  }

  // Let long configurations wrap in the closed control.
  function setSize(select, item) {
    select.nextElementSibling.textContent = item.label;
    const cost = document.createElement('small');
    cost.textContent = money(item.monthly, ui.perNode);
    select.nextElementSibling.append(cost);
    const trigger = select.parentElement.querySelector('.kc-size-trigger');
    if (trigger) trigger.textContent = select.selectedOptions[0].textContent;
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
      setupSizeMenu(select);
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
        focusSize(next);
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
    // The total includes management and disk, but the control node row shows nodes only.
    get('[data-cp-total]').textContent = money(cpNodeCost);
    get('[data-worker-total]').textContent = money(workers);
    get('[data-storage-total]').textContent = money(storage);
    renderRings(count);
    get('[data-cp-cost]').textContent = state.cpNodes + ' × ' + money(cpSizes[state.cpSize].monthly);
  }

  Object.entries(cpSizes).forEach(([id, item]) => addOption(cpSelect, id, item));
  setupSizeMenu(cpSelect);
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
    focusSize(list.lastElementChild);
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
