import{c as D,p as P,a as Q,t as h,s as m,u as q,g as l,b as _,d as c,o as U,e as N,f as e,l as K,h as E,i as $,j as d,k as o,m as C,n as gg,q as ag,r as A,v as X,w as p,x as b,F as i,y as G,$ as tg,z as x}from"./BMT-6JCZ.js";import{l as eg,v as Ig,t as j,f as w}from"./D54ZL43G.js";import{b as cg}from"./B9KEWe1r.js";a[i]="src/lib/external/hCaptcha.svelte";var ig=b(G('<meta charset="UTF-8" class="svelte-1g4tqat"/> <meta name="viewport" content="width=device-width, initial-scale=1.0" class="svelte-1g4tqat"/>',1),a[i],[[66,2],[67,2]]),ng=b(G('<h1 class="svelte-1g4tqat"> </h1>'),a[i],[[79,8]]),lg=b(G('<p class="svelte-1g4tqat"> </p>'),a[i],[[82,8]]),Cg=b(G('<div id="verifyText" class="verify-text svelte-1g4tqat"><!> <!></div>'),a[i],[[77,4]]),bg=b(G('<div class="error-pill svelte-1g4tqat"> </div>'),a[i],[[90,4]]),Gg=b(G('<div class="loader-screen active svelte-1g4tqat"><div class="spinner svelte-1g4tqat"></div> <span style="color: var(--text-light); font-size: 0.875rem;" class="svelte-1g4tqat">Loading...</span></div>'),a[i],[[102,2,[[103,4],[104,4]]]]),sg=b(G('<section id="verifyStage" class="verify-section svelte-1g4tqat"><!> <div class="captcha svelte-1g4tqat"></div> <!></section> <!>',1),a[i],[[75,0,[[87,2]]]]);const dg={hash:"svelte-1g4tqat",code:`
  .svelte-1g4tqat {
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
  .verify-section.svelte-1g4tqat {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    gap: 1.5rem;
  }

  .verify-text.svelte-1g4tqat {
    text-align: center;
    animation: fadeIn 0.6s ease-out;
  }

  .verify-text.svelte-1g4tqat h1:where(.svelte-1g4tqat) {
    font-size: 1.5rem;
    font-weight: 500;
    color: var(--text);
    margin-bottom: 0.25rem;
    letter-spacing: -0.02em;
  }

  .verify-text.svelte-1g4tqat p:where(.svelte-1g4tqat) {
    color: var(--text-light);
    font-size: 0.9375rem;
  }

  .captcha.svelte-1g4tqat {
    animation: slideUp 0.5s ease-out 0.1s both;
  }

  .error-pill.svelte-1g4tqat {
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
  .loader-screen.svelte-1g4tqat {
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

  .loader-screen.active.svelte-1g4tqat {
    display: flex;
    opacity: 1;
  }

  .spinner.svelte-1g4tqat {
    width: 24px;
    height: 24px;
    border: 2px solid var(--border);
    border-top-color: var(--text);
    border-radius: 50%;
    animation: svelte-1g4tqat-spin 0.8s linear infinite;
  }

  @keyframes svelte-1g4tqat-spin {
    to {
      transform: rotate(360deg);
    }
  }

/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaENhcHRjaGEuc3ZlbHRlIiwic291cmNlcyI6WyJoQ2FwdGNoYS5zdmVsdGUiXSwic291cmNlc0NvbnRlbnQiOlsiPHNjcmlwdCBsYW5nPVwidHNcIj5cbiAgaW1wb3J0IHsgb25Nb3VudCwgdW50cmFjayB9IGZyb20gXCJzdmVsdGVcIjtcbiAgaW1wb3J0IHsgbG9hZFNjcmlwdCB9IGZyb20gXCIuLi9jYXB0Y2hhLWxvYWRlclwiO1xuICBpbXBvcnQgeyB2ZXJpZnlDYXB0Y2hhIH0gZnJvbSBcIi4uL3ZlcmlmeUNhcHRjaGFcIjtcbiAgaW1wb3J0IHsgY29uZmlnIH0gZnJvbSBcIi4uLy4uL2NvbmZpZy5zdmVsdGVcIjtcbiAgaW1wb3J0IHsgZmx5IH0gZnJvbSBcInN2ZWx0ZS90cmFuc2l0aW9uXCI7XG5cbiAgbGV0IGNvbnRhaW5lciA9ICRzdGF0ZTxIVE1MRGl2RWxlbWVudD4oKTtcbiAgbGV0IGVycm9yTXNnID0gJHN0YXRlKFwiXCIpO1xuICBsZXQgbG9hZGluZyA9ICRzdGF0ZSh0cnVlKTtcblxuICBmdW5jdGlvbiBlcnJvckV2ZW50KCkge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJoQ2FwdGNoYSBlbmNvdW50ZXJlZCBhbiBlcnJvciAobmV0d29yayBpc3N1ZXMpXCIpO1xuXG4gICAgLy8gWW91IGNyZWF0ZSB5b3VyIG93biBlcnJvciBtZXNzYWdlOlxuICAgIGVycm9yTXNnID0gXCJGYWlsZWQgdG8gbG9hZCB2ZXJpZmljYXRpb24uIENoZWNrIHlvdXIgaW50ZXJuZXQgY29ubmVjdGlvbi5cIjtcblxuICAgIC8vIE9wdGlvbmFsOiBSZXRyeSBhZnRlciBkZWxheVxuICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgd2luZG93LmhjYXB0Y2hhLnJlc2V0KCk7XG4gICAgfSwgMzAwMCk7XG4gIH1cblxuICBmdW5jdGlvbiBleHBpcmVkRXZlbnQoKSB7XG4gICAgY29uc29sZS53YXJuKFwiQ2hhbGxlbmdlIGV4cGlyZWRcIik7XG4gICAgd2luZG93LmhjYXB0Y2hhLnJlc2V0KCk7XG4gICAgZXJyb3JNc2cgPSBcIlNlc3Npb24gZXhwaXJlZC4gUGxlYXNlIHZlcmlmeSBhZ2Fpbi5cIjtcbiAgfVxuXG4gICRlZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IGVycm9yUGlsbCA9IGVycm9yTXNnO1xuICAgIHVudHJhY2soKCkgPT4ge1xuICAgICAgaWYgKGVycm9yUGlsbCkge1xuICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICBlcnJvck1zZyA9IFwiXCI7XG4gICAgICAgIH0sIDUwMDApO1xuICAgICAgfVxuICAgIH0pO1xuICB9KTtcblxuICBvbk1vdW50KGFzeW5jICgpID0+IHtcbiAgICBhd2FpdCBsb2FkU2NyaXB0KFwiaHR0cHM6Ly9qcy5oY2FwdGNoYS5jb20vMS9hcGkuanM/cmVuZGVyPWV4cGxpY2l0XCIpO1xuXG4gICAgbG9hZGluZyA9IGZhbHNlO1xuICAgIHdpbmRvdy5oY2FwdGNoYS5yZW5kZXIoY29udGFpbmVyISwge1xuICAgICAgc2l0ZWtleTogY29uZmlnLmNhcHRjaGFTaXRlS2V5LFxuICAgICAgY2FsbGJhY2s6IGFzeW5jICh0b2tlbjogc3RyaW5nKSA9PiB7XG4gICAgICAgIGxvYWRpbmcgPSB0cnVlO1xuICAgICAgICBlcnJvck1zZyA9IFwiXCI7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgYXdhaXQgdmVyaWZ5Q2FwdGNoYSh0b2tlbiwgXCJoQ2FwdGNoYVwiKTtcbiAgICAgICAgICBjb25maWcuY2FwdGNoYVBhc3NlZCA9IHRydWU7XG4gICAgICAgIH0gY2F0Y2ggKGU6IGFueSkge1xuICAgICAgICAgIGxvYWRpbmcgPSBmYWxzZTtcbiAgICAgICAgICBlcnJvck1zZyA9IGUubWVzc2FnZTtcbiAgICAgICAgICB3aW5kb3cuaGNhcHRjaGEucmVzZXQoKTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIFwiZXJyb3ItY2FsbGJhY2tcIjogZXJyb3JFdmVudCxcbiAgICAgIFwiZXhwaXJlZC1jYWxsYmFja1wiOiBleHBpcmVkRXZlbnQsXG4gICAgfSk7XG4gIH0pO1xuPC9zY3JpcHQ+XG5cbjxzdmVsdGU6aGVhZD5cbiAgPG1ldGEgY2hhcnNldD1cIlVURi04XCIgLz5cbiAgPG1ldGEgbmFtZT1cInZpZXdwb3J0XCIgY29udGVudD1cIndpZHRoPWRldmljZS13aWR0aCwgaW5pdGlhbC1zY2FsZT0xLjBcIiAvPlxuICA8dGl0bGU+VmVyaWZpY2F0aW9uPC90aXRsZT5cbjwvc3ZlbHRlOmhlYWQ+XG5cbjwhLS0gPGRpdiBiaW5kOnRoaXM9e2NvbnRhaW5lcn0+PC9kaXY+XG48cCBjbGFzcz17c3RhdHVzfT57bWVzc2FnZX08L3A+IC0tPlxuXG48IS0tIFZlcmlmaWNhdGlvbiBTdGFnZSAtLT5cbjxzZWN0aW9uIGlkPVwidmVyaWZ5U3RhZ2VcIiBjbGFzcz1cInZlcmlmeS1zZWN0aW9uXCI+XG4gIHsjaWYgY29uZmlnLnNob3dDYXB0Y2hhSGVhZGluZyB8fCBjb25maWcuc2hvd0NhcHRjaGFTdWJIZWFkaW5nfVxuICAgIDxkaXYgaWQ9XCJ2ZXJpZnlUZXh0XCIgY2xhc3M9XCJ2ZXJpZnktdGV4dFwiPlxuICAgICAgeyNpZiBjb25maWcuc2hvd0NhcHRjaGFIZWFkaW5nICYmIGNvbmZpZy5oZWFkaW5nVGV4dH1cbiAgICAgICAgPGgxPntjb25maWcuaGVhZGluZ1RleHR9PC9oMT5cbiAgICAgIHsvaWZ9XG4gICAgICB7I2lmIGNvbmZpZy5zaG93Q2FwdGNoYVN1YkhlYWRpbmcgJiYgY29uZmlnLnN1YmhlYWRpbmdUZXh0fVxuICAgICAgICA8cD57Y29uZmlnLnN1YmhlYWRpbmdUZXh0fTwvcD5cbiAgICAgIHsvaWZ9XG4gICAgPC9kaXY+XG4gIHsvaWZ9XG5cbiAgPGRpdiBiaW5kOnRoaXM9e2NvbnRhaW5lcn0gY2xhc3M9XCJjYXB0Y2hhXCI+PC9kaXY+XG5cbiAgeyNpZiBlcnJvck1zZyAmJiBlcnJvck1zZy5sZW5ndGggPiAxMH1cbiAgICA8ZGl2XG4gICAgICBpbjpmbHk9e3sgeTogLTEwLCBkdXJhdGlvbjogMjUwIH19XG4gICAgICBvdXQ6Zmx5PXt7IHk6IC0xMCwgZHVyYXRpb246IDIwMCB9fVxuICAgICAgY2xhc3M9XCJlcnJvci1waWxsXCJcbiAgICA+XG4gICAgICB7ZXJyb3JNc2d9XG4gICAgPC9kaXY+XG4gIHsvaWZ9XG48L3NlY3Rpb24+XG5cbjwhLS0gTG9hZGluZyBTdGFnZSAtLT5cbnsjaWYgbG9hZGluZ31cbiAgPGRpdiBjbGFzcz1cImxvYWRlci1zY3JlZW4gYWN0aXZlXCI+XG4gICAgPGRpdiBjbGFzcz1cInNwaW5uZXJcIj48L2Rpdj5cbiAgICA8c3BhbiBzdHlsZT1cImNvbG9yOiB2YXIoLS10ZXh0LWxpZ2h0KTsgZm9udC1zaXplOiAwLjg3NXJlbTtcIlxuICAgICAgPkxvYWRpbmcuLi48L3NwYW5cbiAgICA+XG4gIDwvZGl2Plxuey9pZn1cblxuPHN0eWxlPlxuICAqIHtcbiAgICBtYXJnaW46IDA7XG4gICAgcGFkZGluZzogMDtcbiAgICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICB9XG5cbiAgOnJvb3Qge1xuICAgIC0tYmc6ICNmYWZhZmE7XG4gICAgLS10ZXh0OiAjMTcxNzE3O1xuICAgIC0tdGV4dC1saWdodDogIzczNzM3MztcbiAgICAtLWJvcmRlcjogI2U1ZTVlNTtcbiAgICAtLWFjY2VudDogIzI1NjNlYjtcbiAgICAtLXN1Y2Nlc3M6ICMxNmEzNGE7XG4gICAgLS1lcnJvcjogI2RjMjYyNjtcbiAgfVxuXG4gIC8qIFZlcmlmaWNhdGlvbiBTdGFnZSAtIE5vIGJveCwgcHVyZSBtaW5pbWFsICovXG4gIC52ZXJpZnktc2VjdGlvbiB7XG4gICAgbWluLWhlaWdodDogMTAwdmg7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgcGFkZGluZzogMnJlbTtcbiAgICBnYXA6IDEuNXJlbTtcbiAgfVxuXG4gIC52ZXJpZnktdGV4dCB7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIGFuaW1hdGlvbjogZmFkZUluIDAuNnMgZWFzZS1vdXQ7XG4gIH1cblxuICAudmVyaWZ5LXRleHQgaDEge1xuICAgIGZvbnQtc2l6ZTogMS41cmVtO1xuICAgIGZvbnQtd2VpZ2h0OiA1MDA7XG4gICAgY29sb3I6IHZhcigtLXRleHQpO1xuICAgIG1hcmdpbi1ib3R0b206IDAuMjVyZW07XG4gICAgbGV0dGVyLXNwYWNpbmc6IC0wLjAyZW07XG4gIH1cblxuICAudmVyaWZ5LXRleHQgcCB7XG4gICAgY29sb3I6IHZhcigtLXRleHQtbGlnaHQpO1xuICAgIGZvbnQtc2l6ZTogMC45Mzc1cmVtO1xuICB9XG5cbiAgLmNhcHRjaGEge1xuICAgIGFuaW1hdGlvbjogc2xpZGVVcCAwLjVzIGVhc2Utb3V0IDAuMXMgYm90aDtcbiAgfVxuXG4gIC5lcnJvci1waWxsIHtcbiAgICBjb2xvcjogdmFyKC0tZXJyb3IpO1xuICAgIGZvbnQtc2l6ZTogMC45ODVyZW07XG4gICAgcGFkZGluZzogMC41cmVtIDFyZW07XG4gICAgb3BhY2l0eTogMTtcbiAgICBtYXgtd2lkdGg6IDQwMHB4O1xuICAgIHRyYW5zaXRpb246IGFsbCAwLjNzIGVhc2U7XG4gICAgYmFja2dyb3VuZDogcmdiYSgyMjAsIDM4LCAzOCwgMC4wNSk7XG4gICAgYm9yZGVyLXJhZGl1czogOTk5OXB4O1xuICB9XG5cbiAgLyogTG9hZGluZyBTdGFnZSAqL1xuICAubG9hZGVyLXNjcmVlbiB7XG4gICAgcG9zaXRpb246IGZpeGVkO1xuICAgIGluc2V0OiAwO1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWJnKTtcbiAgICBkaXNwbGF5OiBub25lO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBnYXA6IDFyZW07XG4gICAgei1pbmRleDogNTA7XG4gICAgb3BhY2l0eTogMDtcbiAgICB0cmFuc2l0aW9uOiBvcGFjaXR5IDAuM3MgZWFzZTtcbiAgfVxuXG4gIC5sb2FkZXItc2NyZWVuLmFjdGl2ZSB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBvcGFjaXR5OiAxO1xuICB9XG5cbiAgLnNwaW5uZXIge1xuICAgIHdpZHRoOiAyNHB4O1xuICAgIGhlaWdodDogMjRweDtcbiAgICBib3JkZXI6IDJweCBzb2xpZCB2YXIoLS1ib3JkZXIpO1xuICAgIGJvcmRlci10b3AtY29sb3I6IHZhcigtLXRleHQpO1xuICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgICBhbmltYXRpb246IHNwaW4gMC44cyBsaW5lYXIgaW5maW5pdGU7XG4gIH1cblxuICBAa2V5ZnJhbWVzIHNwaW4ge1xuICAgIHRvIHtcbiAgICAgIHRyYW5zZm9ybTogcm90YXRlKDM2MGRlZyk7XG4gICAgfVxuICB9XG48L3N0eWxlPlxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiIiLCJpZ25vcmVMaXN0IjpbXX0= */`};function a(W,H){D(new.target),P(H,!0,a),Q(W,dg);let u=h(m(void 0),"container"),I=h(m(""),"errorMsg"),Z=h(m(!0),"loading");function F(){console.error("hCaptcha encountered an error (network issues)"),c(I,"Failed to load verification. Check your internet connection."),setTimeout(()=>{window.hcaptcha.reset()},3e3)}function R(){console.warn("Challenge expired"),window.hcaptcha.reset(),c(I,"Session expired. Please verify again.")}q(()=>{const g=l(I);_(()=>{g&&setTimeout(()=>{c(I,"")},5e3)})}),U(async()=>{(await N(eg("https://js.hcaptcha.com/1/api.js?render=explicit")))(),c(Z,!1),window.hcaptcha.render(l(u),{sitekey:e.captchaSiteKey,callback:async g=>{c(Z,!0),c(I,"");try{(await N(Ig(g,"hCaptcha")))(),e.captchaPassed=!0}catch(t){c(Z,!1),c(I,t.message,!0),window.hcaptcha.reset()}},"error-callback":F,"expired-callback":R})});var f={...K()},y=sg();E("1g4tqat",g=>{var t=ig();ag(()=>{tg.title="Verification"}),C(g,t)});var Y=$(y),B=A(Y);{var J=g=>{var t=Cg(),r=A(t);{var S=n=>{var s=ng(),v=A(s);p(()=>x(v,e.headingText)),C(n,s)};d(()=>o(r,n=>{e.showCaptchaHeading&&e.headingText&&n(S)}),"if",a,78,6)}var M=X(r,2);{var O=n=>{var s=lg(),v=A(s);p(()=>x(v,e.subheadingText)),C(n,s)};d(()=>o(M,n=>{e.showCaptchaSubHeading&&e.subheadingText&&n(O)}),"if",a,81,6)}C(g,t)};d(()=>o(B,g=>{(e.showCaptchaHeading||e.showCaptchaSubHeading)&&g(J)}),"if",a,76,2)}var V=X(B,2);cg(V,g=>c(u,g),()=>l(u));var z=X(V,2);{var k=g=>{var t=bg(),r=A(t);p(()=>x(r,l(I))),j(1,t,()=>w,()=>({y:-10,duration:250})),j(2,t,()=>w,()=>({y:-10,duration:200})),C(g,t)};d(()=>o(z,g=>{l(I)&&l(I).length>10&&g(k)}),"if",a,89,2)}var L=X(Y,2);{var T=g=>{var t=Gg();C(g,t)};d(()=>o(L,g=>{l(Z)&&g(T)}),"if",a,101,0)}return C(W,y),gg(f)}export{a as default};
