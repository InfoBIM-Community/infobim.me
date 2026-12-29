import{t as e}from"./event-bus-CCxnOj4M.js";import{n as t,s as n}from"./i18n-YYUM-QYu.js";var r=`
  <div class="login-skeleton" role="status" aria-busy="true">
    <span class="login-skeleton-line login-skeleton-title"></span>
    <span class="login-skeleton-line"></span>
    <span class="login-skeleton-line"></span>
    <span class="login-skeleton-line login-skeleton-short"></span>
    <span class="login-skeleton-label" data-i18n="login.loading"></span>
  </div>
`;function i(){let i=document.createElement(`div`);i.className=`panel-content login-panel`,i.innerHTML=r,t(i);let a=e.subscribe(`presentation.user.login.requested`,()=>{i.innerHTML=r,t(i)}),o=e.subscribe(`presentation.user.login.failed`,({payload:t})=>{let r=document.createElement(`p`);r.className=`login-welcome login-failed`,r.textContent=t?.cancelled?n(`login.cancelled`):n(`login.failed`,{message:t?.message??``});let a=document.createElement(`button`);a.type=`button`,a.className=`login-retry`,a.textContent=n(`login.retry`),a.addEventListener(`click`,()=>e.publish(`presentation.user.login.requested`,`login`)),i.replaceChildren(r,a)});return{element:i,dispose:()=>{a(),o(),i.remove()}}}export{i as default};