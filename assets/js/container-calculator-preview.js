// The node rings use the prices and events from the main calculator.
(() => {
  const root = document.querySelector('.container-calculator');
  if (!root) return;
  const ui = JSON.parse(root.dataset.strings);
  const get = selector => root.querySelector(selector);
  root.classList.add('kc-per-node');

  const sections = [...root.querySelectorAll('.kc-group')];
  const subtotals = sections.map(group => {
    const price = document.createElement('span');
    price.className = 'kc-subtotal';
    price.dataset.period = ui.month;
    group.append(price);
    return price;
  });
  const included = document.createElement('span');
  included.className = 'kc-included';
  included.textContent = ui.included;
  get('.kc-rate').after(included);
  get('#kc-cp').textContent = ui.controlNodes;
  get('[data-worker-list]').parentElement.append(get('#kc-workers small'));
  const contactLink = get('.kc-action');
  contactLink.classList.replace('kc-action', 'button');
  contactLink.querySelector('span').hidden = true;

  // One shared listbox. The native selects own the values and change events.
  const sizeMenu = document.createElement('div');
  sizeMenu.id = 'kc-size-menu';
  sizeMenu.popover = 'auto';
  sizeMenu.setAttribute('role', 'listbox');
  if (sizeMenu.showPopover) get('.kc-panel').append(sizeMenu);
  let openSize, activeSize, search = '', clearSearch;
  function syncSizeControls() {
    if (!sizeMenu.showPopover) return;
    for (const select of root.querySelectorAll('.kc-select select')) {
      const field = select.parentElement;
      let trigger = field.querySelector('.kc-size-trigger');
      if (!trigger) {
        trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'kc-size-trigger';
        trigger.setAttribute('role', 'combobox');
        trigger.setAttribute('aria-label', select.getAttribute('aria-label'));
        trigger.setAttribute('aria-expanded', 'false');
        trigger.setAttribute('aria-controls', sizeMenu.id);
        select.tabIndex = -1;
        select.setAttribute('aria-hidden', 'true');
        field.append(trigger);
        trigger.popoverTargetElement = sizeMenu;
        trigger.addEventListener('click', event => {
          event.preventDefault();
          if (openSize?.trigger === trigger) sizeMenu.hidePopover();
          else showSizes(trigger, select);
        });
        trigger.addEventListener('keydown', event => sizeKey(event, trigger, select));
      }
      trigger.textContent = select.selectedOptions[0].textContent;
    }
  }

  // Newly added worker rows receive focus from the base calculator.
  root.addEventListener('focusin', event => {
    if (event.target.matches('.kc-select select')) {
      event.target.parentElement.querySelector('.kc-size-trigger')?.focus();
    }
  });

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
    add(get('[data-cp-size]').value, cpNodes);
    for (const row of get('[data-worker-list]').children) {
      add(row.querySelector('select').value, Number(row.querySelector('[data-qty]').textContent));
    }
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

  function resources(chart, { cpNodes, count, storage, nodes }) {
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
      ui.extra + ' ' + (storage || ui.none)
    ];
    chart.setAttribute('aria-label', summaries.join('. '));
    function nodeTip(parent, node, i) {
      const name = i < cpNodes ? ui.controlNode + ' ' + (i + 1) : ui.worker + ' ' + (i - cpNodes + 1);
      svg(parent, 'title', {}).textContent = name + ' · ' + node.cpu + ' vCPU / ' + node.ram + ' GB RAM';
    }

    roleRings(chart, metrics, nodes, cpNodes, nodeTip);
  }

  const drawing = svg(get('.kc-amount'), 'svg', {
    class: 'kc-visual', viewBox: '0 0 360 180', fill: '#134769', role: 'img'
  });
  root.addEventListener('clusterestimate', event => {
    const { cpNodes, cpNodeCost, count, storageType, storageGb, costs } = event.detail;
    // The total includes management and disk, but the control node row shows nodes only.
    [cpNodeCost, costs[1], costs[2]].forEach((amount, index) => {
      subtotals[index].textContent = amount.toLocaleString(ui.locale, { maximumFractionDigits: 0 }) + ' SEK';
    });
    const storage = storageType === 'none' ? '' :
      storageGb.toLocaleString(ui.locale) + ' GB ' + (storageType === 'fast' ? 'SSD' : 'HDD');
    syncSizeControls();
    drawing.replaceChildren();
    resources(drawing, {cpNodes, count, storage, nodes: nodeSizes(cpNodes)});
  });
})();
