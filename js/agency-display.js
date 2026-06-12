/* Agency display — name-only list (no logos, no badges) */
const AgencyDisplay = (function () {
  'use strict';

  function renderItem(name) {
    return `
      <article class="agency-chip">
        <span class="agency-chip-name">${name}</span>
      </article>
    `;
  }

  function renderGrid(agencies) {
    return agencies.map(a => renderItem(a.name)).join('');
  }

  return { renderItem, renderGrid };
})();
