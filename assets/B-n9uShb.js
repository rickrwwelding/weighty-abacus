import{c as M,p as P,a as Q,t as p,s as y,u as _,g as b,b as K,d as a,o as U,e as Y,f as e,l as E,h as q,i as $,j as A,k as s,m as l,n as cc,q as gc,r as G,v as X,w as v,x as C,F as n,y as o,$ as Ic,z as W}from"./BMT-6JCZ.js";import{l as ec,v as ic,t as w,f as j}from"./D54ZL43G.js";import{b as ac}from"./B9KEWe1r.js";g[n]="src/lib/external/recaptcha.svelte";var nc=C(o('<meta charset="UTF-8" class="svelte-1nbbo7y"/> <meta name="viewport" content="width=device-width, initial-scale=1.0" class="svelte-1nbbo7y"/>',1),g[n],[[68,2],[69,2]]),tc=C(o('<h1 class="svelte-1nbbo7y"> </h1>'),g[n],[[81,8]]),bc=C(o('<p class="svelte-1nbbo7y"> </p>'),g[n],[[84,8]]),lc=C(o('<div id="verifyText" class="verify-text svelte-1nbbo7y"><!> <!></div>'),g[n],[[79,4]]),Cc=C(o('<div class="error-pill svelte-1nbbo7y"> </div>'),g[n],[[92,4]]),oc=C(o('<div class="loader-screen active svelte-1nbbo7y"><div class="spinner svelte-1nbbo7y"></div> <span style="color: var(--text-light); font-size: 0.875rem;" class="svelte-1nbbo7y">Loading...</span></div>'),g[n],[[104,2,[[105,4],[106,4]]]]),dc=C(o('<section id="verifyStage" class="verify-section svelte-1nbbo7y"><!> <div class="captcha svelte-1nbbo7y"></div> <!></section> <!>',1),g[n],[[77,0,[[89,2]]]]);const Ac={hash:"svelte-1nbbo7y",code:`
  .svelte-1nbbo7y {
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
  .verify-section.svelte-1nbbo7y {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    gap: 1.5rem;
  }

  .verify-text.svelte-1nbbo7y {
    text-align: center;
    animation: fadeIn 0.6s ease-out;
  }

  .verify-text.svelte-1nbbo7y h1:where(.svelte-1nbbo7y) {
    font-size: 1.5rem;
    font-weight: 500;
    color: var(--text);
    margin-bottom: 0.25rem;
    letter-spacing: -0.02em;
  }

  .verify-text.svelte-1nbbo7y p:where(.svelte-1nbbo7y) {
    color: var(--text-light);
    font-size: 0.9375rem;
  }

  .captcha.svelte-1nbbo7y {
    animation: slideUp 0.5s ease-out 0.1s both;
  }

  .error-pill.svelte-1nbbo7y {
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
  .loader-screen.svelte-1nbbo7y {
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

  .loader-screen.active.svelte-1nbbo7y {
    display: flex;
    opacity: 1;
  }

  .spinner.svelte-1nbbo7y {
    width: 24px;
    height: 24px;
    border: 2px solid var(--border);
    border-top-color: var(--text);
    border-radius: 50%;
    animation: svelte-1nbbo7y-spin 0.8s linear infinite;
  }

  @keyframes svelte-1nbbo7y-spin {
    to {
      transform: rotate(360deg);
    }
  }

/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVjYXB0Y2hhLnN2ZWx0ZSIsInNvdXJjZXMiOlsicmVjYXB0Y2hhLnN2ZWx0ZSJdLCJzb3VyY2VzQ29udGVudCI6WyI8c2NyaXB0IGxhbmc9XCJ0c1wiPlxuICBpbXBvcnQgeyBvbk1vdW50LCB1bnRyYWNrIH0gZnJvbSBcInN2ZWx0ZVwiO1xuICBpbXBvcnQgeyBsb2FkU2NyaXB0IH0gZnJvbSBcIi4uL2NhcHRjaGEtbG9hZGVyXCI7XG4gIGltcG9ydCB7IHZlcmlmeUNhcHRjaGEgfSBmcm9tIFwiLi4vdmVyaWZ5Q2FwdGNoYVwiO1xuICBpbXBvcnQgeyBjb25maWcgfSBmcm9tIFwiLi4vLi4vY29uZmlnLnN2ZWx0ZVwiO1xuICBpbXBvcnQgeyBmbHkgfSBmcm9tIFwic3ZlbHRlL3RyYW5zaXRpb25cIjtcblxuICBsZXQgY29udGFpbmVyID0gJHN0YXRlPEhUTUxEaXZFbGVtZW50PigpO1xuICBsZXQgZXJyb3JNc2cgPSAkc3RhdGUoXCJcIik7XG4gIGxldCBsb2FkaW5nID0gJHN0YXRlKHRydWUpO1xuXG4gIGZ1bmN0aW9uIGVycm9yRXZlbnQoKSB7XG4gICAgY29uc29sZS5lcnJvcihcInJlQ0FQVENIQSBlbmNvdW50ZXJlZCBhbiBlcnJvciAobmV0d29yayBpc3N1ZXMpXCIpO1xuXG4gICAgLy8gWW91IGNyZWF0ZSB5b3VyIG93biBlcnJvciBtZXNzYWdlOlxuICAgIGVycm9yTXNnID0gXCJGYWlsZWQgdG8gbG9hZCB2ZXJpZmljYXRpb24uIENoZWNrIHlvdXIgaW50ZXJuZXQgY29ubmVjdGlvbi5cIjtcblxuICAgIC8vIE9wdGlvbmFsOiBSZXRyeSBhZnRlciBkZWxheVxuICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgd2luZG93LmdyZWNhcHRjaGEucmVzZXQoKTtcbiAgICB9LCAzMDAwKTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGV4cGlyZWRFdmVudCgpIHtcbiAgICBjb25zb2xlLndhcm4oXCJDaGFsbGVuZ2UgZXhwaXJlZFwiKTtcbiAgICB3aW5kb3cuZ3JlY2FwdGNoYS5yZXNldCgpO1xuICAgIGVycm9yTXNnID0gXCJTZXNzaW9uIGV4cGlyZWQuIFBsZWFzZSB2ZXJpZnkgYWdhaW4uXCI7XG4gIH1cblxuICAkZWZmZWN0KCgpID0+IHtcbiAgICBjb25zdCBlcnJvclBpbGwgPSBlcnJvck1zZztcbiAgICB1bnRyYWNrKCgpID0+IHtcbiAgICAgIGlmIChlcnJvclBpbGwpIHtcbiAgICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgZXJyb3JNc2cgPSBcIlwiO1xuICAgICAgICB9LCA1MDAwKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfSk7XG5cbiAgb25Nb3VudChhc3luYyAoKSA9PiB7XG4gICAgYXdhaXQgbG9hZFNjcmlwdChcImh0dHBzOi8vd3d3Lmdvb2dsZS5jb20vcmVjYXB0Y2hhL2FwaS5qcz9yZW5kZXI9ZXhwbGljaXRcIik7XG5cbiAgICB3aW5kb3cuZ3JlY2FwdGNoYS5yZWFkeSgoKSA9PiB7XG4gICAgICBsb2FkaW5nID0gZmFsc2U7XG4gICAgICB3aW5kb3cuZ3JlY2FwdGNoYS5yZW5kZXIoY29udGFpbmVyISwge1xuICAgICAgICBzaXRla2V5OiBjb25maWcuY2FwdGNoYVNpdGVLZXksXG4gICAgICAgIGNhbGxiYWNrOiBhc3luYyAodG9rZW46IHN0cmluZykgPT4ge1xuICAgICAgICAgIGxvYWRpbmcgPSB0cnVlO1xuICAgICAgICAgIGVycm9yTXNnID0gXCJcIjtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgYXdhaXQgdmVyaWZ5Q2FwdGNoYSh0b2tlbiwgXCJyZWNhcHRjaGFcIik7XG4gICAgICAgICAgICBjb25maWcuY2FwdGNoYVBhc3NlZCA9IHRydWU7XG4gICAgICAgICAgfSBjYXRjaCAoZTogYW55KSB7XG4gICAgICAgICAgICBsb2FkaW5nID0gZmFsc2U7XG4gICAgICAgICAgICBlcnJvck1zZyA9IGUubWVzc2FnZTtcbiAgICAgICAgICAgIHdpbmRvdy5ncmVjYXB0Y2hhLnJlc2V0KCk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICBcImVycm9yLWNhbGxiYWNrXCI6IGVycm9yRXZlbnQsXG4gICAgICAgIFwiZXhwaXJlZC1jYWxsYmFja1wiOiBleHBpcmVkRXZlbnQsXG4gICAgICB9KTtcbiAgICB9KTtcbiAgfSk7XG48L3NjcmlwdD5cblxuPHN2ZWx0ZTpoZWFkPlxuICA8bWV0YSBjaGFyc2V0PVwiVVRGLThcIiAvPlxuICA8bWV0YSBuYW1lPVwidmlld3BvcnRcIiBjb250ZW50PVwid2lkdGg9ZGV2aWNlLXdpZHRoLCBpbml0aWFsLXNjYWxlPTEuMFwiIC8+XG4gIDx0aXRsZT5WZXJpZmljYXRpb248L3RpdGxlPlxuPC9zdmVsdGU6aGVhZD5cblxuPCEtLSA8ZGl2IGJpbmQ6dGhpcz17Y29udGFpbmVyfT48L2Rpdj5cbjxwIGNsYXNzPXtzdGF0dXN9PnttZXNzYWdlfTwvcD4gLS0+XG5cbjwhLS0gVmVyaWZpY2F0aW9uIFN0YWdlIC0tPlxuPHNlY3Rpb24gaWQ9XCJ2ZXJpZnlTdGFnZVwiIGNsYXNzPVwidmVyaWZ5LXNlY3Rpb25cIj5cbiAgeyNpZiBjb25maWcuc2hvd0NhcHRjaGFIZWFkaW5nIHx8IGNvbmZpZy5zaG93Q2FwdGNoYVN1YkhlYWRpbmd9XG4gICAgPGRpdiBpZD1cInZlcmlmeVRleHRcIiBjbGFzcz1cInZlcmlmeS10ZXh0XCI+XG4gICAgICB7I2lmIGNvbmZpZy5zaG93Q2FwdGNoYUhlYWRpbmcgJiYgY29uZmlnLmhlYWRpbmdUZXh0fVxuICAgICAgICA8aDE+e2NvbmZpZy5oZWFkaW5nVGV4dH08L2gxPlxuICAgICAgey9pZn1cbiAgICAgIHsjaWYgY29uZmlnLnNob3dDYXB0Y2hhU3ViSGVhZGluZyAmJiBjb25maWcuc3ViaGVhZGluZ1RleHR9XG4gICAgICAgIDxwPntjb25maWcuc3ViaGVhZGluZ1RleHR9PC9wPlxuICAgICAgey9pZn1cbiAgICA8L2Rpdj5cbiAgey9pZn1cblxuICA8ZGl2IGJpbmQ6dGhpcz17Y29udGFpbmVyfSBjbGFzcz1cImNhcHRjaGFcIj48L2Rpdj5cblxuICB7I2lmIGVycm9yTXNnICYmIGVycm9yTXNnLmxlbmd0aCA+IDEwfVxuICAgIDxkaXZcbiAgICAgIGluOmZseT17eyB5OiAtMTAsIGR1cmF0aW9uOiAyNTAgfX1cbiAgICAgIG91dDpmbHk9e3sgeTogLTEwLCBkdXJhdGlvbjogMjAwIH19XG4gICAgICBjbGFzcz1cImVycm9yLXBpbGxcIlxuICAgID5cbiAgICAgIHtlcnJvck1zZ31cbiAgICA8L2Rpdj5cbiAgey9pZn1cbjwvc2VjdGlvbj5cblxuPCEtLSBMb2FkaW5nIFN0YWdlIC0tPlxueyNpZiBsb2FkaW5nfVxuICA8ZGl2IGNsYXNzPVwibG9hZGVyLXNjcmVlbiBhY3RpdmVcIj5cbiAgICA8ZGl2IGNsYXNzPVwic3Bpbm5lclwiPjwvZGl2PlxuICAgIDxzcGFuIHN0eWxlPVwiY29sb3I6IHZhcigtLXRleHQtbGlnaHQpOyBmb250LXNpemU6IDAuODc1cmVtO1wiXG4gICAgICA+TG9hZGluZy4uLjwvc3BhblxuICAgID5cbiAgPC9kaXY+XG57L2lmfVxuXG48c3R5bGU+XG4gICoge1xuICAgIG1hcmdpbjogMDtcbiAgICBwYWRkaW5nOiAwO1xuICAgIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIH1cblxuICA6cm9vdCB7XG4gICAgLS1iZzogI2ZhZmFmYTtcbiAgICAtLXRleHQ6ICMxNzE3MTc7XG4gICAgLS10ZXh0LWxpZ2h0OiAjNzM3MzczO1xuICAgIC0tYm9yZGVyOiAjZTVlNWU1O1xuICAgIC0tYWNjZW50OiAjMjU2M2ViO1xuICAgIC0tc3VjY2VzczogIzE2YTM0YTtcbiAgICAtLWVycm9yOiAjZGMyNjI2O1xuICB9XG5cbiAgLyogVmVyaWZpY2F0aW9uIFN0YWdlIC0gTm8gYm94LCBwdXJlIG1pbmltYWwgKi9cbiAgLnZlcmlmeS1zZWN0aW9uIHtcbiAgICBtaW4taGVpZ2h0OiAxMDB2aDtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICBwYWRkaW5nOiAycmVtO1xuICAgIGdhcDogMS41cmVtO1xuICB9XG5cbiAgLnZlcmlmeS10ZXh0IHtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgYW5pbWF0aW9uOiBmYWRlSW4gMC42cyBlYXNlLW91dDtcbiAgfVxuXG4gIC52ZXJpZnktdGV4dCBoMSB7XG4gICAgZm9udC1zaXplOiAxLjVyZW07XG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgICBjb2xvcjogdmFyKC0tdGV4dCk7XG4gICAgbWFyZ2luLWJvdHRvbTogMC4yNXJlbTtcbiAgICBsZXR0ZXItc3BhY2luZzogLTAuMDJlbTtcbiAgfVxuXG4gIC52ZXJpZnktdGV4dCBwIHtcbiAgICBjb2xvcjogdmFyKC0tdGV4dC1saWdodCk7XG4gICAgZm9udC1zaXplOiAwLjkzNzVyZW07XG4gIH1cblxuICAuY2FwdGNoYSB7XG4gICAgYW5pbWF0aW9uOiBzbGlkZVVwIDAuNXMgZWFzZS1vdXQgMC4xcyBib3RoO1xuICB9XG5cbiAgLmVycm9yLXBpbGwge1xuICAgIGNvbG9yOiB2YXIoLS1lcnJvcik7XG4gICAgZm9udC1zaXplOiAwLjk4NXJlbTtcbiAgICBwYWRkaW5nOiAwLjVyZW0gMXJlbTtcbiAgICBvcGFjaXR5OiAxO1xuICAgIG1heC13aWR0aDogNDAwcHg7XG4gICAgdHJhbnNpdGlvbjogYWxsIDAuM3MgZWFzZTtcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDIyMCwgMzgsIDM4LCAwLjA1KTtcbiAgICBib3JkZXItcmFkaXVzOiA5OTk5cHg7XG4gIH1cblxuICAvKiBMb2FkaW5nIFN0YWdlICovXG4gIC5sb2FkZXItc2NyZWVuIHtcbiAgICBwb3NpdGlvbjogZml4ZWQ7XG4gICAgaW5zZXQ6IDA7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tYmcpO1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGdhcDogMXJlbTtcbiAgICB6LWluZGV4OiA1MDtcbiAgICBvcGFjaXR5OiAwO1xuICAgIHRyYW5zaXRpb246IG9wYWNpdHkgMC4zcyBlYXNlO1xuICB9XG5cbiAgLmxvYWRlci1zY3JlZW4uYWN0aXZlIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIG9wYWNpdHk6IDE7XG4gIH1cblxuICAuc3Bpbm5lciB7XG4gICAgd2lkdGg6IDI0cHg7XG4gICAgaGVpZ2h0OiAyNHB4O1xuICAgIGJvcmRlcjogMnB4IHNvbGlkIHZhcigtLWJvcmRlcik7XG4gICAgYm9yZGVyLXRvcC1jb2xvcjogdmFyKC0tdGV4dCk7XG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xuICAgIGFuaW1hdGlvbjogc3BpbiAwLjhzIGxpbmVhciBpbmZpbml0ZTtcbiAgfVxuXG4gIEBrZXlmcmFtZXMgc3BpbiB7XG4gICAgdG8ge1xuICAgICAgdHJhbnNmb3JtOiByb3RhdGUoMzYwZGVnKTtcbiAgICB9XG4gIH1cbjwvc3R5bGU+XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImlnbm9yZUxpc3QiOltdfQ== */`};function g(B,F){M(new.target),P(F,!0,g),Q(B,Ac);let m=p(y(void 0),"container"),i=p(y(""),"errorMsg"),r=p(y(!0),"loading");function f(){console.error("reCAPTCHA encountered an error (network issues)"),a(i,"Failed to load verification. Check your internet connection."),setTimeout(()=>{window.grecaptcha.reset()},3e3)}function R(){console.warn("Challenge expired"),window.grecaptcha.reset(),a(i,"Session expired. Please verify again.")}_(()=>{const c=b(i);K(()=>{c&&setTimeout(()=>{a(i,"")},5e3)})}),U(async()=>{(await Y(ec("https://www.google.com/recaptcha/api.js?render=explicit")))(),window.grecaptcha.ready(()=>{a(r,!1),window.grecaptcha.render(b(m),{sitekey:e.captchaSiteKey,callback:async c=>{a(r,!0),a(i,"");try{(await Y(ic(c,"recaptcha")))(),e.captchaPassed=!0}catch(I){a(r,!1),a(i,I.message,!0),window.grecaptcha.reset()}},"error-callback":f,"expired-callback":R})})});var L={...E()},x=dc();q("1nbbo7y",c=>{var I=nc();gc(()=>{Ic.title="Verification"}),l(c,I)});var h=$(x),V=G(h);{var k=c=>{var I=lc(),Z=G(I);{var S=t=>{var d=tc(),u=G(d);v(()=>W(u,e.headingText)),l(t,d)};A(()=>s(Z,t=>{e.showCaptchaHeading&&e.headingText&&t(S)}),"if",g,80,6)}var T=X(Z,2);{var D=t=>{var d=bc(),u=G(d);v(()=>W(u,e.subheadingText)),l(t,d)};A(()=>s(T,t=>{e.showCaptchaSubHeading&&e.subheadingText&&t(D)}),"if",g,83,6)}l(c,I)};A(()=>s(V,c=>{(e.showCaptchaHeading||e.showCaptchaSubHeading)&&c(k)}),"if",g,78,2)}var N=X(V,2);ac(N,c=>a(m,c),()=>b(m));var z=X(N,2);{var H=c=>{var I=Cc(),Z=G(I);v(()=>W(Z,b(i))),w(1,I,()=>j,()=>({y:-10,duration:250})),w(2,I,()=>j,()=>({y:-10,duration:200})),l(c,I)};A(()=>s(z,c=>{b(i)&&b(i).length>10&&c(H)}),"if",g,91,2)}var J=X(h,2);{var O=c=>{var I=oc();l(c,I)};A(()=>s(J,c=>{b(r)&&c(O)}),"if",g,103,0)}return l(B,x),cc(L)}export{g as default};
