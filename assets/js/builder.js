/* ==========================================================================
   محرّك بناء السيرة الذاتية
   - الفورم بيكتب في state
   - state بيتحفظ في المتصفح (localStorage) أوتوماتيك
   - المعاينة A4 بتتحدث لحظياً
   - الطباعة = PDF (المتصفح هو اللي بيرسم العربي والإنجليزي)
   - خمسة أشكال: كلاسيك، حديث، بسيط، احترافي، ATS
   ========================================================================== */
(function () {
  var KEY = 'cvsite.draft.v1';
  var A4W = 793.7; // 210mm عند 96dpi
  var A4H = 1122.5; // 297mm

  var STYLES = ['classic', 'modern', 'minimal', 'pro', 'ats'];

  function defaultStyle() {
    var cfg = window.SITE_CONFIG || {};
    var s = cfg.defaultStyle;
    return STYLES.indexOf(s) >= 0 ? s : 'pro';
  }

  function blank() {
    return {
      style: defaultStyle(),
      lang: null,
      name: '', role: '', email: '', phone: '', city: '', linkedin: '',
      dob: '', nationality: '', marital: '', military: '', address: '',
      summary: '',
      experience: [{ role: '', company: '', from: '', to: '', desc: '' }],
      education: [{ degree: '', school: '', year: '' }],
      skills: '', languages: '', courses: '',
      photo: '', photoRound: true, showPhoto: true
    };
  }

  function normalize(s) {
    var b = blank();
    if (!s || typeof s !== 'object') return b;
    Object.keys(b).forEach(function (k) {
      if (s[k] !== undefined && s[k] !== null) b[k] = s[k];
    });
    if (!Array.isArray(b.experience) || !b.experience.length) b.experience = [{ role: '', company: '', from: '', to: '', desc: '' }];
    if (!Array.isArray(b.education) || !b.education.length) b.education = [{ degree: '', school: '', year: '' }];
    if (STYLES.indexOf(b.style) < 0) b.style = defaultStyle();
    if (typeof b.photoRound !== 'boolean') b.photoRound = true;
    if (typeof b.showPhoto !== 'boolean') b.showPhoto = true;
    return b;
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return normalize(JSON.parse(raw));
    } catch (e) { /* المتصفح قافل التخزين */ }
    return blank();
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      // لو المساحة اتملت (صورة كبيرة)، بنحفظ من غير الصورة بدل ما نضيّع كل حاجة
      try {
        var copy = {};
        Object.keys(state).forEach(function (k) { copy[k] = state[k]; });
        copy.photo = '';
        localStorage.setItem(KEY, JSON.stringify(copy));
      } catch (e2) {}
    }
  }

  var state = load();

  function lang() { return (window.siteLang && window.siteLang()) || 'ar'; }
  function isRTL() { return lang() === 'ar'; }

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function trim(v) { return String(v == null ? '' : v).trim(); }
  function shortLink(v) {
    return trim(v).replace(/^https?:\/\//i, '').replace(/\/$/, '');
  }
  function splitList(v) {
    return String(v || '').split(/[\n,،;؛]+/).map(trim).filter(Boolean);
  }
  function lines(v) {
    return String(v || '').split('\n').map(trim).filter(Boolean);
  }
  function listSep() { return t('cv.listSep'); }
  function dateRange(from, to) {
    var f = trim(from), s = trim(to);
    if (!f && !s) return '';
    if (f && !s) return f;
    if (!f && s) return s;
    return f + ' – ' + s;
  }

  /* ------------------------------ المعاينة ------------------------------ */

  function section(title, inner) {
    if (!inner) return '';
    return '<section class="cv-section"><h2>' + esc(title) + '</h2>' + inner + '</section>';
  }

  function contactItems(s) {
    var items = [];
    if (trim(s.city)) items.push({ text: trim(s.city), ltr: false });
    if (trim(s.phone)) items.push({ text: trim(s.phone), ltr: true });
    if (trim(s.email)) items.push({ text: trim(s.email), ltr: true });
    if (trim(s.linkedin)) items.push({ text: shortLink(s.linkedin), ltr: true });
    return items;
  }

  function contactHtml(s) {
    var items = contactItems(s);
    if (!items.length) return '';
    return items.map(function (it) {
      return it.ltr ? '<span dir="ltr">' + esc(it.text) + '</span>' : '<span>' + esc(it.text) + '</span>';
    }).join('<span class="dot">•</span>');
  }

  function photoHtml(s, cls) {
    if (!trim(s.photo) || s.showPhoto === false) return '';
    return '<img class="cv-photo' + (s.photoRound === false ? ' square' : '') + (cls ? ' ' + cls : '') +
      '" src="' + esc(s.photo) + '" alt="' + esc(t('cv.photoAlt')) + '">';
  }

  function personalList(s) {
    var out = [];
    if (trim(s.dob)) out.push({ label: t('cv.dob'), value: trim(s.dob) });
    if (trim(s.nationality)) out.push({ label: t('cv.nationality'), value: trim(s.nationality) });
    if (s.marital) out.push({ label: t('cv.marital'), value: t('marital.' + s.marital) });
    if (s.military) out.push({ label: t('cv.military'), value: t('military.' + s.military) });
    if (trim(s.address)) out.push({ label: t('cv.address'), value: trim(s.address) });
    return out;
  }

  function personalLinesHtml(s) {
    var list = personalList(s);
    if (!list.length) return '';
    return list.map(function (it) {
      return '<div class="pro-line"><strong>' + esc(it.label) + ':</strong> <bdi>' + esc(it.value) + '</bdi></div>';
    }).join('');
  }

  function personalInlineHtml(s) {
    var list = personalList(s);
    if (!list.length) return '';
    return '<div class="cv-personal">' + list.map(function (it) {
      return '<span><strong>' + esc(it.label) + ':</strong> <bdi>' + esc(it.value) + '</bdi></span>';
    }).join('<span class="dot">•</span>') + '</div>';
  }

  function headHtml(s) {
    var name = trim(s.name) || t('cv.name.ph');
    var role = trim(s.role);
    var contact = contactHtml(s);
    return '<header class="cv-head">' +
      '<h1 class="cv-name">' + esc(name) + '</h1>' +
      (role ? '<p class="cv-role">' + esc(role) + '</p>' : '') +
      (contact ? '<div class="cv-contact">' + contact + '</div>' : '') +
      '</header>';
  }

  /* الهيدر بتاع قالب «احترافي»: الاسم، خط فاصل، المسمى، بيانات التواصل، والصورة على الجنب */
  function proHead(s) {
    var name = trim(s.name) || t('cv.name.ph');
    var role = trim(s.role);
    var items = contactItems(s);
    var contact = items.map(function (it) {
      return '<div class="pro-line">' + (it.ltr ? '<span dir="ltr">' + esc(it.text) + '</span>' : esc(it.text)) + '</div>';
    }).join('');
    return '<header class="pro-head">' +
      (trim(s.photo) ? '<div class="pro-photo">' + photoHtml(s) + '</div>' : '') +
      '<div class="pro-id">' +
      '<h1 class="cv-name"><bdi>' + esc(name) + '</bdi></h1>' +
      '<div class="pro-rule"></div>' +
      (role ? '<p class="cv-role"><bdi>' + esc(role) + '</bdi></p>' : '') +
      ((contact || personalLinesHtml(s)) ? '<div class="pro-contact">' + contact + personalLinesHtml(s) + '</div>' : '') +
      '</div></header>';
  }

  function summaryHtml(s) {
    var tx = trim(s.summary);
    if (!tx) return '';
    return section(t('cv.summary'), '<p class="cv-inline">' + esc(tx).replace(/\n+/g, '<br>') + '</p>');
  }

  function expHtml(s) {
    var items = s.experience.filter(function (e) {
      return trim(e.role) || trim(e.company) || trim(e.desc);
    });
    if (!items.length) return '';
    var html = items.map(function (e) {
      var role = trim(e.role), company = trim(e.company);
      var head = esc(role) + (company ? (role ? ' — ' : '') + esc(company) : '');
      var dates = dateRange(e.from, e.to);
      var ls = lines(e.desc);
      var body = '';
      if (ls.length === 1) body = '<p>' + esc(ls[0].replace(/^[-•*]\s*/, '')) + '</p>';
      else if (ls.length > 1) body = '<ul>' + ls.map(function (l) { return '<li>' + esc(l.replace(/^[-•*]\s*/, '')) + '</li>'; }).join('') + '</ul>';
      return '<div class="cv-item"><h3>' + (head || '—') + '</h3>' +
        (dates ? '<div class="cv-meta"><span dir="ltr">' + esc(dates) + '</span></div>' : '') + body + '</div>';
    }).join('');
    return section(t('cv.experience'), html);
  }

  function eduHtml(s) {
    var items = s.education.filter(function (e) {
      return trim(e.degree) || trim(e.school);
    });
    if (!items.length) return '';
    var html = items.map(function (e) {
      var head = esc(trim(e.degree)) + (trim(e.school) ? (trim(e.degree) ? ' — ' : '') + esc(trim(e.school)) : '');
      return '<div class="cv-item"><h3>' + (head || '—') + '</h3>' +
        (trim(e.year) ? '<div class="cv-meta">' + esc(trim(e.year)) + '</div>' : '') + '</div>';
    }).join('');
    return section(t('cv.education'), html);
  }

  function skillsHtml(s, chips) {
    var list = splitList(s.skills);
    if (!list.length) return '';
    var inner = chips
      ? '<div class="cv-chips">' + list.map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('') + '</div>'
      : '<p class="cv-inline">' + list.map(esc).join(listSep()) + '</p>';
    return section(t('cv.skills'), inner);
  }

  function skillsBullets(s) {
    var list = splitList(s.skills);
    if (!list.length) return '';
    return section(t('cv.skills'), '<ul class="cv-plain">' + list.map(function (k) {
      return '<li>' + esc(k) + '</li>';
    }).join('') + '</ul>');
  }

  function langHtml(s) {
    var list = splitList(s.languages);
    if (!list.length) return '';
    return section(t('cv.languages'), '<p class="cv-inline">' + list.map(esc).join(listSep()) + '</p>');
  }

  function coursesHtml(s) {
    var list = lines(s.courses);
    if (!list.length) return '';
    return section(t('cv.courses'), '<ul>' + list.map(function (l) {
      return '<li>' + esc(l.replace(/^[-•*]\s*/, '')) + '</li>';
    }).join('') + '</ul>');
  }

  function isEmpty() {
    return !trim(state.name) && !trim(state.role) && !trim(state.summary) &&
      !trim(state.skills) && !state.experience.some(function (e) { return trim(e.role) || trim(e.desc); });
  }

  function renderPreview() {
    var s = state;
    var page = document.getElementById('cv-page');
    if (!page) return;
    var html = '';
    var style = STYLES.indexOf(s.style) >= 0 ? s.style : 'pro';

    if (style === 'modern') {
      html = '<aside class="cv-aside">' + headHtml(s) + photoHtml(s, 'aside-photo') + personalInlineHtml(s) +
        skillsHtml(s, true) + langHtml(s) + '</aside>' +
        '<div class="cv-main">' + summaryHtml(s) + expHtml(s) + eduHtml(s) + coursesHtml(s) + '</div>';
    } else if (style === 'pro') {
      html = proHead(s) + summaryHtml(s) + expHtml(s) + eduHtml(s) +
        skillsBullets(s) + coursesHtml(s) + langHtml(s);
    } else if (style === 'ats') {
      /* ATS: عمود واحد، عناوين قياسية، نص حقيقي، من غير خطوط ولا ألوان ولا صورة ولا بيانات شخصية */
      html = headHtml(s) + summaryHtml(s) + expHtml(s) + eduHtml(s) + skillsHtml(s, false) + coursesHtml(s) + langHtml(s);
    } else {
      html = headHtml(s) + photoHtml(s, 'head-photo') + personalInlineHtml(s) + summaryHtml(s) + expHtml(s) + eduHtml(s) +
        skillsHtml(s, false) + langHtml(s) + coursesHtml(s);
    }

    if (isEmpty()) {
      html += '<p class="cv-empty">' + esc(t('cv.empty')) + '</p>';
    }

    page.className = 'cv-page tpl-' + style + ' lang-' + lang();
    page.setAttribute('dir', isRTL() ? 'rtl' : 'ltr');
    page.innerHTML = html;
    fit();
  }

  function fit() {
    var frame = document.getElementById('cv-frame');
    var scaler = document.getElementById('cv-scaler');
    var page = document.getElementById('cv-page');
    if (!frame || !scaler || !page) return;
    var w = frame.clientWidth;
    var scale = Math.min(1, w / A4W);
    scaler.style.transform = 'scale(' + scale + ')';
    scaler.style.transformOrigin = isRTL() ? 'top right' : 'top left';
    var h = Math.max(page.offsetHeight, A4H) * scale;
    frame.style.height = Math.ceil(h) + 'px';
  }

  /* -------------------------------- الفورم -------------------------------- */

  function bindSimple() {
    document.querySelectorAll('[data-bind]').forEach(function (el) {
      var k = el.getAttribute('data-bind');
      el.value = state[k] == null ? '' : state[k];
    });
    document.querySelectorAll('[data-bind-check]').forEach(function (el) {
      var k = el.getAttribute('data-bind-check');
      el.checked = !!state[k];
    });
  }

  function repRow(rep, idx, fields) {
    return fields.map(function (f) {
      var val = state[rep][idx][f.key] || '';
      var input = f.area
        ? '<textarea rows="' + (f.rows || 3) + '" data-rep="' + rep + '" data-idx="' + idx + '" data-field="' + f.key + '" placeholder="' + esc(t(f.ph)) + '">' + esc(val) + '</textarea>'
        : '<input type="text" data-rep="' + rep + '" data-idx="' + idx + '" data-field="' + f.key + '" value="' + esc(val) + '" placeholder="' + esc(t(f.ph)) + '">';
      return '<div class="field"><label>' + esc(t(f.label)) + '</label>' + input + '</div>';
    }).join('');
  }

  function renderRepeat() {
    var expList = document.getElementById('exp-list');
    var eduList = document.getElementById('edu-list');
    if (expList) {
      expList.innerHTML = state.experience.map(function (e, i) {
        return '<div class="repeat-item">' +
          '<div class="repeat-head"><strong>' + esc(t('exp.item', { n: i + 1 })) + '</strong>' +
          (state.experience.length > 1 ? '<button type="button" class="remove-btn" data-action="remove-exp" data-idx="' + i + '">' + esc(t('exp.remove')) + '</button>' : '') +
          '</div>' +
          '<div class="grid-2">' +
          repRow('experience', i, [{ key: 'role', label: 'exp.role', ph: 'exp.role.ph' }, { key: 'company', label: 'exp.company', ph: 'exp.company.ph' }]) +
          '</div>' +
          '<div class="grid-2">' +
          repRow('experience', i, [{ key: 'from', label: 'exp.from', ph: 'exp.from.ph' }, { key: 'to', label: 'exp.to', ph: 'exp.to.ph' }]) +
          '</div>' +
          repRow('experience', i, [{ key: 'desc', label: 'exp.desc', ph: 'exp.desc.ph', area: true, rows: 4 }]) +
          '</div>';
      }).join('');
    }
    if (eduList) {
      eduList.innerHTML = state.education.map(function (e, i) {
        return '<div class="repeat-item">' +
          '<div class="repeat-head"><strong>' + esc(t('edu.item', { n: i + 1 })) + '</strong>' +
          (state.education.length > 1 ? '<button type="button" class="remove-btn" data-action="remove-edu" data-idx="' + i + '">' + esc(t('exp.remove')) + '</button>' : '') +
          '</div>' +
          repRow('education', i, [{ key: 'degree', label: 'edu.degree', ph: 'edu.degree.ph' }]) +
          '<div class="grid-2">' +
          repRow('education', i, [{ key: 'school', label: 'edu.school', ph: 'edu.school.ph' }, { key: 'year', label: 'edu.year', ph: 'edu.year.ph' }]) +
          '</div></div>';
      }).join('');
    }
  }

  /* -------------------------------- الصورة -------------------------------- */

  function updatePhotoUI() {
    var box = document.getElementById('photo-preview');
    var clear = document.querySelector('[data-action="photo-clear"]');
    var round = document.getElementById('f-photo-round');
    if (box) {
      if (trim(state.photo)) {
        box.innerHTML = '<img src="' + esc(state.photo) + '" alt="' + esc(t('cv.photoAlt')) + '" class="' +
          (state.photoRound === false ? 'square' : '') + '">';
        box.classList.add('has-photo');
      } else {
        box.innerHTML = '<span>' + esc(t('photo.none')) + '</span>';
        box.classList.remove('has-photo');
      }
    }
    if (clear) clear.disabled = !trim(state.photo);
    if (round) round.checked = state.photoRound !== false;
    var show = document.getElementById('f-photo-show');
    if (show) show.checked = state.showPhoto !== false;
  }

  function readPhoto(file) {
    if (!file || !/^image\//.test(file.type || '')) return;
    var reader = new FileReader();
    reader.onload = function (e) {
      var img = new Image();
      img.onload = function () {
        var max = 520;
        var scale = Math.min(1, max / Math.max(img.width, img.height));
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.width * scale));
        c.height = Math.max(1, Math.round(img.height * scale));
        var ctx = c.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        try {
          state.photo = c.toDataURL('image/jpeg', 0.86);
        } catch (err) {
          state.photo = String(e.target.result);
        }
        updatePhotoUI();
        renderPreview();
        save();
      };
      img.onerror = function () {};
      img.src = String(e.target.result);
    };
    reader.readAsDataURL(file);
  }

  /* ------------------------------- النصايح ------------------------------- */

  function tips() {
    var expWithDesc = state.experience.filter(function (e) { return trim(e.desc).length >= 30; }).length;
    return [
      { ok: trim(state.name).length >= 4, text: t('tips.1') },
      { ok: !!trim(state.role), text: t('tips.2') },
      { ok: !!(trim(state.email) || trim(state.phone)), text: t('tips.3') },
      { ok: trim(state.summary).length >= 100, text: t('tips.4') },
      { ok: expWithDesc >= 1, text: t('tips.5') },
      { ok: splitList(state.skills).length >= 5, text: t('tips.6') },
      { ok: state.education.some(function (e) { return trim(e.degree); }), text: t('tips.7') }
    ];
  }

  function renderTips() {
    var box = document.getElementById('cv-tips');
    if (!box) return;
    var list = tips();
    var done = list.filter(function (x) { return x.ok; }).length;
    box.innerHTML = list.map(function (x) {
      return '<li class="' + (x.ok ? 'done' : '') + '">' + esc(x.text) + '</li>';
    }).join('');
    var counter = document.getElementById('cv-score');
    if (counter) counter.textContent = t('tips.score', { done: done, total: list.length });
  }

  /* ------------------------------- الأحداث ------------------------------- */

  function onInput(e) {
    var t2 = e.target;
    if (t2.hasAttribute && t2.hasAttribute('data-bind')) {
      state[t2.getAttribute('data-bind')] = t2.value;
    } else if (t2.hasAttribute && t2.hasAttribute('data-rep')) {
      var rep = t2.getAttribute('data-rep');
      var idx = parseInt(t2.getAttribute('data-idx'), 10);
      var field = t2.getAttribute('data-field');
      if (state[rep] && state[rep][idx]) state[rep][idx][field] = t2.value;
    } else {
      return;
    }
    renderPreview();
    renderTips();
    save();
  }

  function onCheck(e) {
    var el = e.target;
    if (!el.hasAttribute || !el.hasAttribute('data-bind-check')) return;
    state[el.getAttribute('data-bind-check')] = el.checked;
    updatePhotoUI();
    renderPreview();
    save();
  }

  function setStyle(next) {
    state.style = next;
    document.querySelectorAll('[data-action="style"]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-style') === state.style ? 'true' : 'false');
    });
    renderPreview();
    save();
  }

  function onClick(e) {
    var btn = e.target.closest('[data-action]');
    if (!btn) return;
    var action = btn.getAttribute('data-action');
    if (action === 'add-exp') {
      state.experience.push({ role: '', company: '', from: '', to: '', desc: '' });
      renderRepeat(); renderPreview(); save();
      var inputs = document.querySelectorAll('[data-rep="experience"][data-field="role"]');
      if (inputs.length) inputs[inputs.length - 1].focus();
    } else if (action === 'remove-exp') {
      state.experience.splice(parseInt(btn.getAttribute('data-idx'), 10), 1);
      if (!state.experience.length) state.experience.push({ role: '', company: '', from: '', to: '', desc: '' });
      renderRepeat(); renderPreview(); save();
    } else if (action === 'add-edu') {
      state.education.push({ degree: '', school: '', year: '' });
      renderRepeat(); renderPreview(); save();
    } else if (action === 'remove-edu') {
      state.education.splice(parseInt(btn.getAttribute('data-idx'), 10), 1);
      if (!state.education.length) state.education.push({ degree: '', school: '', year: '' });
      renderRepeat(); renderPreview(); save();
    } else if (action === 'style') {
      setStyle(btn.getAttribute('data-style'));
    } else if (action === 'print') {
      window.print();
    } else if (action === 'photo-clear') {
      state.photo = '';
      var input = document.getElementById('f-photo');
      if (input) input.value = '';
      updatePhotoUI(); renderPreview(); save();
    } else if (action === 'demo') {
      state = normalize(demo());
      syncAll();
    } else if (action === 'reset') {
      if (window.confirm(t('reset.confirm'))) {
        state = blank();
        syncAll();
      }
    }
  }

  function syncAll() {
    bindSimple();
    renderRepeat();
    document.querySelectorAll('[data-action="style"]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-style') === state.style ? 'true' : 'false');
    });
    updatePhotoUI();
    renderPreview();
    renderTips();
    save();
  }

  function demo() {
    if (!isRTL()) {
      return {
        style: state.style,
        name: 'Mohamed Saeed Abdel Hamid',
        role: 'General Accountant',
        email: 'mohamed.saeed@example.com',
        phone: '+20 100 123 4567',
        city: 'Cairo, Egypt',
        linkedin: 'linkedin.com/in/mohamed-saeed',
        dob: '10 August 1999', nationality: 'Egyptian', marital: 'single', military: 'done',
        address: 'Maadi, Cairo',
        summary: 'Accountant with 4 years in trading and distribution companies. I prepare the monthly financial statements, reconcile bank accounts and handle stock counts, and I use Excel to analyse spending and cut waste. Looking for a role in a larger company with a clear accounting system and regular reporting.',
        experience: [
          {
            role: 'General Accountant', company: 'Nile Trading Co.', from: '2022', to: 'Present',
            desc: 'Prepared the monthly and annual financial statements and reviewed them before submission\nReconciled bank and supplier accounts every month and cut discrepancies by 30%\nFiled VAT returns on time'
          },
          {
            role: 'Junior Accountant', company: 'Al-Amana Accounting Office', from: '2020', to: '2022',
            desc: 'Recorded daily journal entries and posted them to the ledgers\nPrepared documents for the external audit'
          }
        ],
        education: [{ degree: 'BSc in Commerce — Accounting', school: 'Cairo University', year: '2020' }],
        skills: 'Advanced Excel, financial statements, financial analysis, VAT, QuickBooks, bank reconciliations',
        languages: 'Arabic (native), English (very good)',
        courses: 'Advanced Excel certificate — 2021\nFinancial analysis course — 2023',
        photo: '', photoRound: true, showPhoto: true
      };
    }
    return {
      style: state.style,
      name: 'محمد سعيد عبد الحميد',
      role: 'محاسب عام',
      email: 'mohamed.saeed@example.com',
      phone: '0100 123 4567',
      city: 'القاهرة، مصر',
      linkedin: 'linkedin.com/in/mohamed-saeed',
      dob: '10 أغسطس 1999', nationality: 'مصري', marital: 'single', military: 'done',
      address: 'المعادي، القاهرة',
      summary: 'محاسب بخبرة 4 سنين في شركات التجارة والتوزيع. متخصص في إعداد القوائم المالية الشهرية ومطابقات البنوك والتسويات الجردية، وشغال على إكسل في تحليل المصروفات وتقليل الفاقد. بدوّر على فرصة في شركة كبيرة فيها نظام محاسبة واضح وتقارير منتظمة.',
      experience: [
        {
          role: 'محاسب عام', company: 'شركة النيل للتجارة', from: '2022', to: 'حتى الآن',
          desc: 'إعداد القوائم المالية الشهرية والسنوية ومراجعتها قبل التسليم\nمطابقة حسابات البنوك والموردين شهرياً وتقليل الفروقات بنسبة 30%\nإعداد إقرارات ضريبة القيمة المضافة في مواعيدها'
        },
        {
          role: 'محاسب مبتدئ', company: 'مكتب الأمانة للمحاسبة', from: '2020', to: '2022',
          desc: 'تسجيل القيود اليومية وترحيلها على الدفاتر\nتجهيز مستندات المراجعة الخارجية'
        }
      ],
      education: [{ degree: 'بكالوريوس تجارة — شعبة محاسبة', school: 'جامعة القاهرة', year: '2020' }],
      skills: 'إكسل المتقدم، إعداد القوائم المالية، التحليل المالي، ضريبة القيمة المضافة، QuickBooks، مطابقات البنوك',
      languages: 'العربي (اللغة الأم)، الإنجليزي (جيد جداً)',
      courses: 'شهادة إكسل المتقدم — 2021\nدورة التحليل المالي — 2023',
      photo: '', photoRound: true, showPhoto: true
    };
  }

  /* -------------------------------- التشغيل -------------------------------- */

  function init() {
    var form = document.getElementById('cv-form');
    if (!form) return;
    var params = new URLSearchParams(window.location.search);
    if (params.get('demo') === '1') state = normalize(demo());
    if (params.get('template') && STYLES.indexOf(params.get('template')) >= 0) state.style = params.get('template');
    syncAll();

    form.addEventListener('input', onInput);
    form.addEventListener('change', onCheck);
    form.addEventListener('click', onClick);
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-action="print"], [data-action="demo"], [data-action="reset"]');
      if (btn) onClick(e);
    });

    var fileInput = document.getElementById('f-photo');
    if (fileInput) {
      fileInput.addEventListener('change', function () {
        if (fileInput.files && fileInput.files[0]) readPhoto(fileInput.files[0]);
      });
    }

    document.addEventListener('langchange', function () {
      renderRepeat();
      renderPreview();
      renderTips();
      updatePhotoUI();
    });

    window.addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    setTimeout(fit, 60);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
