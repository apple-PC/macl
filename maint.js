/* 全站维护遮罩 · apple-PC
 * 用法：在页面 </head> 前加 <script src="https://apple-pc.github.io/macl/maint.js" defer></script>
 * 撤除：删除引用，或把下方 ENABLED 改成 false。
 */
(function () {
  var ENABLED = true;
  if (!ENABLED) return;
  if (window.__SITE_MAINT_DONE) return;
  window.__SITE_MAINT_DONE = true;

  var CSS = [
    '.maint-ov{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;',
    'padding:20px;background:rgba(9,11,18,.66);-webkit-backdrop-filter:blur(7px) saturate(1.1);',
    'backdrop-filter:blur(7px) saturate(1.1);cursor:not-allowed;',
    'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;',
    'animation:maintFade .35s ease both;}',
    '@keyframes maintFade{from{opacity:0}to{opacity:1}}',
    '.maint-card{position:relative;width:min(420px,94vw);text-align:center;padding:40px 32px 34px;',
    'border-radius:24px;background:rgba(20,24,36,.94);border:1px solid rgba(255,255,255,.10);',
    'box-shadow:0 30px 90px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.07);',
    'animation:maintPop .4s cubic-bezier(.2,.8,.3,1.1) both;}',
    '@keyframes maintPop{from{transform:scale(.94) translateY(10px);opacity:0}to{transform:scale(1) translateY(0);opacity:1}}',
    '.maint-ic{width:66px;height:66px;margin:0 auto 22px;display:grid;place-items:center;border-radius:20px;',
    'background:linear-gradient(135deg,rgba(255,170,60,.22),rgba(255,90,40,.14));',
    'border:1px solid rgba(255,170,60,.35);color:#ffb340;}',
    '.maint-ic svg{width:34px;height:34px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;}',
    '.maint-t{font-size:22px;font-weight:800;color:#f5f7fb;letter-spacing:.5px;margin-bottom:10px;}',
    '.maint-s{font-size:14px;color:#9aa3b5;line-height:1.7;margin-bottom:22px;}',
    '.maint-contact{display:inline-flex;align-items:center;gap:8px;padding:11px 22px;border-radius:999px;',
    'background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);',
    'font-size:13.5px;color:#dfe4ee;font-weight:600;letter-spacing:.3px;}',
    '.maint-contact b{color:#ffb340;}',
    '.maint-dot{width:8px;height:8px;border-radius:50%;background:#ffb340;',
    'box-shadow:0 0 10px 2px rgba(255,179,64,.7);animation:maintBlink 1.2s ease-in-out infinite;}',
    '@keyframes maintBlink{50%{opacity:.25;box-shadow:none}}',
    '.maint-foot{margin-top:20px;font-size:11px;color:#5c6475;letter-spacing:.5px;}',
    '@media(max-width:480px){.maint-card{padding:32px 20px 28px;border-radius:20px;}',
    '.maint-t{font-size:19px;}.maint-s{font-size:13px;}.maint-ic{width:56px;height:56px;}}'
  ].join('');

  function build() {
    var st = document.createElement('style');
    st.id = 'maint-style';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);

    var ov = document.createElement('div');
    ov.className = 'maint-ov';
    ov.setAttribute('role', 'alertdialog');
    ov.setAttribute('aria-label', '站点维护中');
    ov.innerHTML =
      '<div class="maint-card">' +
        '<div class="maint-ic">' +
          '<svg viewBox="0 0 24 24">' +
            '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2-2 2.3-2.3z"/>' +
          '</svg>' +
        '</div>' +
        '<div class="maint-t">站点维护中</div>' +
        '<div class="maint-s">本站暂停使用，给您带来不便请谅解。</div>' +
        '<div class="maint-contact"><span class="maint-dot"></span>使用请联系 <b>apple-pc</b></div>' +
        '<div class="maint-foot">SITE UNDER MAINTENANCE</div>' +
      '</div>';
    (document.body || document.documentElement).appendChild(ov);

    // 阻止遮罩下的滚动与交互
    try {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } catch (e) {}
    ov.addEventListener('wheel', function (e) { e.preventDefault(); }, { passive: false });
    ov.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
