(() => {
  const status = document.querySelector('#analytics-status');
  const login = document.querySelector('#analytics-login');
  const dashboard = document.querySelector('#analytics-dashboard');
  if (!status || !login || !dashboard) return;

  const api = async (action, options = {}) => {
    const response = await fetch(`/api/analytics?action=${action}${options.range ? `&range=${encodeURIComponent(options.range)}` : ''}`, {
      method: options.method || 'GET',
      credentials: 'same-origin',
      headers: options.body ? { 'Content-Type': 'application/json' } : {},
      body: options.body ? JSON.stringify(options.body) : undefined,
      cache: 'no-store'
    });
    const data = await response.json().catch(() => ({}));
    return { response, data };
  };

  const format = (value) => Number(value || 0).toLocaleString();
  const showLogin = (message = 'Sign in to view private website analytics.') => {
    status.textContent = message;
    login.hidden = false;
    dashboard.hidden = true;
  };
  const list = (target, rows, label) => {
    const root = document.querySelector(target);
    if (!Array.isArray(rows) || !rows.length) {
      root.innerHTML = '<p class="analytics-empty">No recorded data for this period yet.</p>';
      return;
    }
    root.innerHTML = rows.map((row) => `<div class="analytics-row"><span>${escapeHtml(row.x || '(direct)')}</span><strong>${format(row.y)}</strong></div>`).join('');
    root.setAttribute('aria-label', label);
  };
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

  const drawChart = (result) => {
    const root = document.querySelector('#traffic-chart');
    const rows = result?.pageviews || [];
    const views = Array.isArray(rows) ? rows : rows.pageviews || [];
    const sessions = Array.isArray(result?.pageviews?.sessions) ? result.pageviews.sessions : [];
    if (!views.length) {
      root.innerHTML = '<p class="analytics-empty">No traffic has been recorded for this period yet.</p>';
      return;
    }
    const values = views.map((row) => Number(row.y) || 0);
    const width = 760; const height = 220; const pad = 12;
    const max = Math.max(1, ...values);
    const points = values.map((value, index) => `${pad + index * (width - pad * 2) / Math.max(values.length - 1, 1)},${height - pad - value / max * (height - pad * 2)}`).join(' ');
    const labels = views.map((row) => row.x);
    const line = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Page views: ${values.map(format).join(', ')}"><title>Page views by time period</title><line x1="${pad}" y1="${height - pad}" x2="${width - pad}" y2="${height - pad}" class="chart-axis"/><polyline points="${points}" class="chart-line" fill="none"/></svg>`;
    root.innerHTML = `${line}<div class="analytics-chart__labels"><span>${escapeHtml(labels[0] || '')}</span><span>${escapeHtml(labels[Math.floor(labels.length / 2)] || '')}</span><span>${escapeHtml(labels.at(-1) || '')}</span></div>`;
    root.setAttribute('aria-description', `${format(values.reduce((sum, value) => sum + value, 0))} page views across ${values.length} intervals. ${sessions.length ? `${format(sessions.reduce((sum, row) => sum + Number(row.y || 0), 0))} sessions.` : ''}`);
  };

  const loadData = async () => {
    status.textContent = 'Loading Umami data…';
    const { response, data } = await api('data', { range: document.querySelector('#analytics-range').value });
    if (response.status === 401) return showLogin();
    if (data.error === 'setup_required') { status.textContent = 'Umami is not configured yet. Add the server environment values in ANALYTICS_SETUP.md.'; return; }
    if (!response.ok) { status.textContent = 'Analytics data could not be loaded. Check the Umami API configuration and try again.'; return; }
    status.textContent = '';
    dashboard.hidden = false;
    const stats = data.stats || {};
    document.querySelector('#metric-pageviews').textContent = format(stats.pageviews);
    document.querySelector('#metric-visitors').textContent = format(stats.visitors);
    document.querySelector('#metric-sessions').textContent = format(stats.visits);
    const duration = stats.visits ? Math.round(Number(stats.totaltime || 0) / Number(stats.visits)) : 0;
    document.querySelector('#metric-duration').textContent = duration ? `${Math.floor(duration / 60)}m ${duration % 60}s` : '0s';
    drawChart(data);
    list('#analytics-pages', data.pages, 'Most visited pages');
    list('#analytics-referrers', data.referrers, 'Traffic sources');
    list('#analytics-devices', data.devices, 'Devices');
    list('#analytics-browsers', data.browsers, 'Browsers');
    list('#analytics-events', data.events, 'Recorded events');
  };

  (async () => {
    try {
      const { response, data } = await api('session');
      if (data.error === 'setup_required') { status.textContent = 'Analytics authentication is not configured yet. Add the required values in ANALYTICS_SETUP.md.'; return; }
      if (response.status === 401) return showLogin();
      if (!response.ok) return showLogin('The analytics service is unavailable. Try again shortly.');
      await loadData();
    } catch { showLogin('The analytics service could not be reached.'); }
  })();

  login.addEventListener('submit', async (event) => {
    event.preventDefault();
    const error = document.querySelector('#analytics-login-error');
    error.hidden = true;
    const button = login.querySelector('button[type="submit"]');
    button.disabled = true; button.textContent = 'Signing in…';
    try {
      const password = document.querySelector('#analytics-password').value;
      const { response, data } = await api('login', { method: 'POST', body: { password } });
      if (response.ok) { document.querySelector('#analytics-password').value = ''; await loadData(); }
      else { error.textContent = data.error === 'setup_required' ? 'Dashboard authentication is not configured.' : 'The password was not accepted.'; error.hidden = false; }
    } catch { error.textContent = 'The analytics service could not be reached.'; error.hidden = false; }
    finally { button.disabled = false; button.textContent = 'Sign in'; }
  });
  document.querySelector('#analytics-range').addEventListener('change', loadData);
  document.querySelector('#analytics-logout').addEventListener('click', async () => {
    await api('logout', { method: 'POST' }); showLogin('You are signed out.');
  });
})();
