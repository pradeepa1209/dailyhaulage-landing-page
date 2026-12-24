/* Daily Haulage floating 3D chatbot. Add once per page:
   <script src="/dh-chatbot-widget.js" defer></script> */
(function () {
  if (window.__dhChatbot) return;
  window.__dhChatbot = true;
  var URL_ = 'https://chat.dailyhaulage.in/embed.html';

  var css = `
  #dhc,#dhc *{box-sizing:border-box;margin:0;padding:0}
  #dhc{position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:1000;font-family:Montserrat,'Segoe UI',Arial,sans-serif}
  #dhc .fab{width:84px;height:84px;border:0;background:none;cursor:pointer;perspective:420px;display:block;border-radius:50%}
  #dhc .fab:focus-visible,#dhc .x:focus-visible{outline:3px solid #F9B500;outline-offset:3px}
  #dhc .float{display:block;width:100%;height:100%;transform-style:preserve-3d}
  #dhc .bot{display:block;position:relative;width:100%;height:100%;transform-style:preserve-3d;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .15s ease-out}
  #dhc .bot i{position:absolute;display:block}
  #dhc .head{inset:8px;border-radius:46%;background:radial-gradient(circle at 32% 26%,#fff,#dbe4f2 38%,#7f93b5 100%);box-shadow:inset -6px -8px 14px rgba(11,45,98,.45),0 12px 22px rgba(7,29,66,.4)}
  #dhc .ear{top:32px;width:12px;height:24px;border-radius:6px;background:linear-gradient(#FFD54F,#C48A00);transform:translateZ(-4px)}
  #dhc .l{left:1px}#dhc .r{right:1px}
  #dhc .visor{left:17px;top:27px;width:50px;height:30px;border-radius:15px;background:linear-gradient(#0B2D62,#071d42);border:2px solid #F9B500;transform:translateZ(16px)}
  #dhc .eye{top:9px;width:8px;height:9px;border-radius:50%;background:#7fe7ff;box-shadow:0 0 8px #7fe7ff}
  #dhc .e1{left:11px}#dhc .e2{right:11px}
  #dhc .ant{left:40px;top:-2px;width:4px;height:12px;background:#0B2D62}
  #dhc .ant:after{content:'';position:absolute;left:-3px;top:-6px;width:10px;height:10px;border-radius:50%;background:#F9B500;box-shadow:0 0 10px #F9B500}
  #dhc .panel{position:fixed;right:20px;bottom:calc(116px + env(safe-area-inset-bottom,0px));width:min(420px,calc(100vw - 40px));height:min(680px,calc(100dvh - 140px));display:flex;flex-direction:column;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 24px 60px rgba(7,29,66,.38);visibility:hidden;opacity:0;transform:translateY(16px) scale(.97);transform-origin:bottom right;transition:.22s}
  #dhc.open .panel{visibility:visible;opacity:1;transform:none}
  #dhc .bar{display:flex;align-items:center;justify-content:space-between;background:#0B2D62;color:#fff;border-bottom:4px solid #F9B500;padding:6px 8px 6px 16px;font:800 14px/1 Montserrat,'Segoe UI',Arial,sans-serif}
  #dhc .x{width:40px;height:40px;border:0;background:none;color:#fff;font-size:28px;cursor:pointer;border-radius:6px}
  #dhc iframe{flex:1;width:100%;border:0}
  @media(max-width:600px){
    #dhc{right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px))}
    #dhc .panel{inset:0;width:100%;height:100%;height:100dvh;border-radius:0;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px);background:#0B2D62}
    #dhc.open .fab{visibility:hidden}
  }
  @media(prefers-reduced-motion:no-preference){
    #dhc .float{animation:dhc-bob 3.2s ease-in-out infinite}
    #dhc .eye{animation:dhc-blink 4s infinite}
  }
  @keyframes dhc-bob{50%{transform:translateY(-8px)}}
  @keyframes dhc-blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
  @media print{#dhc{display:none}}`;

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var root = document.createElement('div');
  root.id = 'dhc';
  root.innerHTML =
    '<div class="panel" id="dhc-panel" role="dialog" aria-label="Daily Haulage assistant">' +
      '<div class="bar"><span>Daily Haulage assistant</span><button type="button" class="x" aria-label="Close chat">&times;</button></div>' +
    '</div>' +
    '<button type="button" class="fab" aria-label="Open chat assistant" aria-expanded="false" aria-controls="dhc-panel">' +
      '<span class="float"><span class="bot" aria-hidden="true">' +
        '<i class="ant"></i><i class="ear l"></i><i class="ear r"></i><i class="head"></i>' +
        '<i class="visor"><i class="eye e1"></i><i class="eye e2"></i></i>' +
      '</span></span></button>';
  document.body.appendChild(root);

  var panel = root.querySelector('.panel'), fab = root.querySelector('.fab'),
      bot = root.querySelector('.bot'), frame = null;

  function toggle(open) {
    if (open && !frame) {               // load the chat only when first needed
      frame = document.createElement('iframe');
      frame.title = 'Daily Haulage AI chat';
      frame.allow = 'microphone; autoplay';
      frame.src = URL_;
      panel.appendChild(frame);
    }
    root.classList.toggle('open', open);
    fab.setAttribute('aria-expanded', String(open));
    fab.setAttribute('aria-label', open ? 'Close chat assistant' : 'Open chat assistant');
    if (open) setTimeout(function () { root.querySelector('.x').focus(); }, 60);
    else fab.focus();
  }
  fab.addEventListener('click', function () { toggle(!root.classList.contains('open')); });
  root.querySelector('.x').addEventListener('click', function () { toggle(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.classList.contains('open')) toggle(false);
  });

  // the bot head turns towards the mouse
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.addEventListener('pointermove', function (e) {
      var b = fab.getBoundingClientRect();
      var x = (e.clientX - b.left - b.width / 2) / window.innerWidth;
      var y = (e.clientY - b.top - b.height / 2) / window.innerHeight;
      bot.style.setProperty('--ry', (x * 50).toFixed(1) + 'deg');
      bot.style.setProperty('--rx', (-y * 40).toFixed(1) + 'deg');
    }, { passive: true });
  }
})();
