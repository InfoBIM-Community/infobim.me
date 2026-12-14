import{t as e}from"./event-bus-CCxnOj4M.js";import{n as t,s as n}from"./i18n-Bk0gDBjg.js";import{t as r}from"./runtime-Cr7m39hQ.js";import{r as i}from"./message-text-DG6yCiFa.js";import{n as a,t as o}from"./home-tab-CtcW-Vjz.js";var s=/^'([\s\S]*)' occurred while executing '[^']*'$/;function c(e){return s.exec(e.trim())?.[1]??e}function l(e){let[t,...n]=e.split(`
`);return{summary:t,reasons:n.filter(e=>e.startsWith(`- `)).map(e=>e.slice(2))}}var u=!1,d=!1;e.subscribe(`presentation.main.panel.closed`,({payload:t})=>{t?.id!==`home`||d||(d=!0,queueMicrotask(()=>{d=!1,u=!0,e.publish(`presentation.container.state.requested`,`home`)}))}),e.subscribe(`presentation.container.state.reported`,({payload:t})=>{u&&t&&(u=!1,!t.container&&e.publish(`presentation.main.panel.open.requested`,`home`,{container:`surface`,id:`home`,component:`home`,title:n(`home.tab`)}))});var f=`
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
`,p=`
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
`,m=()=>`showDirectoryPicker`in window;function h(){let s=document.createElement(`div`);s.className=`panel-content home`;let u=!1,d=!1,h=`start`,g=``,_=`home.loading.workspace`,v=()=>{let e=s.querySelector(`.home-action[data-action="connect"]`);e&&(e.disabled=!d);let t=s.querySelector(`.home-login`);t&&(t.hidden=d)},y=i=>{if(h=`start`,s.innerHTML=f,t(s),i){let{summary:e,reasons:t}=l(i),n=document.createElement(`div`);n.className=`home-create-error home-error`,n.setAttribute(`role`,`alert`);let r=document.createElement(`p`);if(r.textContent=e,n.append(r),t.length>0){let e=document.createElement(`ul`);for(let n of t){let t=document.createElement(`li`);t.textContent=n,e.append(t)}n.append(e)}s.append(n)}r.isServer()&&s.querySelectorAll(`.home-action[data-action="new"], .home-action[data-action="open"]`).forEach(e=>e.remove());let a=s.querySelector(`.home-action[data-action="new"]`);a&&!m()&&(a.disabled=!0,a.dataset.i18nTitle=`home.newWorkspace.unsupported`,a.title=n(`home.newWorkspace.unsupported`)),a?.addEventListener(`click`,()=>b()),s.querySelector(`.home-action[data-action="connect"]`)?.addEventListener(`click`,()=>e.publish(`presentation.container.remote.picker.requested`,`home`)),s.querySelector(`.home-login`)?.addEventListener(`click`,()=>{e.publish(`presentation.user.login.requested`,`home`)}),v(),s.querySelector(`.home-action[data-action="open"]`)?.addEventListener(`click`,()=>{e.publish(`presentation.container.open.requested`,`home`)})},b=(n=null)=>{h=`form`,s.innerHTML=p,t(s);let r=s.querySelector(`.home-create`),i=s.querySelector(`input[name="name"]`),a=s.querySelector(`.home-create-error`);r&&i&&a&&(i.value=g,n&&(a.hidden=!1,a.textContent=n),r.addEventListener(`submit`,t=>{t.preventDefault(),g=i.value.trim(),g&&e.publish(`presentation.container.new.requested`,`home`,{name:g})}),s.querySelector(`.home-create-cancel`)?.addEventListener(`click`,()=>{g=``,y()}),i.focus())},x=e=>{h=`loading`,_=e;let n=document.createElement(`div`);n.className=`home-loading`,n.setAttribute(`role`,`status`),n.setAttribute(`aria-live`,`polite`);let r=document.createElement(`span`);r.className=`home-spinner`,r.setAttribute(`aria-hidden`,`true`);let i=document.createElement(`span`);i.className=`home-loading-label`,i.dataset.i18n=u?e:`home.loading.python`,n.append(r,i),s.replaceChildren(n),t(s)},S=e=>{let t=s.querySelector(`.home-loading-label`);t&&(t.dataset.i18n=e,t.textContent=n(e))},C=e=>{u=e,h===`loading`&&S(e?_:`home.loading.python`)},w=()=>{h=`cleared`,g=``,s.replaceChildren()},T=e=>{if(h!==`cleared`)return;let t=document.createElement(`p`);t.className=`home-message`,t.replaceChildren(...i(e)),s.append(t)},E=[e.subscribe(`presentation.home.message.requested`,({payload:e})=>{e&&T(e.text)}),e.subscribe(`presentation.python.state.reported`,({payload:e})=>C(e?.ready??!1)),e.subscribe(`presentation.python.loading`,()=>C(!1)),e.subscribe(`presentation.python.failed`,()=>C(!1)),e.subscribe(`presentation.python.disconnected`,()=>C(!1)),e.subscribe(`presentation.container.state.reported`,({payload:e})=>{e?.container&&w()}),e.subscribe(`presentation.container.create.started`,()=>x(`home.loading.create`)),e.subscribe(`presentation.container.create.failed`,e=>{let t=e.payload;t&&b(n(`home.create.error`,{message:t.message}))}),e.subscribe(`presentation.container.folder.picked`,()=>x(`home.loading.workspace`)),e.subscribe(`presentation.container.inspect.started`,()=>x(`home.loading.workspace`)),e.subscribe(`presentation.python.ready`,()=>C(!0)),e.subscribe(`presentation.user.login.succeeded`,()=>{d=!0,v()}),e.subscribe(`presentation.user.logout.succeeded`,()=>{d=!1,v()}),e.subscribe(`presentation.container.local.opened`,w),e.subscribe(`presentation.container.remote.opened`,w),e.subscribe(`presentation.container.updated`,w),e.subscribe(`presentation.container.open.failed`,({payload:e})=>{let t=e?.reason,r=t===`unsupported`?`home.open.unsupported`:t===`permission-denied`?`home.open.permissionDenied`:t===`crate-not-found`||t===`crate-invalid`||t===`location-not-found`?`home.open.invalidWorkspace`:t===`inspect-failed`?`home.open.inspectFailed`:`home.open.readError`,i=e?.message?c(e.message):n(r);y(n(`home.open.error`,{message:i}))})];return a(),y(),e.publish(`presentation.python.state.requested`,`home`),e.publish(`presentation.container.state.requested`,`home`),{element:s,dispose:()=>{E.forEach(e=>e()),o(),s.remove()}}}export{h as default,h as makeHome};