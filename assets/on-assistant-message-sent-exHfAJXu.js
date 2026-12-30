const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/candidates_prepared-C9JSDX3i.js","assets/intent-ports-B8rskXy8.js","assets/config-ghHSDfKu.js","assets/browser-tmivFPXG.js","assets/container-format-C_cBZXN-.js","assets/intent-matcher-BOdONhUz.js","assets/preload-helper-BZ1Pz5am.js","assets/command-B59-NGiY.js","assets/event-bus-CCxnOj4M.js","assets/i18n-BcETU5ft.js","assets/runtime-DwOx-HtW.js","assets/command-rewriter-e5fjEBV3.js","assets/rolldown-runtime-COiEfhsA.js","assets/remote-container-repository-BV6PgWR2.js","assets/person-headers-BeU13LVv.js","assets/access-token-xtx0hssz.js","assets/python-sync-CeToe3ai.js","assets/container-file-repository-DYPXg7GE.js","assets/storage-root-CUWmWiSM.js","assets/storage-Dj2142No.js","assets/candidates_scored-Bl1TAWue.js","assets/command_executed-Cg4s4OOV.js","assets/command-request-B0C48rLQ.js","assets/command_help_shown-B8K7f1qU.js","assets/command-message-BDPrjlzm.js","assets/command-line-ix-E7TQd.js","assets/command_identified-Q7lGIYYY.js","assets/commands_resolved-B2Qa3mxo.js","assets/entity-names-D2Hy1sRa.js","assets/score-decision-DmeyNiDa.js","assets/graph_query_answered-B4EhLCT3.js","assets/graph-query-reply-_W_XVvec.js","assets/graph-query-text-CRZzH0-u.js","assets/graph-query-ports-CMscjEAA.js","assets/container-repository-Cg9Ob9hD.js","assets/container-source-D7l757rc.js","assets/graph_query_clarified-D4FZx8XR.js","assets/graph_query_composed-DlrTZd3s.js","assets/graph-query-compose-9yKqJDfe.js","assets/graph_query_executed-BrtWcQUe.js","assets/graph_query_linked-C1pNXDQf.js","assets/graph_query_ontology_prepared-DvRimyaN.js","assets/graph_query_received-DENbitdI.js","assets/port-BiEooBv6.js","assets/graph_query_unmatched-6zFMLUzi.js","assets/graph_query_validated-C3YZVv0k.js","assets/intent_executed-CV3dk-xq.js","assets/intent_unmatched-rKEtsiPG.js","assets/message_received-B73N7wEv.js","assets/port-BCYNZ152.js","assets/options_candidates_prepared-DKY5Yn3E.js","assets/container-word-BFgWoe35.js","assets/phrase-ports-hBxLhqEP.js","assets/active-panel-DF1rF7UB.js","assets/entity-repository-DiX472y1.js","assets/comment-format-Dc1aUBK4.js","assets/options-ports-CKMdu3vb.js","assets/options_candidates_scored-CCo6vf3s.js","assets/options_parameters_resolved-BMQAl4XJ.js","assets/intent-parameters-BvOWw5fX.js","assets/options_received-B1X1wTiW.js","assets/port-DzLoU54J.js","assets/options_shown-PRwvDovg.js","assets/options_unmatched-DtR-thvt.js","assets/phrase_candidates_prepared-BP5BWUq9.js","assets/phrase_candidates_scored-BDt_sDl8.js","assets/phrase_executed-C7nyxZmk.js","assets/phrase_parameters_resolved-CpmRdWX_.js","assets/phrase_received-BNkU4FrH.js","assets/port-iHFeMABW.js","assets/phrase_suggestions_shown-DCL5VXT6.js","assets/phrase_unmatched-DE0vCkCd.js","assets/prompt_received-BgfTWtZa.js","assets/port-Nziu3dVI.js","assets/suggestions_shown-DG9J5VMq.js","assets/welcome_found-DQhxCBJs.js","assets/mobile-welcome-ports-J-QIkGRY.js","assets/viewport-DDiZNdMO.js","assets/welcome_received-B-tJ5z_c.js","assets/port-CBSogmz0.js","assets/welcome_shown-Csxksgsf.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{t}from"./event-bus-CCxnOj4M.js";import{r as n}from"./i18n-BcETU5ft.js";import{n as r,r as i,t as a}from"./state-transition-handler-CFF83UWi.js";import{n as o}from"./statechart-converter-BNudmnYF.js";import{t as s}from"./process-state-f_-tHYso.js";import{r as c}from"./command-message-BDPrjlzm.js";import{t as l}from"./port-BCYNZ152.js";var u=`statechart:
  name: StandardAssistantCommandTurn
  label:
    en: "Assistant Command Turn"
    pt-br: "Turno de Comando do Assistente"
  description:
    en: "Receive a command the person wrote to the assistant, run it, and keep its help when it fails."
    pt-br: "Recebe um comando que a pessoa escreveu ao assistente, executa-o, e guarda a ajuda quando falha."

  root state:
    name: standard_assistant_command_turn
    initial: undefined

    states:
      - name: undefined
        label:
          en: "Undefined"
          pt-br: "Indefinido"
        description:
          en: "Initial state before the message is received."
          pt-br: "Estado inicial antes de a mensagem ser recebida."
        transitions:
          - target: message_received
            guard: handler.can_transit_to(to_state = AssistantCommandTurnProcessStatePort.MESSAGE_RECEIVED)
            action: handler.perform_state_transition(to_state = AssistantCommandTurnProcessStatePort.MESSAGE_RECEIVED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantCommandTurnProcessStatePort.UNDEFINED, to_state = AssistantCommandTurnProcessStatePort.MESSAGE_RECEIVED)

      - name: message_received
        label:
          en: "Message Received"
          pt-br: "Mensagem Recebida"
        description:
          en: "The message has text, and the language of the person is known."
          pt-br: "A mensagem tem texto, e o idioma da pessoa é conhecido."
        transitions:
          - target: command_identified
            guard: handler.can_transit_to(to_state = AssistantCommandTurnProcessStatePort.COMMAND_IDENTIFIED)
            action: handler.perform_state_transition(to_state = AssistantCommandTurnProcessStatePort.COMMAND_IDENTIFIED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantCommandTurnProcessStatePort.MESSAGE_RECEIVED, to_state = AssistantCommandTurnProcessStatePort.COMMAND_IDENTIFIED)

      - name: command_identified
        label:
          en: "Command Identified"
          pt-br: "Comando Identificado"
        description:
          en: "The message is a command of a program the runtime runs."
          pt-br: "A mensagem é um comando de um programa que o runtime executa."
        transitions:
          - target: command_executed
            guard: handler.can_transit_to(to_state = AssistantCommandTurnProcessStatePort.COMMAND_EXECUTED)
            action: handler.perform_state_transition(to_state = AssistantCommandTurnProcessStatePort.COMMAND_EXECUTED)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantCommandTurnProcessStatePort.COMMAND_IDENTIFIED, to_state = AssistantCommandTurnProcessStatePort.COMMAND_EXECUTED)

      - name: command_executed
        label:
          en: "Command Executed"
          pt-br: "Comando Executado"
        description:
          en: "The command ran and its answer was recorded, without being shown yet."
          pt-br: "O comando rodou e a resposta foi registrada, ainda sem ser mostrada."
        transitions:
          - target: command_finished_successfully
            guard: handler.can_transit_to(to_state = AssistantCommandTurnProcessStatePort.COMMAND_FINISHED_SUCCESSFULLY)
            action: handler.perform_state_transition(to_state = AssistantCommandTurnProcessStatePort.COMMAND_FINISHED_SUCCESSFULLY)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantCommandTurnProcessStatePort.COMMAND_EXECUTED, to_state = AssistantCommandTurnProcessStatePort.COMMAND_FINISHED_SUCCESSFULLY)
          - target: command_help_shown
            guard: handler.can_transit_to(to_state = AssistantCommandTurnProcessStatePort.COMMAND_HELP_SHOWN)
            action: handler.perform_state_transition(to_state = AssistantCommandTurnProcessStatePort.COMMAND_HELP_SHOWN)
            contract:
              - after: handler.validate_state_transition(from_state = AssistantCommandTurnProcessStatePort.COMMAND_EXECUTED, to_state = AssistantCommandTurnProcessStatePort.COMMAND_HELP_SHOWN)

      - name: command_finished_successfully
        label:
          en: "Command Finished Successfully"
          pt-br: "Comando Concluído com Sucesso"
        description:
          en: "The recorded result says the command worked."
          pt-br: "O resultado registrado diz que o comando funcionou."
        type: final

      - name: command_help_shown
        label:
          en: "Command Help Shown"
          pt-br: "Ajuda do Comando Mostrada"
        description:
          en: "The command did not work, and its own help is what the turn leaves to show."
          pt-br: "O comando não funcionou, e a ajuda dele é o que o turno deixa para mostrar."
        type: final
`,d=class e extends s{static UNDEFINED=new e(`__undefined__`);static MESSAGE_RECEIVED=new e(`__message_received__`);static COMMAND_IDENTIFIED=new e(`__command_identified__`);static COMMAND_EXECUTED=new e(`__command_executed__`);static COMMAND_FINISHED_SUCCESSFULLY=new e(`__command_finished_successfully__`);static COMMAND_HELP_SHOWN=new e(`__command_help_shown__`);static getState(t){return s.named([e.UNDEFINED,e.MESSAGE_RECEIVED,e.COMMAND_IDENTIFIED,e.COMMAND_EXECUTED,e.COMMAND_FINISHED_SUCCESSFULLY,e.COMMAND_HELP_SHOWN],t)}},f=Object.assign({"../../capability/transformation/candidates_prepared.ts":()=>e(()=>import(`./candidates_prepared-C9JSDX3i.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])),"../../capability/transformation/candidates_scored.ts":()=>e(()=>import(`./candidates_scored-Bl1TAWue.js`),__vite__mapDeps([20,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])),"../../capability/transformation/command_executed.ts":()=>e(()=>import(`./command_executed-Cg4s4OOV.js`),__vite__mapDeps([21,22,8])),"../../capability/transformation/command_finished_successfully.ts":()=>e(()=>import(`./command_finished_successfully-DJpm5ghY.js`),[]),"../../capability/transformation/command_help_shown.ts":()=>e(()=>import(`./command_help_shown-B8K7f1qU.js`),__vite__mapDeps([23,22,8,24,11,12,2,3,13,14,9,15,16,17,25])),"../../capability/transformation/command_identified.ts":()=>e(()=>import(`./command_identified-Q7lGIYYY.js`),__vite__mapDeps([26,25,24,11,12,2,3,13,8,14,9,15,16,17])),"../../capability/transformation/commands_resolved.ts":()=>e(()=>import(`./commands_resolved-B2Qa3mxo.js`),__vite__mapDeps([27,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,28,22,29])),"../../capability/transformation/graph_query_answered.ts":()=>e(()=>import(`./graph_query_answered-B4EhLCT3.js`),__vite__mapDeps([30,8,9,2,3,31,32,33,34,10,5,6,7,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_clarified.ts":()=>e(()=>import(`./graph_query_clarified-D4FZx8XR.js`),__vite__mapDeps([36,8,32,31,9,2,3])),"../../capability/transformation/graph_query_composed.ts":()=>e(()=>import(`./graph_query_composed-DlrTZd3s.js`),__vite__mapDeps([37,38,32])),"../../capability/transformation/graph_query_executed.ts":()=>e(()=>import(`./graph_query_executed-BrtWcQUe.js`),__vite__mapDeps([39,33,2,3,34,8,10,5,6,7,9,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_linked.ts":()=>e(()=>import(`./graph_query_linked-C1pNXDQf.js`),__vite__mapDeps([40,32,33,2,3,34,8,10,5,6,7,9,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_ontology_prepared.ts":()=>e(()=>import(`./graph_query_ontology_prepared-DvRimyaN.js`),__vite__mapDeps([41,33,2,3,34,8,10,5,6,7,9,11,12,13,14,15,16,17,35,4])),"../../capability/transformation/graph_query_received.ts":()=>e(()=>import(`./graph_query_received-DENbitdI.js`),__vite__mapDeps([42,43])),"../../capability/transformation/graph_query_unmatched.ts":()=>e(()=>import(`./graph_query_unmatched-6zFMLUzi.js`),__vite__mapDeps([44,8])),"../../capability/transformation/graph_query_validated.ts":()=>e(()=>import(`./graph_query_validated-C3YZVv0k.js`),__vite__mapDeps([45,38,32])),"../../capability/transformation/intent_executed.ts":()=>e(()=>import(`./intent_executed-CV3dk-xq.js`),__vite__mapDeps([46,8])),"../../capability/transformation/intent_unmatched.ts":()=>e(()=>import(`./intent_unmatched-rKEtsiPG.js`),__vite__mapDeps([47,8])),"../../capability/transformation/message_received.ts":()=>e(()=>import(`./message_received-B73N7wEv.js`),__vite__mapDeps([48,49])),"../../capability/transformation/options_candidates_prepared.ts":()=>e(()=>import(`./options_candidates_prepared-DKY5Yn3E.js`),__vite__mapDeps([50,51,9,8,2,3,52,6,34,53,16,54,22,11,12,13,14,15,17,7,10,25,28,55,56,1,4,5,18,19])),"../../capability/transformation/options_candidates_scored.ts":()=>e(()=>import(`./options_candidates_scored-CCo6vf3s.js`),__vite__mapDeps([57,28,22,8,56,2,3,1,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,52,34,53,54,25,55])),"../../capability/transformation/options_parameters_resolved.ts":()=>e(()=>import(`./options_parameters_resolved-BMQAl4XJ.js`),__vite__mapDeps([58,28,22,8,56,2,3,1,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,52,34,53,54,25,55,59])),"../../capability/transformation/options_received.ts":()=>e(()=>import(`./options_received-B1X1wTiW.js`),__vite__mapDeps([60,61])),"../../capability/transformation/options_shown.ts":()=>e(()=>import(`./options_shown-PRwvDovg.js`),__vite__mapDeps([62,8,9,2,3])),"../../capability/transformation/options_unmatched.ts":()=>e(()=>import(`./options_unmatched-DtR-thvt.js`),__vite__mapDeps([63,8])),"../../capability/transformation/phrase_candidates_prepared.ts":()=>e(()=>import(`./phrase_candidates_prepared-BP5BWUq9.js`),__vite__mapDeps([64,51,9,8,2,3,52,6,34,53,16,54,22,11,12,13,14,15,17,7,10,25,28,55])),"../../capability/transformation/phrase_candidates_scored.ts":()=>e(()=>import(`./phrase_candidates_scored-BDt_sDl8.js`),__vite__mapDeps([65,28,22,8,52,6,9,2,3,34,53,16,54,11,12,13,14,15,17,7,10,25,55])),"../../capability/transformation/phrase_executed.ts":()=>e(()=>import(`./phrase_executed-C7nyxZmk.js`),__vite__mapDeps([66,8])),"../../capability/transformation/phrase_parameters_resolved.ts":()=>e(()=>import(`./phrase_parameters_resolved-CpmRdWX_.js`),__vite__mapDeps([67,29,52,6,9,8,2,3,34,53,16,54,22,11,12,13,14,15,17,7,10,25,28,55,59])),"../../capability/transformation/phrase_received.ts":()=>e(()=>import(`./phrase_received-BNkU4FrH.js`),__vite__mapDeps([68,69])),"../../capability/transformation/phrase_suggestions_shown.ts":()=>e(()=>import(`./phrase_suggestions_shown-DCL5VXT6.js`),__vite__mapDeps([70,8,9,2,3])),"../../capability/transformation/phrase_unmatched.ts":()=>e(()=>import(`./phrase_unmatched-DE0vCkCd.js`),__vite__mapDeps([71,8])),"../../capability/transformation/prompt_received.ts":()=>e(()=>import(`./prompt_received-BgfTWtZa.js`),__vite__mapDeps([72,73])),"../../capability/transformation/suggestions_shown.ts":()=>e(()=>import(`./suggestions_shown-DG9J5VMq.js`),__vite__mapDeps([74,8,9,2,3])),"../../capability/transformation/welcome_found.ts":()=>e(()=>import(`./welcome_found-DQhxCBJs.js`),__vite__mapDeps([75,76,8,9,2,3,77,7,10,11,12,13,14,15,16,17])),"../../capability/transformation/welcome_received.ts":()=>e(()=>import(`./welcome_received-B-tJ5z_c.js`),__vite__mapDeps([78,79])),"../../capability/transformation/welcome_shown.ts":()=>e(()=>import(`./welcome_shown-Csxksgsf.js`),__vite__mapDeps([80,8,9,2,3,34]))}),p=e=>e.etl.read(g.NAME,e.requestId,d.MESSAGE_RECEIVED.name)?.result,m=e=>e.etl.read(g.NAME,e.requestId,d.COMMAND_EXECUTED.name)?.result,h=class extends i{},g=class e extends a{static NAME=`assistant_command_turn`;static CAPABILITY_ID_PREFIX=`org.ontobdc.assistant.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`AssistantCommandTurnProcessStatePort`;canTransitTo(e){if(e===d.COMMAND_FINISHED_SUCCESSFULLY||e===d.COMMAND_HELP_SHOWN){let t=m(this.context);if(!t)throw Error(`The command finished without leaving a result.`);return t.success===!0==(e===d.COMMAND_FINISHED_SUCCESSFULLY)&&this.currentState!==e}return super.canTransitTo(e)}constructor(t){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:o(u),states:d,capabilities:f,evaluator:h},t.parameters,t.requestId,t.etl)}execute(){if(!this.context.requestId.trim())throw Error(`The command turn of the assistant has no requestId.`);let n=this.context.requestId;return t.publish(`presentation.assistant.thinking.started`,e.NAME,{id:n}),this.run(()=>{let t=p(this.context);if(!t)throw Error(`The command turn of the assistant ended without the message.`);if(this.currentState===d.COMMAND_FINISHED_SUCCESSFULLY){let e=m(this.context);if(!e)throw Error(`The command turn of the assistant ended without the answer of the command.`);return{...t,command:t.message,result:e,failed:!1}}if(this.currentState===d.COMMAND_HELP_SHOWN){let n=this.context.etl.read(e.NAME,this.context.requestId,d.COMMAND_HELP_SHOWN.name)?.result;if(!n)throw Error(`The command turn of the assistant ended without the help of the command.`);return{...t,command:n.command,result:n.result,failed:!0,help:n.help}}throw Error(`The command turn of the assistant ended without a final state.`)}).finally(()=>{t.publish(`presentation.assistant.thinking.finished`,e.NAME,{id:n})})}},_=`presentation.assistant.message.sent`,v=`assistant_on_message_sent`,y=class{static METADATA={id:`assistant_on_message_sent`,logical_component:`assistant`,description:`Starts a command turn when the person wrote a command, and otherwise says the message is natural language.`,arguments:[{listen:[_],valued:!0,parameter:`text`,description:`What the person wrote.`,type:`str`}]};message;constructor(e){this.message=e.payload}async run(){if(!this.message?.text)throw Error(`The message to the assistant carries no text.`);let e=this.message.text,i=n();if(!i)throw Error(`The turn has no language.`);if(!c(e)){t.publish(`presentation.assistant.message.natural_language`,v,{text:e,language:i});return}let a=await new g({requestId:crypto.randomUUID(),etl:new r,parameters:{[l.MESSAGE_KEY]:e,[l.LANGUAGE_KEY]:i}}).execute();t.publish(`presentation.assistant.command.shown`,v,{command:a.command,result:a.result,failed:a.failed,...a.help?{help:a.help}:{}})}};export{y as OnAssistantMessageSent};