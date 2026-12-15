/* 全站维护遮罩 · apple-PC
 * 用法：在页面 </head> 前加 <script src="https://apple-pc.github.io/macl/maint.js" defer></script>
 * 撤除：删除引用，或把下方 ENABLED 改成 false。
 * Debug：遮罩上输入管理员密码 Apple2022 即可解除封禁（localStorage: applepc_debug=1）。
 */
(function () {
  var ENABLED = true;
  if (!ENABLED) return;
  var PASSWORD = 'Apple2022';
  var DEBUG_KEY = 'applepc_debug';

  // 已解锁（Debug 模式）直接放行
  try { if (localStorage.getItem(DEBUG_KEY) === '1') return; } catch (e) {}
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
    'animation:maintPop .4s cubic-bezier(.2,.8,.3,1.1) both;cursor:default;}',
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
    '.maint-form{display:flex;gap:8px;margin-top:18px;}',
    '.maint-inp{flex:1;min-width:0;height:40px;padding:0 14px;border-radius:11px;',
    'border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#eef1f6;',
    'font-family:inherit;font-size:13px;outline:none;transition:border-color .2s,box-shadow .2s;cursor:text;}',
    '.maint-inp::placeholder{color:#6b7280;}',
    '.maint-inp:focus{border-color:#ffb340;box-shadow:0 0 0 3px rgba(255,179,64,.18);}',
    '.maint-sub{height:40px;padding:0 18px;border:0;border-radius:11px;',
    'background:linear-gradient(135deg,#ffb340,#ff8a00);color:#241706;',
    'font-weight:800;font-size:13px;font-family:inherit;cursor:pointer;white-space:nowrap;',
    'box-shadow:0 6px 18px rgba(255,138,0,.32);transition:filter .18s,transform .15s;}',
    '.maint-sub:hover{filter:brightness(1.08);}',
    '.maint-sub:active{transform:translateY(1px);}',
    '.maint-err{min-height:16px;margin-top:9px;font-size:11.5px;color:#ff7a6b;letter-spacing:.2px;}',
    '.maint-shake{animation:maintShake .32s ease;}',
    '@keyframes maintShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}',
    '.maint-foot{margin-top:20px;font-size:11px;color:#5c6475;letter-spacing:.5px;}',
    '@media(max-width:480px){.maint-card{padding:32px 20px 28px;border-radius:20px;}',
    '.maint-t{font-size:19px;}.maint-s{font-size:13px;}.maint-ic{width:56px;height:56px;}}'
  ].join('');

  function build() {
    var prevDocOverflow = document.documentElement.style.overflow;
    var prevBodyOverflow = document.body ? document.body.style.overflow : '';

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
        '<form class="maint-form" autocomplete="off">' +
          '<input class="maint-inp" type="password" placeholder="管理员密码" aria-label="管理员密码" autocomplete="off">' +
          '<button class="maint-sub" type="submit">进入</button>' +
        '</form>' +
        '<div class="maint-err" role="alert"></div>' +
        '<div class="maint-foot">SITE UNDER MAINTENANCE</div>' +
      '</div>';
    (document.body || document.documentElement).appendChild(ov);

    // 阻止遮罩下的滚动与交互
    try {
      document.documentElement.style.overflow = 'hidden';
      if (document.body) document.body.style.overflow = 'hidden';
    } catch (e) {}
    ov.addEventListener('wheel', function (e) { e.preventDefault(); }, { passive: false });
    ov.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false });

    var form = ov.querySelector('.maint-form');
    var inp = ov.querySelector('.maint-inp');
    var err = ov.querySelector('.maint-err');

    function unlock() {
      try { localStorage.setItem(DEBUG_KEY, '1'); } catch (e) {}
      ov.remove();
      if (st.parentNode) st.parentNode.removeChild(st);
      document.documentElement.style.overflow = prevDocOverflow;
      if (document.body) document.body.style.overflow = prevBodyOverflow;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (inp.value === PASSWORD) {
        unlock();
        return;
      }
      err.textContent = inp.value ? '密码错误，请重试' : '请输入管理员密码';
      form.classList.remove('maint-shake');
      void form.offsetWidth;
      form.classList.add('maint-shake');
      inp.select();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
