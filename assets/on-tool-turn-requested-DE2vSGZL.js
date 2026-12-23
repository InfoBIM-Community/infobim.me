const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/message_received-wbOQpp-A.js","assets/turn-context-BtM0DG3k.js","assets/model_asked-NaIMx8a7.js","assets/tool_called-D_hRJPmB.js","assets/tools_chosen_by_description-CJ5UpnsK.js","assets/tool-choice-C615MnVA.js","assets/tools_chosen_by_ontology--bRNLgc5.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{t}from"./event-bus-CCxnOj4M.js";import{t as n}from"./config-BvwAeAlZ.js";import{a as r,o as i,t as a}from"./command-Dnvwkk2g.js";import{n as o}from"./intent-matcher-nsZkHSOB.js";import{n as s,t as c}from"./xstate.esm-DgcPd8j5.js";import{t as l}from"./etl-32fpJKfx.js";import{n as u}from"./statechart-converter-55GVA_qc.js";import{t as d}from"./pyodide-command-execution-BAOspbr2.js";function f(e){let t=JSON.parse(e);if(!Array.isArray(t)||t.length===0)throw Error(`The runtime gave no tools.`);for(let e of t)if(typeof e?.name!=`string`||typeof e.description!=`string`||!Array.isArray(e.phrasings)||typeof e.mutates!=`boolean`||!Array.isArray(e.interpretations)||typeof e.parameters?.properties!=`object`)throw Error(`The runtime gave a tool that is not one: ${JSON.stringify(e)}.`);return t}async function p(e,t){return f(await r(e,`tool_catalog`,[t]))}var m=`tool_executor`,h=(e,t)=>r(m,e,t),g=e=>new d().execute(crypto.randomUUID(),e.join(` `),e),_=e=>e===null?``:typeof e==`string`?e:JSON.stringify(e),v=(e,t)=>({ok:!1,data:null,error:e,hint:t}),y=class{query;run;constructor(e=h,t=g){this.query=e,this.run=t}async call(e,t,n){if(!t.some(t=>t.name===e.name))return this.record(e,null,v(`${e.name} is not one of the tools you were given.`,`Call one of: ${t.map(e=>e.name).join(`, `)}.`));let r=JSON.parse(await this.query(`prepare_call`,[e.name,e.arguments]));if(!r.ok)return this.record(e,null,{ok:!1,data:null,error:r.error,hint:r.hint});if(r.mutates&&n&&!await n({name:e.name,arguments:JSON.parse(e.arguments),argv:r.argv}))return this.record(e,!0,v(`The person did not allow this call.`,`Do not call it again. Tell the person it was not done.`));let i=await this.run(r.argv);if(i.code===null)return this.record(e,r.mutates,v(`The command of ${e.name} did not finish.`,`Tell the person it did not finish, or call another tool.`));let a=JSON.parse(await this.query(`finish_call`,[e.name,i.code,_(i.stdout),_(i.stderr)]));return this.record(e,r.mutates,a)}record(e,t,n){return{name:e.name,arguments:e.arguments,mutates:t,answer:n}}},b=null,x={register(e){b=e},current(){if(b===null)throw Error(`No language model is registered for the tools: the application has to register one (ToolModels.register).`);return b},clear(){b=null}},S={UNDEFINED:`undefined`,MESSAGE_RECEIVED:`message_received`,TOOLS_CHOSEN_BY_DESCRIPTION:`tools_chosen_by_description`,TOOLS_CHOSEN_BY_ONTOLOGY:`tools_chosen_by_ontology`,MODEL_ASKED:`model_asked`,TOOL_CALLED:`tool_called`,ANSWERED:`answered`,CALL_LIMIT_REACHED:`call_limit_reached`},C=`statechart:
  name: StandardToolTurn
  description: "Statechart for a turn with a language model that may call the tools of InfoBIM, as many times as the limit lets it."

  root state:
    name: standard_tool_turn
    initial: undefined

    states:
      - name: undefined
        label:
          en: "Undefined"
          pt-br: "Indefinido"
        description:
          en: "Initial state before the message was received."
          pt-br: "Estado inicial antes de a mensagem ser recebida."
        transitions:
          - target: message_received
            guard: handler.can_transit_to(to_state = ToolTurnStatePort.MESSAGE_RECEIVED)
            action: handler.perform_state_transition(to_state = ToolTurnStatePort.MESSAGE_RECEIVED)

      - name: message_received
        label:
          en: "Message Received"
          pt-br: "Mensagem Recebida"
        description:
          en: "The message has text, and the tools of InfoBIM were read in the language of the person."
          pt-br: "A mensagem tem texto, e as ferramentas do InfoBIM foram lidas no idioma da pessoa."
        transitions:
          - target: tools_chosen_by_description
            guard: handler.can_transit_to(to_state = ToolTurnStatePort.TOOLS_CHOSEN_BY_DESCRIPTION)
            action: handler.perform_state_transition(to_state = ToolTurnStatePort.TOOLS_CHOSEN_BY_DESCRIPTION)

      - name: tools_chosen_by_description
        label:
          en: "Tools Chosen By Description"
          pt-br: "Ferramentas Escolhidas pela Descrição"
        description:
          en: "The tools were ranked by how close the message is to their descriptions and the other ways they are said."
          pt-br: "As ferramentas foram ordenadas pela proximidade da mensagem com suas descrições e com as outras formas de dizê-las."
        transitions:
          - target: model_asked
            guard: handler.enough_tools_chosen()
            action: handler.perform_state_transition(to_state = ToolTurnStatePort.MODEL_ASKED)
          - target: tools_chosen_by_ontology
            guard: not handler.enough_tools_chosen()
            action: handler.perform_state_transition(to_state = ToolTurnStatePort.TOOLS_CHOSEN_BY_ONTOLOGY)

      - name: tools_chosen_by_ontology
        label:
          en: "Tools Chosen By Ontology"
          pt-br: "Ferramentas Escolhidas pela Ontologia"
        description:
          en: "The descriptions were not enough to be sure of the tools, so the ways of asking for them in the usage ontology were consulted too."
          pt-br: "As descrições não bastaram para ter certeza das ferramentas, então as formas de pedi-las na ontologia de uso também foram consultadas."
        transitions:
          - target: model_asked
            guard: handler.can_transit_to(to_state = ToolTurnStatePort.MODEL_ASKED)
            action: handler.perform_state_transition(to_state = ToolTurnStatePort.MODEL_ASKED)

      - name: model_asked
        label:
          en: "Model Asked"
          pt-br: "Modelo Consultado"
        description:
          en: "The model was told of the tools nearest to the message and wrote what it wrote."
          pt-br: "O modelo foi informado das ferramentas mais próximas da mensagem e escreveu o que escreveu."
        transitions:
          - target: tool_called
            guard: handler.model_asked_for_tools()
            action: handler.perform_state_transition(to_state = ToolTurnStatePort.TOOL_CALLED)
          - target: answered
            guard: not handler.model_asked_for_tools()
            action: handler.perform_state_transition(to_state = ToolTurnStatePort.ANSWERED)

      - name: tool_called
        label:
          en: "Tool Called"
          pt-br: "Ferramenta Chamada"
        description:
          en: "The calls the model asked for were made, or refused, and what came of them was told to the model."
          pt-br: "As chamadas que o modelo pediu foram feitas, ou recusadas, e o que resultou delas foi dito ao modelo."
        transitions:
          - target: model_asked
            guard: handler.calls_left()
            action: handler.perform_state_transition(to_state = ToolTurnStatePort.MODEL_ASKED)
          - target: call_limit_reached
            guard: not handler.calls_left()
            action: handler.perform_state_transition(to_state = ToolTurnStatePort.CALL_LIMIT_REACHED)

      - name: answered
        label:
          en: "Answered"
          pt-br: "Respondido"
        description:
          en: "The model answered the person without asking for another tool."
          pt-br: "O modelo respondeu à pessoa sem pedir outra ferramenta."
        type: final

      - name: call_limit_reached
        label:
          en: "Call Limit Reached"
          pt-br: "Limite de Chamadas Atingido"
        description:
          en: "The turn made as many calls as it may and the model was still asking for more."
          pt-br: "O turno fez todas as chamadas que podia e o modelo continuava pedindo mais."
        type: final
`,w=class{static config(){return u(C)}},T=Object.assign({"../../capability/transformation/message_received.ts":()=>e(()=>import(`./message_received-wbOQpp-A.js`),__vite__mapDeps([0,1])),"../../capability/transformation/model_asked.ts":()=>e(()=>import(`./model_asked-NaIMx8a7.js`),__vite__mapDeps([2,1])),"../../capability/transformation/tool_called.ts":()=>e(()=>import(`./tool_called-D_hRJPmB.js`),__vite__mapDeps([3,1])),"../../capability/transformation/tools_chosen_by_description.ts":()=>e(()=>import(`./tools_chosen_by_description-CJ5UpnsK.js`),__vite__mapDeps([4,1,5])),"../../capability/transformation/tools_chosen_by_ontology.ts":()=>e(()=>import(`./tools_chosen_by_ontology--bRNLgc5.js`),__vite__mapDeps([6,1,5]))}),E=`ToolTurnStatePort`,D=e=>{let[t,n]=e.split(`.`),r=S[n];if(t!==E||r===void 0)throw Error(`Unknown state constant: ${e}`);return r},O=`dependencies`,k=`conversation`,A=class e{request;dependencies;etl;static NAME=`tool_turn`;static CAPABILITY_ID_PREFIX=`org.ontobdc.tool.plugin.capability.transformation.target.`;active=S.UNDEFINED;requestId=``;conversation=null;constructor(e,t,n=new l){this.request=e,this.dependencies=t,this.etl=n}canTransitTo(e){return(w.config().states[this.active]?.on?.STEP??[]).some(t=>t.target===e)}performStateTransition(e){this.active=e}enoughToolsChosen(){let{minimumScore:e,confident:t}=this.dependencies.settings;return this.turn().scores.filter(t=>t.score>=e).length>=t}modelAskedForTools(){let e=this.turn().asked;if(!e)throw Error(`The model was not asked.`);return e.calls.length+e.problems.length>0}callsLeft(){return this.turn().calls<this.dependencies.settings.maxCalls}async execute(){this.requestId=crypto.randomUUID();let t=w.config();this.conversation={message:this.request.message,language:this.request.language,tools:[],scores:[],offered:[],messages:[],asked:null,records:[],calls:0},this.etl.write(e.NAME,this.requestId,O,{phase:`done`,entity:{},result:this.dependencies}),this.etl.write(e.NAME,this.requestId,k,{phase:`done`,entity:{},result:this.conversation});let n=e=>{if(e.type===`handler.enough_tools_chosen`)return()=>this.enoughToolsChosen()!==e.negated;if(e.type===`handler.model_asked_for_tools`)return()=>this.modelAskedForTools()!==e.negated;if(e.type===`handler.calls_left`)return()=>this.callsLeft()!==e.negated;let t=D(e.params.to_state);if(e.type===`handler.can_transit_to`)return()=>this.canTransitTo(t)!==e.negated;if(e.type===`handler.perform_state_transition`)return()=>this.performStateTransition(t);throw Error(`Unknown statechart call: ${e.type}`)},r=c({id:t.id,initial:t.initial,states:Object.fromEntries(Object.entries(t.states).map(([e,t])=>[e,{...t.type?{type:t.type}:{},meta:t.meta,...t.on?{on:{STEP:t.on.STEP.map(e=>({target:e.target,...e.guard?{guard:n(e.guard)}:{},...e.actions?{actions:e.actions.map(e=>n(e))}:{}}))}}:{}}]))}),i=s(r);i.start();try{for(;i.getSnapshot().status!==`done`;){let e=String(i.getSnapshot().value),r=(t.states[e]?.on?.STEP??[]).find(e=>!e.guard||n(e.guard)()===!0)?.target;if(r===void 0)throw Error(`The statechart has no way out of ${e}.`);if(t.states[r]?.type!==`final`&&await this.runCapability(r),i.send({type:`STEP`}),String(i.getSnapshot().value)===e)throw Error(`The statechart stayed in ${e} when it should have entered ${r}.`)}let e=this.turn(),r=e.asked?.text??``;if(this.active===S.ANSWERED&&r===``)throw Error(`The language model answered nothing.`);return{state:this.active,text:r,records:e.records}}finally{i.stop(),this.etl.clear(e.NAME,this.requestId)}}turn(){if(!this.conversation)throw Error(`The turn has not started.`);return this.conversation}async runCapability(t){let n=`${e.CAPABILITY_ID_PREFIX}${t}`;await new(await(this.capabilityFor(n)))().execute({requestId:this.requestId,machine:e.NAME,state:t,etl:this.etl,parameters:{message:this.request.message,language:this.request.language}})}async capabilityFor(e){for(let t of Object.values(T))for(let n of Object.values(await t())){let t=n?.METADATA;if(typeof n==`function`&&t?.id===e)return n}throw Error(`Tool turn capability not found: ${e}`)}},j=`presentation.assistant.tool.turn.requested`,M=`tool_on_tool_turn_requested`,N=new Map,P=new Map,F=(e,t,n)=>{let r=e.get(t);if(r)return r;let i=n();return e.set(t,i),i.catch(()=>{e.get(t)===i&&e.delete(t)}),i},I=class{static METADATA={id:M,logical_component:`tool`,description:`Answers a message of the person with a language model that may call the tools of InfoBIM, and publishes how the turn ended.`,arguments:[{listen:[j],valued:!0,parameter:`message`,description:`What the person wrote, with the language to answer in.`,type:`str`}]};request;constructor(e){this.request=e.payload}async run(){let e=this.request;if(!e?.requestId)throw Error(`The turn request has no requestId.`);try{await i();let n=await new A(e,this.dependencies(e)).execute();t.publish(`presentation.assistant.tool.turn.answered`,M,{requestId:e.requestId,state:n.state,text:n.text,calls:n.records})}catch(n){t.publish(`presentation.assistant.tool.turn.failed`,M,{requestId:e.requestId,message:n instanceof Error?n.message:String(n)})}}dependencies(e){return{model:x.current(),embed:o,executor:new y,settings:{minimumScore:n.number(`assistant.tool.minimumScore`),confident:n.number(`assistant.tool.confident`),offered:n.number(`assistant.tool.offered`),maxCalls:n.number(`assistant.tool.maxCalls`)},loadCatalog:e=>{let t=e.toLowerCase();return F(N,t,()=>p(M,t))},loadUtterances:e=>F(P,e,async()=>(await a(M,e)).utterances),...e.confirmMutations?{confirm:this.confirm(e.requestId)}:{}}}confirm(e){return n=>new Promise(r=>{let i=crypto.randomUUID(),a=t.subscribe(`presentation.assistant.tool.confirmation.answered`,e=>{e.payload?.confirmationId===i&&(a(),r(e.payload.allowed))});t.publish(`presentation.assistant.tool.confirmation.requested`,M,{requestId:e,confirmationId:i,name:n.name,arguments:n.arguments,argv:n.argv})})}};export{I as OnToolTurnRequested};