const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/access_token_recovered-Dp-VSjLf.js","assets/access-token-xtx0hssz.js","assets/access_token_remembered-Bdaz0tcx.js","assets/folder-DBkfL9Y8.js","assets/context_initialized--4VFJVnD.js","assets/command-B59-NGiY.js","assets/event-bus-CCxnOj4M.js","assets/i18n-BcETU5ft.js","assets/config-ghHSDfKu.js","assets/browser-tmivFPXG.js","assets/runtime-DwOx-HtW.js","assets/command-rewriter-e5fjEBV3.js","assets/rolldown-runtime-COiEfhsA.js","assets/remote-container-repository-BV6PgWR2.js","assets/person-headers-BeU13LVv.js","assets/python-sync-CeToe3ai.js","assets/container-file-repository-DYPXg7GE.js","assets/context_parameters_set-DY1RnQCF.js","assets/context-mjTdX_8D.js","assets/N3Parser-B_R4JZXu.js","assets/csv_tab_opened-TxMIAoIL.js","assets/file-metadata-CeeWuSbM.js","assets/docx_tab_opened-Dg2tVcyV.js","assets/entity_dataset_ready-CGNkGTSj.js","assets/entity_dataset_ready-B9z5SVr9.js","assets/entity-repository-DiX472y1.js","assets/command-request-B0C48rLQ.js","assets/container-format-C_cBZXN-.js","assets/container-command-Clg2bOvL.js","assets/entity_new_facade_found-DhnaJEPe.js","assets/entity_new_tab_opened-B1rwiOSL.js","assets/facade-labels-7yWa5iS-.js","assets/preload-helper-BZ1Pz5am.js","assets/entity-references-CsBHN69W.js","assets/entity_type_resolved-CSK_JKUO.js","assets/entity-group-type-BoV-N-Qw.js","assets/file_metadata_extracted-BxC6TCNK.js","assets/container-repository-Cg9Ob9hD.js","assets/file_opening_strategy_found-BaJB630T.js","assets/statechart-converter-BNudmnYF.js","assets/folder-CiiBDqhD.js","assets/heic_tab_opened-Dewq71_Y.js","assets/alternative-files-sOvkagvW.js","assets/document-iri-DR7QyOl0.js","assets/html_tab_opened-sOrvPyOA.js","assets/image_tab_opened-BelFe6Vp.js","assets/md_tab_opened-CGrsfScC.js","assets/pdf_tab_opened-Bpkd2kF8.js","assets/remote_container_inspected-BcTLonRZ.js","assets/remote_container_opened-DLAwWJMQ.js","assets/container-source-D7l757rc.js","assets/remote_container_origin_defined-DpSNFHey.js","assets/storage-0z6fhZ_u.js","assets/storage-Dj2142No.js","assets/storage_container_defined-DufGTazV.js","assets/storage-root-CUWmWiSM.js","assets/storage_root_defined-D8f8wMNT.js","assets/storage_root_defined_from_container-DW1iK24o.js","assets/temporary_folder_available-DwbckrAX.js","assets/txt_tab_opened-DB5917la.js","assets/workspace_container_created-lOS-ISOO.js","assets/workspace_container_healthy-D2f856p9.js","assets/xlsx_tab_opened-BryDIWof.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{t}from"./event-bus-CCxnOj4M.js";import{t as n}from"./command-request-B0C48rLQ.js";import{r,t as i}from"./state-transition-handler-CFF83UWi.js";import{n as a}from"./statechart-converter-BNudmnYF.js";import{t as o}from"./process-state-f_-tHYso.js";var s=`statechart:
  name: StandardNewEntity
  description: "Statechart for starting a new entity of any type: the dataset that holds it, its facade and the tab to fill it in."

  root state:
    name: standard_new_entity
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
          - target: entity_type_resolved
            guard: handler.can_transit_to(to_state = NewEntityProcessStatePort.ENTITY_TYPE_RESOLVED)
            action: handler.perform_state_transition(to_state = NewEntityProcessStatePort.ENTITY_TYPE_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = NewEntityProcessStatePort.UNDEFINED, to_state = NewEntityProcessStatePort.ENTITY_TYPE_RESOLVED)

      - name: entity_type_resolved
        label:
          en: "Entity Type Resolved"
          pt-br: "Tipo da Entidade Resolvido"
        description:
          en: "The type of the entity to create is known, from the request or from the group it names."
          pt-br: "O tipo da entidade a criar é conhecido, pelo pedido ou pelo grupo que ele nomeia."
        transitions:
          - target: entity_dataset_ready
            guard: handler.can_transit_to(to_state = NewEntityProcessStatePort.ENTITY_DATASET_READY)
            action: handler.perform_state_transition(to_state = NewEntityProcessStatePort.ENTITY_DATASET_READY)
            contract:
              - after: handler.validate_state_transition(from_state = NewEntityProcessStatePort.ENTITY_TYPE_RESOLVED, to_state = NewEntityProcessStatePort.ENTITY_DATASET_READY)

      - name: entity_dataset_ready
        label:
          en: "Entity Dataset Ready"
          pt-br: "Dataset da Entidade Pronto"
        description:
          en: "The container has a dataset that holds the entity; one is created, empty, when it had none."
          pt-br: "O contêiner tem um dataset que contém a entidade; se não tinha, um é criado, vazio."
        transitions:
          - target: entity_new_facade_found
            guard: handler.can_transit_to(to_state = NewEntityProcessStatePort.ENTITY_NEW_FACADE_FOUND)
            action: handler.perform_state_transition(to_state = NewEntityProcessStatePort.ENTITY_NEW_FACADE_FOUND)
            contract:
              - after: handler.validate_state_transition(from_state = NewEntityProcessStatePort.ENTITY_DATASET_READY, to_state = NewEntityProcessStatePort.ENTITY_NEW_FACADE_FOUND)

      - name: entity_new_facade_found
        label:
          en: "Entity New Facade Found"
          pt-br: "Fachada da Nova Entidade Encontrada"
        description:
          en: "The facade of the entity was read and allows creating instances; the form starts with the values of the request."
          pt-br: "A fachada da entidade foi lida e permite criar instâncias; o formulário começa com os valores do pedido."
        transitions:
          - target: entity_new_tab_opened
            guard: handler.can_transit_to(to_state = NewEntityProcessStatePort.ENTITY_NEW_TAB_OPENED)
            action: handler.perform_state_transition(to_state = NewEntityProcessStatePort.ENTITY_NEW_TAB_OPENED)
            contract:
              - after: handler.validate_state_transition(from_state = NewEntityProcessStatePort.ENTITY_NEW_FACADE_FOUND, to_state = NewEntityProcessStatePort.ENTITY_NEW_TAB_OPENED)

      - name: entity_new_tab_opened
        label:
          en: "Entity New Tab Opened"
          pt-br: "Aba da Nova Entidade Aberta"
        description:
          en: "The tab where the new entity is filled in was asked of the surface."
          pt-br: "A aba onde a nova entidade é preenchida foi pedida à superfície."
        type: final
`,c=class e extends o{static UNDEFINED=new e(`__undefined__`);static ENTITY_TYPE_RESOLVED=new e(`__entity_type_resolved__`);static ENTITY_DATASET_READY=new e(`__entity_dataset_ready__`);static ENTITY_NEW_FACADE_FOUND=new e(`__entity_new_facade_found__`);static ENTITY_NEW_TAB_OPENED=new e(`__entity_new_tab_opened__`);static getState(t){return o.named([e.UNDEFINED,e.ENTITY_TYPE_RESOLVED,e.ENTITY_DATASET_READY,e.ENTITY_NEW_FACADE_FOUND,e.ENTITY_NEW_TAB_OPENED],t)}},l=Object.assign({"../../capability/transformation/access_token_recovered.ts":()=>e(()=>import(`./access_token_recovered-Dp-VSjLf.js`),__vite__mapDeps([0,1])),"../../capability/transformation/access_token_remembered.ts":()=>e(()=>import(`./access_token_remembered-Bdaz0tcx.js`),__vite__mapDeps([2,1,3])),"../../capability/transformation/context_initialized.ts":()=>e(()=>import(`./context_initialized--4VFJVnD.js`),__vite__mapDeps([4,5,6,7,8,9,10,11,12,13,14,1,15,16,3])),"../../capability/transformation/context_parameters_set.ts":()=>e(()=>import(`./context_parameters_set-DY1RnQCF.js`),__vite__mapDeps([17,18,12,6,19,16,8,9,13,14,7,1,3])),"../../capability/transformation/csv_tab_opened.ts":()=>e(()=>import(`./csv_tab_opened-TxMIAoIL.js`),__vite__mapDeps([20,6,21])),"../../capability/transformation/docx_tab_opened.ts":()=>e(()=>import(`./docx_tab_opened-Dg2tVcyV.js`),__vite__mapDeps([22,6,21])),"../../capability/transformation/entity_dataset_ready.ts":()=>e(()=>import(`./entity_dataset_ready-CGNkGTSj.js`),__vite__mapDeps([23,24,6,25,26,27,28])),"../../capability/transformation/entity_new_facade_found.ts":()=>e(()=>import(`./entity_new_facade_found-DhnaJEPe.js`),__vite__mapDeps([29,25,6,26,24,27,28])),"../../capability/transformation/entity_new_tab_opened.ts":()=>e(()=>import(`./entity_new_tab_opened-B1rwiOSL.js`),__vite__mapDeps([30,6,7,8,9,31,32,33,25])),"../../capability/transformation/entity_type_resolved.ts":()=>e(()=>import(`./entity_type_resolved-CSK_JKUO.js`),__vite__mapDeps([34,25,6,35])),"../../capability/transformation/file_metadata_extracted.ts":()=>e(()=>import(`./file_metadata_extracted-BxC6TCNK.js`),__vite__mapDeps([36,6,37,16,12,8,9,13,14,7,1])),"../../capability/transformation/file_opening_strategy_found.ts":()=>e(()=>import(`./file_opening_strategy_found-BaJB630T.js`),__vite__mapDeps([38,32,6,21,39,9])),"../../capability/transformation/folder.ts":()=>e(()=>import(`./folder-CiiBDqhD.js`),__vite__mapDeps([40,3])),"../../capability/transformation/heic_tab_opened.ts":()=>e(()=>import(`./heic_tab_opened-Dewq71_Y.js`),__vite__mapDeps([41,6,7,8,9,37,42,19,16,12,13,14,1,43,21])),"../../capability/transformation/html_tab_opened.ts":()=>e(()=>import(`./html_tab_opened-sOrvPyOA.js`),__vite__mapDeps([44,6,21])),"../../capability/transformation/image_tab_opened.ts":()=>e(()=>import(`./image_tab_opened-BelFe6Vp.js`),__vite__mapDeps([45,6,21])),"../../capability/transformation/md_tab_opened.ts":()=>e(()=>import(`./md_tab_opened-CGrsfScC.js`),__vite__mapDeps([46,6,21])),"../../capability/transformation/pdf_tab_opened.ts":()=>e(()=>import(`./pdf_tab_opened-Bpkd2kF8.js`),__vite__mapDeps([47,6,21])),"../../capability/transformation/remote_container_inspected.ts":()=>e(()=>import(`./remote_container_inspected-BcTLonRZ.js`),__vite__mapDeps([48,8,9,13,6,14,7,1,3])),"../../capability/transformation/remote_container_opened.ts":()=>e(()=>import(`./remote_container_opened-DLAwWJMQ.js`),__vite__mapDeps([49,6,16,12,8,9,13,14,7,1,50,27,5,10,11,15,3])),"../../capability/transformation/remote_container_origin_defined.ts":()=>e(()=>import(`./remote_container_origin_defined-DpSNFHey.js`),__vite__mapDeps([51,16,12,8,9,13,6,14,7,1,3])),"../../capability/transformation/storage.ts":()=>e(()=>import(`./storage-0z6fhZ_u.js`),__vite__mapDeps([52,53,27])),"../../capability/transformation/storage_container_defined.ts":()=>e(()=>import(`./storage_container_defined-DufGTazV.js`),__vite__mapDeps([54,6,53,27,55,16,12,8,9,13,14,7,1,5,10,11,15])),"../../capability/transformation/storage_root_defined.ts":()=>e(()=>import(`./storage_root_defined-D8f8wMNT.js`),__vite__mapDeps([56,6,53,27,55,16,12,8,9,13,14,7,1,5,10,11,15])),"../../capability/transformation/storage_root_defined_from_container.ts":()=>e(()=>import(`./storage_root_defined_from_container-DW1iK24o.js`),__vite__mapDeps([57,55,16,12,8,9,13,6,14,7,1,27,5,10,11,15,53])),"../../capability/transformation/temporary_folder_available.ts":()=>e(()=>import(`./temporary_folder_available-DwbckrAX.js`),__vite__mapDeps([58,16,12,8,9,13,6,14,7,1,3])),"../../capability/transformation/txt_tab_opened.ts":()=>e(()=>import(`./txt_tab_opened-DB5917la.js`),__vite__mapDeps([59,6,21])),"../../capability/transformation/workspace_container_created.ts":()=>e(()=>import(`./workspace_container_created-lOS-ISOO.js`),__vite__mapDeps([60,55,16,12,8,9,13,6,14,7,1,27,5,10,11,15,53])),"../../capability/transformation/workspace_container_healthy.ts":()=>e(()=>import(`./workspace_container_healthy-D2f856p9.js`),__vite__mapDeps([61,55,16,12,8,9,13,6,14,7,1,27,5,10,11,15,53])),"../../capability/transformation/xlsx_tab_opened.ts":()=>e(()=>import(`./xlsx_tab_opened-BryDIWof.js`),__vite__mapDeps([62,6,21]))}),u=class extends r{},d=class e extends i{static NAME=`new_entity`;static CAPABILITY_ID_PREFIX=`org.ontobdc.container.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`NewEntityProcessStatePort`;static FINAL_STATE=c.ENTITY_NEW_TAB_OPENED;constructor(t){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:a(s),states:c,capabilities:l,evaluator:u},{entityType:t.entityType,group:t.group,values:JSON.stringify(t.values??{}),reference:t.reference?JSON.stringify(t.reference):void 0})}execute(){return this.run(()=>this.currentState)}},f=`presentation.entity.new.requested`,p=`container_on_entity_new_requested`,m=class{static METADATA={id:p,logical_component:`container`,description:`Starts a new entity of any type: makes sure the container has its dataset, reads its facade and opens the tab to fill it in.`,arguments:[{listen:[f],valued:!0,parameter:`entityType`,description:`Type of the entity to create. Optional when the request names a group.`,type:`str`},{listen:[f],valued:!0,parameter:`group`,description:`Path, in the container, of a dataset that holds entities of the type. Optional when the request names the type.`,type:`str`}]};request;constructor(e){this.request=e.payload}async run(){if(!this.request?.entityType&&!this.request?.group)throw Error(`The request for a new entity carries neither a type nor a group.`);try{await new d(this.request).execute()}catch(e){t.publish(`presentation.entity.new.failed`,p,{message:n(e)})}}};export{m as OnEntityNewRequested};