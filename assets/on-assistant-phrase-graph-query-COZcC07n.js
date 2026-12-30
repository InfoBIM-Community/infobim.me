const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/candidates_prepared-chYB9QGC.js","assets/intent-ports-CMrtp8EB.js","assets/config-rWBe7Nji.js","assets/browser-tmivFPXG.js","assets/container-format-C_cBZXN-.js","assets/intent-matcher-BOdONhUz.js","assets/preload-helper-BZ1Pz5am.js","assets/command-Bz3b27XQ.js","assets/event-bus-CCxnOj4M.js","assets/i18n-DPUiq4k3.js","assets/runtime-IE7iFEBE.js","assets/command-rewriter-oVU7Ssjq.js","assets/rolldown-runtime-COiEfhsA.js","assets/remote-container-repository-ir6lvoKn.js","assets/person-headers-9lpbfBBF.js","assets/access-token-xtx0hssz.js","assets/python-sync-CeToe3ai.js","assets/container-file-repository-Dq6UU3Iv.js","assets/storage-root-DHZaXzsz.js","assets/storage-Dj2142No.js","assets/candidates_scored-B-GSvPum.js","assets/command_executed-Cg4s4OOV.js","assets/command-request-B0C48rLQ.js","assets/command_help_shown-CMSas-HC.js","assets/command-message-Lv9P0ROL.js","assets/command-line-ix-E7TQd.js","assets/command_identified-BQXQojBo.js","assets/commands_resolved-CcqpQCyi.js","assets/entity-names-D2Hy1sRa.js","assets/score-decision-DmeyNiDa.js","assets/graph_query_answered-DscoQCmf.js","assets/graph-query-reply-EdXU6ev_.js","assets/graph-query-text-CRZzH0-u.js","assets/graph-query-ports-QmmtCuc2.js","assets/container-repository-Cg9Ob9hD.js","assets/container-source-jHp0Bzta.js","assets/graph_query_clarified-D77QuE3i.js","assets/graph_query_composed-DlrTZd3s.js","assets/graph-query-compose-9yKqJDfe.js","assets/graph_query_executed-RHdx4OHC.js","assets/graph_query_linked-4ODh0Tju.js","assets/graph_query_ontology_prepared-Dybzuuxr.js","assets/graph_query_received-DENbitdI.js","assets/port-BiEooBv6.js","assets/graph_query_unmatched-6zFMLUzi.js","assets/graph_query_validated-C3YZVv0k.js","assets/intent_executed-CV3dk-xq.js","assets/intent_unmatched-rKEtsiPG.js","assets/message_received-B73N7wEv.js","assets/port-BCYNZ152.js","assets/options_candidates_prepared-DqCff2pi.js","assets/container-word-DE_x_7Hr.js","assets/phrase-ports-BBT1PHZh.js","assets/active-panel-DF1rF7UB.js","assets/entity-repository-DiX472y1.js","assets/comment-format-Dc1aUBK4.js","assets/options-ports-CKRrQ95X.js","assets/options_candidates_scored-C9pzA0Pg.js","assets/options_parameters_resolved-KOL6R99E.js","assets/intent-parameters-BvOWw5fX.js","assets/options_received-B1X1wTiW.js","assets/port-DzLoU54J.js","assets/options_shown-DD86Y-sk.js","assets/options_unmatched-DtR-thvt.js","assets/phrase_candidates_prepared-BcpYWcHa.js","assets/phrase_candidates_scored-D9bqJzGe.js","assets/phrase_executed-C7nyxZmk.js","assets/phrase_parameters_resolved-DPMdfFLR.js","assets/phrase_received-BNkU4FrH.js","assets/port-iHFeMABW.js","assets/phrase_suggestions_shown-z4fRVqiS.js","assets/phrase_unmatched-DE0vCkCd.js","assets/prompt_received-BgfTWtZa.js","assets/port-Nziu3dVI.js","assets/suggestions_shown-C1Q92Mcx.js","assets/welcome_found-C6r1Gnsp.js","assets/mobile-welcome-ports-1zXNxETj.js","assets/viewport-DDiZNdMO.js","assets/welcome_received-B-tJ5z_c.js","assets/port-CBSogmz0.js","assets/welcome_shown-CYmog7jz.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{t}from"./event-bus-CCxnOj4M.js";import{s as n}from"./i18n-DPUiq4k3.js";import{n as r,r as i,t as a}from"./state-transition-handler-CFF83UWi.js";import{n as o}from"./statechart-converter-BNudmnYF.js";import{t as s}from"./process-state-f_-tHYso.js";import{i as c,n as l,t as u}from"./graph-query-ports-QmmtCuc2.js";import{t as d}from"./port-BiEooBv6.js";var f=`statechart:
  name: StandardAssistantGraphQuery
  label:
    en: "Assistant Graph Query"
    pt-br: "Consulta ao Grafo do Assistente"
  description:
    en: "Read a prompt that no catalog command and no usage-ontology phrase matched, link it to the ontology of the open container, compose a SPARQL query, and either answer with the data or leave the prompt to the next step."
    pt-br: "Lê um prompt que nenhum comando do catálogo e nenhuma frase da ontologia de uso coincidiu, liga-o à ontologia do contêiner aberto, compõe uma consulta SPARQL, e ou responde com os dados ou deixa o prompt para o passo seguinte."

  root state:
    name: standard_assistant_graph_query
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
          - target: graph_query_received
            guard: handler.can_transit_to(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_RECEIVED)
            action: handler.perform_state_transition(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_RECEIVED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantGraphQueryProcessStatePort.UNDEFINED, to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_RECEIVED)

      - name: graph_query_received
        label:
          en: "Graph Query Received"
          pt-br: "Consulta ao Grafo Recebida"
        description:
          en: "The unmatched prompt has text, and the language of the person is known."
          pt-br: "O prompt sem correspondência tem texto, e o idioma da pessoa é conhecido."
        transitions:
          - target: graph_query_ontology_prepared
            guard: handler.can_transit_to(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_ONTOLOGY_PREPARED)
            action: handler.perform_state_transition(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_ONTOLOGY_PREPARED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_RECEIVED, to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_ONTOLOGY_PREPARED)

      - name: graph_query_ontology_prepared
        label:
          en: "Graph Query Ontology Prepared"
          pt-br: "Ontologia da Consulta Preparada"
        description:
          en: "The ontology index of the graphs that are loaded is ready, or there is no container graph to ask."
          pt-br: "O índice da ontologia dos grafos carregados está pronto, ou não há grafo de contêiner para perguntar."
        transitions:
          - target: graph_query_linked
            guard: handler.can_transit_to(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_LINKED)
            action: handler.perform_state_transition(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_LINKED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_ONTOLOGY_PREPARED, to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_LINKED)
          - target: graph_query_unmatched
            guard: handler.can_transit_to(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_UNMATCHED)
            action: handler.perform_state_transition(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_UNMATCHED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_ONTOLOGY_PREPARED, to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_UNMATCHED)

      - name: graph_query_linked
        label:
          en: "Graph Query Linked"
          pt-br: "Consulta ao Grafo Ligada"
        description:
          en: "The question was linked to ontology terms, or nothing reached the confidence floor."
          pt-br: "A pergunta foi ligada a termos da ontologia, ou nada alcançou o piso de confiança."
        transitions:
          - target: graph_query_composed
            guard: handler.can_transit_to(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_COMPOSED)
            action: handler.perform_state_transition(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_COMPOSED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_LINKED, to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_COMPOSED)
          - target: graph_query_clarified
            guard: handler.can_transit_to(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_CLARIFIED)
            action: handler.perform_state_transition(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_CLARIFIED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_LINKED, to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_CLARIFIED)
          - target: graph_query_unmatched
            guard: handler.can_transit_to(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_UNMATCHED)
            action: handler.perform_state_transition(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_UNMATCHED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_LINKED, to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_UNMATCHED)

      - name: graph_query_composed
        label:
          en: "Graph Query Composed"
          pt-br: "Consulta ao Grafo Composta"
        description:
          en: "A SPARQL query was composed from the linked terms, or the terms could not be stitched."
          pt-br: "Uma consulta SPARQL foi composta a partir dos termos ligados, ou os termos não puderam ser costurados."
        transitions:
          - target: graph_query_validated
            guard: handler.can_transit_to(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_VALIDATED)
            action: handler.perform_state_transition(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_VALIDATED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_COMPOSED, to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_VALIDATED)
          - target: graph_query_unmatched
            guard: handler.can_transit_to(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_UNMATCHED)
            action: handler.perform_state_transition(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_UNMATCHED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_COMPOSED, to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_UNMATCHED)

      - name: graph_query_validated
        label:
          en: "Graph Query Validated"
          pt-br: "Consulta ao Grafo Validada"
        description:
          en: "The composed query only names terms of the schema."
          pt-br: "A consulta composta só nomeia termos do esquema."
        transitions:
          - target: graph_query_executed
            guard: handler.can_transit_to(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_EXECUTED)
            action: handler.perform_state_transition(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_EXECUTED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_VALIDATED, to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_EXECUTED)

      - name: graph_query_executed
        label:
          en: "Graph Query Executed"
          pt-br: "Consulta ao Grafo Executada"
        description:
          en: "The query ran against the graphs of the container."
          pt-br: "A consulta correu contra os grafos do contêiner."
        transitions:
          - target: graph_query_answered
            guard: handler.can_transit_to(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_ANSWERED)
            action: handler.perform_state_transition(to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_ANSWERED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_EXECUTED, to_state = AssistantGraphQueryProcessStatePort.GRAPH_QUERY_ANSWERED)

      - name: graph_query_answered
        label:
          en: "Graph Query Answered"
          pt-br: "Consulta ao Grafo Respondida"
        description:
          en: "The assistant answered with the data, or said what was searched when nothing was found."
          pt-br: "O assistente respondeu com os dados, ou disse o que foi procurado quando nada foi encontrado."
        type: final

      - name: graph_query_clarified
        label:
          en: "Graph Query Clarified"
          pt-br: "Consulta ao Grafo Esclarecida"
        description:
          en: "Two terms still competed, so the assistant asked a short clarifying question."
          pt-br: "Dois termos ainda competiam, então o assistente fez uma pergunta curta de esclarecimento."
        type: final

      - name: graph_query_unmatched
        label:
          en: "Graph Query Unmatched"
          pt-br: "Consulta ao Grafo Sem Correspondência"
        description:
          en: "No confident query could be built, so the prompt is left to whoever listens for an unmatched graph query."
          pt-br: "Nenhuma consulta confiante pôde ser montada, então o prompt fica para quem escuta uma consulta ao grafo sem correspondência."
        type: final
`,p=class e extends s{static UNDEFINED=new e(`__undefined__`);static GRAPH_QUERY_RECEIVED=new e(`__graph_query_received__`);static GRAPH_QUERY_ONTOLOGY_PREPARED=new e(`__graph_query_ontology_prepared__`);static GRAPH_QUERY_LINKED=new e(`__graph_query_linked__`);static GRAPH_QUERY_COMPOSED=new e(`__graph_query_composed__`);static GRAPH_QUERY_VALIDATED=new e(`__graph_query_validated__`);static GRAPH_QUERY_EXECUTED=new e(`__graph_query_executed__`);static GRAPH_QUERY_ANSWERED=new e(`__graph_query_answered__`);static GRAPH_QUERY_CLARIFIED=new e(`__graph_query_clarified__`);static GRAPH_QUERY_UNMATCHED=new e(`__graph_query_unmatched__`);static getState(t){return s.named([e.UNDEFINED,e.GRAPH_QUERY_RECEIVED,e.GRAPH_QUERY_ONTOLOGY_PREPARED,e.GRAPH_QUERY_LINKED,e.GRAPH_QUERY_COMPOSED,e.GRAPH_QUERY_VALIDATED,e.GRAPH_QUERY_EXECUTED,e.GRAPH_QUERY_ANSWERED,e.GRAPH_QUERY_CLARIFIED,e.GRAPH_QUERY_UNMATCHED],t)}},m=Object.assign({"../../capability/transformation/candidates_prepared.ts":()=>e(()=>import(`./candidates_prepared-chYB9QGC.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])),"../../capability/transformation/candidates_scored.ts":()=>e(()=>import(`./candidates_scored-B-GSvPum.js`),__vite__mapDeps([20,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])),"../../capability/transformation/command_executed.ts":()=>e(()=>import(`./command_executed-Cg4s4OOV.js`),__vite__mapDeps([21,22,8])),"../../capability/transformation/command_finished_successfully.ts":()=>e(()=>import(`./command_finished_successfully-DJpm5ghY.js`),[]),"../../capability/transformation/command_help_shown.ts":()=>e(()=>import(`./command_help_shown-CMSas-HC.js`),__vite__mapDeps([23,22,8,24,11,12,2,3,13,14,9,15,16,17,25])),"../../capability/transformation/command_identified.ts":()=>e(()=>import(`./command_identified-BQXQojBo.js`),__vite__mapDeps([26,25,24,11,12,2,3,13,8,14,9,15,16,17])),"../../capability/transformation/commands_resolved.ts":()=>e(()=>import(`./commands_resolved-CcqpQCyi.js`),__vite__mapDeps([27,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,28,22,29])),"../../capability/transformation/graph_query_answered.ts":()=>e(()=>import(`./graph_query_answered-DscoQCmf.js`),__vite__mapDeps([30,8,9,2,3,31,32,33,34,10,5,6,7,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_clarified.ts":()=>e(()=>import(`./graph_query_clarified-D77QuE3i.js`),__vite__mapDeps([36,8,32,31,9,2,3])),"../../capability/transformation/graph_query_composed.ts":()=>e(()=>import(`./graph_query_composed-DlrTZd3s.js`),__vite__mapDeps([37,38,32])),"../../capability/transformation/graph_query_executed.ts":()=>e(()=>import(`./graph_query_executed-RHdx4OHC.js`),__vite__mapDeps([39,33,2,3,34,8,10,5,6,7,9,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_linked.ts":()=>e(()=>import(`./graph_query_linked-4ODh0Tju.js`),__vite__mapDeps([40,32,33,2,3,34,8,10,5,6,7,9,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_ontology_prepared.ts":()=>e(()=>import(`./graph_query_ontology_prepared-Dybzuuxr.js`),__vite__mapDeps([41,33,2,3,34,8,10,5,6,7,9,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_received.ts":()=>e(()=>import(`./graph_query_received-DENbitdI.js`),__vite__mapDeps([42,43])),"../../capability/transformation/graph_query_unmatched.ts":()=>e(()=>import(`./graph_query_unmatched-6zFMLUzi.js`),__vite__mapDeps([44,8])),"../../capability/transformation/graph_query_validated.ts":()=>e(()=>import(`./graph_query_validated-C3YZVv0k.js`),__vite__mapDeps([45,38,32])),"../../capability/transformation/intent_executed.ts":()=>e(()=>import(`./intent_executed-CV3dk-xq.js`),__vite__mapDeps([46,8])),"../../capability/transformation/intent_unmatched.ts":()=>e(()=>import(`./intent_unmatched-rKEtsiPG.js`),__vite__mapDeps([47,8])),"../../capability/transformation/message_received.ts":()=>e(()=>import(`./message_received-B73N7wEv.js`),__vite__mapDeps([48,49])),"../../capability/transformation/options_candidates_prepared.ts":()=>e(()=>import(`./options_candidates_prepared-DqCff2pi.js`),__vite__mapDeps([50,51,9,8,2,3,52,6,34,53,16,54,22,11,12,13,14,15,17,7,10,25,28,55,56,1,4,5,18,19])),"../../capability/transformation/options_candidates_scored.ts":()=>e(()=>import(`./options_candidates_scored-C9pzA0Pg.js`),__vite__mapDeps([57,28,22,8,56,2,3,1,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,52,34,53,54,25,55])),"../../capability/transformation/options_parameters_resolved.ts":()=>e(()=>import(`./options_parameters_resolved-KOL6R99E.js`),__vite__mapDeps([58,28,22,8,56,2,3,1,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,52,34,53,54,25,55,59])),"../../capability/transformation/options_received.ts":()=>e(()=>import(`./options_received-B1X1wTiW.js`),__vite__mapDeps([60,61])),"../../capability/transformation/options_shown.ts":()=>e(()=>import(`./options_shown-DD86Y-sk.js`),__vite__mapDeps([62,8,9,2,3])),"../../capability/transformation/options_unmatched.ts":()=>e(()=>import(`./options_unmatched-DtR-thvt.js`),__vite__mapDeps([63,8])),"../../capability/transformation/phrase_candidates_prepared.ts":()=>e(()=>import(`./phrase_candidates_prepared-BcpYWcHa.js`),__vite__mapDeps([64,51,9,8,2,3,52,6,34,53,16,54,22,11,12,13,14,15,17,7,10,25,28,55])),"../../capability/transformation/phrase_candidates_scored.ts":()=>e(()=>import(`./phrase_candidates_scored-D9bqJzGe.js`),__vite__mapDeps([65,28,22,8,52,6,9,2,3,34,53,16,54,11,12,13,14,15,17,7,10,25,55])),"../../capability/transformation/phrase_executed.ts":()=>e(()=>import(`./phrase_executed-C7nyxZmk.js`),__vite__mapDeps([66,8])),"../../capability/transformation/phrase_parameters_resolved.ts":()=>e(()=>import(`./phrase_parameters_resolved-DPMdfFLR.js`),__vite__mapDeps([67,29,52,6,9,8,2,3,34,53,16,54,22,11,12,13,14,15,17,7,10,25,28,55,59])),"../../capability/transformation/phrase_received.ts":()=>e(()=>import(`./phrase_received-BNkU4FrH.js`),__vite__mapDeps([68,69])),"../../capability/transformation/phrase_suggestions_shown.ts":()=>e(()=>import(`./phrase_suggestions_shown-z4fRVqiS.js`),__vite__mapDeps([70,8,9,2,3])),"../../capability/transformation/phrase_unmatched.ts":()=>e(()=>import(`./phrase_unmatched-DE0vCkCd.js`),__vite__mapDeps([71,8])),"../../capability/transformation/prompt_received.ts":()=>e(()=>import(`./prompt_received-BgfTWtZa.js`),__vite__mapDeps([72,73])),"../../capability/transformation/suggestions_shown.ts":()=>e(()=>import(`./suggestions_shown-C1Q92Mcx.js`),__vite__mapDeps([74,8,9,2,3])),"../../capability/transformation/welcome_found.ts":()=>e(()=>import(`./welcome_found-C6r1Gnsp.js`),__vite__mapDeps([75,76,8,9,2,3,77,7,10,11,12,13,14,15,16,17])),"../../capability/transformation/welcome_received.ts":()=>e(()=>import(`./welcome_received-B-tJ5z_c.js`),__vite__mapDeps([78,79])),"../../capability/transformation/welcome_shown.ts":()=>e(()=>import(`./welcome_shown-CYmog7jz.js`),__vite__mapDeps([80,8,9,2,3,34]))}),h=e=>e.etl.read(b.NAME,e.requestId,p.GRAPH_QUERY_RECEIVED.name)?.result,g=e=>e.etl.read(b.NAME,e.requestId,p.GRAPH_QUERY_ONTOLOGY_PREPARED.name)?.result,_=e=>e.etl.read(b.NAME,e.requestId,p.GRAPH_QUERY_LINKED.name)?.result,v=e=>e.etl.read(b.NAME,e.requestId,p.GRAPH_QUERY_COMPOSED.name)?.result,y=class extends i{},b=class e extends a{static NAME=`assistant_graph_query`;static CAPABILITY_ID_PREFIX=`org.ontobdc.assistant.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`AssistantGraphQueryProcessStatePort`;canTransitTo(e){if(this.currentState===p.GRAPH_QUERY_ONTOLOGY_PREPARED){let t=g(this.context);if(!t)throw Error(`The graph query ontology was prepared without leaving a result.`);if(e===p.GRAPH_QUERY_LINKED)return t.containerOpen&&t.terms.length>0&&this.currentState!==e;if(e===p.GRAPH_QUERY_UNMATCHED)return(!t.containerOpen||t.terms.length===0)&&this.currentState!==e}if(this.currentState===p.GRAPH_QUERY_LINKED){let t=_(this.context);if(!t)throw Error(`The graph query was linked without leaving a result.`);if(e===p.GRAPH_QUERY_CLARIFIED)return t.ambiguous!==null&&this.currentState!==e;if(e===p.GRAPH_QUERY_COMPOSED)return t.ambiguous===null&&t.matched&&this.currentState!==e;if(e===p.GRAPH_QUERY_UNMATCHED)return t.ambiguous===null&&!t.matched&&this.currentState!==e}if(this.currentState===p.GRAPH_QUERY_COMPOSED){let t=v(this.context);if(!t)throw Error(`The graph query was composed without leaving a result.`);if(e===p.GRAPH_QUERY_VALIDATED)return t.status===`composed`&&this.currentState!==e;if(e===p.GRAPH_QUERY_UNMATCHED)return t.status!==`composed`&&this.currentState!==e}return super.canTransitTo(e)}constructor(t){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:o(f),states:p,capabilities:m,evaluator:y},t.parameters,t.requestId,t.etl),u(t.requestId,t.ports??l())}execute(){if(!this.context.requestId.trim())throw Error(`The graph query of the assistant has no requestId.`);return this.run(()=>{let t=h(this.context);if(!t)throw Error(`The graph query of the assistant ended without the prompt.`);if(this.currentState===p.GRAPH_QUERY_ANSWERED){let n=this.context.etl.read(e.NAME,this.context.requestId,p.GRAPH_QUERY_ANSWERED.name)?.result;return{...t,matched:!0,clarified:!1,sparql:n?.sparql??null,reply:n?.reply??null}}if(this.currentState===p.GRAPH_QUERY_CLARIFIED){let n=this.context.etl.read(e.NAME,this.context.requestId,p.GRAPH_QUERY_CLARIFIED.name)?.result;return{...t,matched:!0,clarified:!0,sparql:null,reply:n?.reply??null}}if(this.currentState===p.GRAPH_QUERY_UNMATCHED)return{...t,matched:!1,clarified:!1,sparql:null,reply:null};throw Error(`The graph query of the assistant ended without a final state.`)}).finally(()=>{c(this.context.requestId)})}},x=`presentation.assistant.phrase.unmatched`,S=`assistant_on_phrase_graph_query`,C=class{event;static METADATA={id:S,logical_component:`assistant`,description:`Runs StandardAssistantGraphQuery on a prompt that no catalog command and no usage-ontology phrase matched, before the local best options and before the remote server.`,arguments:[{listen:[x],valued:!0,parameter:`text`,description:`What the person wrote.`,type:`str`}]};message;constructor(e){this.event=e,this.message=e.payload}async run(){if(!this.message?.text)throw Error(`The unmatched phrase carries no text.`);if(!this.message.language?.trim())throw Error(`The unmatched phrase carries no language.`);let e=crypto.randomUUID();t.publish(`presentation.assistant.activity.started`,S,{label:n(`assistant.graphQuery.working`)}),t.publish(`presentation.assistant.thinking.started`,S,{id:e});try{await new b({requestId:e,etl:new r,parameters:{[d.TEXT_KEY]:this.message.text,[d.LANGUAGE_KEY]:this.message.language}}).execute()}finally{t.publish(`presentation.assistant.thinking.finished`,S,{id:e}),t.publish(`presentation.assistant.activity.finished`,S)}}};export{C as OnAssistantPhraseGraphQuery};