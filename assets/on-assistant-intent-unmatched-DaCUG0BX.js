const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/candidates_prepared-C9JSDX3i.js","assets/intent-ports-B8rskXy8.js","assets/config-ghHSDfKu.js","assets/browser-tmivFPXG.js","assets/container-format-C_cBZXN-.js","assets/intent-matcher-BOdONhUz.js","assets/preload-helper-BZ1Pz5am.js","assets/command-B59-NGiY.js","assets/event-bus-CCxnOj4M.js","assets/i18n-BcETU5ft.js","assets/runtime-DwOx-HtW.js","assets/command-rewriter-e5fjEBV3.js","assets/rolldown-runtime-COiEfhsA.js","assets/remote-container-repository-BV6PgWR2.js","assets/person-headers-BeU13LVv.js","assets/access-token-xtx0hssz.js","assets/python-sync-CeToe3ai.js","assets/container-file-repository-DYPXg7GE.js","assets/storage-root-CUWmWiSM.js","assets/storage-Dj2142No.js","assets/candidates_scored-Bl1TAWue.js","assets/command_executed-Cg4s4OOV.js","assets/command-request-B0C48rLQ.js","assets/command_help_shown-B8K7f1qU.js","assets/command-message-BDPrjlzm.js","assets/command-line-ix-E7TQd.js","assets/command_identified-Q7lGIYYY.js","assets/commands_resolved-B2Qa3mxo.js","assets/entity-names-D2Hy1sRa.js","assets/score-decision-DmeyNiDa.js","assets/graph_query_answered-B4EhLCT3.js","assets/graph-query-reply-_W_XVvec.js","assets/graph-query-text-CRZzH0-u.js","assets/graph-query-ports-CMscjEAA.js","assets/container-repository-Cg9Ob9hD.js","assets/container-source-D7l757rc.js","assets/graph_query_clarified-D4FZx8XR.js","assets/graph_query_composed-DlrTZd3s.js","assets/graph-query-compose-9yKqJDfe.js","assets/graph_query_executed-BrtWcQUe.js","assets/graph_query_linked-C1pNXDQf.js","assets/graph_query_ontology_prepared-DvRimyaN.js","assets/graph_query_received-DENbitdI.js","assets/port-BiEooBv6.js","assets/graph_query_unmatched-6zFMLUzi.js","assets/graph_query_validated-C3YZVv0k.js","assets/intent_executed-CV3dk-xq.js","assets/intent_unmatched-rKEtsiPG.js","assets/message_received-B73N7wEv.js","assets/port-BCYNZ152.js","assets/options_candidates_prepared-DKY5Yn3E.js","assets/container-word-BFgWoe35.js","assets/phrase-ports-hBxLhqEP.js","assets/active-panel-DF1rF7UB.js","assets/entity-repository-DiX472y1.js","assets/comment-format-Dc1aUBK4.js","assets/options-ports-CKMdu3vb.js","assets/options_candidates_scored-CCo6vf3s.js","assets/options_parameters_resolved-BMQAl4XJ.js","assets/intent-parameters-BvOWw5fX.js","assets/options_received-B1X1wTiW.js","assets/port-DzLoU54J.js","assets/options_shown-PRwvDovg.js","assets/options_unmatched-DtR-thvt.js","assets/phrase_candidates_prepared-BP5BWUq9.js","assets/phrase_candidates_scored-BDt_sDl8.js","assets/phrase_executed-C7nyxZmk.js","assets/phrase_parameters_resolved-CpmRdWX_.js","assets/phrase_received-BNkU4FrH.js","assets/port-iHFeMABW.js","assets/phrase_suggestions_shown-DCL5VXT6.js","assets/phrase_unmatched-DE0vCkCd.js","assets/prompt_received-BgfTWtZa.js","assets/port-Nziu3dVI.js","assets/suggestions_shown-DG9J5VMq.js","assets/welcome_found-DQhxCBJs.js","assets/mobile-welcome-ports-J-QIkGRY.js","assets/viewport-DDiZNdMO.js","assets/welcome_received-B-tJ5z_c.js","assets/port-CBSogmz0.js","assets/welcome_shown-Csxksgsf.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{t}from"./event-bus-CCxnOj4M.js";import{s as n}from"./i18n-BcETU5ft.js";import{n as r,r as i,t as a}from"./state-transition-handler-CFF83UWi.js";import{n as o}from"./statechart-converter-BNudmnYF.js";import{t as s}from"./process-state-f_-tHYso.js";import{a as c,n as l,t as u}from"./phrase-ports-hBxLhqEP.js";import{t as d}from"./port-iHFeMABW.js";var f=`statechart:
  name: StandardAssistantPhraseResolution
  label:
    en: "Assistant Phrase Resolution"
    pt-br: "Resolução de Frase do Assistente"
  description:
    en: "Read a prompt that no catalog command matched, score it against the usage ontology, and either run the phrase it means, show the phrases it may mean, or say that nothing matched."
    pt-br: "Lê um prompt que nenhum comando do catálogo coincidiu, pontua-o contra a ontologia de uso, e ou executa a frase que ele significa, mostra as frases que ele pode significar, ou diz que nada coincidiu."

  root state:
    name: standard_assistant_phrase_resolution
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
          - target: phrase_received
            guard: handler.can_transit_to(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_RECEIVED)
            action: handler.perform_state_transition(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_RECEIVED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantPhraseResolutionProcessStatePort.UNDEFINED, to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_RECEIVED)

      - name: phrase_received
        label:
          en: "Phrase Received"
          pt-br: "Frase Recebida"
        description:
          en: "The unmatched prompt has text, and the language of the person is known."
          pt-br: "O prompt sem correspondência tem texto, e o idioma da pessoa é conhecido."
        transitions:
          - target: phrase_candidates_prepared
            guard: handler.can_transit_to(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_CANDIDATES_PREPARED)
            action: handler.perform_state_transition(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_CANDIDATES_PREPARED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantPhraseResolutionProcessStatePort.PHRASE_RECEIVED, to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_CANDIDATES_PREPARED)

      - name: phrase_candidates_prepared
        label:
          en: "Phrase Candidates Prepared"
          pt-br: "Candidatos de Frase Preparados"
        description:
          en: "The utterances and greetings of the language are loaded, with the names of the container, of the entities and of the kinds written in."
          pt-br: "As falas e as saudações do idioma estão carregadas, com os nomes do contêiner, das entidades e dos tipos escritos nelas."
        transitions:
          - target: phrase_candidates_scored
            guard: handler.can_transit_to(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_CANDIDATES_SCORED)
            action: handler.perform_state_transition(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_CANDIDATES_SCORED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantPhraseResolutionProcessStatePort.PHRASE_CANDIDATES_PREPARED, to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_CANDIDATES_SCORED)

      - name: phrase_candidates_scored
        label:
          en: "Phrase Candidates Scored"
          pt-br: "Candidatos de Frase Pontuados"
        description:
          en: "The prompt was scored against the utterances and the greetings, and either something reached the minimum or nothing did."
          pt-br: "O prompt foi pontuado contra as falas e as saudações, e ou algo alcançou o mínimo ou nada alcançou."
        transitions:
          - target: phrase_parameters_resolved
            guard: handler.can_transit_to(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_PARAMETERS_RESOLVED)
            action: handler.perform_state_transition(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_PARAMETERS_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantPhraseResolutionProcessStatePort.PHRASE_CANDIDATES_SCORED, to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_PARAMETERS_RESOLVED)
          - target: phrase_unmatched
            guard: handler.can_transit_to(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_UNMATCHED)
            action: handler.perform_state_transition(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_UNMATCHED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantPhraseResolutionProcessStatePort.PHRASE_CANDIDATES_SCORED, to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_UNMATCHED)

      - name: phrase_parameters_resolved
        label:
          en: "Phrase Parameters Resolved"
          pt-br: "Parâmetros de Frase Resolvidos"
        description:
          en: "The values the application already has were written into the command lines, and the cosine rules said whether one runs, which buttons to show, or that nothing remains."
          pt-br: "Os valores que a aplicação já tem foram escritos nas linhas de comando, e as regras do cosseno disseram se uma corre, quais botões mostrar, ou que nada restou."
        transitions:
          - target: phrase_executed
            guard: handler.can_transit_to(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_EXECUTED)
            action: handler.perform_state_transition(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_EXECUTED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantPhraseResolutionProcessStatePort.PHRASE_PARAMETERS_RESOLVED, to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_EXECUTED)
          - target: phrase_suggestions_shown
            guard: handler.can_transit_to(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_SUGGESTIONS_SHOWN)
            action: handler.perform_state_transition(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_SUGGESTIONS_SHOWN)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantPhraseResolutionProcessStatePort.PHRASE_PARAMETERS_RESOLVED, to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_SUGGESTIONS_SHOWN)
          - target: phrase_unmatched
            guard: handler.can_transit_to(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_UNMATCHED)
            action: handler.perform_state_transition(to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_UNMATCHED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantPhraseResolutionProcessStatePort.PHRASE_PARAMETERS_RESOLVED, to_state = AssistantPhraseResolutionProcessStatePort.PHRASE_UNMATCHED)

      - name: phrase_executed
        label:
          en: "Phrase Executed"
          pt-br: "Frase Executada"
        description:
          en: "Exactly one resolved phrase reached the auto-execute score with a complete line, and that line was sent as if the person had written it."
          pt-br: "Exatamente uma frase resolvida alcançou a pontuação de execução automática com uma linha completa, e essa linha foi enviada como se a pessoa a tivesse escrito."
        type: final

      - name: phrase_suggestions_shown
        label:
          en: "Phrase Suggestions Shown"
          pt-br: "Sugestões de Frase Mostradas"
        description:
          en: "The assistant answered with the greeting or with the phrases the prompt may mean, as buttons."
          pt-br: "O assistente respondeu com a saudação ou com as frases que o prompt pode significar, como botões."
        type: final

      - name: phrase_unmatched
        label:
          en: "Phrase Unmatched"
          pt-br: "Frase Sem Correspondência"
        description:
          en: "Nothing reached the minimum score, or no valid suggestion remained, so the prompt is left to whoever listens for an unmatched phrase."
          pt-br: "Nada alcançou a pontuação mínima, ou nenhuma sugestão válida restou, então o prompt fica para quem escuta uma frase sem correspondência."
        type: final
`,p=class e extends s{static UNDEFINED=new e(`__undefined__`);static PHRASE_RECEIVED=new e(`__phrase_received__`);static PHRASE_CANDIDATES_PREPARED=new e(`__phrase_candidates_prepared__`);static PHRASE_CANDIDATES_SCORED=new e(`__phrase_candidates_scored__`);static PHRASE_PARAMETERS_RESOLVED=new e(`__phrase_parameters_resolved__`);static PHRASE_SUGGESTIONS_SHOWN=new e(`__phrase_suggestions_shown__`);static PHRASE_EXECUTED=new e(`__phrase_executed__`);static PHRASE_UNMATCHED=new e(`__phrase_unmatched__`);static getState(t){return s.named([e.UNDEFINED,e.PHRASE_RECEIVED,e.PHRASE_CANDIDATES_PREPARED,e.PHRASE_CANDIDATES_SCORED,e.PHRASE_PARAMETERS_RESOLVED,e.PHRASE_SUGGESTIONS_SHOWN,e.PHRASE_EXECUTED,e.PHRASE_UNMATCHED],t)}},m=Object.assign({"../../capability/transformation/candidates_prepared.ts":()=>e(()=>import(`./candidates_prepared-C9JSDX3i.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])),"../../capability/transformation/candidates_scored.ts":()=>e(()=>import(`./candidates_scored-Bl1TAWue.js`),__vite__mapDeps([20,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])),"../../capability/transformation/command_executed.ts":()=>e(()=>import(`./command_executed-Cg4s4OOV.js`),__vite__mapDeps([21,22,8])),"../../capability/transformation/command_finished_successfully.ts":()=>e(()=>import(`./command_finished_successfully-DJpm5ghY.js`),[]),"../../capability/transformation/command_help_shown.ts":()=>e(()=>import(`./command_help_shown-B8K7f1qU.js`),__vite__mapDeps([23,22,8,24,11,12,2,3,13,14,9,15,16,17,25])),"../../capability/transformation/command_identified.ts":()=>e(()=>import(`./command_identified-Q7lGIYYY.js`),__vite__mapDeps([26,25,24,11,12,2,3,13,8,14,9,15,16,17])),"../../capability/transformation/commands_resolved.ts":()=>e(()=>import(`./commands_resolved-B2Qa3mxo.js`),__vite__mapDeps([27,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,28,22,29])),"../../capability/transformation/graph_query_answered.ts":()=>e(()=>import(`./graph_query_answered-B4EhLCT3.js`),__vite__mapDeps([30,8,9,2,3,31,32,33,34,10,5,6,7,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_clarified.ts":()=>e(()=>import(`./graph_query_clarified-D4FZx8XR.js`),__vite__mapDeps([36,8,32,31,9,2,3])),"../../capability/transformation/graph_query_composed.ts":()=>e(()=>import(`./graph_query_composed-DlrTZd3s.js`),__vite__mapDeps([37,38,32])),"../../capability/transformation/graph_query_executed.ts":()=>e(()=>import(`./graph_query_executed-BrtWcQUe.js`),__vite__mapDeps([39,33,2,3,34,8,10,5,6,7,9,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_linked.ts":()=>e(()=>import(`./graph_query_linked-C1pNXDQf.js`),__vite__mapDeps([40,32,33,2,3,34,8,10,5,6,7,9,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_ontology_prepared.ts":()=>e(()=>import(`./graph_query_ontology_prepared-DvRimyaN.js`),__vite__mapDeps([41,33,2,3,34,8,10,5,6,7,9,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_received.ts":()=>e(()=>import(`./graph_query_received-DENbitdI.js`),__vite__mapDeps([42,43])),"../../capability/transformation/graph_query_unmatched.ts":()=>e(()=>import(`./graph_query_unmatched-6zFMLUzi.js`),__vite__mapDeps([44,8])),"../../capability/transformation/graph_query_validated.ts":()=>e(()=>import(`./graph_query_validated-C3YZVv0k.js`),__vite__mapDeps([45,38,32])),"../../capability/transformation/intent_executed.ts":()=>e(()=>import(`./intent_executed-CV3dk-xq.js`),__vite__mapDeps([46,8])),"../../capability/transformation/intent_unmatched.ts":()=>e(()=>import(`./intent_unmatched-rKEtsiPG.js`),__vite__mapDeps([47,8])),"../../capability/transformation/message_received.ts":()=>e(()=>import(`./message_received-B73N7wEv.js`),__vite__mapDeps([48,49])),"../../capability/transformation/options_candidates_prepared.ts":()=>e(()=>import(`./options_candidates_prepared-DKY5Yn3E.js`),__vite__mapDeps([50,51,9,8,2,3,52,6,34,53,16,54,22,11,12,13,14,15,17,7,10,25,28,55,56,1,4,5,18,19])),"../../capability/transformation/options_candidates_scored.ts":()=>e(()=>import(`./options_candidates_scored-CCo6vf3s.js`),__vite__mapDeps([57,28,22,8,56,2,3,1,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,52,34,53,54,25,55])),"../../capability/transformation/options_parameters_resolved.ts":()=>e(()=>import(`./options_parameters_resolved-BMQAl4XJ.js`),__vite__mapDeps([58,28,22,8,56,2,3,1,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,52,34,53,54,25,55,59])),"../../capability/transformation/options_received.ts":()=>e(()=>import(`./options_received-B1X1wTiW.js`),__vite__mapDeps([60,61])),"../../capability/transformation/options_shown.ts":()=>e(()=>import(`./options_shown-PRwvDovg.js`),__vite__mapDeps([62,8,9,2,3])),"../../capability/transformation/options_unmatched.ts":()=>e(()=>import(`./options_unmatched-DtR-thvt.js`),__vite__mapDeps([63,8])),"../../capability/transformation/phrase_candidates_prepared.ts":()=>e(()=>import(`./phrase_candidates_prepared-BP5BWUq9.js`),__vite__mapDeps([64,51,9,8,2,3,52,6,34,53,16,54,22,11,12,13,14,15,17,7,10,25,28,55])),"../../capability/transformation/phrase_candidates_scored.ts":()=>e(()=>import(`./phrase_candidates_scored-BDt_sDl8.js`),__vite__mapDeps([65,28,22,8,52,6,9,2,3,34,53,16,54,11,12,13,14,15,17,7,10,25,55])),"../../capability/transformation/phrase_executed.ts":()=>e(()=>import(`./phrase_executed-C7nyxZmk.js`),__vite__mapDeps([66,8])),"../../capability/transformation/phrase_parameters_resolved.ts":()=>e(()=>import(`./phrase_parameters_resolved-CpmRdWX_.js`),__vite__mapDeps([67,29,52,6,9,8,2,3,34,53,16,54,22,11,12,13,14,15,17,7,10,25,28,55,59])),"../../capability/transformation/phrase_received.ts":()=>e(()=>import(`./phrase_received-BNkU4FrH.js`),__vite__mapDeps([68,69])),"../../capability/transformation/phrase_suggestions_shown.ts":()=>e(()=>import(`./phrase_suggestions_shown-DCL5VXT6.js`),__vite__mapDeps([70,8,9,2,3])),"../../capability/transformation/phrase_unmatched.ts":()=>e(()=>import(`./phrase_unmatched-DE0vCkCd.js`),__vite__mapDeps([71,8])),"../../capability/transformation/prompt_received.ts":()=>e(()=>import(`./prompt_received-BgfTWtZa.js`),__vite__mapDeps([72,73])),"../../capability/transformation/suggestions_shown.ts":()=>e(()=>import(`./suggestions_shown-DG9J5VMq.js`),__vite__mapDeps([74,8,9,2,3])),"../../capability/transformation/welcome_found.ts":()=>e(()=>import(`./welcome_found-DQhxCBJs.js`),__vite__mapDeps([75,76,8,9,2,3,77,7,10,11,12,13,14,15,16,17])),"../../capability/transformation/welcome_received.ts":()=>e(()=>import(`./welcome_received-B-tJ5z_c.js`),__vite__mapDeps([78,79])),"../../capability/transformation/welcome_shown.ts":()=>e(()=>import(`./welcome_shown-Csxksgsf.js`),__vite__mapDeps([80,8,9,2,3,34]))}),h=e=>e.etl.read(y.NAME,e.requestId,p.PHRASE_RECEIVED.name)?.result,g=e=>e.etl.read(y.NAME,e.requestId,p.PHRASE_CANDIDATES_SCORED.name)?.result,_=e=>e.etl.read(y.NAME,e.requestId,p.PHRASE_PARAMETERS_RESOLVED.name)?.result,v=class extends i{},y=class e extends a{static NAME=`assistant_phrase_resolution`;static CAPABILITY_ID_PREFIX=`org.ontobdc.assistant.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`AssistantPhraseResolutionProcessStatePort`;canTransitTo(e){if(this.currentState===p.PHRASE_CANDIDATES_SCORED){let t=g(this.context);if(!t)throw Error(`The phrase candidates were scored without leaving a result.`);if(e===p.PHRASE_PARAMETERS_RESOLVED)return t.matched&&this.currentState!==e;if(e===p.PHRASE_UNMATCHED)return!t.matched&&this.currentState!==e}if(this.currentState===p.PHRASE_PARAMETERS_RESOLVED){let t=_(this.context);if(!t)throw Error(`The phrase parameters were resolved without leaving a result.`);if(e===p.PHRASE_EXECUTED)return t.execute!==null&&this.currentState!==e;if(e===p.PHRASE_SUGGESTIONS_SHOWN)return t.execute===null&&t.suggestions.length>0&&this.currentState!==e;if(e===p.PHRASE_UNMATCHED)return t.execute===null&&t.suggestions.length===0&&this.currentState!==e}return super.canTransitTo(e)}constructor(t){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:o(f),states:p,capabilities:m,evaluator:v},t.parameters,t.requestId,t.etl),u(t.requestId,t.ports??l())}execute(){if(!this.context.requestId.trim())throw Error(`The phrase resolution of the assistant has no requestId.`);return this.run(()=>{let e=h(this.context);if(!e)throw Error(`The phrase resolution of the assistant ended without the prompt.`);if(this.currentState===p.PHRASE_EXECUTED){let t=_(this.context);if(!t?.execute)throw Error(`The phrase resolution of the assistant ended without the command to run.`);return{...e,matched:!0,greeting:t.greeting,executed:!0,suggestions:[]}}if(this.currentState===p.PHRASE_SUGGESTIONS_SHOWN){let t=_(this.context);if(!t)throw Error(`The phrase resolution of the assistant ended without the suggestions.`);return{...e,matched:!0,greeting:t.greeting,executed:!1,suggestions:t.suggestions}}if(this.currentState===p.PHRASE_UNMATCHED)return{...e,matched:!1,greeting:!1,executed:!1,suggestions:[]};throw Error(`The phrase resolution of the assistant ended without a final state.`)}).finally(()=>{c(this.context.requestId)})}},b=`presentation.assistant.intent.unmatched`,x=`assistant_on_intent_unmatched`,S=class{static METADATA={id:`assistant_on_intent_unmatched`,logical_component:`assistant`,description:`Runs StandardAssistantPhraseResolution on a prompt that no catalog command matched, showing progress while it scores and clearing its own activity when it finishes or fails.`,arguments:[{listen:[b],valued:!0,parameter:`text`,description:`What the person wrote.`,type:`str`}]};message;constructor(e){this.message=e.payload}async run(){if(!this.message?.text)throw Error(`The unmatched intent carries no text.`);if(!this.message.language?.trim())throw Error(`The unmatched intent carries no language.`);let e=crypto.randomUUID();t.publish(`presentation.assistant.activity.started`,x,{label:n(`assistant.intent.unmatched`)}),t.publish(`presentation.assistant.thinking.started`,x,{id:e});try{await new y({requestId:e,etl:new r,parameters:{[d.TEXT_KEY]:this.message.text,[d.LANGUAGE_KEY]:this.message.language}}).execute()}finally{t.publish(`presentation.assistant.thinking.finished`,x,{id:e}),t.publish(`presentation.assistant.activity.finished`,x)}}};export{S as OnAssistantIntentUnmatched};