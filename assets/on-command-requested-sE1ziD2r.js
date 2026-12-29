const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/command_received-BeVVFVtq.js","assets/command-rewriter-Du2UYPBg.js","assets/rolldown-runtime-COiEfhsA.js","assets/config-FmxAzdzG.js","assets/browser-tmivFPXG.js","assets/remote-container-repository-tz3xyRdc.js","assets/event-bus-CCxnOj4M.js","assets/person-headers-DDexMdp1.js","assets/i18n-DFfvdCPg.js","assets/access-token-xtx0hssz.js","assets/python-sync-CeToe3ai.js","assets/container-file-repository-C9l0TrXl.js","assets/command-line-ix-E7TQd.js","assets/command-execution-DQAjQ7Fc.js","assets/command_runnable_on_pyodide-DVU3QLeJ.js","assets/container-repository-Cg9Ob9hD.js","assets/command-Cwdm1UHM.js","assets/runtime-Cb-76HVh.js","assets/container-source-B67wrsNE.js","assets/container-format-C_cBZXN-.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{t}from"./event-bus-CCxnOj4M.js";import{r as n,t as r}from"./state-transition-handler-CFF83UWi.js";import{n as i}from"./statechart-converter-BNudmnYF.js";import{t as a}from"./process-state-f_-tHYso.js";import{t as o}from"./command-execution-DQAjQ7Fc.js";var s=`statechart:
  name: StandardLocalCommandExecution
  description: "Statechart for running a requested command in the Python runtime of the browser."

  root state:
    name: standard_local_command_execution
    initial: undefined

    states:
      - name: undefined
        label:
          en: "Undefined"
          pt-br: "Indefinido"
        description:
          en: "Initial state before the command was received."
          pt-br: "Estado inicial antes de o comando ser recebido."
        transitions:
          - target: command_received
            guard: handler.can_transit_to(to_state = LocalCommandExecutionProcessStatePort.COMMAND_RECEIVED)
            action: handler.perform_state_transition(to_state = LocalCommandExecutionProcessStatePort.COMMAND_RECEIVED)
            contract:
              - after: handler.validate_state_transition(from_state = LocalCommandExecutionProcessStatePort.UNDEFINED, to_state = LocalCommandExecutionProcessStatePort.COMMAND_RECEIVED)

      - name: command_received
        label:
          en: "Command Received"
          pt-br: "Comando Recebido"
        description:
          en: "The command was accepted: it is an ontobdc command and can be run."
          pt-br: "O comando foi aceito: é um comando do ontobdc e pode ser executado."
        transitions:
          - target: command_runnable_on_pyodide
            guard: handler.can_transit_to(to_state = LocalCommandExecutionProcessStatePort.COMMAND_RUNNABLE_ON_PYODIDE)
            action: handler.perform_state_transition(to_state = LocalCommandExecutionProcessStatePort.COMMAND_RUNNABLE_ON_PYODIDE)
            contract:
              - after: handler.validate_state_transition(from_state = LocalCommandExecutionProcessStatePort.COMMAND_RECEIVED, to_state = LocalCommandExecutionProcessStatePort.COMMAND_RUNNABLE_ON_PYODIDE)

      - name: command_runnable_on_pyodide
        label:
          en: "Command Runnable On Pyodide"
          pt-br: "Comando Executável no Pyodide"
        description:
          en: "The command ran in the Python runtime and its response was recorded, without being analyzed."
          pt-br: "O comando rodou no Python do navegador e a resposta foi registrada, sem ser analisada."
        transitions:
          - target: command_finished_successfully
            guard: handler.can_transit_to(to_state = LocalCommandExecutionProcessStatePort.COMMAND_FINISHED_SUCCESSFULLY)
            action: handler.perform_state_transition(to_state = LocalCommandExecutionProcessStatePort.COMMAND_FINISHED_SUCCESSFULLY)
            contract:
              - after: handler.validate_state_transition(from_state = LocalCommandExecutionProcessStatePort.COMMAND_RUNNABLE_ON_PYODIDE, to_state = LocalCommandExecutionProcessStatePort.COMMAND_FINISHED_SUCCESSFULLY)
          - target: command_finished_with_failure
            guard: handler.can_transit_to(to_state = LocalCommandExecutionProcessStatePort.COMMAND_FINISHED_WITH_FAILURE)
            action: handler.perform_state_transition(to_state = LocalCommandExecutionProcessStatePort.COMMAND_FINISHED_WITH_FAILURE)
            contract:
              - after: handler.validate_state_transition(from_state = LocalCommandExecutionProcessStatePort.COMMAND_RUNNABLE_ON_PYODIDE, to_state = LocalCommandExecutionProcessStatePort.COMMAND_FINISHED_WITH_FAILURE)

      - name: command_finished_successfully
        label:
          en: "Command Finished Successfully"
          pt-br: "Comando Concluído com Sucesso"
        description:
          en: "The recorded result says the command worked."
          pt-br: "O resultado registrado diz que o comando funcionou."
        type: final

      - name: command_finished_with_failure
        label:
          en: "Command Finished With Failure"
          pt-br: "Comando Concluído com Falha"
        description:
          en: "The recorded result says the command did not work."
          pt-br: "O resultado registrado diz que o comando não funcionou."
        type: final
`,c=class e extends a{static UNDEFINED=new e(`__undefined__`);static COMMAND_RECEIVED=new e(`__command_received__`);static COMMAND_RUNNABLE_ON_PYODIDE=new e(`__command_runnable_on_pyodide__`);static COMMAND_FINISHED_SUCCESSFULLY=new e(`__command_finished_successfully__`);static COMMAND_FINISHED_WITH_FAILURE=new e(`__command_finished_with_failure__`);static getState(t){return a.named([e.UNDEFINED,e.COMMAND_RECEIVED,e.COMMAND_RUNNABLE_ON_PYODIDE,e.COMMAND_FINISHED_SUCCESSFULLY,e.COMMAND_FINISHED_WITH_FAILURE],t)}},l=Object.assign({"../../capability/transformation/command_received.ts":()=>e(()=>import(`./command_received-BeVVFVtq.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13])),"../../capability/transformation/command_runnable_on_pyodide.ts":()=>e(()=>import(`./command_runnable_on_pyodide-DVU3QLeJ.js`),__vite__mapDeps([14,8,6,3,4,15,10,16,17,1,2,5,7,9,11,18,19]))}),u=e=>e.etl.read(f.NAME,e.requestId,c.COMMAND_RUNNABLE_ON_PYODIDE.name)?.result,d=class extends n{async holds(e,t){let n=e===c.COMMAND_FINISHED_SUCCESSFULLY;if(!n&&e!==c.COMMAND_FINISHED_WITH_FAILURE)return super.holds(e,t);let r=u(t);return r!==void 0&&r.success===!0===n}},f=class e extends r{static NAME=`local_command_execution`;static CAPABILITY_ID_PREFIX=`org.ontobdc.run.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`LocalCommandExecutionProcessStatePort`;canTransitTo(e){return e===c.COMMAND_FINISHED_SUCCESSFULLY||e===c.COMMAND_FINISHED_WITH_FAILURE?this.evaluator.holds(e,this.context):super.canTransitTo(e)}constructor(t){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:i(s),states:c,capabilities:l,evaluator:d},{requestId:t.requestId,command:t.command,container:t.container})}execute(){return this.run(()=>{let e=u(this.context);if(!e)throw Error(`The command finished without leaving a result.`);return{state:this.currentState,result:e}})}},p=`presentation.main.command.requested`,m=`run_on_command_requested`,h=class{static METADATA={id:m,logical_component:`run`,description:`Runs a requested ontobdc command in the Python runtime and publishes its result.`,arguments:[{listen:[p],valued:!0,parameter:`command`,description:`The command to run, such as "ontobdc container --refresh".`,type:`str`}]};request;constructor(e){this.request=e.payload}async run(){let e=this.request;if(!e?.requestId)throw Error(`The command request has no requestId.`);try{let{state:n,result:r}=await new f(e).execute();n===c.COMMAND_FINISHED_SUCCESSFULLY?t.publish(`presentation.main.code.success`,m,{requestId:e.requestId,result:r}):t.publish(`presentation.main.code.failure`,m,{requestId:e.requestId,result:r,message:`The command exited with code ${r.code}.`})}catch(n){if(n instanceof o){t.publish(`presentation.main.command.invalid`,m,{requestId:e.requestId,reason:n.reason});return}t.publish(`presentation.main.code.failure`,m,{requestId:e.requestId,result:null,message:n instanceof Error?n.message:String(n)})}}};export{h as OnCommandRequested};