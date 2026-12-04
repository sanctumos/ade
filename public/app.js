(function () {
  'use strict';

  /**
   * Sanctum ADE v1: static HTML/CSS/JS against a Letta-compatible /v1 API.
   * Storage keys remain ade_faithful_* for continuity.
   */
  function svgIcon(paths) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }
  var ICONS = {
    dashboard: svgIcon('<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>'),
    chat: svgIcon('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),
    agents: svgIcon('<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9.5 16h5"/>'),
    tools: svgIcon('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>'),
    mcp: svgIcon('<path d="M12 2v6M12 16v6M4.9 4.9l4.2 4.2M14.9 14.9l4.2 4.2M2 12h6M16 12h6"/><circle cx="12" cy="12" r="3"/>'),
    settings: svgIcon('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
    send: svgIcon('<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>'),
    stop: svgIcon('<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" stroke="none"/>'),
    trash: svgIcon('<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>'),
    sliders: svgIcon('<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>'),
    plus: svgIcon('<path d="M12 5v14M5 12h14"/>'),
    search: svgIcon('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    download: svgIcon('<path d="M12 3v12M7 11l5 5 5-5"/><path d="M5 21h14"/>'),
    upload: svgIcon('<path d="M12 21V9M7 13l5-5 5 5"/><path d="M5 3h14"/>'),
    chevron: svgIcon('<path d="m6 9 6 6 6-6"/>'),
    arrow: svgIcon('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    panelCollapse: svgIcon('<path d="M15 18l-6-6 6-6"/><path d="M9 4v16"/>'),
    panelExpand: svgIcon('<path d="M9 18l6-6-6-6"/><path d="M15 4v16"/>'),
    registry: svgIcon('<path d="M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z"/>')
  };

  function navLink(href, key, label) {
    return '<a class="af-nav-link" href="' + href + '" title="' + label + '">' +
      ICONS[key] + '<span>' + label + '</span></a>';
  }

  var ADE_NAV_SHELL_HTML =
    '<button type="button" class="af-backdrop" id="nav-backdrop" aria-label="Close menu"></button>' +
    '<aside class="af-sidebar" id="af-sidebar">' +
    '<div class="af-brand">' +
    '<img class="af-brand-logo" src="assets/sanctum-logo.svg" alt="Sanctum" width="32" height="32">' +
    '<span class="af-brand-text"><span class="af-brand-mark">Sanctum ADE</span><span class="af-brand-sub">v1 · self-hosted</span></span>' +
    '<button type="button" class="af-sidebar-collapse" id="sidebar-collapse" aria-controls="af-sidebar" aria-expanded="true" title="Collapse sidebar" aria-label="Collapse sidebar">' +
    ICONS.panelCollapse +
    '</button>' +
    '</div>' +
    '<nav class="af-nav">' +
    '<div class="af-nav-section">Workspace</div>' +
    navLink('index.html', 'dashboard', 'Dashboard') +
    navLink('chat.html', 'chat', 'Chat') +
    navLink('registry.html', 'registry', 'Registry') +
    navLink('agents.html', 'agents', 'Agents') +
    '<div class="af-nav-section" style="margin-top:14px">Server</div>' +
    navLink('tools.html', 'tools', 'Tools') +
    navLink('mcp.html', 'mcp', 'MCP') +
    navLink('settings.html', 'settings', 'Settings') +
    '</nav>' +
    '<div class="af-sidebar-agent">' +
    '<label class="af-sidebar-label" for="ade-agent-select">' +
    (window.ADE_TIP
      ? window.ADE_TIP.markup(
        'Active agent',
        'Which agent Chat and Configure use. Switch here anytime — it is saved in this browser.',
        'sidebar-agent'
      )
      : 'Active agent') +
    '</label>' +
    '<select id="ade-agent-select" class="af-select af-select-agent" aria-label="Active agent">' +
    '<option value="">Loading…</option>' +
    '</select>' +
    '<p class="af-api-badge">' +
    '<span class="af-dot" id="api-status-dot"></span>' +
    (window.ADE_TIP
      ? window.ADE_TIP.markup(
        'API',
        'Base URL for your self-hosted Letta server. Change it under Settings if the green/red status looks wrong.',
        'sidebar-api'
      )
      : '<span class="af-api-badge-text">API</span>') +
    ' <span class="af-api-badge-text" id="api-base-display">…</span></p>' +
    '</div>' +
    '</aside>';

  /** Stable hue + initials so each agent gets a recognizable avatar. */
  function avatarHue(name) {
    var s = String(name || ''), h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360;
    return h;
  }
  function avatarInitials(name) {
    var parts = String(name || '?').replace(/[_\-.]+/g, ' ').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2);
    return parts[0][0] + parts[1][0];
  }
  function avatarHtml(name, size) {
    var cls = 'af-avatar' + (size ? ' af-avatar-' + size : '');
    var esc = String(avatarInitials(name)).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    return '<span class="' + cls + '" style="--h:' + avatarHue(name) + '" aria-hidden="true">' + esc + '</span>';
  }
  function agentModelLabel(a) {
    if (!a) return '';
    var lc = a.llm_config || {};
    return String(lc.handle || a.model || lc.model || '');
  }
  function setApiStatus(ok) {
    var dot = document.getElementById('api-status-dot');
    if (!dot) return;
    dot.classList.toggle('is-ok', !!ok);
    dot.classList.toggle('is-bad', !ok);
  }

  var ADE_ACTIVE_NAV_HREF = {
    dashboard: 'index.html',
    chat: 'chat.html',
    registry: 'registry.html',
    agents: 'agents.html',
    tools: 'tools.html',
    mcp: 'mcp.html',
    settings: 'settings.html'
  };

  function injectAdeShell() {
    var layout = document.querySelector('.af-layout[data-ade-nav]') || document.querySelector('.layout[data-ade-nav]');
    var mount = document.getElementById('ade-nav-inject');
    if (!layout || !mount) return;
    mount.insertAdjacentHTML('beforebegin', ADE_NAV_SHELL_HTML);
    mount.remove();
    var active = (layout.getAttribute('data-ade-nav') || '').trim();
    var href = ADE_ACTIVE_NAV_HREF[active];
    if (href) {
      var link = layout.querySelector('.af-sidebar .af-nav-link[href="' + href + '"]');
      if (link) link.classList.add('is-active');
    }
  }

  var STORAGE_BASE = 'ade_faithful_base';
  var STORAGE_KEY = 'ade_faithful_key';
  var STORAGE_AGENT = 'ade_faithful_agent_id';
  var STORAGE_SKIN = 'af-skin-comp';
  var STORAGE_SIDEBAR = 'af-sidebar-collapsed';
  var STORAGE_CHAT_WIRE = 'ade_chat_wire_mode';
  var STORAGE_CHAT_BROCA_USER = 'ade_chat_broca_user';
  var SKIN_SLUGS = ['hey', 'ledger', 'brutalist', 'obsidian'];
  var SKIN_LABELS = {
    hey: 'HEY Bold',
    ledger: 'Ledger & Ink',
    brutalist: 'Brutalist Signal',
    obsidian: 'Obsidian Focus'
  };
  var pendingAgentId = null;

  function getSidebarCollapsed() {
    try {
      return localStorage.getItem(STORAGE_SIDEBAR) === '1';
    } catch (e) {
      return document.documentElement.getAttribute('data-sidebar-collapsed') === '1';
    }
  }
  function setSidebarCollapsed(collapsed) {
    collapsed = !!collapsed;
    try {
      if (collapsed) localStorage.setItem(STORAGE_SIDEBAR, '1');
      else localStorage.removeItem(STORAGE_SIDEBAR);
    } catch (e) { /* ignore */ }
    if (collapsed) document.documentElement.setAttribute('data-sidebar-collapsed', '1');
    else document.documentElement.removeAttribute('data-sidebar-collapsed');
    var btn = document.getElementById('sidebar-collapse');
    if (btn) {
      btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      btn.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
      btn.setAttribute('title', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
      btn.innerHTML = collapsed ? ICONS.panelExpand : ICONS.panelCollapse;
    }
    return collapsed;
  }
  function bindSidebarCollapse() {
    var btn = document.getElementById('sidebar-collapse');
    if (!btn) return;
    setSidebarCollapsed(getSidebarCollapsed());
    btn.addEventListener('click', function () {
      setSidebarCollapsed(!getSidebarCollapsed());
    });
  }

  function normalizeSkinSlug(slug) {
    var s = String(slug || '').toLowerCase().trim();
    return SKIN_SLUGS.indexOf(s) >= 0 ? s : 'hey';
  }
  function getSkin() {
    try {
      return normalizeSkinSlug(localStorage.getItem(STORAGE_SKIN));
    } catch (e) {
      return 'hey';
    }
  }
  function setSkin(slug) {
    slug = normalizeSkinSlug(slug);
    try { localStorage.setItem(STORAGE_SKIN, slug); } catch (e) { /* ignore */ }
    document.documentElement.setAttribute('data-skin-comp', slug);
    document.querySelectorAll('.af-skin-card').forEach(function (card) {
      card.classList.toggle('is-active', card.getAttribute('data-slug') === slug);
      var input = card.querySelector('input[type=radio]');
      if (input) input.checked = card.getAttribute('data-slug') === slug;
    });
    return slug;
  }

  function getConfig() {
    var c = window.ADE_CONFIG || {};
    return {
      base: (typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_BASE)) || c.base || 'http://localhost:8283',
      key: (typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY)) || c.key || ''
    };
  }

  function setStoredBase(base) {
    if (typeof localStorage !== 'undefined') {
      if (base) localStorage.setItem(STORAGE_BASE, base); else localStorage.removeItem(STORAGE_BASE);
    }
  }
  function setStoredKey(key) {
    if (typeof localStorage !== 'undefined') {
      if (key) localStorage.setItem(STORAGE_KEY, key); else localStorage.removeItem(STORAGE_KEY);
    }
  }

  function apiBase() {
    return getConfig().base.replace(/\/$/, '');
  }

  function bindNavToggle() {
    var t = document.getElementById('nav-toggle');
    var b = document.getElementById('nav-backdrop');
    if (t) t.addEventListener('click', function () { document.body.classList.toggle('nav-open'); });
    if (b) b.addEventListener('click', function () { document.body.classList.remove('nav-open'); });
  }

  function fillApiBaseDisplay() {
    var el = document.getElementById('api-base-display');
    if (el) el.textContent = apiBase();
  }

  injectAdeShell();
  [].forEach.call(document.querySelectorAll('[data-af-icon]'), function (el) {
    var svg = ICONS[el.getAttribute('data-af-icon')];
    if (svg) el.innerHTML = svg;
  });
  bindNavToggle();
  bindSidebarCollapse();
  fillApiBaseDisplay();

  function normAgentsResponse(d) {
    return Array.isArray(d) ? d : (d && d.data) ? d.data : (d && d.agents) ? d.agents : [];
  }
  function rowAgentId(a) {
    return String(a.id != null ? a.id : a.agent_id);
  }
  function rowAgentName(a) {
    return a.name != null ? a.name : a.agent_name || rowAgentId(a);
  }
  function escOptLabel(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  }

  function pickResolvedAgentId(agents, opts) {
    opts = opts || {};
    var ids = agents.map(rowAgentId);
    function resolve(id) {
      if (id == null || id === '') return '';
      var s = String(id);
      return ids.indexOf(s) !== -1 ? s : '';
    }
    var url = '';
    try {
      var qs = new URLSearchParams(location.search);
      /* chat.html?agent=… and agent.html?id=… both count as selection hints */
      url = qs.get('agent') || qs.get('id') || '';
    } catch (e) {}
    var stored = (typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_AGENT)) || '';
    var prefer = opts.preferId != null && opts.preferId !== '' ? String(opts.preferId) : '';
    var chain = [prefer, pendingAgentId, url, stored];
    for (var i = 0; i < chain.length; i++) {
      var hit = resolve(chain[i]);
      if (hit) return hit;
    }
    return agents.length ? rowAgentId(agents[0]) : '';
  }

  function bindAgentSelectOnce(sel) {
    if (sel.getAttribute('data-ade-bound')) return;
    sel.setAttribute('data-ade-bound', '1');
    sel.addEventListener('change', function () {
      var v = sel.value;
      if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_AGENT, v);
      document.dispatchEvent(new CustomEvent('ade-agentchange', { detail: { id: v } }));
    });
  }

  function getSelectedAgentId() {
    var sel = document.getElementById('ade-agent-select');
    if (sel && sel.value) return sel.value;
    if (typeof localStorage !== 'undefined') return localStorage.getItem(STORAGE_AGENT) || '';
    return '';
  }

  function setSelectedAgentId(id, opts) {
    opts = opts || {};
    if (id == null || id === '') return;
    id = String(id);
    var sel = document.getElementById('ade-agent-select');
    var ready = sel && sel.getAttribute('data-ade-populated') === '1' && sel.options.length;
    if (ready) {
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value === id) {
          if (sel.value !== id) {
            sel.value = id;
            if (!opts.skipPersist && typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_AGENT, id);
            if (!opts.skipEvent) document.dispatchEvent(new CustomEvent('ade-agentchange', { detail: { id: id } }));
          } else if (!opts.skipPersist && typeof localStorage !== 'undefined') {
            localStorage.setItem(STORAGE_AGENT, id);
          }
          return;
        }
      }
    }
    pendingAgentId = id;
    if (!opts.skipPersist && typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_AGENT, id);
  }

  function refreshAgentSelect(opts) {
    opts = opts || {};
    var sel = document.getElementById('ade-agent-select');
    if (!sel) return Promise.resolve('');
    return window.ADE.listAgents().then(function (d) {
      var agents = normAgentsResponse(d);
      if (!agents.length) {
        sel.innerHTML = '<option value="">No agents</option>';
        sel.setAttribute('data-ade-populated', '1');
        pendingAgentId = null;
        if (typeof localStorage !== 'undefined') localStorage.removeItem(STORAGE_AGENT);
        document.dispatchEvent(new CustomEvent('ade-agentselectready', { detail: { id: '', agents: [] } }));
        return '';
      }
      sel.innerHTML = agents.map(function (a) {
        return '<option value="' + escOptLabel(rowAgentId(a)) + '">' + escOptLabel(rowAgentName(a)) + '</option>';
      }).join('');
      sel.setAttribute('data-ade-populated', '1');
      setApiStatus(true);
      bindAgentSelectOnce(sel);
      var chosen = pickResolvedAgentId(agents, opts);
      pendingAgentId = null;
      sel.value = chosen;
      if (typeof localStorage !== 'undefined' && chosen) localStorage.setItem(STORAGE_AGENT, chosen);
      document.dispatchEvent(new CustomEvent('ade-agentselectready', { detail: { id: chosen, agents: agents } }));
      return chosen;
    }).catch(function () {
      sel.innerHTML = '<option value="">Could not load agents</option>';
      sel.setAttribute('data-ade-populated', '1');
      setApiStatus(false);
      document.dispatchEvent(new CustomEvent('ade-agentselectready', { detail: { id: '', agents: [], error: true } }));
      return '';
    });
  }

  /**
   * Letta POST /messages requires `input` (string shortcut) and/or `messages` ([]).
   * Legacy `message` is mapped to `input` so older callers keep working.
   */
  function normalizeAgentSendBody(body) {
    if (body == null || typeof body !== 'object') body = {};
    var out = Object.assign({}, body);
    var hasMessages = Array.isArray(out.messages);
    var hasInput = Object.prototype.hasOwnProperty.call(out, 'input');
    if (hasMessages || hasInput) {
      if (out.message !== undefined) delete out.message;
      return out;
    }
    if (out.message !== undefined) {
      out.input = out.message;
      delete out.message;
      return out;
    }
    return out;
  }

  /** Build request URL. Bases ending in proxy.php use ?path= (multihost PHP, no PATH_INFO). */
  function apiUrl(path) {
    if (path.indexOf('http') === 0) return path;
    var p = path.indexOf('/') === 0 ? path : '/' + path;
    var base = apiBase();
    if (/proxy\.php\/?$/i.test(base) || /proxy\.php$/i.test(base)) {
      var sep = base.indexOf('?') >= 0 ? '&' : '?';
      return base.replace(/\/$/, '') + sep + 'path=' + encodeURIComponent(p);
    }
    return base + p;
  }

  /**
   * Letta 0.16+ rejects streaming=true unless it thinks the caller is SDK v1.0+.
   * It checks X-Stainless-Package-Version, or User-Agent letta-client/1.x.
   * Browsers cannot set User-Agent — send the stainless header on stream requests only.
   * Do not attach it to ordinary GETs: SDK v1 empties default include_relationships.
   */
  var LETTA_SDK_V1_HEADERS = { 'X-Stainless-Package-Version': '1.0.0' };

  function apiFetch(path, options) {
    options = options || {};
    var url = apiUrl(path);
    var isForm = typeof FormData !== 'undefined' && options.body instanceof FormData;
    var headers = {};
    if (!isForm) headers['Content-Type'] = 'application/json';
    var key = getConfig().key;
    if (key) headers['Authorization'] = 'Bearer ' + key;
    if (options.headers) Object.assign(headers, options.headers);
    if (isForm && headers['Content-Type']) delete headers['Content-Type'];
    return fetch(url, Object.assign({}, options, { headers: headers })).then(function (res) {
      if (!res.ok) return res.text().then(function (t) { throw new Error('API ' + res.status + ': ' + (t || res.statusText)); });
      var ct = res.headers.get('content-type');
      if (ct && ct.indexOf('application/json') !== -1) return res.json();
      return res.text();
    });
  }

  function safeAfFilename(name) {
    var s = String(name || 'agent').replace(/[^\w.\-]+/g, '_').replace(/^_+|_+$/g, '');
    if (!s) s = 'agent';
    if (!/\.af$/i.test(s)) s += '.af';
    return s;
  }

  function downloadAf(filename, data) {
    var json = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
    var blob = new Blob([json], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = safeAfFilename(filename);
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function exportAgent(agentId, params) {
    var q = '';
    if (params && Object.keys(params).length) q = '?' + new URLSearchParams(params).toString();
    return apiFetch('/v1/agents/' + agentId + '/export' + q);
  }

  function importAgent(file, opts) {
    opts = opts || {};
    var fd = new FormData();
    fd.append('file', file, (file && file.name) || 'agent.af');
    fd.append('strip_messages', opts.strip_messages ? 'true' : 'false');
    fd.append('append_copy_suffix', opts.append_copy_suffix === false ? 'false' : 'true');
    if (opts.override_existing_tools === false) fd.append('override_existing_tools', 'false');
    if (opts.name) fd.append('name', opts.name);
    if (opts.model) fd.append('model', opts.model);
    if (opts.embedding) fd.append('embedding', opts.embedding);
    return apiFetch('/v1/agents/import', { method: 'POST', body: fd });
  }

  /**
   * Consume an SSE (or JSON one-shot) Response. Shared by message send + run hitch.
   * handlers: { onEvent(obj), onDone(data?), onError(err) }
   */
  function consumeSseResponse(res, handlers) {
    handlers = handlers || {};
    var ct = (res.headers.get('content-type') || '').toLowerCase();
    if (!res.ok) {
      return res.text().then(function (t) {
        var err = new Error('API ' + res.status + ': ' + (t || res.statusText));
        if (handlers.onError) handlers.onError(err);
        throw err;
      });
    }
    /* Some servers ignore streaming and return JSON — treat as one-shot done. */
    if (ct.indexOf('application/json') !== -1) {
      return res.json().then(function (data) {
        if (handlers.onEvent) handlers.onEvent({ message_type: '_json_response', data: data });
        if (handlers.onDone) handlers.onDone(data);
        return data;
      });
    }
    if (!res.body || !res.body.getReader) {
      return res.text().then(function (t) {
        if (handlers.onDone) handlers.onDone(t);
        return t;
      });
    }
    var reader = res.body.getReader();
    var decoder = new TextDecoder();
    var buffer = '';
    function emitSseBlock(block) {
      var lines = block.split('\n');
      var dataLines = [];
      var eventName = '';
      for (var i = 0; i < lines.length; i++) {
        var line = lines[i];
        if (line.indexOf('event:') === 0) eventName = line.slice(6).trim();
        else if (line.indexOf('data:') === 0) dataLines.push(line.slice(5).replace(/^ /, ''));
      }
      if (!dataLines.length) return;
      var raw = dataLines.join('\n');
      if (raw === '[DONE]') return;
      try {
        var obj = JSON.parse(raw);
        if (eventName && obj && typeof obj === 'object' && !obj.event) obj._sse_event = eventName;
        if (handlers.onEvent) handlers.onEvent(obj);
      } catch (e) {
        if (handlers.onEvent) handlers.onEvent({ message_type: '_raw', content: raw, _sse_event: eventName });
      }
    }
    function pump() {
      return reader.read().then(function (result) {
        if (result.done) {
          if (buffer.trim()) emitSseBlock(buffer);
          if (handlers.onDone) handlers.onDone();
          return;
        }
        buffer += decoder.decode(result.value, { stream: true });
        var parts = buffer.split('\n\n');
        buffer = parts.pop() || '';
        for (var j = 0; j < parts.length; j++) {
          if (parts[j].trim()) emitSseBlock(parts[j]);
        }
        return pump();
      });
    }
    return pump().catch(function (err) {
      if (handlers.onError) handlers.onError(err);
      throw err;
    });
  }

  function sseFetch(url, payload, handlers, fetchOpts) {
    handlers = handlers || {};
    var headers = Object.assign({
      'Content-Type': 'application/json',
      Accept: 'text/event-stream'
    }, LETTA_SDK_V1_HEADERS);
    var key = getConfig().key;
    if (key) headers.Authorization = 'Bearer ' + key;
    var extra = fetchOpts || {};
    var init = Object.assign({ method: 'POST', body: JSON.stringify(payload || {}) }, extra);
    init.headers = Object.assign({}, headers, extra.headers || {});
    return fetch(url, init).then(function (res) {
      return consumeSseResponse(res, handlers);
    }, function (err) {
      if (handlers.onError) handlers.onError(err);
      throw err;
    });
  }

  function isAbortError(err) {
    if (!err) return false;
    if (err.name === 'AbortError') return true;
    var msg = String(err.message || err);
    return /abort(ed)?/i.test(msg) && !/^API \d/.test(msg);
  }

  /** CORS / net failures (browser "Failed to fetch") — not an abort, not an HTTP API error. */
  function isStreamTransportError(err) {
    if (!err || isAbortError(err)) return false;
    var msg = String(err.message || err);
    if (/^API \d/.test(msg)) return false;
    if (err.name === 'TypeError') return true;
    return /failed to fetch|networkerror|load failed|err_failed/i.test(msg);
  }

  /**
   * POST /v1/agents/:id/messages with streaming=true (SSE).
   * handlers: { onEvent(obj), onDone(), onError(err) }
   * Falls back to non-stream sendMessage if the server rejects streaming.
   */
  function sendMessageStream(agentId, body, handlers, fetchOpts) {
    handlers = handlers || {};
    var payload = normalizeAgentSendBody(Object.assign({}, body || {}, {
      streaming: true,
      stream_tokens: body && body.stream_tokens === false ? false : true,
      include_pings: true
    }));
    return sseFetch(apiUrl('/v1/agents/' + agentId + '/messages'), payload, handlers, fetchOpts);
  }

  /**
   * Hitch onto an in-flight run (e.g. Broca-started). POST /v1/runs/:id/stream.
   * body: RetrieveStreamRequest — starting_after, include_pings, poll_interval, batch_size.
   */
  function streamRun(runId, body, handlers, fetchOpts) {
    var payload = Object.assign({ include_pings: true, starting_after: 0 }, body || {});
    return sseFetch(apiUrl('/v1/runs/' + encodeURIComponent(runId) + '/stream'), payload, handlers || {}, fetchOpts);
  }

  /** GET /v1/runs/active — optional agent_id / background query params. */
  function listActiveRuns(params) {
    var q = '';
    if (params && Object.keys(params).length) q = '?' + new URLSearchParams(params).toString();
    return apiFetch('/v1/runs/active' + q).then(function (d) {
      if (Array.isArray(d)) return d;
      if (d && Array.isArray(d.data)) return d.data;
      if (d && Array.isArray(d.runs)) return d.runs;
      return [];
    });
  }

  /**
   * Send with streaming preferred; on stream failure, fall back to non-stream.
   * handlers same as sendMessageStream; also called for fallback JSON via onEvent(_json_response).
   */
  function sendMessagePreferStream(agentId, body, handlers, fetchOpts) {
    handlers = handlers || {};
    var streamStarted = false;
    var wrapped = {
      onEvent: function (obj) {
        streamStarted = true;
        if (handlers.onEvent) handlers.onEvent(obj);
      },
      onDone: handlers.onDone,
      onError: handlers.onError
    };
    return sendMessageStream(agentId, body, wrapped, fetchOpts).catch(function (err) {
      if (isAbortError(err)) throw err;
      var msg = (err && err.message) ? String(err.message) : '';
      /* Only fall back if the server rejected streaming before any events (not mid-stream). */
      if (streamStarted) throw err;
      var rejected = /^API (400|404|405|415|422|501)\b/.test(msg);
      if (!rejected && !isStreamTransportError(err)) throw err;
      var extra = fetchOpts || {};
      return apiFetch('/v1/agents/' + agentId + '/messages', Object.assign({
        method: 'POST',
        body: JSON.stringify(normalizeAgentSendBody(body))
      }, extra)).then(function (data) {
        if (handlers.onEvent) handlers.onEvent({ message_type: '_json_response', data: data });
        if (handlers.onDone) handlers.onDone(data);
        return data;
      });
    });
  }

  /**
   * Whole collection in one request. Letta list endpoints default to small pages (agent tools: 10,
   * tools: 50) and the `after` cursor repeats rows on this server, so ask for a big page and grow it
   * if it comes back full.
   */
  function listAll(path, limit) {
    limit = limit || 1000;
    var sep = path.indexOf('?') >= 0 ? '&' : '?';
    return apiFetch(path + sep + 'limit=' + limit).then(function (d) {
      var rows = Array.isArray(d) ? d : (d && Array.isArray(d.data)) ? d.data : null;
      if (!rows) return d;
      if (rows.length >= limit && limit < 25000) return listAll(path, limit * 5);
      var seen = {};
      return rows.filter(function (r) {
        var k = r && r.id != null ? String(r.id) : null;
        if (k === null) return true;
        if (seen[k]) return false;
        seen[k] = true;
        return true;
      });
    });
  }

  window.ADE = {
    icons: ICONS,
    listAll: listAll,
    avatarHtml: avatarHtml,
    agentModelLabel: agentModelLabel,
    getConfig: getConfig,
    setStoredBase: setStoredBase,
    setStoredKey: setStoredKey,
    apiFetch: apiFetch,
    apiBase: apiBase,
    fillApiBaseDisplay: fillApiBaseDisplay,
    SKIN_SLUGS: SKIN_SLUGS,
    SKIN_LABELS: SKIN_LABELS,
    getSkin: getSkin,
    setSkin: setSkin,
    getSidebarCollapsed: getSidebarCollapsed,
    setSidebarCollapsed: setSidebarCollapsed,
    getSelectedAgentId: getSelectedAgentId,
    setSelectedAgentId: setSelectedAgentId,
    refreshAgentSelect: refreshAgentSelect,
    listAgents: function () { return listAll('/v1/agents/'); },
    getAgent: function (id) { return apiFetch('/v1/agents/' + id); },
    createAgent: function (body) { return apiFetch('/v1/agents/', { method: 'POST', body: JSON.stringify(body) }); },
    updateAgent: function (id, body) { return apiFetch('/v1/agents/' + id, { method: 'PATCH', body: JSON.stringify(body) }); },
    deleteAgent: function (id) { return apiFetch('/v1/agents/' + id, { method: 'DELETE' }); },
    exportAgent: exportAgent,
    importAgent: importAgent,
    downloadAf: downloadAf,
    safeAfFilename: safeAfFilename,
    cancelAgentMessages: function (agentId, body) { return apiFetch('/v1/agents/' + agentId + '/messages/cancel', { method: 'POST', body: JSON.stringify(body || {}) }); },
    sendMessage: function (agentId, body) { return apiFetch('/v1/agents/' + agentId + '/messages', { method: 'POST', body: JSON.stringify(normalizeAgentSendBody(body)) }); },
    sendMessageStream: sendMessageStream,
    sendMessagePreferStream: sendMessagePreferStream,
    /**
     * Resolve Sanctum Registry uid for a Letta agent (hive letta/main or name match).
     * Returns '' when Registry is unreachable or no mapping exists.
     */
    resolveRegistryUid: function (agentId, agentName) {
      var aid = String(agentId || '');
      var name = String(agentName || '').trim().toLowerCase();
      return apiFetch('/v1/sanctum/registry/agents').then(function (data) {
        var uids = (data && data.agents) || [];
        if (!uids.length) return '';
        var checks = uids.map(function (uid) {
          return apiFetch('/v1/sanctum/registry/keys/agents/' + encodeURIComponent(uid) + '/letta/main')
            .then(function (row) {
              var v = row && (row.value != null ? row.value : row);
              if (v && typeof v === 'object') v = v.id || v.agent_id || v.main || '';
              return { uid: uid, main: String(v || '') };
            })
            .catch(function () { return { uid: uid, main: '' }; });
        });
        return Promise.all(checks).then(function (rows) {
          for (var i = 0; i < rows.length; i++) {
            if (rows[i].main && rows[i].main === aid) return rows[i].uid;
          }
          if (name) {
            for (var j = 0; j < uids.length; j++) {
              if (String(uids[j]).toLowerCase() === name) return uids[j];
            }
          }
          return '';
        });
      }).catch(function () { return ''; });
    },
    /** Per-agent Chat wire preference: broca | letta (browser localStorage). */
    getChatWireMode: function (agentId) {
      var aid = String(agentId || '');
      if (!aid) return '';
      try {
        var raw = localStorage.getItem(STORAGE_CHAT_WIRE + ':' + aid);
        if (raw === 'broca' || raw === 'letta') return raw;
      } catch (e) { /* ignore */ }
      return '';
    },
    setChatWireMode: function (agentId, mode) {
      var aid = String(agentId || '');
      if (!aid) return;
      var m = mode === 'letta' ? 'letta' : 'broca';
      try {
        localStorage.setItem(STORAGE_CHAT_WIRE + ':' + aid, m);
      } catch (e) { /* ignore */ }
    },
    /**
     * Probe Registry hive for Broca on this agent (port + not stopped),
     * then confirm the ADE mouth can answer (chat/users). Missing mouth /
     * auth → upgrade_broca_3 (Broca 3 + broca-api), not a fake “available”.
     */
    probeBrocaWire: function (agentId, agentName) {
      var self = window.ADE;
      function hiveVal(row) {
        if (!row) return null;
        var v = row.value != null ? row.value : row;
        return v;
      }
      function parsePort(v) {
        if (typeof v === 'number' && v > 0 && v <= 65535) return v;
        if (typeof v === 'string' && /^\d+$/.test(v.trim())) {
          var n = parseInt(v.trim(), 10);
          return n > 0 && n <= 65535 ? n : null;
        }
        if (v && typeof v === 'object' && v.port != null) return parsePort(v.port);
        return null;
      }
      function parseActualStatus(v) {
        if (v == null) return '';
        if (typeof v === 'object') return String(v.status || v.value || '');
        return String(v);
      }
      function mouthCheck(uid, port, actualStatus) {
        return apiFetch('/v1/sanctum/registry/agents/' + encodeURIComponent(uid) + '/chat/users')
          .then(function (data) {
            return {
              available: true,
              uid: uid,
              port: port,
              actual: actualStatus || 'running',
              reason: 'ok',
              users_note: data && data.note ? String(data.note) : ''
            };
          })
          .catch(function (err) {
            var msg = (err && err.message) ? String(err.message) : String(err);
            var upgrade = /broca_auth_missing|broca_not_installed|broca_unreachable|broca_users_failed|API 409|API 503|API 502/i.test(msg);
            if (upgrade) {
              return {
                available: false,
                uid: uid,
                port: port,
                actual: actualStatus || '',
                reason: 'upgrade_broca_3',
                detail: msg
              };
            }
            /* Registry itself flaky — don't claim Broca wire. */
            return {
              available: false,
              uid: uid,
              port: port,
              actual: actualStatus || '',
              reason: 'registry_unavailable',
              detail: msg
            };
          });
      }
      return self.resolveRegistryUid(agentId, agentName).then(function (uid) {
        if (!uid) {
          return { available: false, uid: '', reason: 'unmapped' };
        }
        var base = '/v1/sanctum/registry/keys/agents/' + encodeURIComponent(uid) + '/broca/';
        return Promise.all([
          apiFetch(base + 'port').then(hiveVal).catch(function () { return null; }),
          apiFetch(base + 'actual').then(hiveVal).catch(function () { return null; }),
          apiFetch(base + 'desired').then(hiveVal).catch(function () { return null; })
        ]).then(function (rows) {
          var portVal = rows[0];
          var actualVal = rows[1];
          var desiredVal = rows[2];
          if (portVal == null && actualVal == null && desiredVal == null) {
            return { available: false, uid: uid, reason: 'upgrade_broca_3' };
          }
          var actualStatus = parseActualStatus(actualVal);
          if (actualStatus === 'stopped' || actualStatus === 'missing'
              || actualStatus === 'absent' || actualStatus === 'not_installed') {
            return { available: false, uid: uid, reason: 'broca_stopped', actual: actualStatus };
          }
          var desired = desiredVal != null ? String(desiredVal) : '';
          if (desired === 'stopped' || desired === 'absent') {
            return { available: false, uid: uid, reason: 'broca_stopped', desired: desired };
          }
          var port = parsePort(portVal);
          if (port == null && actualVal && typeof actualVal === 'object') {
            port = parsePort(actualVal.port);
          }
          if (port == null) {
            return { available: false, uid: uid, reason: 'upgrade_broca_3' };
          }
          return mouthCheck(uid, port, actualStatus);
        });
      });
    },
    /** Synthetic ADE-owner identity when Broca has no profiles yet. */
    defaultBrocaChatUser: function () {
      return {
        platform: 'ade',
        platform_user_id: 'ade',
        username: 'owner',
        display_name: 'ADE owner',
        speaker: 'owner',
        synthetic: true
      };
    },
    /** Per-agent Broca “message as” identity (browser localStorage). */
    getChatBrocaUser: function (agentId) {
      var aid = String(agentId || '');
      if (!aid) return null;
      try {
        var raw = localStorage.getItem(STORAGE_CHAT_BROCA_USER + ':' + aid);
        if (!raw) return null;
        var u = JSON.parse(raw);
        if (!u || !u.platform || !u.platform_user_id) return null;
        return u;
      } catch (e) { return null; }
    },
    setChatBrocaUser: function (agentId, user) {
      var aid = String(agentId || '');
      if (!aid || !user || !user.platform || !user.platform_user_id) return;
      try {
        localStorage.setItem(STORAGE_CHAT_BROCA_USER + ':' + aid, JSON.stringify({
          platform: String(user.platform),
          platform_user_id: String(user.platform_user_id),
          username: user.username != null ? String(user.username) : '',
          display_name: user.display_name != null ? String(user.display_name) : '',
          speaker: user.speaker != null ? String(user.speaker) : 'owner'
        }));
      } catch (e) { /* ignore */ }
    },
    /**
     * Broca platform_profiles via Registry (any plugin). Always includes ADE owner.
     */
    listRegistryChatUsers: function (uid) {
      var self = window.ADE;
      var fallback = [self.defaultBrocaChatUser()];
      if (!uid) return Promise.resolve({ users: fallback, uid: '', default_platform: 'ade' });
      return apiFetch('/v1/sanctum/registry/agents/' + encodeURIComponent(uid) + '/chat/users')
        .then(function (data) {
          var rows = (data && data.users) || [];
          var out = [];
          var seen = {};
          function keyOf(u) {
            return String(u.platform || '') + '\0' + String(u.platform_user_id || '');
          }
          function push(u) {
            if (!u || !u.platform || u.platform_user_id == null || u.platform_user_id === '') return;
            var k = keyOf(u);
            if (seen[k]) return;
            seen[k] = true;
            out.push({
              platform: String(u.platform),
              platform_user_id: String(u.platform_user_id),
              username: u.username != null ? String(u.username) : '',
              display_name: u.display_name != null ? String(u.display_name) : '',
              speaker: u.speaker != null ? String(u.speaker) : 'owner',
              synthetic: !!u.synthetic,
              letta_user_id: u.letta_user_id
            });
          }
          push(self.defaultBrocaChatUser());
          rows.forEach(push);
          if (!out.length) out = fallback.slice();
          return {
            uid: uid,
            users: out,
            default_platform: (data && data.default_platform) || 'ade'
          };
        })
        .catch(function (err) {
          console.warn('ADE listRegistryChatUsers', err);
          return { uid: uid, users: fallback, default_platform: 'ade' };
        });
    },
    /**
     * POST Registry → Broca enqueue.
     * ADE Chat uses wait_seconds: 0 (route only) and watches Letta for the run.
     */
    sendRegistryChat: function (uid, text, opts) {
      opts = opts || {};
      var body = {
        text: text,
        idempotency_key: opts.idempotency_key || undefined,
        wait_seconds: opts.wait_seconds != null ? opts.wait_seconds : 0,
        speaker: opts.speaker || 'owner',
        username: opts.username || 'owner',
        display_name: opts.display_name || 'Owner',
        platform: opts.platform || 'ade',
        platform_user_id: opts.platform_user_id || 'ade'
      };
      return apiFetch('/v1/sanctum/registry/agents/' + encodeURIComponent(uid) + '/chat/messages', {
        method: 'POST',
        body: JSON.stringify(body),
        signal: opts.signal
      });
    },
    /**
     * After Broca enqueue, wait for a new Letta run and stream it (same watch path as Direct Letta).
     */
    watchLettaRunAfterEnqueue: function (agentId, ignoreRunIds, handlers, fetchOpts, meta) {
      var self = window.ADE;
      handlers = handlers || {};
      meta = meta || {};
      var ignore = ignoreRunIds || {};
      var timeoutMs = meta.watch_timeout_ms != null ? meta.watch_timeout_ms : 90000;
      var started = Date.now();
      var enqueueAt = meta.enqueue_at != null ? meta.enqueue_at : started;
      /* Broca's Letta path uses background=True — do NOT skip those runs. */
      function aborted() {
        return !!(fetchOpts && fetchOpts.signal && fetchOpts.signal.aborted);
      }
      function pickRun(runs) {
        var best = null;
        var bestCreated = -1;
        for (var i = 0; i < (runs || []).length; i++) {
          var r = runs[i];
          if (!r || r.id == null) continue;
          var rid = String(r.id);
          if (ignore[rid]) continue;
          var status = String(r.status || '').toLowerCase();
          if (status && status !== 'running' && status !== 'created' && status !== 'pending') continue;
          var created = r.created_at ? Date.parse(r.created_at) : NaN;
          if (!isNaN(created) && created + 5000 < enqueueAt) continue;
          if (isNaN(created)) return rid;
          if (created >= bestCreated) {
            bestCreated = created;
            best = rid;
          }
        }
        return best;
      }
      function historyHasNewAssistant() {
        /* Soft escape hatch: Broca may finish the turn before we hitch the stream. */
        return self.getAgentMessages(agentId, { limit: 12 }).then(function (data) {
          var rows = Array.isArray(data) ? data : (data && (data.messages || data.data)) || [];
          for (var i = 0; i < rows.length; i++) {
            var m = rows[i];
            if (!m) continue;
            var role = String(m.role || m.message_type || '').toLowerCase();
            if (role.indexOf('assistant') === -1 && role !== 'assistant_message') continue;
            var ts = m.date ? Date.parse(m.date) : (m.created_at ? Date.parse(m.created_at) : NaN);
            if (!isNaN(ts) && ts + 500 >= enqueueAt) return true;
          }
          return false;
        }).catch(function () { return false; });
      }
      var lastHistoryCheck = 0;
      function poll() {
        if (aborted()) {
          var err = new Error('Aborted');
          err.name = 'AbortError';
          return Promise.reject(err);
        }
        var elapsed = Date.now() - started;
        return self.listActiveRuns({ agent_id: agentId }).then(function (runs) {
          var rid = pickRun(runs);
          if (rid) return { runId: rid };
          /* After 2s, also watch message history so we don't sit on Thinking for 90s. */
          if (elapsed >= 2000 && (elapsed - lastHistoryCheck) >= 1500) {
            lastHistoryCheck = elapsed;
            return historyHasNewAssistant().then(function (ready) {
              if (ready) return { history: true };
              if (elapsed >= timeoutMs) return { timeout: true };
              return new Promise(function (resolve) { setTimeout(resolve, 400); }).then(poll);
            });
          }
          if (elapsed >= timeoutMs) return { timeout: true };
          return new Promise(function (resolve) {
            setTimeout(resolve, 400);
          }).then(poll);
        });
      }
      return poll().then(function (hit) {
        if (!hit || hit.timeout) {
          if (handlers.onDone) handlers.onDone({ status: 'queued', watch_timeout: true });
          return { status: 'queued', watch_timeout: true };
        }
        if (hit.history) {
          if (handlers.onDone) handlers.onDone({ status: 'completed', via: 'history' });
          return { status: 'completed', via: 'history' };
        }
        if (handlers.onEvent) {
          handlers.onEvent({ message_type: 'ping', run_id: hit.runId });
        }
        return self.streamRun(hit.runId, { include_pings: true }, handlers, fetchOpts);
      });
    },
    /**
     * ADE Chat wire:
     * - broca: Registry enqueue only, then watch Letta runs/messages (same as Direct).
     * - letta: Kernel POST /messages (+ stream) directly.
     * Pass meta.wire = 'letta' | 'broca'.
     */
    sendChatPreferBroca: function (agentId, body, handlers, fetchOpts, meta) {
      handlers = handlers || {};
      meta = meta || {};
      var self = window.ADE;
      if (meta.wire === 'letta') {
        if (handlers.onWire) handlers.onWire('letta', 'Kernel (direct)');
        return self.sendMessagePreferStream(agentId, body, handlers, fetchOpts);
      }
      var text = (body && (body.input || body.text)) || '';
      var agentName = meta.agentName || '';
      return self.resolveRegistryUid(agentId, agentName).then(function (uid) {
        if (!uid) {
          if (handlers.onWire) handlers.onWire('letta', 'Registry has no Broca mapping — Kernel (direct)');
          return self.sendMessagePreferStream(agentId, body, handlers, fetchOpts);
        }
        if (handlers.onWire) {
          handlers.onWire('broca', 'Broca route · watching Letta (' + uid + ')');
        }
        /* Snapshot active runs so we hitch the new one Broca kicks off — not a prior zombie. */
        return self.listActiveRuns({ agent_id: agentId }).catch(function () {
          return [];
        }).then(function (before) {
          var ignore = {};
          (before || []).forEach(function (r) {
            if (r && r.id != null) ignore[String(r.id)] = true;
          });
          var asUser = meta.brocaUser || self.getChatBrocaUser(agentId) || self.defaultBrocaChatUser();
          var enqueueAt = Date.now();
          return self.sendRegistryChat(uid, text, {
            wait_seconds: 0,
            signal: fetchOpts && fetchOpts.signal,
            platform: asUser.platform,
            platform_user_id: asUser.platform_user_id,
            username: asUser.username || asUser.display_name || asUser.platform_user_id,
            display_name: asUser.display_name || asUser.username || asUser.platform_user_id,
            speaker: asUser.speaker || 'owner'
          }).then(function () {
            return self.watchLettaRunAfterEnqueue(agentId, ignore, handlers, fetchOpts, Object.assign({}, meta, {
              enqueue_at: enqueueAt
            }));
          });
        }).catch(function (err) {
          var msg = (err && err.message) ? String(err.message) : String(err);
          /* Missing ADE Broca mouth / stopped Broca → honest error, never silent Letta. */
          if (/API 409/.test(msg)
              || /broca_not_installed|broca_stopped|broca_auth_missing|upgrade_broca_3/i.test(msg)) {
            var friendly = /broca_auth_missing|broca_not_installed|upgrade_broca_3/i.test(msg)
              ? ('Upgrade to Broca 3 — this agent’s Broca is not ready for ADE Chat '
                + '(needs Broca 3 with the broca-api mouth). Direct Letta stays available in the wire menu.')
              : ('Broca is not available for this agent through Registry. '
                + msg
                + ' (Chat does not fall back to Letta when Broca is missing.)');
            var e = new Error(friendly);
            e.adeReason = /broca_auth_missing|broca_not_installed|upgrade_broca_3/i.test(msg)
              ? 'upgrade_broca_3'
              : 'broca_unavailable';
            if (handlers.onError) handlers.onError(e);
            throw e;
          }
          /* Registry itself unreachable → labeled Letta. */
          if (/API 502|API 503|Failed to fetch|NetworkError|ECONNREFUSED/i.test(msg)
              || /registry unavailable|not_found.*registry/i.test(msg)) {
            if (handlers.onWire) handlers.onWire('letta', 'Registry down — Kernel (direct)');
            return self.sendMessagePreferStream(agentId, body, handlers, fetchOpts);
          }
          if (handlers.onError) handlers.onError(err);
          throw err;
        });
      });
    },
    isAbortError: isAbortError,
    isStreamTransportError: isStreamTransportError,
    /**
     * GET /v1/agents/:id/messages.
     *
     * Broca agents (Candela et al.) call a tool named send_message whose body
     * kwarg is `text`, not Letta’s default assistant-message kwarg `message`.
     * With the default conversion, Letta 400s the *entire* history window
     * ("Function call send_message missing message argument") — ADE then used
     * to shrink limit until almost nothing remained. Pass tool_kwarg=text so
     * full history loads; keep a false-conversion + limit ladder as fallback.
     */
    getAgentMessages: function (agentId, params) {
      params = params || {};
      var requested = parseInt(params.limit, 10);
      if (!requested || requested < 1) requested = 200;
      /* Broca send_message uses kwarg `text`; Letta defaults to `message` and 400s. */
      var base = Object.assign({
        assistant_message_tool_name: 'send_message',
        assistant_message_tool_kwarg: 'text'
      }, params);
      var modes = [
        base,
        Object.assign({}, base, { use_assistant_message: 'false' })
      ];
      var ladder = [requested, 80, 40, 20, 10, 5, 2, 1];
      var seen = {};
      var limits = [];
      ladder.forEach(function (n) {
        var v = Math.min(requested, n);
        if (v >= 1 && !seen[v]) { seen[v] = true; limits.push(v); }
      });
      function fetchAt(mode, lim) {
        var q = '?' + new URLSearchParams(Object.assign({}, mode, { limit: String(lim) })).toString();
        return apiFetch('/v1/agents/' + agentId + '/messages' + q).then(function (data) {
          if (data && typeof data === 'object' && !Array.isArray(data)) data._adeHistoryLimit = lim;
          else if (Array.isArray(data)) {
            try { Object.defineProperty(data, '_adeHistoryLimit', { value: lim, enumerable: false }); } catch (e) { /* ignore */ }
          }
          return data;
        });
      }
      function isHistoryPoison(err) {
        var msg = (err && err.message) ? String(err.message) : String(err);
        return /API 400/.test(msg) && /send_message missing (message|text|content) argument/i.test(msg);
      }
      function attempt(modeIdx, limIdx) {
        var mode = modes[modeIdx];
        var lim = limits[limIdx];
        return fetchAt(mode, lim).catch(function (err) {
          if (!isHistoryPoison(err)) throw err;
          if (modeIdx + 1 < modes.length) return attempt(modeIdx + 1, limIdx);
          if (limIdx + 1 < limits.length) return attempt(0, limIdx + 1);
          throw err;
        });
      }
      return attempt(0, 0);
    },
    getAgentMemory: function (agentId, label) { return apiFetch('/v1/agents/' + agentId + '/core-memory/blocks/' + encodeURIComponent(label || 'persona')); },
    updateAgentMemory: function (agentId, label, body) { return apiFetch('/v1/agents/' + agentId + '/core-memory/blocks/' + encodeURIComponent(label || 'persona'), { method: 'PATCH', body: JSON.stringify(body) }); },
    /** GET /v1/agents/:id/core-memory/blocks — all memory blocks (persona, human, …) */
    listAgentMemoryBlocks: function (agentId, params) {
      var q = '';
      if (params && Object.keys(params).length) q = '?' + new URLSearchParams(params).toString();
      var primary = '/v1/agents/' + agentId + '/core-memory/blocks' + q;
      var fallback = '/v1/agents/' + agentId + '/core-memory/blocks/' + q;
      return apiFetch(primary).catch(function (e) {
        var m = (e && e.message) ? String(e.message) : '';
        if (m.indexOf('API 404') !== -1) return apiFetch(fallback);
        throw e;
      });
    },
    /** GET /v1/agents/:id/context — ContextWindowOverview (token breakdown for the bar) */
    getAgentContext: function (agentId, params) {
      var q = '';
      if (params && Object.keys(params).length) q = '?' + new URLSearchParams(params).toString();
      return apiFetch('/v1/agents/' + agentId + '/context' + q);
    },
    listArchivalMemory: function (agentId, params) {
      var q = '';
      if (params && Object.keys(params).length) q = '?' + new URLSearchParams(params).toString();
      return apiFetch('/v1/agents/' + agentId + '/archival-memory' + q);
    },
    createArchivalMemory: function (agentId, body) {
      return apiFetch('/v1/agents/' + agentId + '/archival-memory', { method: 'POST', body: JSON.stringify(body || {}) });
    },
    deleteArchivalMemory: function (agentId, memoryId) {
      return apiFetch('/v1/agents/' + agentId + '/archival-memory/' + encodeURIComponent(memoryId), { method: 'DELETE' });
    },
    searchArchivalMemory: function (agentId, body) {
      return apiFetch('/v1/agents/' + agentId + '/archival-memory/search', { method: 'POST', body: JSON.stringify(body || {}) });
    },
    listModels: function () { return apiFetch('/v1/models/'); },
    listTools: function () { return listAll('/v1/tools/'); },
    getTool: function (id) { return apiFetch('/v1/tools/' + id); },
    createTool: function (body) { return apiFetch('/v1/tools/', { method: 'POST', body: JSON.stringify(body) }); },
    updateTool: function (id, body) { return apiFetch('/v1/tools/' + id, { method: 'PATCH', body: JSON.stringify(body) }); },
    deleteTool: function (id) { return apiFetch('/v1/tools/' + id, { method: 'DELETE' }); },
    upsertTool: function (body) { return apiFetch('/v1/tools/', { method: 'PUT', body: JSON.stringify(body) }); },
    searchTools: function (body) { return apiFetch('/v1/tools/search', { method: 'POST', body: JSON.stringify(body || {}) }); },
    listMcpServers: function () { return apiFetch('/v1/mcp-servers/'); },
    getMcpServer: function (id) { return apiFetch('/v1/mcp-servers/' + id); },
    createMcpServer: function (body) { return apiFetch('/v1/mcp-servers/', { method: 'POST', body: JSON.stringify(body) }); },
    updateMcpServer: function (id, body) { return apiFetch('/v1/mcp-servers/' + id, { method: 'PATCH', body: JSON.stringify(body) }); },
    deleteMcpServer: function (id) { return apiFetch('/v1/mcp-servers/' + id, { method: 'DELETE' }); },
    refreshMcpServer: function (id, params) { var q = params ? '?' + new URLSearchParams(params).toString() : ''; return apiFetch('/v1/mcp-servers/' + id + '/refresh' + q, { method: 'PATCH' }); },
    listMcpServerTools: function (serverId) { return apiFetch('/v1/mcp-servers/' + serverId + '/tools'); },
    getMcpServerTool: function (serverId, toolId) { return apiFetch('/v1/mcp-servers/' + serverId + '/tools/' + toolId); },
    runMcpTool: function (serverId, toolId, body) { return apiFetch('/v1/mcp-servers/' + serverId + '/tools/' + toolId + '/run', { method: 'POST', body: JSON.stringify(body || {}) }); },
    listEmbeddingModels: function () { return apiFetch('/v1/models/embedding/'); },
    listRuns: function (params) { var q = params ? '?' + new URLSearchParams(params).toString() : ''; return apiFetch('/v1/runs/' + q); },
    listActiveRuns: listActiveRuns,
    getRun: function (id) { return apiFetch('/v1/runs/' + id); },
    getRunMessages: function (runId, params) { var q = params ? '?' + new URLSearchParams(params).toString() : ''; return apiFetch('/v1/runs/' + runId + '/messages' + q); },
    streamRun: streamRun,
    getRunUsage: function (runId) { return apiFetch('/v1/runs/' + runId + '/usage'); },
    getRunSteps: function (runId, params) { var q = params ? '?' + new URLSearchParams(params).toString() : ''; return apiFetch('/v1/runs/' + runId + '/steps' + q); },
    listAgentTools: function (agentId) { return listAll('/v1/agents/' + agentId + '/tools'); }
  };

  refreshAgentSelect();
})();
