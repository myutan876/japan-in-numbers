// Japan in Numbers — router and controls.
//
// One small state object holds the selected year and the toggles on
// each page. Hash routes pick the page; a single delegated listener
// on #view keeps every button and the region search working after
// each render. Nothing here talks to the network.

import {
  renderHome, renderPopulation, renderEconomy, renderHealth,
  renderEducation, renderRegions, renderSources,
} from './views.js';

const ROUTES = {
  '': renderHome,
  population: renderPopulation,
  economy: renderEconomy,
  health: renderHealth,
  education: renderEducation,
  regions: renderRegions,
  sources: renderSources,
};

const state = {
  year: 2024,
  ageMode: 'pct',
  pisaMode: 'score',
  regionQuery: '',
  regionSort: 'pop',
  regionDir: 'desc',
};

const view = document.getElementById('view');
const yearSelect = document.getElementById('year-select');

function currentRoute() {
  const name = location.hash.replace(/^#\/?/, '').split('?')[0];
  return Object.hasOwn(ROUTES, name) ? name : '';
}

function render() {
  const route = currentRoute();
  const searchWasFocused = document.activeElement
    && document.activeElement.id === 'pref-search';
  view.innerHTML = ROUTES[route](state);
  document.querySelectorAll('.nav a').forEach((a) => {
    const active = a.getAttribute('href') === `#/${route}`;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (searchWasFocused) {
    const input = document.getElementById('pref-search');
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }
}

yearSelect.addEventListener('change', () => {
  state.year = Number(yearSelect.value);
  render();
});

view.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  if (action === 'age-mode') {
    state.ageMode = button.dataset.mode;
  } else if (action === 'pisa-mode') {
    state.pisaMode = button.dataset.mode;
  } else if (action === 'region-sort') {
    const sort = button.dataset.sort;
    if (state.regionSort === sort) {
      state.regionDir = state.regionDir === 'asc' ? 'desc' : 'asc';
    } else {
      state.regionSort = sort;
      state.regionDir = sort === 'name' ? 'asc' : 'desc';
    }
  } else {
    return;
  }
  render();
});

view.addEventListener('input', (event) => {
  if (event.target.id === 'pref-search') {
    state.regionQuery = event.target.value;
    render();
  }
});

window.addEventListener('hashchange', render);
render();
