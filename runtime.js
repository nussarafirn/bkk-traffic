// Stands in for the hosting runtime the page was written for: loads the data files, runs the calculations and redraws.
(() => {
  const data = {}, calcs = {}, drawings = {}, listeners = [];
  let cache = {}, state = 'loading', queued = false;
  let params = {ap: 'both', dir: 'all', m: 'fpl', mode: 'routes', tz: 'utc', months: [], hours: [], focus: '', lock: false};
  const value = (id) => {
    if (id in data) return data[id];
    if (!(id in cache)) cache[id] = calcs[id].fn(...calcs[id].inputs.map(value));
    return cache[id];
  };
  const run = (name) => document.querySelectorAll(`[data-draw="${name}"]`).forEach((el) => {
    const d = drawings[name];
    if (typeof d === 'function') d(el);
    else { if (!el._made) { el.replaceChildren(); el._made = d.mount(el); } d.update(el, el._made); }
  });
  const all = () => { cache = {}; listeners.forEach((f) => f()); Object.keys(drawings).forEach(run); };
  window.dash = {
    data: (id) => state === 'ok' ? {status: 'ok', data: value(id)} : {status: state, data: []},
    calc: (id, o) => { calcs[id] = o; },
    params: () => params,
    setParams: (o) => { params = {...params, ...o}; if (!queued) { queued = true; setTimeout(() => { queued = false; all(); }); } },
    onData: (f) => listeners.push(f),
    draw: (name, f) => { if (f) drawings[name] = f; else if (state === 'ok') run(name); },
    start: async () => {
      const get = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); return r; };
      try {
        const [csv, paths, land] = await Promise.all([get('data.csv').then((r) => r.text()), get('paths.json').then((r) => r.json()), get('land.json').then((r) => r.json())]);
        Object.assign(data, {traffic: d3.csvParse(csv.replace(/^\uFEFF/, '')), paths, land});
        state = 'ok';
        all();
        let width = innerWidth, timer;
        addEventListener('resize', () => { if (innerWidth === width) return; width = innerWidth; clearTimeout(timer); timer = setTimeout(all, 150); });
      } catch (e) {
        const p = document.createElement('p');
        p.textContent = 'The data did not load. Open this page from a web server, not by double-clicking the file. (' + e.message + ')';
        document.body.prepend(p);
      }
    },
  };
})();
