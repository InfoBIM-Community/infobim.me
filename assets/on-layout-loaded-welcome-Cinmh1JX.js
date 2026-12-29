const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/candidates_prepared-DDWCgKEX.js","assets/intent-ports-DnXqvjXY.js","assets/config-FmxAzdzG.js","assets/browser-tmivFPXG.js","assets/container-format-C_cBZXN-.js","assets/intent-matcher-BOdONhUz.js","assets/preload-helper-BZ1Pz5am.js","assets/command-Cwdm1UHM.js","assets/event-bus-CCxnOj4M.js","assets/i18n-DFfvdCPg.js","assets/runtime-Cb-76HVh.js","assets/command-rewriter-Du2UYPBg.js","assets/rolldown-runtime-COiEfhsA.js","assets/remote-container-repository-tz3xyRdc.js","assets/person-headers-DDexMdp1.js","assets/access-token-xtx0hssz.js","assets/python-sync-CeToe3ai.js","assets/container-file-repository-C9l0TrXl.js","assets/storage-root-ALrMQY3W.js","assets/storage-Dj2142No.js","assets/candidates_scored-CgvUNn_u.js","assets/command_executed-Cg4s4OOV.js","assets/command-request-B0C48rLQ.js","assets/command_help_shown-CZv-Uaso.js","assets/command-message-Drfk5Z4q.js","assets/command-line-ix-E7TQd.js","assets/command_identified-Da9uac8Z.js","assets/commands_resolved-BwMrQYZU.js","assets/entity-names-D2Hy1sRa.js","assets/score-decision-DmeyNiDa.js","assets/intent_executed-CV3dk-xq.js","assets/intent_unmatched-rKEtsiPG.js","assets/message_received-B73N7wEv.js","assets/port-BCYNZ152.js","assets/options_candidates_prepared-9Uwnliet.js","assets/container-word-JvaiHUjy.js","assets/phrase-ports-BcYlzwCv.js","assets/container-repository-Cg9Ob9hD.js","assets/active-panel-DF1rF7UB.js","assets/entity-repository-DA4aFQYq.js","assets/comment-format-Dc1aUBK4.js","assets/options-ports-L21y69lH.js","assets/options_candidates_scored-CK6LFewE.js","assets/options_parameters_resolved-aVAwrMu6.js","assets/intent-parameters-BvOWw5fX.js","assets/options_received-B1X1wTiW.js","assets/port-BiEooBv6.js","assets/options_shown-ybwPRZKO.js","assets/options_unmatched-DtR-thvt.js","assets/phrase_candidates_prepared-DQw-_fsT.js","assets/phrase_candidates_scored-BwoVE9o5.js","assets/phrase_executed-C7nyxZmk.js","assets/phrase_parameters_resolved-EADGBrJB.js","assets/phrase_received-BNkU4FrH.js","assets/port-DzLoU54J.js","assets/phrase_suggestions_shown-CQoM8Xc0.js","assets/phrase_unmatched-DE0vCkCd.js","assets/prompt_received-BgfTWtZa.js","assets/port-iHFeMABW.js","assets/suggestions_shown-BSvYa_sm.js","assets/welcome_found-BcFFdW9m.js","assets/mobile-welcome-ports-8dN118DQ.js","assets/viewport-DDiZNdMO.js","assets/welcome_received-B-tJ5z_c.js","assets/port-CBSogmz0.js","assets/welcome_shown-BHEE8yGq.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{n as t,r as n,t as r}from"./state-transition-handler-CFF83UWi.js";import{n as i}from"./statechart-converter-BNudmnYF.js";import{t as a}from"./process-state-f_-tHYso.js";import{i as o,n as s,t as c}from"./mobile-welcome-ports-8dN118DQ.js";import{t as l}from"./port-CBSogmz0.js";var u=`statechart:
  name: StandardAssistantMobileWelcome
  label:
    en: "Assistant Mobile Welcome"
    pt-br: "Boas-vindas do Assistente no Celular"
  description:
    en: "Once the mobile layout is mounted, look up the welcome of the feature ontology and show it in the assistant with the Login and Connect remotely buttons."
    pt-br: "Quando o layout do celular estiver montado, consulta a boas-vindas da ontologia e mostra-a no assistente com os botões Login e Conectar remotamente."

  root state:
    name: standard_assistant_mobile_welcome
    initial: undefined

    states:
      - name: undefined
        label:
          en: "Undefined"
          pt-br: "Indefinido"
        description:
          en: "Initial state before the mobile layout is received."
          pt-br: "Estado inicial antes de o layout do celular ser recebido."
        transitions:
          - target: welcome_received
            guard: handler.can_transit_to(to_state = AssistantMobileWelcomeProcessStatePort.WELCOME_RECEIVED)
            action: handler.perform_state_transition(to_state = AssistantMobileWelcomeProcessStatePort.WELCOME_RECEIVED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantMobileWelcomeProcessStatePort.UNDEFINED, to_state = AssistantMobileWelcomeProcessStatePort.WELCOME_RECEIVED)

      - name: welcome_received
        label:
          en: "Welcome Received"
          pt-br: "Boas-vindas Recebidas"
        description:
          en: "The mobile layout is mounted, and the language of the person is known."
          pt-br: "O layout do celular está montado, e o idioma da pessoa é conhecido."
        transitions:
          - target: welcome_found
            guard: handler.can_transit_to(to_state = AssistantMobileWelcomeProcessStatePort.WELCOME_FOUND)
            action: handler.perform_state_transition(to_state = AssistantMobileWelcomeProcessStatePort.WELCOME_FOUND)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantMobileWelcomeProcessStatePort.WELCOME_RECEIVED, to_state = AssistantMobileWelcomeProcessStatePort.WELCOME_FOUND)

      - name: welcome_found
        label:
          en: "Welcome Found"
          pt-br: "Boas-vindas Encontradas"
        description:
          en: "The ontology answered the welcome of the mobile layout, with the Login and Connect remotely buttons."
          pt-br: "A ontologia respondeu a boas-vindas do layout do celular, com os botões Login e Conectar remotamente."
        transitions:
          - target: welcome_shown
            guard: handler.can_transit_to(to_state = AssistantMobileWelcomeProcessStatePort.WELCOME_SHOWN)
            action: handler.perform_state_transition(to_state = AssistantMobileWelcomeProcessStatePort.WELCOME_SHOWN)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantMobileWelcomeProcessStatePort.WELCOME_FOUND, to_state = AssistantMobileWelcomeProcessStatePort.WELCOME_SHOWN)

      - name: welcome_shown
        label:
          en: "Welcome Shown"
          pt-br: "Boas-vindas Mostradas"
        description:
          en: "The assistant shows the welcome of the mobile layout and the buttons it offers."
          pt-br: "O assistente mostra a boas-vindas do layout do celular e os botões que ela oferece."
        type: final
`,d=class e extends a{static UNDEFINED=new e(`__undefined__`);static WELCOME_RECEIVED=new e(`__welcome_received__`);static WELCOME_FOUND=new e(`__welcome_found__`);static WELCOME_SHOWN=new e(`__welcome_shown__`);static getState(t){return a.named([e.UNDEFINED,e.WELCOME_RECEIVED,e.WELCOME_FOUND,e.WELCOME_SHOWN],t)}},f=Object.assign({"../../capability/transformation/candidates_prepared.ts":()=>e(()=>import(`./candidates_prepared-DDWCgKEX.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])),"../../capability/transformation/candidates_scored.ts":()=>e(()=>import(`./candidates_scored-CgvUNn_u.js`),__vite__mapDeps([20,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])),"../../capability/transformation/command_executed.ts":()=>e(()=>import(`./command_executed-Cg4s4OOV.js`),__vite__mapDeps([21,22,8])),"../../capability/transformation/command_finished_successfully.ts":()=>e(()=>import(`./command_finished_successfully-DJpm5ghY.js`),[]),"../../capability/transformation/command_help_shown.ts":()=>e(()=>import(`./command_help_shown-CZv-Uaso.js`),__vite__mapDeps([23,22,8,24,11,12,2,3,13,14,9,15,16,17,25])),"../../capability/transformation/command_identified.ts":()=>e(()=>import(`./command_identified-Da9uac8Z.js`),__vite__mapDeps([26,25,24,11,12,2,3,13,8,14,9,15,16,17])),"../../capability/transformation/commands_resolved.ts":()=>e(()=>import(`./commands_resolved-BwMrQYZU.js`),__vite__mapDeps([27,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,28,22,29])),"../../capability/transformation/intent_executed.ts":()=>e(()=>import(`./intent_executed-CV3dk-xq.js`),__vite__mapDeps([30,8])),"../../capability/transformation/intent_unmatched.ts":()=>e(()=>import(`./intent_unmatched-rKEtsiPG.js`),__vite__mapDeps([31,8])),"../../capability/transformation/message_received.ts":()=>e(()=>import(`./message_received-B73N7wEv.js`),__vite__mapDeps([32,33])),"../../capability/transformation/options_candidates_prepared.ts":()=>e(()=>import(`./options_candidates_prepared-9Uwnliet.js`),__vite__mapDeps([34,35,9,8,2,3,36,6,37,38,16,39,22,11,12,13,14,15,17,7,10,25,28,40,41,1,4,5,18,19])),"../../capability/transformation/options_candidates_scored.ts":()=>e(()=>import(`./options_candidates_scored-CK6LFewE.js`),__vite__mapDeps([42,28,22,8,41,2,3,1,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,36,37,38,39,25,40])),"../../capability/transformation/options_parameters_resolved.ts":()=>e(()=>import(`./options_parameters_resolved-aVAwrMu6.js`),__vite__mapDeps([43,28,22,8,41,2,3,1,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,36,37,38,39,25,40,44])),"../../capability/transformation/options_received.ts":()=>e(()=>import(`./options_received-B1X1wTiW.js`),__vite__mapDeps([45,46])),"../../capability/transformation/options_shown.ts":()=>e(()=>import(`./options_shown-ybwPRZKO.js`),__vite__mapDeps([47,8,9,2,3])),"../../capability/transformation/options_unmatched.ts":()=>e(()=>import(`./options_unmatched-DtR-thvt.js`),__vite__mapDeps([48,8])),"../../capability/transformation/phrase_candidates_prepared.ts":()=>e(()=>import(`./phrase_candidates_prepared-DQw-_fsT.js`),__vite__mapDeps([49,35,9,8,2,3,36,6,37,38,16,39,22,11,12,13,14,15,17,7,10,25,28,40])),"../../capability/transformation/phrase_candidates_scored.ts":()=>e(()=>import(`./phrase_candidates_scored-BwoVE9o5.js`),__vite__mapDeps([50,28,22,8,36,6,9,2,3,37,38,16,39,11,12,13,14,15,17,7,10,25,40])),"../../capability/transformation/phrase_executed.ts":()=>e(()=>import(`./phrase_executed-C7nyxZmk.js`),__vite__mapDeps([51,8])),"../../capability/transformation/phrase_parameters_resolved.ts":()=>e(()=>import(`./phrase_parameters_resolved-EADGBrJB.js`),__vite__mapDeps([52,29,36,6,9,8,2,3,37,38,16,39,22,11,12,13,14,15,17,7,10,25,28,40,44])),"../../capability/transformation/phrase_received.ts":()=>e(()=>import(`./phrase_received-BNkU4FrH.js`),__vite__mapDeps([53,54])),"../../capability/transformation/phrase_suggestions_shown.ts":()=>e(()=>import(`./phrase_suggestions_shown-CQoM8Xc0.js`),__vite__mapDeps([55,8,9,2,3])),"../../capability/transformation/phrase_unmatched.ts":()=>e(()=>import(`./phrase_unmatched-DE0vCkCd.js`),__vite__mapDeps([56,8])),"../../capability/transformation/prompt_received.ts":()=>e(()=>import(`./prompt_received-BgfTWtZa.js`),__vite__mapDeps([57,58])),"../../capability/transformation/suggestions_shown.ts":()=>e(()=>import(`./suggestions_shown-BSvYa_sm.js`),__vite__mapDeps([59,8,9,2,3])),"../../capability/transformation/welcome_found.ts":()=>e(()=>import(`./welcome_found-BcFFdW9m.js`),__vite__mapDeps([60,61,9,8,2,3,62,7,10,11,12,13,14,15,16,17])),"../../capability/transformation/welcome_received.ts":()=>e(()=>import(`./welcome_received-B-tJ5z_c.js`),__vite__mapDeps([63,64])),"../../capability/transformation/welcome_shown.ts":()=>e(()=>import(`./welcome_shown-BHEE8yGq.js`),__vite__mapDeps([65,8]))}),p=e=>e.etl.read(g.NAME,e.requestId,d.WELCOME_RECEIVED.name)?.result,m=e=>e.etl.read(g.NAME,e.requestId,d.WELCOME_FOUND.name)?.result,h=class extends n{},g=class e extends r{static NAME=`assistant_mobile_welcome`;static CAPABILITY_ID_PREFIX=`org.ontobdc.assistant.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`AssistantMobileWelcomeProcessStatePort`;constructor(t){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:i(u),states:d,capabilities:f,evaluator:h},t.parameters,t.requestId,t.etl),c(t.requestId,t.ports??s())}execute(){if(!this.context.requestId.trim())throw Error(`The mobile welcome of the assistant has no requestId.`);return this.run(()=>{let e=p(this.context);if(!e)throw Error(`The mobile welcome of the assistant ended without the layout.`);let t=m(this.context);if(!t)throw Error(`The mobile welcome of the assistant ended without the messages of the ontology.`);if(this.currentState!==d.WELCOME_SHOWN)throw Error(`The mobile welcome of the assistant ended without a final state.`);return{...e,messages:t.messages}}).finally(()=>{o(this.context.requestId)})}},_=`presentation.main.layout.loaded`,v=`assistant_on_layout_loaded_welcome`,y=class e{event;static METADATA={id:v,logical_component:`assistant`,description:`Shows the welcome of the assistant on the mobile layout, with the Login and Connect remotely buttons, once the layout is mounted.`,arguments:[{listen:[_],valued:!1,description:`The layout was mounted; this event carries no data.`,type:`str`}]};constructor(e){this.event=e}static accepts(e){return s().layout.mobile()}async run(){if(!e.accepts(this.event))return;let n=s(),r=n.locale.language();if(!r.trim())throw Error(`The mobile welcome of the assistant has no language.`);await new g({requestId:crypto.randomUUID(),etl:new t,parameters:{[l.LANGUAGE_KEY]:r},ports:n}).execute()}};export{y as OnLayoutLoadedWelcome};