import{t as e}from"./event-bus-CCxnOj4M.js";import{n as t,s as n}from"./i18n-CnK1CBi4.js";import{t as r}from"./runtime-BdgHvgn9.js";import{n as i,t as a}from"./python-state-DKU2oCeC.js";import{r as o}from"./message-text--aCQhKj9.js";import{n as s,t as c}from"./home-tab-CtcW-Vjz.js";var l=/^'([\s\S]*)' occurred while executing '[^']*'$/;function u(e){return l.exec(e.trim())?.[1]??e}function d(e){let[t,...n]=e.split(`
`);return{summary:t,reasons:n.filter(e=>e.startsWith(`- `)).map(e=>e.slice(2))}}var f=!1,p=!1;e.subscribe(`presentation.main.panel.closed`,({payload:t})=>{t?.id!==`home`||p||(p=!0,queueMicrotask(()=>{p=!1,f=!0,e.publish(`presentation.container.state.requested`,`home`)}))}),e.subscribe(`presentation.container.state.reported`,({payload:t})=>{f&&t&&(f=!1,!t.container&&e.publish(`presentation.main.panel.open.requested`,`home`,{container:`surface`,id:`home`,component:`home`,title:n(`home.tab`)}))});var m=`
  <section class="home-start" aria-labelledby="home-start-title">
    <h1 id="home-start-title" data-i18n="home.start"></h1>
    <button type="button" class="home-action" data-action="new">
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M14 27H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h9l7 8v4M15 2v8h8"/>
        <circle cx="22" cy="23" r="8" fill="currentColor" stroke="none"/>
        <path d="M22 18v10m-5-5h10" stroke="var(--background)"/>
      </svg>
      <span data-i18n="home.newWorkspace"></span>
    </button>
    <button type="button" class="home-action" data-action="open">
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 25V7a3 3 0 0 1 3-3h5l5 5h8a3 3 0 0 1 3 3v2M3 25l5-11h19a3 3 0 0 1 3 4l-4 8a4 4 0 0 1-3 2H6a3 3 0 0 1-3-3Z"/>
      </svg>
      <span data-i18n="home.openWorkspace"></span>
    </button>
    <div class="home-action-row">
      <button type="button" class="home-action" data-action="connect" disabled>
        <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 10H9a6 6 0 0 0 0 12h3m8-12h3a6 6 0 0 1 0 12h-3M10 16h12"/>
        </svg>
        <span data-i18n="home.connectTo"></span>
      </button>
      <button type="button" class="home-login" data-action="login" data-i18n="home.login"></button>
    </div>
  </section>
`,h=`
  <form class="home-create" aria-labelledby="home-create-title">
    <h1 id="home-create-title" data-i18n="home.create.title"></h1>
    <label class="home-create-field">
      <span data-i18n="home.create.name"></span>
      <input name="name" required autocomplete="off" />
    </label>
    <p class="home-create-hint" data-i18n="home.create.hint"></p>
    <p class="home-create-error" role="alert" hidden></p>
    <div class="home-create-actions">
      <button type="submit" class="home-create-submit" data-i18n="home.create.submit"></button>
      <button type="button" class="home-create-cancel" data-i18n="home.create.cancel"></button>
    </div>
  </form>
