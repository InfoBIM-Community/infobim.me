const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/candidates_prepared-chYB9QGC.js","assets/intent-ports-CMrtp8EB.js","assets/config-rWBe7Nji.js","assets/browser-tmivFPXG.js","assets/container-format-C_cBZXN-.js","assets/intent-matcher-BOdONhUz.js","assets/preload-helper-BZ1Pz5am.js","assets/command-Bz3b27XQ.js","assets/event-bus-CCxnOj4M.js","assets/i18n-DPUiq4k3.js","assets/runtime-IE7iFEBE.js","assets/command-rewriter-oVU7Ssjq.js","assets/rolldown-runtime-COiEfhsA.js","assets/remote-container-repository-ir6lvoKn.js","assets/person-headers-9lpbfBBF.js","assets/access-token-xtx0hssz.js","assets/python-sync-CeToe3ai.js","assets/container-file-repository-Dq6UU3Iv.js","assets/storage-root-DHZaXzsz.js","assets/storage-Dj2142No.js","assets/candidates_scored-B-GSvPum.js","assets/command_executed-Cg4s4OOV.js","assets/command-request-B0C48rLQ.js","assets/command_help_shown-CMSas-HC.js","assets/command-message-Lv9P0ROL.js","assets/command-line-ix-E7TQd.js","assets/command_identified-BQXQojBo.js","assets/commands_resolved-CcqpQCyi.js","assets/entity-names-D2Hy1sRa.js","assets/score-decision-DmeyNiDa.js","assets/graph_query_answered-DscoQCmf.js","assets/graph-query-reply-EdXU6ev_.js","assets/graph-query-text-CRZzH0-u.js","assets/graph-query-ports-QmmtCuc2.js","assets/container-repository-Cg9Ob9hD.js","assets/container-source-jHp0Bzta.js","assets/graph_query_clarified-D77QuE3i.js","assets/graph_query_composed-DlrTZd3s.js","assets/graph-query-compose-9yKqJDfe.js","assets/graph_query_executed-RHdx4OHC.js","assets/graph_query_linked-4ODh0Tju.js","assets/graph_query_ontology_prepared-Dybzuuxr.js","assets/graph_query_received-DENbitdI.js","assets/port-BiEooBv6.js","assets/graph_query_unmatched-6zFMLUzi.js","assets/graph_query_validated-C3YZVv0k.js","assets/intent_executed-CV3dk-xq.js","assets/intent_unmatched-rKEtsiPG.js","assets/message_received-B73N7wEv.js","assets/port-BCYNZ152.js","assets/options_candidates_prepared-DqCff2pi.js","assets/container-word-DE_x_7Hr.js","assets/phrase-ports-BBT1PHZh.js","assets/active-panel-DF1rF7UB.js","assets/entity-repository-DiX472y1.js","assets/comment-format-Dc1aUBK4.js","assets/options-ports-CKRrQ95X.js","assets/options_candidates_scored-C9pzA0Pg.js","assets/options_parameters_resolved-KOL6R99E.js","assets/intent-parameters-BvOWw5fX.js","assets/options_received-B1X1wTiW.js","assets/port-DzLoU54J.js","assets/options_shown-DD86Y-sk.js","assets/options_unmatched-DtR-thvt.js","assets/phrase_candidates_prepared-BcpYWcHa.js","assets/phrase_candidates_scored-D9bqJzGe.js","assets/phrase_executed-C7nyxZmk.js","assets/phrase_parameters_resolved-DPMdfFLR.js","assets/phrase_received-BNkU4FrH.js","assets/port-iHFeMABW.js","assets/phrase_suggestions_shown-z4fRVqiS.js","assets/phrase_unmatched-DE0vCkCd.js","assets/prompt_received-BgfTWtZa.js","assets/port-Nziu3dVI.js","assets/suggestions_shown-C1Q92Mcx.js","assets/welcome_found-C6r1Gnsp.js","assets/mobile-welcome-ports-1zXNxETj.js","assets/viewport-DDiZNdMO.js","assets/welcome_received-B-tJ5z_c.js","assets/port-CBSogmz0.js","assets/welcome_shown-CYmog7jz.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{t}from"./event-bus-CCxnOj4M.js";import{s as n}from"./i18n-DPUiq4k3.js";import{n as r}from"./remote-jobs-BQhR4T-P.js";import{n as i,r as a,t as o}from"./state-transition-handler-CFF83UWi.js";import{n as s}from"./statechart-converter-BNudmnYF.js";import{t as c}from"./process-state-f_-tHYso.js";import{i as l,n as u,r as d}from"./options-ports-CKRrQ95X.js";import{t as f}from"./port-DzLoU54J.js";var p=`statechart:
  name: StandardAssistantBestOptions
  label:
    en: "Assistant Best Options"
    pt-br: "Melhores Opções do Assistente"
  description:
    en: "Read a prompt that no catalog command and no usage-ontology phrase matched, score it against both, and either show the closest resolved suggestions or say that nothing was close enough."
    pt-br: "Lê um prompt que nenhum comando do catálogo e nenhuma frase da ontologia de uso coincidiu, pontua-o contra os dois, e ou mostra as sugestões resolvidas mais próximas ou diz que nada ficou perto o bastante."

  root state:
    name: standard_assistant_best_options
    initial: undefined

    states:
      - name: undefined
        label:
          en: "Undefined"
          pt-br: "Indefinido"
        description:
          en: "Initial state before the unmatched prompt is received."
          pt-br: "Estado inicial antes de o prompt sem correspondência ser recebido."
        transitions:
          - target: options_received
            guard: handler.can_transit_to(to_state = AssistantBestOptionsProcessStatePort.OPTIONS_RECEIVED)
            action: handler.perform_state_transition(to_state = AssistantBestOptionsProcessStatePort.OPTIONS_RECEIVED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantBestOptionsProcessStatePort.UNDEFINED, to_state = AssistantBestOptionsProcessStatePort.OPTIONS_RECEIVED)

      - name: options_received
        label:
          en: "Options Received"
          pt-br: "Opções Recebidas"
        description:
          en: "The unmatched prompt has text, and the language of the person is known."
          pt-br: "O prompt sem correspondência tem texto, e o idioma da pessoa é conhecido."
        transitions:
          - target: options_candidates_prepared
            guard: handler.can_transit_to(to_state = AssistantBestOptionsProcessStatePort.OPTIONS_CANDIDATES_PREPARED)
            action: handler.perform_state_transition(to_state = AssistantBestOptionsProcessStatePort.OPTIONS_CANDIDATES_PREPARED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantBestOptionsProcessStatePort.OPTIONS_RECEIVED, to_state = AssistantBestOptionsProcessStatePort.OPTIONS_CANDIDATES_PREPARED)

      - name: options_candidates_prepared
        label:
          en: "Options Candidates Prepared"
          pt-br: "Candidatos de Opções Preparados"
        description:
          en: "The catalog commands and the utterances of the language are loaded, with the names of the container, of the entities and of the kinds written in."
          pt-br: "Os comandos do catálogo e as falas do idioma estão carregados, com os nomes do contêiner, das entidades e dos tipos escritos nelas."
        transitions:
          - target: options_candidates_scored
            guard: handler.can_transit_to(to_state = AssistantBestOptionsProcessStatePort.OPTIONS_CANDIDATES_SCORED)
            action: handler.perform_state_transition(to_state = AssistantBestOptionsProcessStatePort.OPTIONS_CANDIDATES_SCORED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantBestOptionsProcessStatePort.OPTIONS_CANDIDATES_PREPARED, to_state = AssistantBestOptionsProcessStatePort.OPTIONS_CANDIDATES_SCORED)

      - name: options_candidates_scored
        label:
          en: "Options Candidates Scored"
          pt-br: "Candidatos de Opções Pontuados"
        description:
          en: "The prompt was scored against the catalog descriptions and the utterances, and either something reached the minimum or nothing did."
          pt-br: "O prompt foi pontuado contra as descrições do catálogo e as falas, e ou algo alcançou o mínimo ou nada alcançou."
        transitions:
          - target: options_parameters_resolved
            guard: handler.can_transit_to(to_state = AssistantBestOptionsProcessStatePort.OPTIONS_PARAMETERS_RESOLVED)
            action: handler.perform_state_transition(to_state = AssistantBestOptionsProcessStatePort.OPTIONS_PARAMETERS_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantBestOptionsProcessStatePort.OPTIONS_CANDIDATES_SCORED, to_state = AssistantBestOptionsProcessStatePort.OPTIONS_PARAMETERS_RESOLVED)
          - target: options_unmatched
            guard: handler.can_transit_to(to_state = AssistantBestOptionsProcessStatePort.OPTIONS_UNMATCHED)
            action: handler.perform_state_transition(to_state = AssistantBestOptionsProcessStatePort.OPTIONS_UNMATCHED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantBestOptionsProcessStatePort.OPTIONS_CANDIDATES_SCORED, to_state = AssistantBestOptionsProcessStatePort.OPTIONS_UNMATCHED)

      - name: options_parameters_resolved
        label:
          en: "Options Parameters Resolved"
          pt-br: "Parâmetros de Opções Resolvidos"
        description:
          en: "The values the application already has were written into the command lines, and the closest resolved suggestions that remain are ready to show."
          pt-br: "Os valores que a aplicação já tem foram escritos nas linhas de comando, e as sugestões resolvidas mais próximas que restam estão prontas para mostrar."
        transitions:
          - target: options_shown
            guard: handler.can_transit_to(to_state = AssistantBestOptionsProcessStatePort.OPTIONS_SHOWN)
            action: handler.perform_state_transition(to_state = AssistantBestOptionsProcessStatePort.OPTIONS_SHOWN)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantBestOptionsProcessStatePort.OPTIONS_PARAMETERS_RESOLVED, to_state = AssistantBestOptionsProcessStatePort.OPTIONS_SHOWN)
          - target: options_unmatched
            guard: handler.can_transit_to(to_state = AssistantBestOptionsProcessStatePort.OPTIONS_UNMATCHED)
            action: handler.perform_state_transition(to_state = AssistantBestOptionsProcessStatePort.OPTIONS_UNMATCHED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantBestOptionsProcessStatePort.OPTIONS_PARAMETERS_RESOLVED, to_state = AssistantBestOptionsProcessStatePort.OPTIONS_UNMATCHED)

      - name: options_shown
        label:
          en: "Options Shown"
          pt-br: "Opções Mostradas"
        description:
          en: "The assistant answered with the closest catalog commands and phrases the prompt may mean, as buttons."
          pt-br: "O assistente respondeu com os comandos do catálogo e as frases mais próximas que o prompt pode significar, como botões."
        type: final

      - name: options_unmatched
        label:
          en: "Options Unmatched"
          pt-br: "Opções Sem Correspondência"
        description:
          en: "Nothing reached the minimum score, or no valid suggestion remained, so the prompt is left to whoever listens for unmatched options."
          pt-br: "Nada alcançou a pontuação mínima, ou nenhuma sugestão válida restou, então o prompt fica para quem escuta opções sem correspondência."
        type: final
`,m=class e extends c{static UNDEFINED=new e(`__undefined__`);static OPTIONS_RECEIVED=new e(`__options_received__`);static OPTIONS_CANDIDATES_PREPARED=new e(`__options_candidates_prepared__`);static OPTIONS_CANDIDATES_SCORED=new e(`__options_candidates_scored__`);static OPTIONS_PARAMETERS_RESOLVED=new e(`__options_parameters_resolved__`);static OPTIONS_SHOWN=new e(`__options_shown__`);static OPTIONS_UNMATCHED=new e(`__options_unmatched__`);static getState(t){return c.named([e.UNDEFINED,e.OPTIONS_RECEIVED,e.OPTIONS_CANDIDATES_PREPARED,e.OPTIONS_CANDIDATES_SCORED,e.OPTIONS_PARAMETERS_RESOLVED,e.OPTIONS_SHOWN,e.OPTIONS_UNMATCHED],t)}},h=Object.assign({"../../capability/transformation/candidates_prepared.ts":()=>e(()=>import(`./candidates_prepared-chYB9QGC.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])),"../../capability/transformation/candidates_scored.ts":()=>e(()=>import(`./candidates_scored-B-GSvPum.js`),__vite__mapDeps([20,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])),"../../capability/transformation/command_executed.ts":()=>e(()=>import(`./command_executed-Cg4s4OOV.js`),__vite__mapDeps([21,22,8])),"../../capability/transformation/command_finished_successfully.ts":()=>e(()=>import(`./command_finished_successfully-DJpm5ghY.js`),[]),"../../capability/transformation/command_help_shown.ts":()=>e(()=>import(`./command_help_shown-CMSas-HC.js`),__vite__mapDeps([23,22,8,24,11,12,2,3,13,14,9,15,16,17,25])),"../../capability/transformation/command_identified.ts":()=>e(()=>import(`./command_identified-BQXQojBo.js`),__vite__mapDeps([26,25,24,11,12,2,3,13,8,14,9,15,16,17])),"../../capability/transformation/commands_resolved.ts":()=>e(()=>import(`./commands_resolved-CcqpQCyi.js`),__vite__mapDeps([27,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,28,22,29])),"../../capability/transformation/graph_query_answered.ts":()=>e(()=>import(`./graph_query_answered-DscoQCmf.js`),__vite__mapDeps([30,8,9,2,3,31,32,33,34,10,5,6,7,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_clarified.ts":()=>e(()=>import(`./graph_query_clarified-D77QuE3i.js`),__vite__mapDeps([36,8,32,31,9,2,3])),"../../capability/transformation/graph_query_composed.ts":()=>e(()=>import(`./graph_query_composed-DlrTZd3s.js`),__vite__mapDeps([37,38,32])),"../../capability/transformation/graph_query_executed.ts":()=>e(()=>import(`./graph_query_executed-RHdx4OHC.js`),__vite__mapDeps([39,33,2,3,34,8,10,5,6,7,9,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_linked.ts":()=>e(()=>import(`./graph_query_linked-4ODh0Tju.js`),__vite__mapDeps([40,32,33,2,3,34,8,10,5,6,7,9,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_ontology_prepared.ts":()=>e(()=>import(`./graph_query_ontology_prepared-Dybzuuxr.js`),__vite__mapDeps([41,33,2,3,34,8,10,5,6,7,9,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_received.ts":()=>e(()=>import(`./graph_query_received-DENbitdI.js`),__vite__mapDeps([42,43])),"../../capability/transformation/graph_query_unmatched.ts":()=>e(()=>import(`./graph_query_unmatched-6zFMLUzi.js`),__vite__mapDeps([44,8])),"../../capability/transformation/graph_query_validated.ts":()=>e(()=>import(`./graph_query_validated-C3YZVv0k.js`),__vite__mapDeps([45,38,32])),"../../capability/transformation/intent_executed.ts":()=>e(()=>import(`./intent_executed-CV3dk-xq.js`),__vite__mapDeps([46,8])),"../../capability/transformation/intent_unmatched.ts":()=>e(()=>import(`./intent_unmatched-rKEtsiPG.js`),__vite__mapDeps([47,8])),"../../capability/transformation/message_received.ts":()=>e(()=>import(`./message_received-B73N7wEv.js`),__vite__mapDeps([48,49])),"../../capability/transformation/options_candidates_prepared.ts":()=>e(()=>import(`./options_candidates_prepared-DqCff2pi.js`),__vite__mapDeps([50,51,9,8,2,3,52,6,34,53,16,54,22,11,12,13,14,15,17,7,10,25,28,55,56,1,4,5,18,19])),"../../capability/transformation/options_candidates_scored.ts":()=>e(()=>import(`./options_candidates_scored-C9pzA0Pg.js`),__vite__mapDeps([57,28,22,8,56,2,3,1,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,52,34,53,54,25,55])),"../../capability/transformation/options_parameters_resolved.ts":()=>e(()=>import(`./options_parameters_resolved-KOL6R99E.js`),__vite__mapDeps([58,28,22,8,56,2,3,1,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,52,34,53,54,25,55,59])),"../../capability/transformation/options_received.ts":()=>e(()=>import(`./options_received-B1X1wTiW.js`),__vite__mapDeps([60,61])),"../../capability/transformation/options_shown.ts":()=>e(()=>import(`./options_shown-DD86Y-sk.js`),__vite__mapDeps([62,8,9,2,3])),"../../capability/transformation/options_unmatched.ts":()=>e(()=>import(`./options_unmatched-DtR-thvt.js`),__vite__mapDeps([63,8])),"../../capability/transformation/phrase_candidates_prepared.ts":()=>e(()=>import(`./phrase_candidates_prepared-BcpYWcHa.js`),__vite__mapDeps([64,51,9,8,2,3,52,6,34,53,16,54,22,11,12,13,14,15,17,7,10,25,28,55])),"../../capability/transformation/phrase_candidates_scored.ts":()=>e(()=>import(`./phrase_candidates_scored-D9bqJzGe.js`),__vite__mapDeps([65,28,22,8,52,6,9,2,3,34,53,16,54,11,12,13,14,15,17,7,10,25,55])),"../../capability/transformation/phrase_executed.ts":()=>e(()=>import(`./phrase_executed-C7nyxZmk.js`),__vite__mapDeps([66,8])),"../../capability/transformation/phrase_parameters_resolved.ts":()=>e(()=>import(`./phrase_parameters_resolved-DPMdfFLR.js`),__vite__mapDeps([67,29,52,6,9,8,2,3,34,53,16,54,22,11,12,13,14,15,17,7,10,25,28,55,59])),"../../capability/transformation/phrase_received.ts":()=>e(()=>import(`./phrase_received-BNkU4FrH.js`),__vite__mapDeps([68,69])),"../../capability/transformation/phrase_suggestions_shown.ts":()=>e(()=>import(`./phrase_suggestions_shown-z4fRVqiS.js`),__vite__mapDeps([70,8,9,2,3])),"../../capability/transformation/phrase_unmatched.ts":()=>e(()=>import(`./phrase_unmatched-DE0vCkCd.js`),__vite__mapDeps([71,8])),"../../capability/transformation/prompt_received.ts":()=>e(()=>import(`./prompt_received-BgfTWtZa.js`),__vite__mapDeps([72,73])),"../../capability/transformation/suggestions_shown.ts":()=>e(()=>import(`./suggestions_shown-C1Q92Mcx.js`),__vite__mapDeps([74,8,9,2,3])),"../../capability/transformation/welcome_found.ts":()=>e(()=>import(`./welcome_found-C6r1Gnsp.js`),__vite__mapDeps([75,76,8,9,2,3,77,7,10,11,12,13,14,15,16,17])),"../../capability/transformation/welcome_received.ts":()=>e(()=>import(`./welcome_received-B-tJ5z_c.js`),__vite__mapDeps([78,79])),"../../capability/transformation/welcome_shown.ts":()=>e(()=>import(`./welcome_shown-CYmog7jz.js`),__vite__mapDeps([80,8,9,2,3,34]))}),g=e=>e.etl.read(b.NAME,e.requestId,m.OPTIONS_RECEIVED.name)?.result,_=e=>e.etl.read(b.NAME,e.requestId,m.OPTIONS_CANDIDATES_SCORED.name)?.result,v=e=>e.etl.read(b.NAME,e.requestId,m.OPTIONS_PARAMETERS_RESOLVED.name)?.result,y=class extends a{},b=class e extends o{static NAME=`assistant_best_options`;static CAPABILITY_ID_PREFIX=`org.ontobdc.assistant.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`AssistantBestOptionsProcessStatePort`;canTransitTo(e){if(this.currentState===m.OPTIONS_CANDIDATES_SCORED){let t=_(this.context);if(!t)throw Error(`The options candidates were scored without leaving a result.`);if(e===m.OPTIONS_PARAMETERS_RESOLVED)return t.matched&&this.currentState!==e;if(e===m.OPTIONS_UNMATCHED)return!t.matched&&this.currentState!==e}if(this.currentState===m.OPTIONS_PARAMETERS_RESOLVED){let t=v(this.context);if(!t)throw Error(`The options parameters were resolved without leaving a result.`);if(e===m.OPTIONS_SHOWN)return t.suggestions.length>0&&this.currentState!==e;if(e===m.OPTIONS_UNMATCHED)return t.suggestions.length===0&&this.currentState!==e}return super.canTransitTo(e)}constructor(t){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:s(p),states:m,capabilities:h,evaluator:y},t.parameters,t.requestId,t.etl),u(t.requestId,t.ports??d())}execute(){if(!this.context.requestId.trim())throw Error(`The best options of the assistant have no requestId.`);return this.run(()=>{let e=g(this.context);if(!e)throw Error(`The best options of the assistant ended without the prompt.`);if(this.currentState===m.OPTIONS_SHOWN){let t=v(this.context);if(!t)throw Error(`The best options of the assistant ended without the suggestions.`);return{...e,matched:!0,suggestions:t.suggestions}}if(this.currentState===m.OPTIONS_UNMATCHED)return{...e,matched:!1,suggestions:[]};throw Error(`The best options of the assistant ended without a final state.`)}).finally(()=>{l(this.context.requestId)})}},x=`presentation.assistant.graph_query.unmatched`,S=`assistant_on_phrase_unmatched`,C=class e{event;static METADATA={id:`assistant_on_phrase_unmatched`,logical_component:`assistant`,description:`Runs StandardAssistantBestOptions on a prompt that no graph query matched, when the open container is not of a server, showing progress while it scores and clearing its own activity when it finishes or fails.`,arguments:[{listen:[x],valued:!0,parameter:`text`,description:`What the person wrote.`,type:`str`}]};message;constructor(e){this.event=e,this.message=e.payload}static accepts(e){return!r()}async run(){if(!e.accepts(this.event))return;if(!this.message?.text)throw Error(`The unmatched phrase carries no text.`);if(!this.message.language?.trim())throw Error(`The unmatched phrase carries no language.`);let r=crypto.randomUUID();t.publish(`presentation.assistant.activity.started`,S,{label:n(`assistant.phrase.unmatched`)}),t.publish(`presentation.assistant.thinking.started`,S,{id:r});try{await new b({requestId:r,etl:new i,parameters:{[f.TEXT_KEY]:this.message.text,[f.LANGUAGE_KEY]:this.message.language}}).execute()}finally{t.publish(`presentation.assistant.thinking.finished`,S,{id:r}),t.publish(`presentation.assistant.activity.finished`,S)}}};export{C as OnAssistantPhraseUnmatched};