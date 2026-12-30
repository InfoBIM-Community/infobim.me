const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/access_token_received-cjgBqZgV.js","assets/event-bus-CCxnOj4M.js","assets/config-rWBe7Nji.js","assets/browser-tmivFPXG.js","assets/login-cancelled-vTYIUJLd.js","assets/login-token-C0szJy2f.js","assets/access_token_remembered-DAxMDdS6.js","assets/access-token-xtx0hssz.js","assets/server_url_identified-B5d9QM7e.js","assets/user_profile_received-B8LlsSjw.js","assets/profile-DDP2Rp-1.js","assets/person-headers-9lpbfBBF.js","assets/i18n-DPUiq4k3.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{t}from"./event-bus-CCxnOj4M.js";import{s as n}from"./i18n-DPUiq4k3.js";import{t as r}from"./viewport-DDiZNdMO.js";import{t as i}from"./session-CPm8Cjx6.js";import{r as a,t as o}from"./state-transition-handler-CFF83UWi.js";import{n as s}from"./statechart-converter-BNudmnYF.js";import{t as c}from"./process-state-f_-tHYso.js";import{t as l}from"./login-cancelled-vTYIUJLd.js";import{r as u}from"./home-tab-CtcW-Vjz.js";import{r as d,t as f}from"./message-text-D5UeNP1e.js";var p=`statechart:
  name: StandardUserLogin
  description: "Statechart for logging the person in."

  root state:
    name: standard_user_login
    initial: undefined

    states:
      - name: undefined
        label:
          en: "Undefined"
          pt-br: "Indefinido"
        description:
          en: "Initial state before anything was prepared."
          pt-br: "Estado inicial antes de qualquer preparação."
        transitions:
          - target: server_url_identified
            guard: handler.can_transit_to(to_state = UserLoginProcessStatePort.SERVER_URL_IDENTIFIED)
            action: handler.perform_state_transition(to_state = UserLoginProcessStatePort.SERVER_URL_IDENTIFIED)
            contract:
              - after: handler.validate_state_transition(from_state = UserLoginProcessStatePort.UNDEFINED, to_state = UserLoginProcessStatePort.SERVER_URL_IDENTIFIED)

      - name: server_url_identified
        label:
          en: "Server URL Identified"
          pt-br: "URL do Servidor Identificada"
        description:
          en: "The URL of the server to log in to is known."
          pt-br: "A URL do servidor em que se faz o login é conhecida."
        transitions:
          - target: access_token_received
            guard: handler.can_transit_to(to_state = UserLoginProcessStatePort.ACCESS_TOKEN_RECEIVED)
            action: handler.perform_state_transition(to_state = UserLoginProcessStatePort.ACCESS_TOKEN_RECEIVED)
            contract:
              - after: handler.validate_state_transition(from_state = UserLoginProcessStatePort.SERVER_URL_IDENTIFIED, to_state = UserLoginProcessStatePort.ACCESS_TOKEN_RECEIVED)

      - name: access_token_received
        label:
          en: "Access Token Received"
          pt-br: "Token de Acesso Recebido"
        description:
          en: "The person logged in on the server and the application holds the access token."
          pt-br: "A pessoa fez o login no servidor e o aplicativo tem o token de acesso."
        transitions:
          - target: user_profile_received
            guard: handler.can_transit_to(to_state = UserLoginProcessStatePort.USER_PROFILE_RECEIVED)
            action: handler.perform_state_transition(to_state = UserLoginProcessStatePort.USER_PROFILE_RECEIVED)
            contract:
              - after: handler.validate_state_transition(from_state = UserLoginProcessStatePort.ACCESS_TOKEN_RECEIVED, to_state = UserLoginProcessStatePort.USER_PROFILE_RECEIVED)

      - name: user_profile_received
        label:
          en: "User Profile Received"
          pt-br: "Perfil do Usuário Recebido"
        description:
          en: "The profile of the person was read and the login succeeded."
          pt-br: "O perfil da pessoa foi lido e o login foi efetuado."
        transitions:
          - target: access_token_remembered
            guard: handler.can_transit_to(to_state = UserLoginProcessStatePort.ACCESS_TOKEN_REMEMBERED)
            action: handler.perform_state_transition(to_state = UserLoginProcessStatePort.ACCESS_TOKEN_REMEMBERED)
            contract:
              - after: handler.validate_state_transition(from_state = UserLoginProcessStatePort.USER_PROFILE_RECEIVED, to_state = UserLoginProcessStatePort.ACCESS_TOKEN_REMEMBERED)

      - name: access_token_remembered
        label:
          en: "Access Token Remembered"
          pt-br: "Token de Acesso Memorizado"
        description:
          en: "The access token was kept for the server, for as long as it is valid."
          pt-br: "O token de acesso foi guardado para o servidor, enquanto for válido."
        type: final
`,m=class e extends c{static UNDEFINED=new e(`__undefined__`);static SERVER_URL_IDENTIFIED=new e(`__server_url_identified__`);static ACCESS_TOKEN_RECEIVED=new e(`__access_token_received__`);static USER_PROFILE_RECEIVED=new e(`__user_profile_received__`);static ACCESS_TOKEN_REMEMBERED=new e(`__access_token_remembered__`);static getState(t){return c.named([e.UNDEFINED,e.SERVER_URL_IDENTIFIED,e.ACCESS_TOKEN_RECEIVED,e.USER_PROFILE_RECEIVED,e.ACCESS_TOKEN_REMEMBERED],t)}},h=Object.assign({"../../capability/transformation/access_token_received.ts":()=>e(()=>import(`./access_token_received-cjgBqZgV.js`),__vite__mapDeps([0,1,2,3,4,5])),"../../capability/transformation/access_token_remembered.ts":()=>e(()=>import(`./access_token_remembered-DAxMDdS6.js`),__vite__mapDeps([6,2,3,7,5])),"../../capability/transformation/server_url_identified.ts":()=>e(()=>import(`./server_url_identified-B5d9QM7e.js`),__vite__mapDeps([8,2,3])),"../../capability/transformation/user_profile_received.ts":()=>e(()=>import(`./user_profile_received-B8LlsSjw.js`),__vite__mapDeps([9,1,5,10,2,3,11,12]))}),g=class extends a{},_=class e extends o{static NAME=`user_login`;static CAPABILITY_ID_PREFIX=`org.ontobdc.user.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`UserLoginProcessStatePort`;static FINAL_STATE=m.ACCESS_TOKEN_REMEMBERED;constructor(){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:s(p),states:m,capabilities:h,evaluator:g},{})}execute(){return t.publish(`presentation.main.panel.open.requested`,`user_login`,{container:`surface`,id:`login`,component:`login`,title:n(`login.tab`)}),this.run(()=>this.currentState)}},v=`presentation.user.login.requested`,y=`user_on_login_requested`,b=`connect_to_server`;d(b,()=>t.publish(`presentation.container.remote.picker.requested`,y));var x=class{static METADATA={id:y,logical_component:`user`,description:`Logs the person in when they ask to: the assistant greets them and the Home tab takes the place of the one of the login. Says when the login did not finish.`,arguments:[{listen:[v],valued:!1,description:`The person asked to log in.`,type:`str`}]};async run(){let e=i.getInstance();try{await new _().execute(),this.welcome(e.userName())}catch(e){let n=e instanceof Error?e.message:String(e);t.publish(`presentation.user.login.failed`,y,{message:n,cancelled:e instanceof l}),e instanceof l||t.publish(`presentation.exception.listener.raised`,y,{message:n})}}welcome(e){t.publish(`presentation.assistant.reply.requested`,y,{text:n(`login.greeting`,{name:e??n(`login.guest`)})}),t.publish(`presentation.assistant.reply.requested`,y,{text:r()?n(`login.welcome.mobile`,{connect:f(b,`server`,n(`home.connectTo`))}):n(`login.welcome`)}),u()&&t.publish(`presentation.main.panel.open.requested`,y,{container:`surface`,id:`home`,component:`home`,title:n(`home.tab`)}),t.publish(`presentation.main.panel.close.requested`,y,{container:`surface`,id:`login`})}};export{x as OnUserLoginRequested};