(function () {
  'use strict';

  /* ===================================================================
     1. PURE DOMAIN ENGINE (PRD.md Section 3)
     =================================================================== */
  var RECIPIENT_EMAIL = 'info@acousticenvironments.com';
  var MAX_MAILTO_BODY_CHARS = 1500;

  var IMAGES = {
    hero: 'assets/images/hero-desert-architecture.jpg',
    home: 'assets/images/type-home.jpg',
    office: 'assets/images/type-office.jpg',
    scottsdale: 'assets/images/scenario-scottsdale-home.jpg',
    glendale: 'assets/images/scenario-glendale-office.jpg',
    rack: 'assets/images/craft-rack-cabling.jpg'
  };

  var HOME_SERVICES = [
    'Structured Cabling & Clean Media Panels',
    'Whole-Home Wi-Fi & Desert-Wall Networking',
    'Home Audio, Media Rooms & Outdoor Patio Sound',
    'Room Acoustics & Sound Control',
    'Motorized Shading & Smart Lighting Control',
    'IP Security Cameras & Door Intercoms'
  ];

  var OFFICE_SERVICES = [
    'Conference Room & Huddle AV',
    'Office Structured Cabling & Workstation Drops',
    'Network Rack & Patch Panel Remediation',
    'Acoustic Panels & Speech-Privacy Masking',
    'Commercial Wi-Fi & Guest Network Segmentation',
    'Access Control, Entry Intercoms & Security Cameras'
  ];

  function getSpaceLabel(space) {
    if (space === 'home') return 'Home';
    if (space === 'office') return 'Office';
    return 'Unselected';
  }

  function getCorridorLabel(corridor) {
    if (corridor === 'scottsdale') return 'Scottsdale & East Valley';
    if (corridor === 'glendale') return 'Glendale & West Valley';
    if (corridor === 'other') return 'Other Phoenix Metro';
    return 'Unselected';
  }

  function validateScopeBrief(brief) {
    var missing = [];
    if (!brief.space) missing.push('space');
    if (!brief.corridor) missing.push('corridor');
    return {
      valid: missing.length === 0,
      missing: missing,
      message: missing.length === 0
        ? ''
        : 'Select a space type (Home or Office) and a Service Corridor before sending.'
    };
  }

  function buildEmailDraft(brief) {
    var validation = validateScopeBrief(brief);
    var spaceLabel = getSpaceLabel(brief.space);
    var corridorLabel = getCorridorLabel(brief.corridor);
    var serviceList = brief.services && brief.services.length > 0
      ? brief.services.join(', ')
      : 'General Low-Voltage Consultation';

    var subject = '[Acoustic Environments] ' + spaceLabel + ' Inquiry — ' + corridorLabel;
    var headerLines = [
      'Space Type: ' + spaceLabel,
      'Service Corridor: ' + corridorLabel,
      brief.neighborhood ? 'Neighborhood / City: ' + brief.neighborhood : null,
      'Service Focus: ' + serviceList,
      ''
    ].filter(function (line) { return line !== null; });

    var cleanNote = (brief.note || '').trim();
    var fullNoteBlock = cleanNote
      ? 'Project Notes:\n' + cleanNote + '\n'
      : 'Project Notes:\n(None added — please reply to schedule a Site Walk.)\n';
    var footer = '\nSent via acousticenvironments.com Scope Brief';
    var fullBody = headerLines.join('\n') + fullNoteBlock + footer;

    var mailtoBody = fullBody;
    var truncated = false;
    if (fullBody.length > MAX_MAILTO_BODY_CHARS) {
      truncated = true;
      var suffix = '\n... [truncated for email link — use Copy Email & Brief for full note]' + footer;
      var budget = Math.max(40, MAX_MAILTO_BODY_CHARS - headerLines.join('\n').length - suffix.length - 16);
      var trimmedNote = cleanNote.slice(0, budget).trimEnd();
      mailtoBody = headerLines.join('\n') + 'Project Notes:\n' + trimmedNote + suffix;
    }

    var mailtoUrl = 'mailto:' + RECIPIENT_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(mailtoBody);
    var clipboardPayload = 'To: ' + RECIPIENT_EMAIL + '\nSubject: ' + subject + '\n\n' + fullBody;

    return {
      valid: validation.valid,
      validationMessage: validation.message,
      recipient: RECIPIENT_EMAIL,
      subject: subject,
      fullBody: fullBody,
      mailtoBody: mailtoBody,
      mailtoCharCount: mailtoBody.length,
      truncated: truncated,
      mailtoUrl: mailtoUrl,
      clipboardPayload: clipboardPayload
    };
  }

  if (typeof window !== 'undefined') {
    window.AE_DOMAIN = {
      RECIPIENT_EMAIL: RECIPIENT_EMAIL,
      MAX_MAILTO_BODY_CHARS: MAX_MAILTO_BODY_CHARS,
      validateScopeBrief: validateScopeBrief,
      buildEmailDraft: buildEmailDraft
    };
  }

  if (typeof document === 'undefined') {
    return;
  }

  /* Preload images on startup for instant transitions */
  Object.keys(IMAGES).forEach(function (k) {
    var img = new Image();
    img.src = IMAGES[k];
  });

  /* ===================================================================
     2. UI STATE & HELPERS
     =================================================================== */
  var mount = document.querySelector('[data-composer-mount]');
  var defaultSpace = mount && mount.dataset.defaultSpace ? mount.dataset.defaultSpace : null;

  var state = {
    brief: {
      space: defaultSpace === 'home' || defaultSpace === 'office' ? defaultSpace : null,
      corridor: null,
      neighborhood: '',
      services: [],
      note: ''
    },
    validationAttempted: false,
    lastActionStatus: null
  };

  function hydrateFromUrl() {
    var hash = window.location.hash || '';
    if (hash === '#region-scottsdale') {
      state.brief.corridor = 'scottsdale';
    } else if (hash === '#region-glendale') {
      state.brief.corridor = 'glendale';
    }

    if (window.URLSearchParams) {
      var params = new URLSearchParams(window.location.search);
      var sp = params.get('space');
      var cor = params.get('corridor');
      var nb = params.get('neighborhood');
      var svc = params.get('service');
      if (sp === 'home' || sp === 'office') state.brief.space = sp;
      if (cor === 'scottsdale' || cor === 'glendale' || cor === 'other') state.brief.corridor = cor;
      if (nb) state.brief.neighborhood = nb;
      if (svc) state.brief.services = [svc];
    }

    updateRegionJumpPills(hash.replace('#', ''));
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function svgIcon(name) {
    if (name === 'home') {
      return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>';
    }
    if (name === 'office') {
      return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/></svg>';
    }
    if (name === 'check') {
      return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>';
    }
    if (name === 'alert') {
      return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg>';
    }
    return '';
  }

  function getPreviewImageForBrief(brief) {
    if (brief.corridor === 'scottsdale' && brief.space === 'home') {
      return { src: IMAGES.scottsdale, label: 'SCOTTSDALE HOME / PATIO & STUCCO' };
    }
    if (brief.corridor === 'glendale' && brief.space === 'office') {
      return { src: IMAGES.glendale, label: 'GLENDALE OFFICE / SUITE INFRASTRUCTURE' };
    }
    if (brief.space === 'home') {
      return { src: IMAGES.home, label: 'HOME / NETWORKING & ACOUSTICS' };
    }
    if (brief.space === 'office') {
      return { src: IMAGES.office, label: 'OFFICE / AV & SPEECH PRIVACY' };
    }
    return { src: IMAGES.rack, label: 'RACK CRAFT / LABELED HANDOFF' };
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('visible');
    }, 2800);
  }

  function openManualCopyDialog() {
    var draft = buildEmailDraft(state.brief);
    var dialog = document.getElementById('manual-copy-dialog');
    var textarea = document.getElementById('manual-copy-text');
    if (!dialog || !textarea) return;
    textarea.value = draft.clipboardPayload;
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    }
    textarea.focus();
    textarea.select();
  }

  function updateRegionJumpPills(activeRegionId) {
    var pills = document.querySelectorAll('[data-action="jump-region"]');
    pills.forEach(function (pill) {
      if (activeRegionId && pill.dataset.region === activeRegionId) {
        pill.classList.add('active');
      } else if (activeRegionId) {
        pill.classList.remove('active');
      }
    });
  }

  /* ===================================================================
     3. COMPOSER RENDERING
     =================================================================== */
  function renderDraftBoxHtml(brief) {
    var draft = buildEmailDraft(brief);
    var previewImg = getPreviewImageForBrief(brief);

    var statusHtml = '';
    if (state.validationAttempted && !draft.valid) {
      statusHtml = '<div class="status-cue danger">' + svgIcon('alert') + '<span>' + escapeHtml(draft.validationMessage) + '</span></div>';
    } else if (draft.valid) {
      statusHtml = '<div class="status-cue ok">' + svgIcon('check') + '<span>Ready for ' + RECIPIENT_EMAIL + '</span></div>';
    } else {
      statusHtml = '<div class="status-cue warn">' + svgIcon('alert') + '<span>Select Space and Corridor to enable send actions.</span></div>';
    }

    var warnHtml = draft.truncated
      ? '<div class="status-cue warn">' + svgIcon('alert') + '<span>Note exceeds 1,500 URI chars. Mailto trims the tail; Copy keeps full text.</span></div>'
      : '';

    var actionHtml = state.lastActionStatus
      ? '<div class="status-cue ok">' + svgIcon('check') + '<span>' + escapeHtml(state.lastActionStatus) + '</span></div>'
      : '';

    return '' +
      '<div class="draft-media">' +
        '<img src="' + previewImg.src + '" loading="eager" decoding="sync" alt="' + escapeHtml(previewImg.label) + '" />' +
        '<div class="draft-media-caption">' +
          '<span>' + escapeHtml(previewImg.label) + '</span>' +
          '<span class="tabular">' + draft.mailtoCharCount + ' / ' + MAX_MAILTO_BODY_CHARS + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="draft-inner">' +
        '<div class="cell-top">' +
          '<span class="eyebrow">LIVE EMAIL PREVIEW</span>' +
          '<span class="spec-tag tabular">' + draft.mailtoCharCount + ' / ' + MAX_MAILTO_BODY_CHARS + ' URI chars</span>' +
        '</div>' +
        statusHtml +
        warnHtml +
        actionHtml +
        '<div style="font-size:0.82rem;color:var(--text-secondary);">' +
          '<div><strong>To:</strong> <span class="tabular">' + RECIPIENT_EMAIL + '</span></div>' +
          '<div><strong>Subject:</strong> ' + escapeHtml(draft.subject) + '</div>' +
        '</div>' +
        '<pre class="draft-pre">' + escapeHtml(draft.mailtoBody) + '</pre>' +
        '<div class="btn-row">' +
          '<button class="btn btn-primary" data-action="launch-mailto" type="button">Open Pre-Filled Email</button>' +
          '<button class="btn btn-secondary" data-action="copy-summary" type="button">Copy Email &amp; Brief</button>' +
          '<button class="btn btn-secondary btn-sm" data-action="open-fallback-dialog" type="button">Manual Copy Modal</button>' +
        '</div>' +
      '</div>';
  }

  function renderComposer() {
    if (!mount) return;
    var b = state.brief;
    var servicePool = b.space === 'office'
      ? OFFICE_SERVICES
      : b.space === 'home'
        ? HOME_SERVICES
        : HOME_SERVICES.slice(0, 3).concat(OFFICE_SERVICES.slice(0, 3));

    var spaceInvalid = state.validationAttempted && !b.space;
    var corridorInvalid = state.validationAttempted && !b.corridor;

    mount.innerHTML = '' +
      '<div class="composer-heading">' +
        '<span class="eyebrow">SCOPE BRIEF COMPOSER</span>' +
        '<h2 class="display-hero">Email <span class="hero-email-inline">' + RECIPIENT_EMAIL + '</span></h2>' +
        '<p class="lead-copy" style="margin-bottom:0;">Choose your space, Service Corridor, and service topics to generate a direct email or copyable Scope Brief.</p>' +
      '</div>' +
      '<div class="composer-grid">' +
        '<div class="panel-box">' +
          '<div class="field-group ' + (spaceInvalid ? 'is-invalid' : '') + '">' +
            '<span class="field-label">1. Space Type (Required)</span>' +
            '<div class="chip-group" role="radiogroup" aria-label="Space type">' +
              '<button class="chip-btn" aria-pressed="' + (b.space === 'home') + '" data-action="set-space" data-value="home" type="button">' + svgIcon('home') + '<span>Home</span></button>' +
              '<button class="chip-btn office-active" aria-pressed="' + (b.space === 'office') + '" data-action="set-space" data-value="office" type="button">' + svgIcon('office') + '<span>Office</span></button>' +
            '</div>' +
          '</div>' +
          '<div class="field-group ' + (corridorInvalid ? 'is-invalid' : '') + '">' +
            '<span class="field-label">2. Service Corridor (Required)</span>' +
            '<div class="chip-group" role="radiogroup" aria-label="Service corridor">' +
              '<button class="chip-btn" aria-pressed="' + (b.corridor === 'scottsdale') + '" data-action="set-corridor" data-value="scottsdale" type="button">Scottsdale &amp; East Valley</button>' +
              '<button class="chip-btn" aria-pressed="' + (b.corridor === 'glendale') + '" data-action="set-corridor" data-value="glendale" type="button">Glendale &amp; West Valley</button>' +
              '<button class="chip-btn" aria-pressed="' + (b.corridor === 'other') + '" data-action="set-corridor" data-value="other" type="button">Other Phoenix Metro</button>' +
            '</div>' +
          '</div>' +
          '<div class="field-group">' +
            '<label class="field-label" for="composer-neighborhood">3. Neighborhood / Cross-Streets (Optional)</label>' +
            '<input id="composer-neighborhood" class="input" type="text" value="' + escapeHtml(b.neighborhood || '') + '" placeholder="e.g., DC Ranch, Arrowhead Ranch, Old Town" data-action="input-neighborhood" />' +
          '</div>' +
          '<div class="field-group">' +
            '<span class="field-label">4. Service Focus (Optional)</span>' +
            '<div class="chip-group">' +
              servicePool.map(function (title) {
                var active = b.services.indexOf(title) !== -1;
                return '<button class="chip-btn" aria-pressed="' + active + '" data-action="toggle-service" data-service="' + escapeHtml(title) + '" type="button">' +
                  (active ? svgIcon('check') : '') +
                  '<span>' + escapeHtml(title) + '</span>' +
                '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="field-group">' +
            '<label class="field-label" for="composer-note">5. Project Notes (Optional)</label>' +
            '<textarea id="composer-note" class="textarea" placeholder="Wall construction (stucco or block), room count, conference AV needs..." data-action="input-note">' + escapeHtml(b.note || '') + '</textarea>' +
          '</div>' +
        '</div>' +
        '<aside class="draft-box" id="draft-preview-pane" aria-live="polite">' +
          renderDraftBoxHtml(b) +
        '</aside>' +
      '</div>';
  }

  function scrollToComposer() {
    if (!mount) return;
    mount.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ===================================================================
     4. DELEGATED EVENT HANDLERS & INIT
     =================================================================== */
  document.addEventListener('click', function (e) {
    var target = e.target.closest('[data-action]');
    if (!target) return;
    var action = target.dataset.action;

    if (action === 'prefill-service') {
      var svc = target.dataset.service;
      state.brief.space = target.dataset.space;
      if (state.brief.services.indexOf(svc) === -1) {
        state.brief.services = state.brief.services.slice(-2).concat([svc]);
      }
      state.validationAttempted = false;
      state.lastActionStatus = null;
      renderComposer();
      scrollToComposer();
      showToast('Added to Scope Brief: ' + svc);
    } else if (action === 'prefill-neighborhood') {
      state.brief.corridor = target.dataset.corridor;
      state.brief.neighborhood = target.dataset.neighborhood;
      state.validationAttempted = false;
      state.lastActionStatus = null;
      renderComposer();
      scrollToComposer();
      showToast('Selected neighborhood: ' + target.dataset.neighborhood);
    } else if (action === 'jump-region') {
      var regionId = target.dataset.region;
      state.brief.corridor = target.dataset.corridor;
      updateRegionJumpPills(regionId);
      renderComposer();
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '#' + regionId);
      }
      var el = document.getElementById(regionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (action === 'set-space') {
      state.brief.space = target.dataset.value;
      state.validationAttempted = false;
      state.lastActionStatus = null;
      renderComposer();
    } else if (action === 'set-corridor') {
      state.brief.corridor = target.dataset.value;
      state.validationAttempted = false;
      state.lastActionStatus = null;
      renderComposer();
    } else if (action === 'toggle-service') {
      var title = target.dataset.service;
      var idx = state.brief.services.indexOf(title);
      if (idx !== -1) {
        state.brief.services.splice(idx, 1);
      } else {
        state.brief.services.push(title);
      }
      state.lastActionStatus = null;
      renderComposer();
    } else if (action === 'launch-mailto') {
      state.validationAttempted = true;
      var draft = buildEmailDraft(state.brief);
      if (!draft.valid) {
        state.lastActionStatus = null;
        renderComposer();
        showToast('Select Space and Corridor first');
        return;
      }
      state.lastActionStatus = 'Email client opened for ' + RECIPIENT_EMAIL;
      renderComposer();
      showToast('Opening email to ' + RECIPIENT_EMAIL);
      window.location.href = draft.mailtoUrl;
    } else if (action === 'copy-summary') {
      state.validationAttempted = true;
      var copyDraft = buildEmailDraft(state.brief);
      if (!copyDraft.valid) {
        state.lastActionStatus = null;
        renderComposer();
        showToast('Select Space and Corridor first');
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(copyDraft.clipboardPayload).then(function () {
          state.lastActionStatus = 'Copied full Scope Brief to clipboard';
          renderComposer();
          showToast('Copied to clipboard — paste into Gmail or Outlook');
        }).catch(function () {
          openManualCopyDialog();
        });
      } else {
        openManualCopyDialog();
      }
    } else if (action === 'open-fallback-dialog') {
      openManualCopyDialog();
    } else if (action === 'close-dialog') {
      var dlg = document.getElementById('manual-copy-dialog');
      if (dlg) dlg.close();
    } else if (action === 'select-dialog-text') {
      var ta = document.getElementById('manual-copy-text');
      if (ta) {
        ta.focus();
        ta.select();
        showToast('Selected all — press Ctrl/Cmd+C to copy');
      }
    }
  });

  document.addEventListener('input', function (e) {
    var action = e.target.dataset.action;
    if (action === 'input-neighborhood') {
      state.brief.neighborhood = e.target.value;
      var pane = document.getElementById('draft-preview-pane');
      if (pane) pane.innerHTML = renderDraftBoxHtml(state.brief);
    } else if (action === 'input-note') {
      state.brief.note = e.target.value;
      var notePane = document.getElementById('draft-preview-pane');
      if (notePane) notePane.innerHTML = renderDraftBoxHtml(state.brief);
    }
  });

  /* Safari fallback for <dialog closedby="any"> backdrop clicks */
  var copyDialog = document.getElementById('manual-copy-dialog');
  if (copyDialog) {
    copyDialog.addEventListener('click', function (e) {
      var rect = copyDialog.getBoundingClientRect();
      var inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
      if (!inside) copyDialog.close();
    });
  }

  hydrateFromUrl();
  renderComposer();
})();
