(() => {
  const build = document.documentElement.dataset.build;
  let replacing = false, checking = false, checkedAt = 0, forcePending = false;
  const requestUpdate = recover => {
    if (replacing) return;
    replacing = true;
    const event = new CustomEvent('between-update', {cancelable: true, detail: {recover}});
    if (window.dispatchEvent(event)) {
      if (recover) location.replace(new URL('./update.html', document.baseURI));
      else location.reload();
    }
  };
  const register = () => 'serviceWorker' in navigator
    ? navigator.serviceWorker.register('./sw.js', {updateViaCache: 'none'})
    : Promise.resolve(null);
  async function checkRelease(force = false) {
    if (checking) {forcePending ||= force;return;}
    if (replacing || !navigator.onLine || document.hidden || !force && Date.now() - checkedAt < 15000) return;
    checking = true; checkedAt = Date.now();
    const abort = new AbortController(), timer = setTimeout(() => abort.abort(), 5000);
    try {
      void register().then(registration => registration?.update()).catch(() => {});
      const response = await fetch('./build-info.json', {cache: 'no-store', signal: abort.signal});
      if (!response.ok) return;
      const latest = await response.json();
      const sameChannel = latest.reviewBuild === (document.documentElement.dataset.review === 'true');
      if (typeof latest.buildId === 'string' && latest.buildId !== build && sameChannel) {
        // A CDN can briefly serve mismatched metadata and HTML during a release.
        // Confirm the new shell before redirecting, rather than creating a loop.
        const shell = await fetch('./index.html', {cache: 'no-store', signal: abort.signal});
        if (shell.ok && (await shell.text()).includes('data-build="'+latest.buildId+'"')) requestUpdate(true);
      }
    } catch { /* Offline play and a slow connection must remain usable. */ }
    finally {clearTimeout(timer); checking = false;if(forcePending){forcePending=false;void checkRelease(true);}}
  }
  if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', event => {
    if (event.data?.type === 'BETWEEN_UPDATE' && event.data.buildId !== build) requestUpdate(false);
  });
  window.addEventListener('pageshow', event => { if (event.persisted) void checkRelease(true); });
  window.addEventListener('focus', () => { void checkRelease(); });
  window.addEventListener('online', () => { void checkRelease(true); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) void checkRelease(); });
  setInterval(() => { void checkRelease(); }, 60000);
  void checkRelease(true);
})();
