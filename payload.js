/* KAMIKAZE example payload: harmless branding/status widget only.
 * This does not modify gameplay, memory, network traffic, or game state.
 */
(function () {
  'use strict';
  if (window.__KAMIKAZE_STATUS_WIDGET__) return;
  window.__KAMIKAZE_STATUS_WIDGET__ = true;

  function mount() {
    if (!document.body || document.getElementById('kamikaze-status-widget')) return;
    var box = document.createElement('div');
    box.id = 'kamikaze-status-widget';
    box.textContent = 'KAMIKAZE • LICENSE ACTIVE';
    box.setAttribute('role', 'status');
    box.style.cssText = [
      'position:fixed', 'right:12px', 'top:12px', 'z-index:2147483000',
      'padding:8px 12px', 'border:1px solid #334155', 'border-radius:8px',
      'background:#101827', 'color:#e2e8f0', 'font:600 12px system-ui,sans-serif',
      'box-shadow:0 4px 16px rgba(0,0,0,.25)', 'pointer-events:none'
    ].join(';');
    document.body.appendChild(box);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
})();
