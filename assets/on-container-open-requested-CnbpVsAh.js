const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/access_token_recovered-Dp-VSjLf.js","assets/access-token-xtx0hssz.js","assets/access_token_remembered-Bdaz0tcx.js","assets/folder-DBkfL9Y8.js","assets/context_initialized--4VFJVnD.js","assets/command-B59-NGiY.js","assets/event-bus-CCxnOj4M.js","assets/i18n-BcETU5ft.js","assets/config-ghHSDfKu.js","assets/browser-tmivFPXG.js","assets/runtime-DwOx-HtW.js","assets/command-rewriter-e5fjEBV3.js","assets/rolldown-runtime-COiEfhsA.js","assets/remote-container-repository-BV6PgWR2.js","assets/person-headers-BeU13LVv.js","assets/python-sync-CeToe3ai.js","assets/container-file-repository-DYPXg7GE.js","assets/context_parameters_set-DY1RnQCF.js","assets/context-mjTdX_8D.js","assets/N3Parser-B_R4JZXu.js","assets/csv_tab_opened-TxMIAoIL.js","assets/file-metadata-CeeWuSbM.js","assets/docx_tab_opened-Dg2tVcyV.js","assets/entity_dataset_ready-CGNkGTSj.js","assets/entity_dataset_ready-B9z5SVr9.js","assets/entity-repository-DiX472y1.js","assets/command-request-B0C48rLQ.js","assets/container-format-C_cBZXN-.js","assets/container-command-Clg2bOvL.js","assets/entity_new_facade_found-DhnaJEPe.js","assets/entity_new_tab_opened-B1rwiOSL.js","assets/facade-labels-7yWa5iS-.js","assets/preload-helper-BZ1Pz5am.js","assets/entity-references-CsBHN69W.js","assets/entity_type_resolved-CSK_JKUO.js","assets/entity-group-type-BoV-N-Qw.js","assets/file_metadata_extracted-BxC6TCNK.js","assets/container-repository-Cg9Ob9hD.js","assets/file_opening_strategy_found-BaJB630T.js","assets/statechart-converter-BNudmnYF.js","assets/folder-CiiBDqhD.js","assets/heic_tab_opened-Dewq71_Y.js","assets/alternative-files-sOvkagvW.js","assets/document-iri-DR7QyOl0.js","assets/html_tab_opened-sOrvPyOA.js","assets/image_tab_opened-BelFe6Vp.js","assets/md_tab_opened-CGrsfScC.js","assets/pdf_tab_opened-Bpkd2kF8.js","assets/remote_container_inspected-BcTLonRZ.js","assets/remote_container_opened-DLAwWJMQ.js","assets/container-source-D7l757rc.js","assets/remote_container_origin_defined-DpSNFHey.js","assets/storage-0z6fhZ_u.js","assets/storage-Dj2142No.js","assets/storage_container_defined-DufGTazV.js","assets/storage-root-CUWmWiSM.js","assets/storage_root_defined-D8f8wMNT.js","assets/storage_root_defined_from_container-DW1iK24o.js","assets/temporary_folder_available-DwbckrAX.js","assets/txt_tab_opened-DB5917la.js","assets/workspace_container_created-lOS-ISOO.js","assets/workspace_container_healthy-D2f856p9.js","assets/xlsx_tab_opened-BryDIWof.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{t}from"./event-bus-CCxnOj4M.js";import{t as n}from"./runtime-DwOx-HtW.js";import{r,t as i}from"./state-transition-handler-CFF83UWi.js";import{n as a}from"./statechart-converter-BNudmnYF.js";import{t as o}from"./process-state-f_-tHYso.js";import{a as s}from"./storage-Dj2142No.js";import{n as c}from"./storage-root-CUWmWiSM.js";import{n as l,t as u}from"./container-source-D7l757rc.js";var d=`statechart:
  name: StandardOpenContainer
  description: "Statechart for opening a container of the workspace from the browser."

  root state:
    name: standard_open_container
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
          - target: storage_container_defined
            guard: handler.can_transit_to(to_state = OpenContainerProcessStatePort.STORAGE_CONTAINER_DEFINED)
            action: handler.perform_state_transition(to_state = OpenContainerProcessStatePort.STORAGE_CONTAINER_DEFINED)
            contract:
              - after: handler.validate_state_transition(from_state = OpenContainerProcessStatePort.UNDEFINED, to_state = OpenContainerProcessStatePort.STORAGE_CONTAINER_DEFINED)

      - name: storage_container_defined
        label:
          en: "Storage Container Defined"
          pt-br: "Contêiner do Armazenamento Definido"
        description:
          en: "The person picked the folder of the container."
          pt-br: "A pessoa escolheu a pasta do contêiner."
        transitions:
          - target: storage_root_defined_from_container
            guard: handler.can_transit_to(to_state = OpenContainerProcessStatePort.STORAGE_ROOT_DEFINED_FROM_CONTAINER)
            action: handler.perform_state_transition(to_state = OpenContainerProcessStatePort.STORAGE_ROOT_DEFINED_FROM_CONTAINER)
            contract:
              - after: handler.validate_state_transition(from_state = OpenContainerProcessStatePort.STORAGE_CONTAINER_DEFINED, to_state = OpenContainerProcessStatePort.STORAGE_ROOT_DEFINED_FROM_CONTAINER)

      - name: storage_root_defined_from_container
        label:
          en: "Storage Root Defined From Container"
          pt-br: "Raiz do Armazenamento Definida a partir do Contêiner"
        description:
          en: "The parent of the folder of the container is the working folder, and has a root of the workspace."
          pt-br: "O diretório pai da pasta do contêiner é a pasta de trabalho e tem uma raiz do espaço de trabalho."
        transitions:
          - target: workspace_container_created
            guard: handler.can_transit_to(to_state = OpenContainerProcessStatePort.WORKSPACE_CONTAINER_CREATED)
            action: handler.perform_state_transition(to_state = OpenContainerProcessStatePort.WORKSPACE_CONTAINER_CREATED)
            contract:
              - after: handler.validate_state_transition(from_state = OpenContainerProcessStatePort.STORAGE_ROOT_DEFINED_FROM_CONTAINER, to_state = OpenContainerProcessStatePort.WORKSPACE_CONTAINER_CREATED)

      - name: workspace_container_created
        label:
          en: "Workspace Container Created"
          pt-br: "Contêiner do Espaço de Trabalho Criado"
        description:
          en: "The folder of the container is in the listing of the workspace."
          pt-br: "A pasta do contêiner está na listagem do espaço de trabalho."
        transitions:
          - target: workspace_container_healthy
            guard: handler.can_transit_to(to_state = OpenContainerProcessStatePort.WORKSPACE_CONTAINER_HEALTHY)
            action: handler.perform_state_transition(to_state = OpenContainerProcessStatePort.WORKSPACE_CONTAINER_HEALTHY)
            contract:
              - after: handler.validate_state_transition(from_state = OpenContainerProcessStatePort.WORKSPACE_CONTAINER_CREATED, to_state = OpenContainerProcessStatePort.WORKSPACE_CONTAINER_HEALTHY)

      - name: workspace_container_healthy
        label:
          en: "Workspace Container Healthy"
          pt-br: "Contêiner do Espaço de Trabalho Saudável"
        description:
          en: "The container was refreshed to match the files it holds."
          pt-br: "O contêiner foi atualizado para refletir os arquivos que contém."
        type: final
`,f=class e extends o{static UNDEFINED=new e(`__undefined__`);static STORAGE_CONTAINER_DEFINED=new e(`__storage_container_defined__`);static STORAGE_ROOT_DEFINED_FROM_CONTAINER=new e(`__storage_root_defined_from_container__`);static WORKSPACE_CONTAINER_CREATED=new e(`__workspace_container_created__`);static WORKSPACE_CONTAINER_HEALTHY=new e(`__workspace_container_healthy__`);static getState(t){return o.named([e.UNDEFINED,e.STORAGE_CONTAINER_DEFINED,e.STORAGE_ROOT_DEFINED_FROM_CONTAINER,e.WORKSPACE_CONTAINER_CREATED,e.WORKSPACE_CONTAINER_HEALTHY],t)}},p=Object.assign({"../../capability/transformation/access_token_recovered.ts":()=>e(()=>import(`./access_token_recovered-Dp-VSjLf.js`),__vite__mapDeps([0,1])),"../../capability/transformation/access_token_remembered.ts":()=>e(()=>import(`./access_token_remembered-Bdaz0tcx.js`),__vite__mapDeps([2,1,3])),"../../capability/transformation/context_initialized.ts":()=>e(()=>import(`./context_initialized--4VFJVnD.js`),__vite__mapDeps([4,5,6,7,8,9,10,11,12,13,14,1,15,16,3])),"../../capability/transformation/context_parameters_set.ts":()=>e(()=>import(`./context_parameters_set-DY1RnQCF.js`),__vite__mapDeps([17,18,12,6,19,16,8,9,13,14,7,1,3])),"../../capability/transformation/csv_tab_opened.ts":()=>e(()=>import(`./csv_tab_opened-TxMIAoIL.js`),__vite__mapDeps([20,6,21])),"../../capability/transformation/docx_tab_opened.ts":()=>e(()=>import(`./docx_tab_opened-Dg2tVcyV.js`),__vite__mapDeps([22,6,21])),"../../capability/transformation/entity_dataset_ready.ts":()=>e(()=>import(`./entity_dataset_ready-CGNkGTSj.js`),__vite__mapDeps([23,24,6,25,26,27,28])),"../../capability/transformation/entity_new_facade_found.ts":()=>e(()=>import(`./entity_new_facade_found-DhnaJEPe.js`),__vite__mapDeps([29,25,6,26,24,27,28])),"../../capability/transformation/entity_new_tab_opened.ts":()=>e(()=>import(`./entity_new_tab_opened-B1rwiOSL.js`),__vite__mapDeps([30,6,7,8,9,31,32,33,25])),"../../capability/transformation/entity_type_resolved.ts":()=>e(()=>import(`./entity_type_resolved-CSK_JKUO.js`),__vite__mapDeps([34,25,6,35])),"../../capability/transformation/file_metadata_extracted.ts":()=>e(()=>import(`./file_metadata_extracted-BxC6TCNK.js`),__vite__mapDeps([36,6,37,16,12,8,9,13,14,7,1])),"../../capability/transformation/file_opening_strategy_found.ts":()=>e(()=>import(`./file_opening_strategy_found-BaJB630T.js`),__vite__mapDeps([38,32,6,21,39,9])),"../../capability/transformation/folder.ts":()=>e(()=>import(`./folder-CiiBDqhD.js`),__vite__mapDeps([40,3])),"../../capability/transformation/heic_tab_opened.ts":()=>e(()=>import(`./heic_tab_opened-Dewq71_Y.js`),__vite__mapDeps([41,6,7,8,9,37,42,19,16,12,13,14,1,43,21])),"../../capability/transformation/html_tab_opened.ts":()=>e(()=>import(`./html_tab_opened-sOrvPyOA.js`),__vite__mapDeps([44,6,21])),"../../capability/transformation/image_tab_opened.ts":()=>e(()=>import(`./image_tab_opened-BelFe6Vp.js`),__vite__mapDeps([45,6,21])),"../../capability/transformation/md_tab_opened.ts":()=>e(()=>import(`./md_tab_opened-CGrsfScC.js`),__vite__mapDeps([46,6,21])),"../../capability/transformation/pdf_tab_opened.ts":()=>e(()=>import(`./pdf_tab_opened-Bpkd2kF8.js`),__vite__mapDeps([47,6,21])),"../../capability/transformation/remote_container_inspected.ts":()=>e(()=>import(`./remote_container_inspected-BcTLonRZ.js`),__vite__mapDeps([48,8,9,13,6,14,7,1,3])),"../../capability/transformation/remote_container_opened.ts":()=>e(()=>import(`./remote_container_opened-DLAwWJMQ.js`),__vite__mapDeps([49,6,16,12,8,9,13,14,7,1,50,27,5,10,11,15,3])),"../../capability/transformation/remote_container_origin_defined.ts":()=>e(()=>import(`./remote_container_origin_defined-DpSNFHey.js`),__vite__mapDeps([51,16,12,8,9,13,6,14,7,1,3])),"../../capability/transformation/storage.ts":()=>e(()=>import(`./storage-0z6fhZ_u.js`),__vite__mapDeps([52,53,27])),"../../capability/transformation/storage_container_defined.ts":()=>e(()=>import(`./storage_container_defined-DufGTazV.js`),__vite__mapDeps([54,6,53,27,55,16,12,8,9,13,14,7,1,5,10,11,15])),"../../capability/transformation/storage_root_defined.ts":()=>e(()=>import(`./storage_root_defined-D8f8wMNT.js`),__vite__mapDeps([56,6,53,27,55,16,12,8,9,13,14,7,1,5,10,11,15])),"../../capability/transformation/storage_root_defined_from_container.ts":()=>e(()=>import(`./storage_root_defined_from_container-DW1iK24o.js`),__vite__mapDeps([57,55,16,12,8,9,13,6,14,7,1,27,5,10,11,15,53])),"../../capability/transformation/temporary_folder_available.ts":()=>e(()=>import(`./temporary_folder_available-DwbckrAX.js`),__vite__mapDeps([58,16,12,8,9,13,6,14,7,1,3])),"../../capability/transformation/txt_tab_opened.ts":()=>e(()=>import(`./txt_tab_opened-DB5917la.js`),__vite__mapDeps([59,6,21])),"../../capability/transformation/workspace_container_created.ts":()=>e(()=>import(`./workspace_container_created-lOS-ISOO.js`),__vite__mapDeps([60,55,16,12,8,9,13,6,14,7,1,27,5,10,11,15,53])),"../../capability/transformation/workspace_container_healthy.ts":()=>e(()=>import(`./workspace_container_healthy-D2f856p9.js`),__vite__mapDeps([61,55,16,12,8,9,13,6,14,7,1,27,5,10,11,15,53])),"../../capability/transformation/xlsx_tab_opened.ts":()=>e(()=>import(`./xlsx_tab_opened-BryDIWof.js`),__vite__mapDeps([62,6,21]))}),m=class extends r{},h=class e extends i{static NAME=`open_container`;static CAPABILITY_ID_PREFIX=`org.ontobdc.container.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`OpenContainerProcessStatePort`;static FINAL_STATE=f.WORKSPACE_CONTAINER_HEALTHY;container;constructor(){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:a(d),states:f,capabilities:p,evaluator:m},{})}execute(){return this.run(()=>this.currentState,()=>{this.container=new c({etl:this.context.etl,requestId:this.context.requestId,machine:e.NAME}).containerFolder()})}containerFolder(){return this.container}},g=`presentation.container.open.requested`,_=`container_on_open_requested`,v=e=>e instanceof Error?e.message:String(e),y=class{static METADATA={id:_,logical_component:`container`,description:`Opens the container folder the person picks and reports the result.`,arguments:[{listen:[g],valued:!1,description:`The person asked to open a container folder.`,type:`str`}]};async run(){n.isServer()?this.failed(`unsupported`,null,Error(`A folder of this computer cannot be opened: this application runs its commands at the server, and opens its projects.`)):window.showDirectoryPicker?await this.chooseFolder():await this.chooseReadOnly()}async chooseFolder(){try{let e=new h;await e.execute();let t=e.containerFolder();if(!t)throw Error(`There is no folder of the container to open.`);await l(u(t),_,`local`)}catch(e){e instanceof s?t.publish(`presentation.container.open.cancelled`,_):this.failed(`read-error`,null,e)}}async chooseReadOnly(){let e=document.createElement(`input`);e.type=`file`,e.webkitdirectory=!0,e.hidden=!0,document.body.append(e),await new Promise(n=>{let r=()=>e.remove();e.addEventListener(`cancel`,()=>{r(),t.publish(`presentation.container.open.cancelled`,_),n()},{once:!0}),e.addEventListener(`change`,()=>{let i=Array.from(e.files??[]);if(r(),!i.length){t.publish(`presentation.container.open.cancelled`,_),n();return}let a=i[0].webkitRelativePath.split(`/`)[0],o=new Map(i.map(e=>[e.webkitRelativePath.slice(a.length+1),e]));l({name:a,access:`read`,location:`/storage/${a}`,read:async e=>o.get(e)??null,mount:async e=>({path:e,files:await Promise.all([...o].filter(([e])=>e.startsWith(`.__ontobdc__/`)).map(async([e,t])=>({path:e,data:await t.arrayBuffer()})))})},_,`local`).finally(n)},{once:!0}),e.click()})}failed(e,n,r){t.publish(`presentation.container.open.failed`,_,{reason:e,name:n,...r===void 0?{}:{message:v(r)}})}};export{y as OnContainerOpenRequested};