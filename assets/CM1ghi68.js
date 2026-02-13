import{c as D,p as P,a as Q,t as p,s as v,u as _,g as a,b as q,d as c,o as U,e as Y,f as i,l as K,h as E,i as $,j as G,k as A,m as C,n as gg,q as eg,r,v as Z,w as y,x as b,F as t,y as s,$ as ng,z as x}from"./BMT-6JCZ.js";import{l as ig,v as Ig,t as w,f as z}from"./D54ZL43G.js";import{b as cg}from"./B9KEWe1r.js";e[t]="src/lib/external/turnstile.svelte";var tg=b(s('<meta charset="UTF-8" class="svelte-1q17ynz"/> <meta name="viewport" content="width=device-width, initial-scale=1.0" class="svelte-1q17ynz"/>',1),e[t],[[70,2],[71,2]]),lg=b(s('<h1 class="svelte-1q17ynz"> </h1>'),e[t],[[83,8]]),ag=b(s('<p class="svelte-1q17ynz"> </p>'),e[t],[[86,8]]),Cg=b(s('<div id="verifyText" class="verify-text svelte-1q17ynz"><!> <!></div>'),e[t],[[81,4]]),bg=b(s('<div class="error-pill svelte-1q17ynz"> </div>'),e[t],[[94,4]]),sg=b(s('<div class="loader-screen active svelte-1q17ynz"><div class="spinner svelte-1q17ynz"></div> <span style="color: var(--text-light); font-size: 0.875rem;" class="svelte-1q17ynz">Loading...</span></div>'),e[t],[[106,2,[[107,4],[108,4]]]]),dg=b(s('<section id="verifyStage" class="verify-section svelte-1q17ynz"><!> <div class="captcha svelte-1q17ynz"></div> <!></section> <!>',1),e[t],[[79,0,[[91,2]]]]);const Gg={hash:"svelte-1q17ynz",code:`
  .svelte-1q17ynz {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  :root {
    --bg: #fafafa;
    --text: #171717;
    --text-light: #737373;
    --border: #e5e5e5;
    --accent: #2563eb;
    --success: #16a34a;
    --error: #dc2626;
  }

  /* Verification Stage - No box, pure minimal */
  .verify-section.svelte-1q17ynz {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    gap: 1.5rem;
  }

  .verify-text.svelte-1q17ynz {
    text-align: center;
    animation: fadeIn 0.6s ease-out;
  }

  .verify-text.svelte-1q17ynz h1:where(.svelte-1q17ynz) {
    font-size: 1.5rem;
    font-weight: 500;
    color: var(--text);
    margin-bottom: 0.25rem;
    letter-spacing: -0.02em;
  }

  .verify-text.svelte-1q17ynz p:where(.svelte-1q17ynz) {
    color: var(--text-light);
    font-size: 0.9375rem;
  }

  .captcha.svelte-1q17ynz {
    animation: slideUp 0.5s ease-out 0.1s both;
  }

  .error-pill.svelte-1q17ynz {
    color: var(--error);
    font-size: 0.985rem;
    padding: 0.5rem 1rem;
    opacity: 1;
    max-width: 400px;
    transition: all 0.3s ease;
    background: rgba(220, 38, 38, 0.05);
    border-radius: 9999px;
  }

  /* Loading Stage */
  .loader-screen.svelte-1q17ynz {
    position: fixed;
    inset: 0;
    background: var(--bg);
    display: none;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 1rem;
    z-index: 50;
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .loader-screen.active.svelte-1q17ynz {
    display: flex;
    opacity: 1;
  }

  .spinner.svelte-1q17ynz {
    width: 24px;
    height: 24px;
    border: 2px solid var(--border);
    border-top-color: var(--text);
    border-radius: 50%;
    animation: svelte-1q17ynz-spin 0.8s linear infinite;
  }

  @keyframes svelte-1q17ynz-spin {
    to {
      transform: rotate(360deg);
    }
  }

/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidHVybnN0aWxlLnN2ZWx0ZSIsInNvdXJjZXMiOlsidHVybnN0aWxlLnN2ZWx0ZSJdLCJzb3VyY2VzQ29udGVudCI6WyI8c2NyaXB0IGxhbmc9XCJ0c1wiPlxuICBpbXBvcnQgeyBvbk1vdW50LCB1bnRyYWNrIH0gZnJvbSBcInN2ZWx0ZVwiO1xuICBpbXBvcnQgeyBsb2FkU2NyaXB0IH0gZnJvbSBcIi4uL2NhcHRjaGEtbG9hZGVyXCI7XG4gIGltcG9ydCB7IHZlcmlmeUNhcHRjaGEgfSBmcm9tIFwiLi4vdmVyaWZ5Q2FwdGNoYVwiO1xuICBpbXBvcnQgeyBjb25maWcgfSBmcm9tIFwiLi4vLi4vY29uZmlnLnN2ZWx0ZVwiO1xuICBpbXBvcnQgeyBmbHkgfSBmcm9tIFwic3ZlbHRlL3RyYW5zaXRpb25cIjtcblxuICBsZXQgY29udGFpbmVyID0gJHN0YXRlPEhUTUxEaXZFbGVtZW50PigpO1xuICBsZXQgZXJyb3JNc2cgPSAkc3RhdGUoXCJcIik7XG4gIGxldCBsb2FkaW5nID0gJHN0YXRlKHRydWUpO1xuXG4gIGZ1bmN0aW9uIGVycm9yRXZlbnQoKSB7XG4gICAgY29uc29sZS5lcnJvcihcIlR1cm5zdGlsZSBlbmNvdW50ZXJlZCBhbiBlcnJvciAobmV0d29yayBpc3N1ZXMpXCIpO1xuXG4gICAgLy8gWW91IGNyZWF0ZSB5b3VyIG93biBlcnJvciBtZXNzYWdlOlxuICAgIGVycm9yTXNnID0gXCJGYWlsZWQgdG8gbG9hZCB2ZXJpZmljYXRpb24uIENoZWNrIHlvdXIgaW50ZXJuZXQgY29ubmVjdGlvbi5cIjtcblxuICAgIC8vIE9wdGlvbmFsOiBSZXRyeSBhZnRlciBkZWxheVxuICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgd2luZG93LnR1cm5zdGlsZS5yZXNldCgpO1xuICAgIH0sIDMwMDApO1xuICB9XG5cbiAgZnVuY3Rpb24gZXhwaXJlZEV2ZW50KCkge1xuICAgIGNvbnNvbGUud2FybihcIkNoYWxsZW5nZSBleHBpcmVkXCIpO1xuICAgIHdpbmRvdy50dXJuc3RpbGUucmVzZXQoKTtcbiAgICBlcnJvck1zZyA9IFwiU2Vzc2lvbiBleHBpcmVkLiBQbGVhc2UgdmVyaWZ5IGFnYWluLlwiO1xuICB9XG5cbiAgJGVmZmVjdCgoKSA9PiB7XG4gICAgY29uc3QgZXJyb3JQaWxsID0gZXJyb3JNc2c7XG4gICAgdW50cmFjaygoKSA9PiB7XG4gICAgICBpZiAoZXJyb3JQaWxsKSB7XG4gICAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgIGVycm9yTXNnID0gXCJcIjtcbiAgICAgICAgfSwgNTAwMCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH0pO1xuXG4gIG9uTW91bnQoYXN5bmMgKCkgPT4ge1xuICAgIGF3YWl0IGxvYWRTY3JpcHQoXG4gICAgICBcImh0dHBzOi8vY2hhbGxlbmdlcy5jbG91ZGZsYXJlLmNvbS90dXJuc3RpbGUvdjAvYXBpLmpzP3JlbmRlcj1leHBsaWNpdFwiLFxuICAgICk7XG4gICAgY29uZmlnLnByZWxvYWQgPSBcImxvZ2luXCI7XG5cbiAgICBsb2FkaW5nID0gZmFsc2U7XG4gICAgd2luZG93LnR1cm5zdGlsZS5yZW5kZXIoY29udGFpbmVyISwge1xuICAgICAgc2l0ZWtleTogY29uZmlnLmNhcHRjaGFTaXRlS2V5LFxuICAgICAgY2FsbGJhY2s6IGFzeW5jICh0b2tlbjogc3RyaW5nKSA9PiB7XG4gICAgICAgIGxvYWRpbmcgPSB0cnVlO1xuICAgICAgICBlcnJvck1zZyA9IFwiXCI7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgYXdhaXQgdmVyaWZ5Q2FwdGNoYSh0b2tlbiwgXCJ0dXJuc3RpbGVcIik7XG4gICAgICAgICAgY29uZmlnLmNhcHRjaGFQYXNzZWQgPSB0cnVlO1xuICAgICAgICAgIGNvbmZpZy5wYWdlID0gXCJsb2dpblwiO1xuICAgICAgICB9IGNhdGNoIChlOiBhbnkpIHtcbiAgICAgICAgICBsb2FkaW5nID0gZmFsc2U7XG4gICAgICAgICAgZXJyb3JNc2cgPSBlLm1lc3NhZ2U7XG4gICAgICAgICAgd2luZG93LnR1cm5zdGlsZS5yZXNldCgpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgXCJlcnJvci1jYWxsYmFja1wiOiBlcnJvckV2ZW50LFxuICAgICAgXCJleHBpcmVkLWNhbGxiYWNrXCI6IGV4cGlyZWRFdmVudCxcbiAgICB9KTtcbiAgfSk7XG48L3NjcmlwdD5cblxuPHN2ZWx0ZTpoZWFkPlxuICA8bWV0YSBjaGFyc2V0PVwiVVRGLThcIiAvPlxuICA8bWV0YSBuYW1lPVwidmlld3BvcnRcIiBjb250ZW50PVwid2lkdGg9ZGV2aWNlLXdpZHRoLCBpbml0aWFsLXNjYWxlPTEuMFwiIC8+XG4gIDx0aXRsZT5WZXJpZmljYXRpb248L3RpdGxlPlxuPC9zdmVsdGU6aGVhZD5cblxuPCEtLSA8ZGl2IGJpbmQ6dGhpcz17Y29udGFpbmVyfT48L2Rpdj5cbjxwIGNsYXNzPXtzdGF0dXN9PnttZXNzYWdlfTwvcD4gLS0+XG5cbjwhLS0gVmVyaWZpY2F0aW9uIFN0YWdlIC0tPlxuPHNlY3Rpb24gaWQ9XCJ2ZXJpZnlTdGFnZVwiIGNsYXNzPVwidmVyaWZ5LXNlY3Rpb25cIj5cbiAgeyNpZiBjb25maWcuc2hvd0NhcHRjaGFIZWFkaW5nIHx8IGNvbmZpZy5zaG93Q2FwdGNoYVN1YkhlYWRpbmd9XG4gICAgPGRpdiBpZD1cInZlcmlmeVRleHRcIiBjbGFzcz1cInZlcmlmeS10ZXh0XCI+XG4gICAgICB7I2lmIGNvbmZpZy5zaG93Q2FwdGNoYUhlYWRpbmcgJiYgY29uZmlnLmhlYWRpbmdUZXh0fVxuICAgICAgICA8aDE+e2NvbmZpZy5oZWFkaW5nVGV4dH08L2gxPlxuICAgICAgey9pZn1cbiAgICAgIHsjaWYgY29uZmlnLnNob3dDYXB0Y2hhU3ViSGVhZGluZyAmJiBjb25maWcuc3ViaGVhZGluZ1RleHR9XG4gICAgICAgIDxwPntjb25maWcuc3ViaGVhZGluZ1RleHR9PC9wPlxuICAgICAgey9pZn1cbiAgICA8L2Rpdj5cbiAgey9pZn1cblxuICA8ZGl2IGJpbmQ6dGhpcz17Y29udGFpbmVyfSBjbGFzcz1cImNhcHRjaGFcIj48L2Rpdj5cblxuICB7I2lmIGVycm9yTXNnICYmIGVycm9yTXNnLmxlbmd0aCA+IDEwfVxuICAgIDxkaXZcbiAgICAgIGluOmZseT17eyB5OiAtMTAsIGR1cmF0aW9uOiAyNTAgfX1cbiAgICAgIG91dDpmbHk9e3sgeTogLTEwLCBkdXJhdGlvbjogMjAwIH19XG4gICAgICBjbGFzcz1cImVycm9yLXBpbGxcIlxuICAgID5cbiAgICAgIHtlcnJvck1zZ31cbiAgICA8L2Rpdj5cbiAgey9pZn1cbjwvc2VjdGlvbj5cblxuPCEtLSBMb2FkaW5nIFN0YWdlIC0tPlxueyNpZiBsb2FkaW5nfVxuICA8ZGl2IGNsYXNzPVwibG9hZGVyLXNjcmVlbiBhY3RpdmVcIj5cbiAgICA8ZGl2IGNsYXNzPVwic3Bpbm5lclwiPjwvZGl2PlxuICAgIDxzcGFuIHN0eWxlPVwiY29sb3I6IHZhcigtLXRleHQtbGlnaHQpOyBmb250LXNpemU6IDAuODc1cmVtO1wiXG4gICAgICA+TG9hZGluZy4uLjwvc3BhblxuICAgID5cbiAgPC9kaXY+XG57L2lmfVxuXG48c3R5bGU+XG4gICoge1xuICAgIG1hcmdpbjogMDtcbiAgICBwYWRkaW5nOiAwO1xuICAgIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIH1cblxuICA6cm9vdCB7XG4gICAgLS1iZzogI2ZhZmFmYTtcbiAgICAtLXRleHQ6ICMxNzE3MTc7XG4gICAgLS10ZXh0LWxpZ2h0OiAjNzM3MzczO1xuICAgIC0tYm9yZGVyOiAjZTVlNWU1O1xuICAgIC0tYWNjZW50OiAjMjU2M2ViO1xuICAgIC0tc3VjY2VzczogIzE2YTM0YTtcbiAgICAtLWVycm9yOiAjZGMyNjI2O1xuICB9XG5cbiAgLyogVmVyaWZpY2F0aW9uIFN0YWdlIC0gTm8gYm94LCBwdXJlIG1pbmltYWwgKi9cbiAgLnZlcmlmeS1zZWN0aW9uIHtcbiAgICBtaW4taGVpZ2h0OiAxMDB2aDtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICBwYWRkaW5nOiAycmVtO1xuICAgIGdhcDogMS41cmVtO1xuICB9XG5cbiAgLnZlcmlmeS10ZXh0IHtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgYW5pbWF0aW9uOiBmYWRlSW4gMC42cyBlYXNlLW91dDtcbiAgfVxuXG4gIC52ZXJpZnktdGV4dCBoMSB7XG4gICAgZm9udC1zaXplOiAxLjVyZW07XG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgICBjb2xvcjogdmFyKC0tdGV4dCk7XG4gICAgbWFyZ2luLWJvdHRvbTogMC4yNXJlbTtcbiAgICBsZXR0ZXItc3BhY2luZzogLTAuMDJlbTtcbiAgfVxuXG4gIC52ZXJpZnktdGV4dCBwIHtcbiAgICBjb2xvcjogdmFyKC0tdGV4dC1saWdodCk7XG4gICAgZm9udC1zaXplOiAwLjkzNzVyZW07XG4gIH1cblxuICAuY2FwdGNoYSB7XG4gICAgYW5pbWF0aW9uOiBzbGlkZVVwIDAuNXMgZWFzZS1vdXQgMC4xcyBib3RoO1xuICB9XG5cbiAgLmVycm9yLXBpbGwge1xuICAgIGNvbG9yOiB2YXIoLS1lcnJvcik7XG4gICAgZm9udC1zaXplOiAwLjk4NXJlbTtcbiAgICBwYWRkaW5nOiAwLjVyZW0gMXJlbTtcbiAgICBvcGFjaXR5OiAxO1xuICAgIG1heC13aWR0aDogNDAwcHg7XG4gICAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDIyMCwgMzgsIDM4LCAwLjA1KTtcbiAgICBib3JkZXItcmFkaXVzOiA5OTk5cHg7XG4gIH1cblxuICAvKiBMb2FkaW5nIFN0YWdlICovXG4gIC5sb2FkZXItc2NyZWVuIHtcbiAgICBwb3NpdGlvbjogZml4ZWQ7XG4gICAgaW5zZXQ6IDA7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tYmcpO1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGdhcDogMXJlbTtcbiAgICB6LWluZGV4OiA1MDtcbiAgICBvcGFjaXR5OiAwO1xuICAgIHRyYW5zaXRpb246IG9wYWNpdHkgMC4zcyBlYXNlO1xuICB9XG5cbiAgLmxvYWRlci1zY3JlZW4uYWN0aXZlIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIG9wYWNpdHk6IDE7XG4gIH1cblxuICAuc3Bpbm5lciB7XG4gICAgd2lkdGg6IDI0cHg7XG4gICAgaGVpZ2h0OiAyNHB4O1xuICAgIGJvcmRlcjogMnB4IHNvbGlkIHZhcigtLWJvcmRlcik7XG4gICAgYm9yZGVyLXRvcC1jb2xvcjogdmFyKC0tdGV4dCk7XG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xuICAgIGFuaW1hdGlvbjogc3BpbiAwLjhzIGxpbmVhciBpbmZpbml0ZTtcbiAgfVxuXG4gIEBrZXlmcmFtZXMgc3BpbiB7XG4gICAgdG8ge1xuICAgICAgdHJhbnNmb3JtOiByb3RhdGUoMzYwZGVnKTtcbiAgICB9XG4gIH1cbjwvc3R5bGU+XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImlnbm9yZUxpc3QiOltdfQ== */`};function e(W,j){D(new.target),P(j,!0,e),Q(W,Gg);let m=p(v(void 0),"container"),I=p(v(""),"errorMsg"),o=p(v(!0),"loading");function R(){console.error("Turnstile encountered an error (network issues)"),c(I,"Failed to load verification. Check your internet connection."),setTimeout(()=>{window.turnstile.reset()},3e3)}function L(){console.warn("Challenge expired"),window.turnstile.reset(),c(I,"Session expired. Please verify again.")}_(()=>{const g=a(I);q(()=>{g&&setTimeout(()=>{c(I,"")},5e3)})}),U(async()=>{(await Y(ig("https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit")))(),i.preload="login",c(o,!1),window.turnstile.render(a(m),{sitekey:i.captchaSiteKey,callback:async g=>{c(o,!0),c(I,"");try{(await Y(Ig(g,"turnstile")))(),i.captchaPassed=!0,i.page="login"}catch(n){c(o,!1),c(I,n.message,!0),window.turnstile.reset()}},"error-callback":R,"expired-callback":L})});var F={...K()},B=dg();E("1q17ynz",g=>{var n=tg();eg(()=>{ng.title="Verification"}),C(g,n)});var h=$(B),N=r(h);{var f=g=>{var n=Cg(),X=r(n);{var S=l=>{var d=lg(),u=r(d);y(()=>x(u,i.headingText)),C(l,d)};G(()=>A(X,l=>{i.showCaptchaHeading&&i.headingText&&l(S)}),"if",e,82,6)}var T=Z(X,2);{var M=l=>{var d=ag(),u=r(d);y(()=>x(u,i.subheadingText)),C(l,d)};G(()=>A(T,l=>{i.showCaptchaSubHeading&&i.subheadingText&&l(M)}),"if",e,85,6)}C(g,n)};G(()=>A(N,g=>{(i.showCaptchaHeading||i.showCaptchaSubHeading)&&g(f)}),"if",e,80,2)}var V=Z(N,2);cg(V,g=>c(m,g),()=>a(m));var k=Z(V,2);{var J=g=>{var n=bg(),X=r(n);y(()=>x(X,a(I))),w(1,n,()=>z,()=>({y:-10,duration:250})),w(2,n,()=>z,()=>({y:-10,duration:200})),C(g,n)};G(()=>A(k,g=>{a(I)&&a(I).length>10&&g(J)}),"if",e,93,2)}var H=Z(h,2);{var O=g=>{var n=sg();C(g,n)};G(()=>A(H,g=>{a(o)&&g(O)}),"if",e,105,0)}return C(W,B),gg(F)}export{e as default};
