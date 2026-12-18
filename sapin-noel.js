(() => {
  'use strict';
  const storageKey = 'valincophone-sapin-masque-2026';
  function showTree() {
    if (document.getElementById('vp-christmas-tree')) return;
    try { if (sessionStorage.getItem(storageKey) === '1') return; } catch (_) {}
    const tree = document.createElement('div');
    tree.id = 'vp-christmas-tree';
    tree.className = 'vp-christmas-tree';
    tree.innerHTML = `
      <svg class="vp-christmas-tree__art" viewBox="0 0 180 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="vp-fir" x1="0" y1="0" x2="1" y2=".6"><stop stop-color="#347d6b"/><stop offset=".5" stop-color="#155c50"/><stop offset="1" stop-color="#083e3c"/></linearGradient>
          <linearGradient id="vp-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff5bc"/><stop offset=".45" stop-color="#edc46f"/><stop offset="1" stop-color="#b37a30"/></linearGradient>
          <radialGradient id="vp-blue" cx=".3" cy=".25" r=".8"><stop stop-color="#d5f3ff"/><stop offset=".32" stop-color="#5eb8e6"/><stop offset="1" stop-color="#185c9e"/></radialGradient>
          <radialGradient id="vp-light"><stop stop-color="#fff9d6" stop-opacity=".85"/><stop offset="1" stop-color="#ffe5a0" stop-opacity="0"/></radialGradient>
        </defs>
        <ellipse cx="91" cy="246" rx="68" ry="8" fill="#123b5a" opacity=".1"/>
        <path d="M82 204h18l3 34H79z" fill="#79553d"/>
        <path d="M90 105c-12 37-36 73-64 102l-13 12c19 1 32-2 44-7l-4 9c17 0 29-3 38-7 12 6 29 9 44 8l-5-9c13 4 25 6 39 5-35-32-62-70-79-113z" fill="url(#vp-fir)"/>
        <path d="M90 76c-13 34-32 62-55 88l-11 13c14 1 26-1 35-5l-3 7c14 1 26-2 35-6 10 5 24 7 36 7l-4-7c11 4 23 5 34 4-28-25-51-59-67-101z" fill="url(#vp-fir)"/>
        <path d="M90 51c-10 28-25 51-43 72l-9 10c13 1 23-1 32-5l-3 7c9 0 17-2 24-5 9 4 17 6 27 5l-4-7c9 4 19 6 29 5-23-23-40-49-53-82z" fill="url(#vp-fir)"/>
        <path d="M90 26c-8 26-18 46-33 65l-8 9c11 1 20-2 27-5l-2 6c7-1 12-3 17-5 8 4 18 6 28 5l-5-7 15 5C110 75 98 50 90 26z" fill="url(#vp-fir)"/>
        <g fill="none" stroke="#8ac0a0" stroke-opacity=".25" stroke-width="1.5" stroke-linecap="round">
          <path d="M86 46l-17 42m20-26L80 90m16-34l17 32M76 104l-20 21m28-12l-9 13m26-21l22 21M65 145l-22 21m37-15l-12 16m35-23l29 23M57 189l-26 20m45-13l-12 13m42-20l36 23"/>
        </g>
        <g fill="none" stroke="#f3d48f" stroke-width="2" stroke-linecap="round" opacity=".85">
          <path d="M73 67q8 17 36 19"/>
          <path d="M57 109q21 20 64 12"/>
          <path d="M44 151q32 24 94 12"/>
          <path d="M29 195q55 28 122 9"/>
        </g>
        <g stroke="#e9d69f" stroke-width="1.2"><path d="M78 83v8m25 11v9m-35 22v9m47-10v9m-64 31v9m38-16v10m45 6v9m-61 16v9m39-17v9"/></g>
        <g>
          <circle cx="78" cy="95" r="5" fill="url(#vp-blue)"/>
          <circle cx="103" cy="115" r="5.5" fill="url(#vp-gold)"/>
          <circle cx="68" cy="145" r="6" fill="url(#vp-gold)"/>
          <circle cx="115" cy="145" r="6" fill="url(#vp-blue)"/>
          <circle cx="51" cy="184" r="6.5" fill="url(#vp-blue)"/>
          <circle cx="89" cy="178" r="6" fill="url(#vp-gold)"/>
          <circle cx="134" cy="194" r="5.5" fill="url(#vp-gold)"/>
          <circle cx="73" cy="219" r="6" fill="url(#vp-blue)"/>
          <circle cx="112" cy="213" r="6.5" fill="url(#vp-gold)"/>
        </g>
        <g>
          <g class="vp-christmas-tree__light"><circle cx="75" cy="72" r="10" fill="url(#vp-light)"/><circle cx="75" cy="72" r="2" fill="#fff6d3"/></g>
          <g class="vp-christmas-tree__light"><circle cx="98" cy="84" r="10" fill="url(#vp-light)"/><circle cx="98" cy="84" r="2" fill="#fff6d3"/></g>
          <g class="vp-christmas-tree__light"><circle cx="65" cy="115" r="10" fill="url(#vp-light)"/><circle cx="65" cy="115" r="2" fill="#fff6d3"/></g>
          <g class="vp-christmas-tree__light"><circle cx="90" cy="123" r="10" fill="url(#vp-light)"/><circle cx="90" cy="123" r="2" fill="#fff6d3"/></g>
          <g class="vp-christmas-tree__light"><circle cx="119" cy="122" r="10" fill="url(#vp-light)"/><circle cx="119" cy="122" r="2" fill="#fff6d3"/></g>
          <g class="vp-christmas-tree__light"><circle cx="49" cy="154" r="10" fill="url(#vp-light)"/><circle cx="49" cy="154" r="2" fill="#fff6d3"/></g>
          <g class="vp-christmas-tree__light"><circle cx="75" cy="164" r="10" fill="url(#vp-light)"/><circle cx="75" cy="164" r="2" fill="#fff6d3"/></g>
          <g class="vp-christmas-tree__light"><circle cx="106" cy="167" r="10" fill="url(#vp-light)"/><circle cx="106" cy="167" r="2" fill="#fff6d3"/></g>
          <g class="vp-christmas-tree__light"><circle cx="134" cy="164" r="10" fill="url(#vp-light)"/><circle cx="134" cy="164" r="2" fill="#fff6d3"/></g>
          <g class="vp-christmas-tree__light"><circle cx="35" cy="198" r="10" fill="url(#vp-light)"/><circle cx="35" cy="198" r="2" fill="#fff6d3"/></g>
          <g class="vp-christmas-tree__light"><circle cx="62" cy="207" r="10" fill="url(#vp-light)"/><circle cx="62" cy="207" r="2" fill="#fff6d3"/></g>
          <g class="vp-christmas-tree__light"><circle cx="96" cy="212" r="10" fill="url(#vp-light)"/><circle cx="96" cy="212" r="2" fill="#fff6d3"/></g>
          <g class="vp-christmas-tree__light"><circle cx="143" cy="206" r="10" fill="url(#vp-light)"/><circle cx="143" cy="206" r="2" fill="#fff6d3"/></g>
          <g class="vp-christmas-tree__light"><circle cx="90" cy="24" r="20" fill="url(#vp-light)"/></g>
        </g>
        <path d="m90 9 5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="url(#vp-gold)" stroke="#fff0b6" stroke-width=".8"/>
        <path d="m90 12 0 13-12-3 12 3 8 12-8-12 12-3" fill="none" stroke="#fff7d4" stroke-width=".7" opacity=".7"/>
        <g>
          <rect x="40" y="227" width="29" height="20" rx="2" fill="#276da5"/><path d="M52 227h4v20h-4z" fill="#f1d491"/>
          <rect x="38" y="225" width="33" height="5" rx="1" fill="#4089bc"/>
          <path d="M54 225c-15-1-12-10-6-7l6 7c15-1 12-10 6-7z" fill="none" stroke="#f1d491" stroke-width="2"/>
          <rect x="105" y="230" width="27" height="17" rx="2" fill="#e6c482"/><path d="M116 230h4v17h-4z" fill="#f8eed5"/>
          <rect x="103" y="228" width="31" height="5" rx="1" fill="#f1dba8"/>
          <path d="M118 228c-12-1-11-9-5-6l5 6c12-1 11-9 5-6z" fill="none" stroke="#fff5da" stroke-width="2"/>
        </g>
      </svg>
      <button class="vp-christmas-tree__close" type="button" aria-label="Masquer le sapin de Noël" title="Masquer le sapin pour cette visite"><span aria-hidden="true">×</span></button>`;
    tree.querySelector('button').addEventListener('click', () => {
      try { sessionStorage.setItem(storageKey, '1'); } catch (_) {}
      tree.remove();
    });
    document.body.appendChild(tree);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showTree, { once: true });
  else showTree();
})();
