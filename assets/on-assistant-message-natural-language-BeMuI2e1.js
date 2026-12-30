const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/candidates_prepared-chYB9QGC.js","assets/intent-ports-CMrtp8EB.js","assets/config-rWBe7Nji.js","assets/browser-tmivFPXG.js","assets/container-format-C_cBZXN-.js","assets/intent-matcher-BOdONhUz.js","assets/preload-helper-BZ1Pz5am.js","assets/command-Bz3b27XQ.js","assets/event-bus-CCxnOj4M.js","assets/i18n-DPUiq4k3.js","assets/runtime-IE7iFEBE.js","assets/command-rewriter-oVU7Ssjq.js","assets/rolldown-runtime-COiEfhsA.js","assets/remote-container-repository-ir6lvoKn.js","assets/person-headers-9lpbfBBF.js","assets/access-token-xtx0hssz.js","assets/python-sync-CeToe3ai.js","assets/container-file-repository-Dq6UU3Iv.js","assets/storage-root-DHZaXzsz.js","assets/storage-Dj2142No.js","assets/candidates_scored-B-GSvPum.js","assets/command_executed-Cg4s4OOV.js","assets/command-request-B0C48rLQ.js","assets/command_help_shown-CMSas-HC.js","assets/command-message-Lv9P0ROL.js","assets/command-line-ix-E7TQd.js","assets/command_identified-BQXQojBo.js","assets/commands_resolved-CcqpQCyi.js","assets/entity-names-D2Hy1sRa.js","assets/score-decision-DmeyNiDa.js","assets/graph_query_answered-DscoQCmf.js","assets/graph-query-reply-EdXU6ev_.js","assets/graph-query-text-CRZzH0-u.js","assets/graph-query-ports-QmmtCuc2.js","assets/container-repository-Cg9Ob9hD.js","assets/container-source-jHp0Bzta.js","assets/graph_query_clarified-D77QuE3i.js","assets/graph_query_composed-DlrTZd3s.js","assets/graph-query-compose-9yKqJDfe.js","assets/graph_query_executed-RHdx4OHC.js","assets/graph_query_linked-4ODh0Tju.js","assets/graph_query_ontology_prepared-Dybzuuxr.js","assets/graph_query_received-DENbitdI.js","assets/port-BiEooBv6.js","assets/graph_query_unmatched-6zFMLUzi.js","assets/graph_query_validated-C3YZVv0k.js","assets/intent_executed-CV3dk-xq.js","assets/intent_unmatched-rKEtsiPG.js","assets/message_received-B73N7wEv.js","assets/port-BCYNZ152.js","assets/options_candidates_prepared-DqCff2pi.js","assets/container-word-DE_x_7Hr.js","assets/phrase-ports-BBT1PHZh.js","assets/active-panel-DF1rF7UB.js","assets/entity-repository-DiX472y1.js","assets/comment-format-Dc1aUBK4.js","assets/options-ports-CKRrQ95X.js","assets/options_candidates_scored-C9pzA0Pg.js","assets/options_parameters_resolved-KOL6R99E.js","assets/intent-parameters-BvOWw5fX.js","assets/options_received-B1X1wTiW.js","assets/port-DzLoU54J.js","assets/options_shown-DD86Y-sk.js","assets/options_unmatched-DtR-thvt.js","assets/phrase_candidates_prepared-BcpYWcHa.js","assets/phrase_candidates_scored-D9bqJzGe.js","assets/phrase_executed-C7nyxZmk.js","assets/phrase_parameters_resolved-DPMdfFLR.js","assets/phrase_received-BNkU4FrH.js","assets/port-iHFeMABW.js","assets/phrase_suggestions_shown-z4fRVqiS.js","assets/phrase_unmatched-DE0vCkCd.js","assets/prompt_received-BgfTWtZa.js","assets/port-Nziu3dVI.js","assets/suggestions_shown-C1Q92Mcx.js","assets/welcome_found-C6r1Gnsp.js","assets/mobile-welcome-ports-1zXNxETj.js","assets/viewport-DDiZNdMO.js","assets/welcome_received-B-tJ5z_c.js","assets/port-CBSogmz0.js","assets/welcome_shown-CYmog7jz.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{t}from"./event-bus-CCxnOj4M.js";import{s as n}from"./i18n-DPUiq4k3.js";import{n as r,r as i,t as a}from"./state-transition-handler-CFF83UWi.js";import{n as o}from"./statechart-converter-BNudmnYF.js";import{t as s}from"./process-state-f_-tHYso.js";import{a as c,n as l,t as u}from"./intent-ports-CMrtp8EB.js";import{t as d}from"./port-Nziu3dVI.js";var f=`statechart:
  name: StandardAssistantIntentResolution
  label:
    en: "Assistant Intent Resolution"
    pt-br: "Resolução de Intenção do Assistente"
  description:
    en: "Read a natural language prompt of the person, score it against the descriptions of the CLI command catalog, and either run the command it means, show the commands it may mean, or say that nothing matched."
    pt-br: "Lê um prompt em linguagem natural da pessoa, pontua-o contra as descrições do catálogo de comandos da CLI, e ou executa o comando que ele significa, mostra os comandos que ele pode significar, ou diz que nada coincidiu."

  root state:
    name: standard_assistant_intent_resolution
    initial: undefined

    states:
      - name: undefined
        label:
          en: "Undefined"
          pt-br: "Indefinido"
        description:
          en: "Initial state before the prompt is received."
          pt-br: "Estado inicial antes de o prompt ser recebido."
        transitions:
          - target: prompt_received
            guard: handler.can_transit_to(to_state = AssistantIntentResolutionProcessStatePort.PROMPT_RECEIVED)
            action: handler.perform_state_transition(to_state = AssistantIntentResolutionProcessStatePort.PROMPT_RECEIVED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantIntentResolutionProcessStatePort.UNDEFINED, to_state = AssistantIntentResolutionProcessStatePort.PROMPT_RECEIVED)

      - name: prompt_received
        label:
          en: "Prompt Received"
          pt-br: "Prompt Recebido"
        description:
          en: "The prompt has text, and the language of the person is known."
          pt-br: "O prompt tem texto, e o idioma da pessoa é conhecido."
        transitions:
          - target: candidates_prepared
            guard: handler.can_transit_to(to_state = AssistantIntentResolutionProcessStatePort.CANDIDATES_PREPARED)
            action: handler.perform_state_transition(to_state = AssistantIntentResolutionProcessStatePort.CANDIDATES_PREPARED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantIntentResolutionProcessStatePort.PROMPT_RECEIVED, to_state = AssistantIntentResolutionProcessStatePort.CANDIDATES_PREPARED)

      - name: candidates_prepared
        label:
          en: "Candidates Prepared"
          pt-br: "Candidatos Preparados"
        description:
          en: "The commands of the CLI catalog are loaded, each with the description the prompt is scored against."
          pt-br: "Os comandos do catálogo da CLI estão carregados, cada um com a descrição contra a qual o prompt é pontuado."
        transitions:
          - target: candidates_scored
            guard: handler.can_transit_to(to_state = AssistantIntentResolutionProcessStatePort.CANDIDATES_SCORED)
            action: handler.perform_state_transition(to_state = AssistantIntentResolutionProcessStatePort.CANDIDATES_SCORED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantIntentResolutionProcessStatePort.CANDIDATES_PREPARED, to_state = AssistantIntentResolutionProcessStatePort.CANDIDATES_SCORED)

      - name: candidates_scored
        label:
          en: "Candidates Scored"
          pt-br: "Candidatos Pontuados"
        description:
          en: "The prompt was scored against the catalog descriptions, and either a command reached the minimum or none did."
          pt-br: "O prompt foi pontuado contra as descrições do catálogo, e ou um comando alcançou o mínimo ou nenhum alcançou."
        transitions:
          - target: commands_resolved
            guard: handler.can_transit_to(to_state = AssistantIntentResolutionProcessStatePort.COMMANDS_RESOLVED)
            action: handler.perform_state_transition(to_state = AssistantIntentResolutionProcessStatePort.COMMANDS_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantIntentResolutionProcessStatePort.CANDIDATES_SCORED, to_state = AssistantIntentResolutionProcessStatePort.COMMANDS_RESOLVED)
          - target: intent_unmatched
            guard: handler.can_transit_to(to_state = AssistantIntentResolutionProcessStatePort.INTENT_UNMATCHED)
            action: handler.perform_state_transition(to_state = AssistantIntentResolutionProcessStatePort.INTENT_UNMATCHED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantIntentResolutionProcessStatePort.CANDIDATES_SCORED, to_state = AssistantIntentResolutionProcessStatePort.INTENT_UNMATCHED)

      - name: commands_resolved
        label:
          en: "Commands Resolved"
          pt-br: "Comandos Resolvidos"
        description:
          en: "The scored commands were turned into lines, and the cosine rules said whether one runs, which buttons to show, or that nothing remains."
          pt-br: "Os comandos pontuados foram transformados em linhas, e as regras do cosseno disseram se um corre, quais botões mostrar, ou que nada restou."
        transitions:
          - target: intent_executed
            guard: handler.can_transit_to(to_state = AssistantIntentResolutionProcessStatePort.INTENT_EXECUTED)
            action: handler.perform_state_transition(to_state = AssistantIntentResolutionProcessStatePort.INTENT_EXECUTED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantIntentResolutionProcessStatePort.COMMANDS_RESOLVED, to_state = AssistantIntentResolutionProcessStatePort.INTENT_EXECUTED)
          - target: suggestions_shown
            guard: handler.can_transit_to(to_state = AssistantIntentResolutionProcessStatePort.SUGGESTIONS_SHOWN)
            action: handler.perform_state_transition(to_state = AssistantIntentResolutionProcessStatePort.SUGGESTIONS_SHOWN)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantIntentResolutionProcessStatePort.COMMANDS_RESOLVED, to_state = AssistantIntentResolutionProcessStatePort.SUGGESTIONS_SHOWN)
          - target: intent_unmatched
            guard: handler.can_transit_to(to_state = AssistantIntentResolutionProcessStatePort.INTENT_UNMATCHED)
            action: handler.perform_state_transition(to_state = AssistantIntentResolutionProcessStatePort.INTENT_UNMATCHED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantIntentResolutionProcessStatePort.COMMANDS_RESOLVED, to_state = AssistantIntentResolutionProcessStatePort.INTENT_UNMATCHED)

      - name: intent_executed
        label:
          en: "Intent Executed"
          pt-br: "Intenção Executada"
        description:
          en: "Exactly one command reached the auto-execute score with a complete line, and that line was sent as if the person had written it."
          pt-br: "Exatamente um comando alcançou a pontuação de execução automática com uma linha completa, e essa linha foi enviada como se a pessoa a tivesse escrito."
        type: final

      - name: suggestions_shown
        label:
          en: "Suggestions Shown"
          pt-br: "Sugestões Mostradas"
        description:
          en: "The assistant answered with the catalog commands the prompt may mean, as buttons."
          pt-br: "O assistente respondeu com os comandos do catálogo que o prompt pode significar, como botões."
        type: final

      - name: intent_unmatched
        label:
          en: "Intent Unmatched"
          pt-br: "Intenção Sem Correspondência"
        description:
          en: "No catalog command reached the minimum score, or no valid suggestion remained, so the prompt is left to whoever listens for an unmatched intent."
          pt-br: "Nenhum comando do catálogo alcançou a pontuação mínima, ou nenhuma sugestão válida restou, então o prompt fica para quem escuta uma intenção sem correspondência."
        type: final
`,p=class e extends s{static UNDEFINED=new e(`__undefined__`);static PROMPT_RECEIVED=new e(`__prompt_received__`);static CANDIDATES_PREPARED=new e(`__candidates_prepared__`);static CANDIDATES_SCORED=new e(`__candidates_scored__`);static COMMANDS_RESOLVED=new e(`__commands_resolved__`);static SUGGESTIONS_SHOWN=new e(`__suggestions_shown__`);static INTENT_EXECUTED=new e(`__intent_executed__`);static INTENT_UNMATCHED=new e(`__intent_unmatched__`);static getState(t){return s.named([e.UNDEFINED,e.PROMPT_RECEIVED,e.CANDIDATES_PREPARED,e.CANDIDATES_SCORED,e.COMMANDS_RESOLVED,e.SUGGESTIONS_SHOWN,e.INTENT_EXECUTED,e.INTENT_UNMATCHED],t)}},m=Object.assign({"../../capability/transformation/candidates_prepared.ts":()=>e(()=>import(`./candidates_prepared-chYB9QGC.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])),"../../capability/transformation/candidates_scored.ts":()=>e(()=>import(`./candidates_scored-B-GSvPum.js`),__vite__mapDeps([20,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])),"../../capability/transformation/command_executed.ts":()=>e(()=>import(`./command_executed-Cg4s4OOV.js`),__vite__mapDeps([21,22,8])),"../../capability/transformation/command_finished_successfully.ts":()=>e(()=>import(`./command_finished_successfully-DJpm5ghY.js`),[]),"../../capability/transformation/command_help_shown.ts":()=>e(()=>import(`./command_help_shown-CMSas-HC.js`),__vite__mapDeps([23,22,8,24,11,12,2,3,13,14,9,15,16,17,25])),"../../capability/transformation/command_identified.ts":()=>e(()=>import(`./command_identified-BQXQojBo.js`),__vite__mapDeps([26,25,24,11,12,2,3,13,8,14,9,15,16,17])),"../../capability/transformation/commands_resolved.ts":()=>e(()=>import(`./commands_resolved-CcqpQCyi.js`),__vite__mapDeps([27,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,28,22,29])),"../../capability/transformation/graph_query_answered.ts":()=>e(()=>import(`./graph_query_answered-DscoQCmf.js`),__vite__mapDeps([30,8,9,2,3,31,32,33,34,10,5,6,7,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_clarified.ts":()=>e(()=>import(`./graph_query_clarified-D77QuE3i.js`),__vite__mapDeps([36,8,32,31,9,2,3])),"../../capability/transformation/graph_query_composed.ts":()=>e(()=>import(`./graph_query_composed-DlrTZd3s.js`),__vite__mapDeps([37,38,32])),"../../capability/transformation/graph_query_executed.ts":()=>e(()=>import(`./graph_query_executed-RHdx4OHC.js`),__vite__mapDeps([39,33,2,3,34,8,10,5,6,7,9,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_linked.ts":()=>e(()=>import(`./graph_query_linked-4ODh0Tju.js`),__vite__mapDeps([40,32,33,2,3,34,8,10,5,6,7,9,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_ontology_prepared.ts":()=>e(()=>import(`./graph_query_ontology_prepared-Dybzuuxr.js`),__vite__mapDeps([41,33,2,3,34,8,10,5,6,7,9,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_received.ts":()=>e(()=>import(`./graph_query_received-DENbitdI.js`),__vite__mapDeps([42,43])),"../../capability/transformation/graph_query_unmatched.ts":()=>e(()=>import(`./graph_query_unmatched-6zFMLUzi.js`),__vite__mapDeps([44,8])),"../../capability/transformation/graph_query_validated.ts":()=>e(()=>import(`./graph_query_validated-C3YZVv0k.js`),__vite__mapDeps([45,38,32])),"../../capability/transformation/intent_executed.ts":()=>e(()=>import(`./intent_executed-CV3dk-xq.js`),__vite__mapDeps([46,8])),"../../capability/transformation/intent_unmatched.ts":()=>e(()=>import(`./intent_unmatched-rKEtsiPG.js`),__vite__mapDeps([47,8])),"../../capability/transformation/message_received.ts":()=>e(()=>import(`./message_received-B73N7wEv.js`),__vite__mapDeps([48,49])),"../../capability/transformation/options_candidates_prepared.ts":()=>e(()=>import(`./options_candidates_prepared-DqCff2pi.js`),__vite__mapDeps([50,51,9,8,2,3,52,6,34,53,16,54,22,11,12,13,14,15,17,7,10,25,28,55,56,1,4,5,18,19])),"../../capability/transformation/options_candidates_scored.ts":()=>e(()=>import(`./options_candidates_scored-C9pzA0Pg.js`),__vite__mapDeps([57,28,22,8,56,2,3,1,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,52,34,53,54,25,55])),"../../capability/transformation/options_parameters_resolved.ts":()=>e(()=>import(`./options_parameters_resolved-KOL6R99E.js`),__vite__mapDeps([58,28,22,8,56,2,3,1,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,52,34,53,54,25,55,59])),"../../capability/transformation/options_received.ts":()=>e(()=>import(`./options_received-B1X1wTiW.js`),__vite__mapDeps([60,61])),"../../capability/transformation/options_shown.ts":()=>e(()=>import(`./options_shown-DD86Y-sk.js`),__vite__mapDeps([62,8,9,2,3])),"../../capability/transformation/options_unmatched.ts":()=>e(()=>import(`./options_unmatched-DtR-thvt.js`),__vite__mapDeps([63,8])),"../../capability/transformation/phrase_candidates_prepared.ts":()=>e(()=>import(`./phrase_candidates_prepared-BcpYWcHa.js`),__vite__mapDeps([64,51,9,8,2,3,52,6,34,53,16,54,22,11,12,13,14,15,17,7,10,25,28,55])),"../../capability/transformation/phrase_candidates_scored.ts":()=>e(()=>import(`./phrase_candidates_scored-D9bqJzGe.js`),__vite__mapDeps([65,28,22,8,52,6,9,2,3,34,53,16,54,11,12,13,14,15,17,7,10,25,55])),"../../capability/transformation/phrase_executed.ts":()=>e(()=>import(`./phrase_executed-C7nyxZmk.js`),__vite__mapDeps([66,8])),"../../capability/transformation/phrase_parameters_resolved.ts":()=>e(()=>import(`./phrase_parameters_resolved-DPMdfFLR.js`),__vite__mapDeps([67,29,52,6,9,8,2,3,34,53,16,54,22,11,12,13,14,15,17,7,10,25,28,55,59])),"../../capability/transformation/phrase_received.ts":()=>e(()=>import(`./phrase_received-BNkU4FrH.js`),__vite__mapDeps([68,69])),"../../capability/transformation/phrase_suggestions_shown.ts":()=>e(()=>import(`./phrase_suggestions_shown-z4fRVqiS.js`),__vite__mapDeps([70,8,9,2,3])),"../../capability/transformation/phrase_unmatched.ts":()=>e(()=>import(`./phrase_unmatched-DE0vCkCd.js`),__vite__mapDeps([71,8])),"../../capability/transformation/prompt_received.ts":()=>e(()=>import(`./prompt_received-BgfTWtZa.js`),__vite__mapDeps([72,73])),"../../capability/transformation/suggestions_shown.ts":()=>e(()=>import(`./suggestions_shown-C1Q92Mcx.js`),__vite__mapDeps([74,8,9,2,3])),"../../capability/transformation/welcome_found.ts":()=>e(()=>import(`./welcome_found-C6r1Gnsp.js`),__vite__mapDeps([75,76,8,9,2,3,77,7,10,11,12,13,14,15,16,17])),"../../capability/transformation/welcome_received.ts":()=>e(()=>import(`./welcome_received-B-tJ5z_c.js`),__vite__mapDeps([78,79])),"../../capability/transformation/welcome_shown.ts":()=>e(()=>import(`./welcome_shown-CYmog7jz.js`),__vite__mapDeps([80,8,9,2,3,34]))}),h=e=>e.etl.read(y.NAME,e.requestId,p.PROMPT_RECEIVED.name)?.result,g=e=>e.etl.read(y.NAME,e.requestId,p.CANDIDATES_SCORED.name)?.result,_=e=>e.etl.read(y.NAME,e.requestId,p.COMMANDS_RESOLVED.name)?.result,v=class extends i{},y=class e extends a{static NAME=`assistant_intent_resolution`;static CAPABILITY_ID_PREFIX=`org.ontobdc.assistant.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`AssistantIntentResolutionProcessStatePort`;canTransitTo(e){if(this.currentState===p.CANDIDATES_SCORED){let t=g(this.context);if(!t)throw Error(`The candidates were scored without leaving a result.`);if(e===p.COMMANDS_RESOLVED)return t.matched&&this.currentState!==e;if(e===p.INTENT_UNMATCHED)return!t.matched&&this.currentState!==e}if(this.currentState===p.COMMANDS_RESOLVED){let t=_(this.context);if(!t)throw Error(`The commands were resolved without leaving a result.`);if(e===p.INTENT_EXECUTED)return t.execute!==null&&this.currentState!==e;if(e===p.SUGGESTIONS_SHOWN)return t.execute===null&&t.suggestions.length>0&&this.currentState!==e;if(e===p.INTENT_UNMATCHED)return t.execute===null&&t.suggestions.length===0&&this.currentState!==e}return super.canTransitTo(e)}constructor(t){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:o(f),states:p,capabilities:m,evaluator:v},t.parameters,t.requestId,t.etl),u(t.requestId,t.ports??l())}execute(){if(!this.context.requestId.trim())throw Error(`The intent resolution of the assistant has no requestId.`);return this.run(()=>{let e=h(this.context);if(!e)throw Error(`The intent resolution of the assistant ended without the prompt.`);if(this.currentState===p.INTENT_EXECUTED){if(!_(this.context)?.execute)throw Error(`The intent resolution of the assistant ended without the command to run.`);return{...e,matched:!0,executed:!0,suggestions:[]}}if(this.currentState===p.SUGGESTIONS_SHOWN){let t=_(this.context);if(!t)throw Error(`The intent resolution of the assistant ended without the suggestions.`);return{...e,matched:!0,executed:!1,suggestions:t.suggestions}}if(this.currentState===p.INTENT_UNMATCHED)return{...e,matched:!1,executed:!1,suggestions:[]};throw Error(`The intent resolution of the assistant ended without a final state.`)}).finally(()=>{c(this.context.requestId)})}},b=`presentation.assistant.message.natural_language`,x=`assistant_on_message_natural_language`,S=class{static METADATA={id:`assistant_on_message_natural_language`,logical_component:`assistant`,description:`Runs StandardAssistantIntentResolution on a natural language prompt, scoring it against the CLI command catalog, showing progress while it scores and clearing it when it finishes or fails.`,arguments:[{listen:[b],valued:!0,parameter:`text`,description:`What the person wrote.`,type:`str`}]};message;constructor(e){this.message=e.payload}async run(){if(!this.message?.text)throw Error(`The natural language message carries no text.`);if(!this.message.language?.trim())throw Error(`The natural language message carries no language.`);let e=crypto.randomUUID();t.publish(`presentation.assistant.activity.started`,x,{label:n(`assistant.naturalLanguage`)}),t.publish(`presentation.assistant.thinking.started`,x,{id:e});try{await new y({requestId:e,etl:new r,parameters:{[d.TEXT_KEY]:this.message.text,[d.LANGUAGE_KEY]:this.message.language}}).execute()}finally{t.publish(`presentation.assistant.thinking.finished`,x,{id:e}),t.publish(`presentation.assistant.activity.finished`,x)}}};export{S as OnAssistantMessageNaturalLanguage};