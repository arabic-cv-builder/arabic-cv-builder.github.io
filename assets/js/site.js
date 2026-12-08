/* اسم الموقع ولينكاته: بيتقرأ من config.js وبيتوزع على كل الصفحات */
(function () {
  var cfg = window.SITE_CONFIG || {};
  var name = (cfg.name || '').trim() || 'سيرتي';
  var tagline = (cfg.tagline || '').trim();

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    // الاسم في كل مكان مكتوب فيه data-site-name
    document.querySelectorAll('[data-site-name]').forEach(function (el) {
      el.textContent = name;
    });
    // أول حرف في مربع اللوجو
    document.querySelectorAll('[data-site-initial]').forEach(function (el) {
      el.textContent = name.trim().charAt(0);
    });
    // عنوان التاب: «اسم الموقع · عنوان الصفحة»
    var pageTitle = document.body.getAttribute('data-title') || '';
    if (pageTitle) document.title = name + ' · ' + pageTitle;
    else document.title = name + (tagline ? ' · ' + tagline : '');

    // لينك فايفر
    document.querySelectorAll('[data-fiverr]').forEach(function (el) {
      if (cfg.fiverrUrl) el.setAttribute('href', cfg.fiverrUrl);
    });
    // الإيميل
    document.querySelectorAll('[data-email]').forEach(function (el) {
      if (cfg.email) {
        el.setAttribute('href', 'mailto:' + cfg.email);
        el.textContent = cfg.email;
      } else {
        var holder = el.closest('[data-email-wrap]');
        if (holder) holder.remove(); else el.remove();
      }
    });
    // سنة الفوتر
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  });
})();
