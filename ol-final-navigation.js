(() => {
  const landing = document.querySelector('#models');
  const models = [...document.querySelectorAll('.model')];
  let current;
  function route(moveFocus) {
    const path = location.hash.slice(1);
    const match = /^exam-(\d{1,2})(?:\/(vocab|choose|reading|translations|rewrite|writing))?$/.exec(path);
    const model = match && models.find(m => m.id === 'exam-' + Number(match[1]));
    const station = match?.[2] || 'vocab';
    landing.hidden = Boolean(model);
    for (const m of models) m.hidden = m !== model;
    const pos = model?.querySelector('[data-station="' + station + '"]');
    if (model) {
      for (const s of model.querySelectorAll('[data-station]')) s.hidden = s !== pos;
      for (const a of model.querySelectorAll('[data-tab]')) {
        if (a.dataset.tab === station) a.setAttribute('aria-current', 'step');
        else a.removeAttribute('aria-current');
      }
    }
    const changed = current !== path;
    current = path;
    if (pos && changed) {
      if (moveFocus) pos.querySelector('h2').focus({preventScroll:true});
      window.scrollTo(0,0);
    } else if (!model && path === 'model-picker') {
      document.getElementById('model-picker').scrollIntoView();
    } else if (!model && changed) {
      window.scrollTo(0,0);
    }
  }
  addEventListener('hashchange', () => route(true));
  route(false);
})();
