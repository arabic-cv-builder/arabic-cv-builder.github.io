/* ==========================================================================
   محرّك بناء السيرة الذاتية
   - الفورم بيكتب في state
   - state بيتحفظ في المتصفح (localStorage) أوتوماتيك
   - المعاينة A4 بتتحدث لحظياً
   - الطباعة = PDF (المتصفح هو اللي بيرسم العربي)
   ========================================================================== */
(function () {
  var KEY = 'cvsite.draft.v1';
  var A4W = 793.7; // 210mm عند 96dpi
  var A4H = 1122.5; // 297mm

  function blank() {
    return {
      style: 'classic',
      name: '', role: '', email: '', phone: '', city: '', linkedin: '',
      summary: '',
      experience: [{ role: '', company: '', from: '', to: '', desc: '' }],
      education: [{ degree: '', school: '', year: '' }],
      skills: '', languages: '', courses: ''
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
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  var state = load();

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
    return String(v || '').split(/[\n,،]+/).map(trim).filter(Boolean);
  }
  function lines(v) {
    return String(v || '').split('\n').map(trim).filter(Boolean);
  }

  /* ------------------------------ المعاينة ------------------------------ */

  function section(title, inner) {
    if (!inner) return '';
    return '<section class="cv-section"><h2>' + esc(title) + '</h2>' + inner + '</section>';
  }

  function contactHtml(s) {
    var items = [];
    if (trim(s.phone)) items.push('<span dir="ltr">' + esc(trim(s.phone)) + '</span>');
    if (trim(s.email)) items.push('<span dir="ltr">' + esc(trim(s.email)) + '</span>');
    if (trim(s.city)) items.push('<span>' + esc(trim(s.city)) + '</span>');
    if (trim(s.linkedin)) items.push('<span dir="ltr">' + esc(shortLink(s.linkedin)) + '</span>');
    return items.join('<span class="dot">•</span>');
  }

  function headHtml(s) {
    var name = trim(s.name) || 'اسمك الكامل';
    var role = trim(s.role);
    var contact = contactHtml(s);
    return '<header class="cv-head">' +
      '<h1 class="cv-name">' + esc(name) + '</h1>' +
      (role ? '<p class="cv-role">' + esc(role) + '</p>' : '') +
      (contact ? '<div class="cv-contact">' + contact + '</div>' : '') +
      '</header>';
  }

  function summaryHtml(s) {
    var t = trim(s.summary);
    if (!t) return '';
    return section('نبذة عني', '<p class="cv-inline">' + esc(t).replace(/\n+/g, '<br>') + '</p>');
  }

  function expHtml(s) {
    var items = s.experience.filter(function (e) {
      return trim(e.role) || trim(e.company) || trim(e.desc);
    });
    if (!items.length) return '';
    var html = items.map(function (e) {
      var role = trim(e.role), company = trim(e.company);
      var head = esc(role) + (company ? (role ? ' — ' : '') + esc(company) : '');
      var dates = [trim(e.from), trim(e.to)].filter(Boolean).map(esc).join(' — ');
      var ls = lines(e.desc);
      var body = '';
      if (ls.length === 1) body = '<p>' + esc(ls[0]) + '</p>';
      else if (ls.length > 1) body = '<ul>' + ls.map(function (l) { return '<li>' + esc(l.replace(/^[-•*]\s*/, '')) + '</li>'; }).join('') + '</ul>';
      return '<div class="cv-item"><h3>' + (head || 'وظيفة') + '</h3>' +
        (dates ? '<div class="cv-meta">' + dates + '</div>' : '') + body + '</div>';
    }).join('');
    return section('الخبرة العملية', html);
  }

  function eduHtml(s) {
    var items = s.education.filter(function (e) {
      return trim(e.degree) || trim(e.school);
    });
    if (!items.length) return '';
    var html = items.map(function (e) {
      var head = esc(trim(e.degree)) + (trim(e.school) ? (trim(e.degree) ? ' — ' : '') + esc(trim(e.school)) : '');
      return '<div class="cv-item"><h3>' + (head || 'مؤهل') + '</h3>' +
        (trim(e.year) ? '<div class="cv-meta">' + esc(trim(e.year)) + '</div>' : '') + '</div>';
    }).join('');
    return section('التعليم', html);
  }

  function skillsHtml(s, chips) {
    var list = splitList(s.skills);
    if (!list.length) return '';
    var inner = chips
      ? '<div class="cv-chips">' + list.map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('') + '</div>'
      : '<p class="cv-inline">' + list.map(esc).join('، ') + '</p>';
    return section('المهارات', inner);
  }

  function langHtml(s) {
    var list = splitList(s.languages);
    if (!list.length) return '';
    return section('اللغات', '<p class="cv-inline">' + list.map(esc).join('، ') + '</p>');
  }

  function coursesHtml(s) {
    var list = lines(s.courses);
    if (!list.length) return '';
    return section('الدورات والشهادات', '<ul>' + list.map(function (l) {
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
    if (s.style === 'modern') {
      html = '<aside class="cv-aside">' + headHtml(s) +
        skillsHtml(s, true) + langHtml(s) + '</aside>' +
        '<div class="cv-main">' + summaryHtml(s) + expHtml(s) + eduHtml(s) + coursesHtml(s) + '</div>';
    } else {
      html = headHtml(s) + summaryHtml(s) + expHtml(s) + eduHtml(s) + skillsHtml(s, false) + langHtml(s) + coursesHtml(s);
    }
    if (isEmpty()) {
      html += '<p class="cv-empty">اكتب بياناتك في الفورم، والمعاينة هتتحدث هنا لحظة بلحظة.</p>';
    }
    page.className = 'cv-page tpl-' + (s.style || 'classic');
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
    var h = Math.max(page.offsetHeight, A4H) * scale;
    frame.style.height = Math.ceil(h) + 'px';
  }

  /* -------------------------------- الفورم -------------------------------- */

  function bindSimple() {
    document.querySelectorAll('[data-bind]').forEach(function (el) {
      var k = el.getAttribute('data-bind');
      el.value = state[k] == null ? '' : state[k];
    });
  }

  function repRow(rep, idx, fields) {
    return fields.map(function (f) {
      var val = state[rep][idx][f.key] || '';
      var input = f.area
        ? '<textarea rows="' + (f.rows || 3) + '" data-rep="' + rep + '" data-idx="' + idx + '" data-field="' + f.key + '" placeholder="' + f.ph + '">' + esc(val) + '</textarea>'
        : '<input type="text" data-rep="' + rep + '" data-idx="' + idx + '" data-field="' + f.key + '" value="' + esc(val) + '" placeholder="' + f.ph + '">';
      return '<div class="field"><label>' + f.label + '</label>' + input + '</div>';
    }).join('');
  }

  function renderRepeat() {
    var expList = document.getElementById('exp-list');
    var eduList = document.getElementById('edu-list');
    if (expList) {
      expList.innerHTML = state.experience.map(function (e, i) {
        return '<div class="repeat-item">' +
          '<div class="repeat-head"><strong>خبرة ' + (i + 1) + '</strong>' +
          (state.experience.length > 1 ? '<button type="button" class="remove-btn" data-action="remove-exp" data-idx="' + i + '">حذف</button>' : '') +
          '</div>' +
          '<div class="grid-2">' +
          repRow('experience', i, [{ key: 'role', label: 'المسمى الوظيفي', ph: 'محاسب عام' }, { key: 'company', label: 'الشركة', ph: 'شركة النيل للتجارة' }]) +
          '</div>' +
          '<div class="grid-2">' +
          repRow('experience', i, [{ key: 'from', label: 'من', ph: '2022' }, { key: 'to', label: 'إلى', ph: 'حتى الآن' }]) +
          '</div>' +
          repRow('experience', i, [{ key: 'desc', label: 'إيه اللي عملته (سطر لكل نقطة)', ph: 'إعداد القوائم المالية الشهرية\nمطابقة حسابات البنوك', area: true, rows: 4 }]) +
          '</div>';
      }).join('');
    }
    if (eduList) {
      eduList.innerHTML = state.education.map(function (e, i) {
        return '<div class="repeat-item">' +
          '<div class="repeat-head"><strong>مؤهل ' + (i + 1) + '</strong>' +
          (state.education.length > 1 ? '<button type="button" class="remove-btn" data-action="remove-edu" data-idx="' + i + '">حذف</button>' : '') +
          '</div>' +
          repRow('education', i, [{ key: 'degree', label: 'المؤهل', ph: 'بكالوريوس تجارة — شعبة محاسبة' }]) +
          '<div class="grid-2">' +
          repRow('education', i, [{ key: 'school', label: 'الجامعة أو المعهد', ph: 'جامعة القاهرة' }, { key: 'year', label: 'سنة التخرج', ph: '2020' }]) +
          '</div></div>';
      }).join('');
    }
  }

  /* ------------------------------- النصايح ------------------------------- */

  function tips() {
    var expWithDesc = state.experience.filter(function (e) { return trim(e.desc).length >= 30; }).length;
    return [
      { ok: trim(state.name).length >= 4, text: 'اكتب اسمك الكامل زي ما هو في البطاقة' },
      { ok: !!trim(state.role), text: 'حدد مسمى وظيفي واضح (مش «باحث عن عمل»)' },
      { ok: !!(trim(state.email) || trim(state.phone)), text: 'سيب وسيلة تواصل واحدة على الأقل' },
      { ok: trim(state.summary).length >= 100, text: 'نبذة من 3 لـ4 سطر تشرح خبرتك' },
      { ok: expWithDesc >= 1, text: 'خبرة واحدة على الأقل بنقط مكتوبة' },
      { ok: splitList(state.skills).length >= 5, text: '5 مهارات على الأقل' },
      { ok: state.education.some(function (e) { return trim(e.degree); }), text: 'أضف مؤهلك الدراسي' }
    ];
  }

  function renderTips() {
    var box = document.getElementById('cv-tips');
    if (!box) return;
    var list = tips();
    var done = list.filter(function (t) { return t.ok; }).length;
    box.innerHTML = list.map(function (t) {
      return '<li class="' + (t.ok ? 'done' : '') + '">' + t.text + '</li>';
    }).join('');
    var counter = document.getElementById('cv-score');
    if (counter) counter.textContent = done + ' من ' + list.length;
  }

  /* ------------------------------- الأحداث ------------------------------- */

  function onInput(e) {
    var t = e.target;
    if (t.hasAttribute && t.hasAttribute('data-bind')) {
      state[t.getAttribute('data-bind')] = t.value;
    } else if (t.hasAttribute && t.hasAttribute('data-rep')) {
      var rep = t.getAttribute('data-rep');
      var idx = parseInt(t.getAttribute('data-idx'), 10);
      var field = t.getAttribute('data-field');
      if (state[rep] && state[rep][idx]) state[rep][idx][field] = t.value;
    } else {
      return;
    }
    renderPreview();
    renderTips();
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
      state.style = btn.getAttribute('data-style');
      document.querySelectorAll('[data-action="style"]').forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      renderPreview(); save();
    } else if (action === 'print') {
      window.print();
    } else if (action === 'demo') {
      state = normalize(demo());
      syncAll();
    } else if (action === 'reset') {
      if (window.confirm('هل تريد مسح كل البيانات؟ مش هينفع نرجّعها.')) {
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
    renderPreview();
    renderTips();
    save();
  }

  function demo() {
    return {
      style: 'classic',
      name: 'محمد سعيد عبد الحميد',
      role: 'محاسب عام',
      email: 'mohamed.saeed@example.com',
      phone: '0100 123 4567',
      city: 'القاهرة، مصر',
      linkedin: 'linkedin.com/in/mohamed-saeed',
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
      courses: 'شهادة إكسل المتقدم — 2021\nدورة التحليل المالي — 2023'
    };
  }

  /* -------------------------------- التشغيل -------------------------------- */

  function init() {
    var form = document.getElementById('cv-form');
    if (!form) return;
    var params = new URLSearchParams(window.location.search);
    if (params.get('demo') === '1') state = normalize(demo());
    if (params.get('template')) state.style = params.get('template');
    bindSimple();
    renderRepeat();
    syncAll();

    form.addEventListener('input', onInput);
    form.addEventListener('click', onClick);
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-action="print"], [data-action="demo"], [data-action="reset"]');
      if (btn) onClick(e);
    });
    window.addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    setTimeout(fit, 60);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