`,g=()=>`showDirectoryPicker`in window;function _(){let l=document.createElement(`div`);l.className=`panel-content home`;let f={ready:!1},p=!1,_=`start`,v=``,y=`home.loading.workspace`,b=()=>{let e=l.querySelector(`.home-action[data-action="connect"]`);e&&(e.disabled=!p);let t=l.querySelector(`.home-login`);t&&(t.hidden=p)},x=i=>{if(_=`start`,l.innerHTML=m,t(l),i){let{summary:e,reasons:t}=d(i),n=document.createElement(`div`);n.className=`home-create-error home-error`,n.setAttribute(`role`,`alert`);let r=document.createElement(`p`);if(r.textContent=e,n.append(r),t.length>0){let e=document.createElement(`ul`);for(let n of t){let t=document.createElement(`li`);t.textContent=n,e.append(t)}n.append(e)}l.append(n)}r.isServer()&&l.querySelectorAll(`.home-action[data-action="new"], .home-action[data-action="open"]`).forEach(e=>e.remove());let a=l.querySelector(`.home-action[data-action="new"]`);a&&!g()&&(a.disabled=!0,a.dataset.i18nTitle=`home.newWorkspace.unsupported`,a.title=n(`home.newWorkspace.unsupported`)),a?.addEventListener(`click`,()=>S()),l.querySelector(`.home-action[data-action="connect"]`)?.addEventListener(`click`,()=>e.publish(`presentation.container.remote.picker.requested`,`home`)),l.querySelector(`.home-login`)?.addEventListener(`click`,()=>{e.publish(`presentation.user.login.requested`,`home`)}),b(),l.querySelector(`.home-action[data-action="open"]`)?.addEventListener(`click`,()=>{e.publish(`presentation.container.open.requested`,`home`)})},S=(n=null)=>{_=`form`,l.innerHTML=h,t(l);let r=l.querySelector(`.home-create`),i=l.querySelector(`input[name="name"]`),a=l.querySelector(`.home-create-error`);r&&i&&a&&(i.value=v,n&&(a.hidden=!1,a.textContent=n),r.addEventListener(`submit`,t=>{t.preventDefault(),v=i.value.trim(),v&&e.publish(`presentation.container.new.requested`,`home`,{name:v})}),l.querySelector(`.home-create-cancel`)?.addEventListener(`click`,()=>{v=``,x()}),i.focus())},C=e=>f.ready?e:f.stage?a(f.stage):`home.loading.python`,w=e=>{_=`loading`,y=e;let n=document.createElement(`div`);n.className=`home-loading`,n.setAttribute(`role`,`status`),n.setAttribute(`aria-live`,`polite`);let r=document.createElement(`span`);r.className=`home-spinner`,r.setAttribute(`aria-hidden`,`true`);let i=document.createElement(`span`);i.className=`home-loading-label`,i.dataset.i18n=C(e),n.append(r,i),l.replaceChildren(n),t(l)},T=e=>{let t=l.querySelector(`.home-loading-label`);t&&(t.dataset.i18n=e,t.textContent=n(e))},E=e=>{f=e,_===`loading`&&T(C(y))},D=()=>{_=`cleared`,v=``,l.replaceChildren()},O=e=>{if(_!==`cleared`)return;let t=document.createElement(`p`);t.className=`home-message`,t.replaceChildren(...o(e)),l.append(t)},k=[e.subscribe(`presentation.home.message.requested`,({payload:e})=>{e&&O(e.text)}),i(`home`,E),e.subscribe(`presentation.container.state.reported`,({payload:e})=>{e?.container&&D()}),e.subscribe(`presentation.container.create.started`,()=>w(`home.loading.create`)),e.subscribe(`presentation.container.create.failed`,e=>{let t=e.payload;t&&S(n(`home.create.error`,{message:t.message}))}),e.subscribe(`presentation.container.folder.picked`,()=>w(`home.loading.workspace`)),e.subscribe(`presentation.container.inspect.started`,()=>w(`home.loading.workspace`)),e.subscribe(`presentation.user.login.succeeded`,()=>{p=!0,b()}),e.subscribe(`presentation.user.logout.succeeded`,()=>{p=!1,b()}),e.subscribe(`presentation.container.local.opened`,D),e.subscribe(`presentation.container.remote.opened`,D),e.subscribe(`presentation.container.updated`,D),e.subscribe(`presentation.container.open.failed`,({payload:e})=>{let t=e?.reason,r=t===`unsupported`?`home.open.unsupported`:t===`permission-denied`?`home.open.permissionDenied`:t===`crate-not-found`||t===`crate-invalid`||t===`location-not-found`?`home.open.invalidWorkspace`:t===`inspect-failed`?`home.open.inspectFailed`:`home.open.readError`,i=e?.message?u(e.message):n(r);x(n(`home.open.error`,{message:i}))})];return s(),x(),e.publish(`presentation.container.state.requested`,`home`),{element:l,dispose:()=>{k.forEach(e=>e()),c(),l.remove()}}}export{_ as default,_ as makeHome};