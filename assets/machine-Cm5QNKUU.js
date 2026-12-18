const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/drawing_federated-BZtfmlZr.js","assets/command-request-D4luc9fE.js","assets/event-bus-CCxnOj4M.js","assets/drawing_file_chosen-B_KztSjw.js","assets/paper-drawing-QfjzvvdS.js","assets/pdf-pages-BuPaOXn-.js","assets/preload-helper-BZ1Pz5am.js","assets/i18n-CSrBU3xu.js","assets/config-DjKubvgx.js","assets/browser-tmivFPXG.js","assets/container-documents-C6J10eo6.js","assets/container-origin-0BtM9TDk.js","assets/rolldown-runtime-COiEfhsA.js","assets/remote-container-repository-D12o18Xp.js","assets/person-headers-DmKre7rN.js","assets/access-token-xtx0hssz.js","assets/container-format-C_cBZXN-.js","assets/N3Parser-B_R4JZXu.js","assets/document-picker-BDjnJZiz.js","assets/container-repository-Cg9Ob9hD.js","assets/file-thumbnails-BLwPOscq.js","assets/alternative-files-DvQFUar_.js","assets/document-iri-DR7QyOl0.js","assets/heic-convert-NkrQO9sw.js","assets/view-toggle-SJAVQwEE.js","assets/port-Dz-vQWRo.js","assets/drawing_placement_chosen-CCUWjhr7.js","assets/federated-storeys-D7PWDRvG.js","assets/drawings_listed-DMNFgfLD.js","assets/container-command-Clg2bOvL.js","assets/dwg_tab_opened-PtgMmjrG.js","assets/file-metadata-CeeWuSbM.js","assets/dxf_tab_opened-CS1lADdQ.js","assets/ifc_element_entity_attached-DYIYL9Mt.js","assets/entity-repository-DA4aFQYq.js","assets/ifc_element_entity_tab_opened-ChCMgDOV.js","assets/ifc_element_fields_saved-Bu40jUJa.js","assets/entity-field-key-BGLzPUMo.js","assets/ifc_element_highlighted-Dw7mwTPx.js","assets/ifc-view-repository-DVhPPnlL.js","assets/ifc_element_identified-CO9JKTpT.js","assets/ifc_element_inspected-CAP0gc8I.js","assets/ifc_element_property_sets_completed-CCVrpcSg.js","assets/ifc-labels-DvOzB3zi.js","assets/ifc_element_property_sets_listed-CdPzU4xC.js","assets/ifc_element_property_sets_saved-D4flWeNO.js","assets/ifc-units-CamVcj88.js","assets/ifc_element_selected-rKlTg8Oh.js","assets/ifc_mesh_picked-ANNLPrFS.js","assets/ifc_project_name_checked-FZyRx7Z_.js","assets/project-title-Cp_2pQyM.js","assets/ifc_project_title_saved-CChBZHn6.js","assets/ifc_project_units_listed-0VAGPLVO.js","assets/ifc_project_units_saved-iYScNgqi.js","assets/ifc_tab_opened-EAWyehM1.js","assets/ifc_view_found-CX7h1Rvi.js","assets/inspected_element_identified-5btCzZu9.js","assets/no-ifc-element-at-click-CEzW-6bh.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{n as t,t as n}from"./xstate.esm-DgcPd8j5.js";import{t as r}from"./etl-32fpJKfx.js";import{n as i,r as a}from"./statechart-converter-55GVA_qc.js";var o={UNDEFINED:`undefined`,INSPECTED_ELEMENT_IDENTIFIED:`inspected_element_identified`,IFC_ELEMENT_INSPECTED:`ifc_element_inspected`,IFC_ELEMENT_PROPERTY_SETS_LISTED:`ifc_element_property_sets_listed`,IFC_ELEMENT_PROPERTY_SETS_COMPLETED:`ifc_element_property_sets_completed`,IFC_PROJECT_UNITS_LISTED:`ifc_project_units_listed`,IFC_ELEMENT_ENTITY_ATTACHED:`ifc_element_entity_attached`,IFC_ELEMENT_ENTITY_TAB_OPENED:`ifc_element_entity_tab_opened`},s=`statechart:
  name: IfcElementInspection
  description: "Inspect the element double clicked in the 3D view of an IFC tab, add its property sets and the ones that apply to its class (and the units, when it is the IfcProject), and open it as an entity."

  root state:
    name: ifc_element_inspection
    initial: undefined

    states:
      - name: undefined
        label:
          en: "Undefined"
          pt-br: "Indefinido"
        description:
          en: "Initial state before the element at the double click was identified."
          pt-br: "Estado inicial antes de o elemento do duplo clique ser identificado."
        transitions:
          - target: inspected_element_identified
            guard: handler.can_transit_to(to_state = IfcElementInspectionStatePort.INSPECTED_ELEMENT_IDENTIFIED)
            action: handler.perform_state_transition(to_state = IfcElementInspectionStatePort.INSPECTED_ELEMENT_IDENTIFIED)

      - name: inspected_element_identified
        label:
          en: "Inspected Element Identified"
          pt-br: "Elemento a Inspecionar Identificado"
        description:
          en: "The element drawn at the double click was identified: its GlobalId and its name."
          pt-br: "O elemento desenhado no duplo clique foi identificado: seu GlobalId e seu nome."
        transitions:
          - target: ifc_element_inspected
            guard: handler.can_transit_to(to_state = IfcElementInspectionStatePort.IFC_ELEMENT_INSPECTED)
            action: handler.perform_state_transition(to_state = IfcElementInspectionStatePort.IFC_ELEMENT_INSPECTED)

      - name: ifc_element_inspected
        label:
          en: "IFC Element Inspected"
          pt-br: "Elemento IFC Inspecionado"
        description:
          en: "InfoBIM answered the inspection of the element, \`infobim ifc --guid <GlobalId> --ifc-model-path <file> --inspect\`, with the element as an entity."
          pt-br: "O InfoBIM respondeu a inspeção do elemento, \`infobim ifc --guid <GlobalId> --ifc-model-path <arquivo> --inspect\`, com o elemento como uma entidade."
        transitions:
          - target: ifc_element_property_sets_listed
            guard: handler.can_transit_to(to_state = IfcElementInspectionStatePort.IFC_ELEMENT_PROPERTY_SETS_LISTED)
            action: handler.perform_state_transition(to_state = IfcElementInspectionStatePort.IFC_ELEMENT_PROPERTY_SETS_LISTED)

      - name: ifc_element_property_sets_listed
        label:
          en: "IFC Element Property Sets Listed"
          pt-br: "Property Sets do Elemento IFC Listados"
        description:
          en: "InfoBIM listed the property sets the element has, \`infobim ifc --guid <GlobalId> --ifc-model-path <file> --pset\`, and they were put in the entity the inspection answered, each set as a group."
          pt-br: "O InfoBIM listou os property sets que o elemento tem, \`infobim ifc --guid <GlobalId> --ifc-model-path <arquivo> --pset\`, e eles foram postos na entidade que a inspeção respondeu, cada set como um grupo."
        transitions:
          - target: ifc_element_property_sets_completed
            guard: handler.can_transit_to(to_state = IfcElementInspectionStatePort.IFC_ELEMENT_PROPERTY_SETS_COMPLETED)
            action: handler.perform_state_transition(to_state = IfcElementInspectionStatePort.IFC_ELEMENT_PROPERTY_SETS_COMPLETED)

      - name: ifc_element_property_sets_completed
        label:
          en: "IFC Element Property Sets Completed"
          pt-br: "Property Sets do Elemento IFC Completados"
        description:
          en: "InfoBIM described the class of the element, \`infobim ifc --ifc-class <class> --describe\`, and every property of every property set and quantity set that applies to the class is in the entity, the ones the element has no value for with none."
          pt-br: "O InfoBIM descreveu a classe do elemento, \`infobim ifc --ifc-class <classe> --describe\`, e toda propriedade de todo property set e quantity set que se aplica à classe está na entidade, as que o elemento não tem valor com nenhum."
        transitions:
          - target: ifc_project_units_listed
            guard: handler.can_transit_to(to_state = IfcElementInspectionStatePort.IFC_PROJECT_UNITS_LISTED)
            action: handler.perform_state_transition(to_state = IfcElementInspectionStatePort.IFC_PROJECT_UNITS_LISTED)

      - name: ifc_project_units_listed
        label:
          en: "IfcProject Units Listed"
          pt-br: "Unidades do IfcProject Listadas"
        description:
          en: "InfoBIM listed the units of the IfcProject, \`infobim ifc --guid <GlobalId> --ifc-model-path <dataset> --units\`, a field for every type of unit of IFC, and they were put in the entity as one more group, after the property sets. Only the IfcProject has units: the entity of any other element goes on as it is."
          pt-br: "O InfoBIM listou as unidades do IfcProject, \`infobim ifc --guid <GlobalId> --ifc-model-path <dataset> --units\`, um campo para cada tipo de unidade do IFC, e elas foram postas na entidade como mais um grupo, depois dos property sets. Só o IfcProject tem unidades: a entidade de qualquer outro elemento segue como está."
        transitions:
          - target: ifc_element_entity_attached
            guard: handler.can_transit_to(to_state = IfcElementInspectionStatePort.IFC_ELEMENT_ENTITY_ATTACHED)
            action: handler.perform_state_transition(to_state = IfcElementInspectionStatePort.IFC_ELEMENT_ENTITY_ATTACHED)

      - name: ifc_element_entity_attached
        label:
          en: "IFC Element Entity Attached"
          pt-br: "Entidade do Elemento IFC Anexada"
        description:
          en: "The entity, with its property sets and, for the IfcProject, its units, is in the repository of entities, and it was published."
          pt-br: "A entidade, com seus property sets e, no IfcProject, suas unidades, está no repositório de entidades, e foi publicada."
        transitions:
          - target: ifc_element_entity_tab_opened
            guard: handler.can_transit_to(to_state = IfcElementInspectionStatePort.IFC_ELEMENT_ENTITY_TAB_OPENED)
            action: handler.perform_state_transition(to_state = IfcElementInspectionStatePort.IFC_ELEMENT_ENTITY_TAB_OPENED)

      - name: ifc_element_entity_tab_opened
        label:
          en: "IFC Element Entity Tab Opened"
          pt-br: "Aba da Entidade do Elemento IFC Aberta"
        description:
          en: "The tab of the entity of the element was asked to open."
          pt-br: "A abertura da aba da entidade do elemento foi pedida."
        type: final
`,c=class e{static config(){return i(s)}static sequence(){return a(e.config())}},l=Object.assign({"../../capability/transformation/drawing_federated.ts":()=>e(()=>import(`./drawing_federated-BZtfmlZr.js`),__vite__mapDeps([0,1,2])),"../../capability/transformation/drawing_file_chosen.ts":()=>e(()=>import(`./drawing_file_chosen-B_KztSjw.js`),__vite__mapDeps([3,4,5,6,7,2,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25])),"../../capability/transformation/drawing_placement_chosen.ts":()=>e(()=>import(`./drawing_placement_chosen-CCUWjhr7.js`),__vite__mapDeps([26,7,2,8,9,19,11,12,13,14,15,27,17,4,5,6,25])),"../../capability/transformation/drawings_listed.ts":()=>e(()=>import(`./drawings_listed-DMNFgfLD.js`),__vite__mapDeps([28,1,2,29])),"../../capability/transformation/dwg_tab_opened.ts":()=>e(()=>import(`./dwg_tab_opened-PtgMmjrG.js`),__vite__mapDeps([30,2,31])),"../../capability/transformation/dxf_tab_opened.ts":()=>e(()=>import(`./dxf_tab_opened-CS1lADdQ.js`),__vite__mapDeps([32,2,31])),"../../capability/transformation/ifc_element_entity_attached.ts":()=>e(()=>import(`./ifc_element_entity_attached-DYIYL9Mt.js`),__vite__mapDeps([33,2,34])),"../../capability/transformation/ifc_element_entity_tab_opened.ts":()=>e(()=>import(`./ifc_element_entity_tab_opened-ChCMgDOV.js`),__vite__mapDeps([35,2])),"../../capability/transformation/ifc_element_fields_saved.ts":()=>e(()=>import(`./ifc_element_fields_saved-Bu40jUJa.js`),__vite__mapDeps([36,34,2,1,29,37])),"../../capability/transformation/ifc_element_highlighted.ts":()=>e(()=>import(`./ifc_element_highlighted-Dw7mwTPx.js`),__vite__mapDeps([38,39])),"../../capability/transformation/ifc_element_identified.ts":()=>e(()=>import(`./ifc_element_identified-CO9JKTpT.js`),__vite__mapDeps([40,39])),"../../capability/transformation/ifc_element_inspected.ts":()=>e(()=>import(`./ifc_element_inspected-CAP0gc8I.js`),__vite__mapDeps([41,16,1,2,39])),"../../capability/transformation/ifc_element_property_sets_completed.ts":()=>e(()=>import(`./ifc_element_property_sets_completed-CCVrpcSg.js`),__vite__mapDeps([42,1,2,43])),"../../capability/transformation/ifc_element_property_sets_listed.ts":()=>e(()=>import(`./ifc_element_property_sets_listed-CdPzU4xC.js`),__vite__mapDeps([44,1,2,39,43])),"../../capability/transformation/ifc_element_property_sets_saved.ts":()=>e(()=>import(`./ifc_element_property_sets_saved-D4flWeNO.js`),__vite__mapDeps([45,34,2,1,37,46,43])),"../../capability/transformation/ifc_element_selected.ts":()=>e(()=>import(`./ifc_element_selected-rKlTg8Oh.js`),__vite__mapDeps([47,2])),"../../capability/transformation/ifc_mesh_picked.ts":()=>e(()=>import(`./ifc_mesh_picked-ANNLPrFS.js`),__vite__mapDeps([48,39])),"../../capability/transformation/ifc_project_name_checked.ts":()=>e(()=>import(`./ifc_project_name_checked-FZyRx7Z_.js`),__vite__mapDeps([49,34,2,50])),"../../capability/transformation/ifc_project_title_saved.ts":()=>e(()=>import(`./ifc_project_title_saved-CChBZHn6.js`),__vite__mapDeps([51,16,34,2,1,50])),"../../capability/transformation/ifc_project_units_listed.ts":()=>e(()=>import(`./ifc_project_units_listed-0VAGPLVO.js`),__vite__mapDeps([52,1,2,46,43])),"../../capability/transformation/ifc_project_units_saved.ts":()=>e(()=>import(`./ifc_project_units_saved-iYScNgqi.js`),__vite__mapDeps([53,34,2,1,37,46,43])),"../../capability/transformation/ifc_tab_opened.ts":()=>e(()=>import(`./ifc_tab_opened-EAWyehM1.js`),__vite__mapDeps([54,2,31])),"../../capability/transformation/ifc_view_found.ts":()=>e(()=>import(`./ifc_view_found-CX7h1Rvi.js`),__vite__mapDeps([55,39])),"../../capability/transformation/inspected_element_identified.ts":()=>e(()=>import(`./inspected_element_identified-5btCzZu9.js`),__vite__mapDeps([56,34,2,39,57]))}),u=`IfcElementInspectionStatePort`,d=e=>{let[t,n]=e.split(`.`),r=o[n];if(t!==u||r===void 0)throw Error(`Unknown state constant: ${e}`);return r},f=class e{request;etl;static NAME=`ifc_element_inspection`;static CAPABILITY_ID_PREFIX=`org.infobim.plugin.capability.transformation.target.`;static FINAL_STATE=o.IFC_ELEMENT_ENTITY_TAB_OPENED;active=o.UNDEFINED;constructor(e,t=new r){this.request=e,this.etl=t}canTransitTo(e){let t=c.sequence();return t[t.indexOf(this.active)+1]===e}performStateTransition(e){this.active=e}async execute(){let r=crypto.randomUUID(),i=c.config(),a=c.sequence(),o=e=>{let t=d(e.params.to_state);if(e.type===`handler.can_transit_to`)return()=>this.canTransitTo(t)!==e.negated;if(e.type===`handler.perform_state_transition`)return()=>this.performStateTransition(t);throw Error(`Unknown statechart call: ${e.type}`)},s=n({id:i.id,initial:i.initial,states:Object.fromEntries(Object.entries(i.states).map(([e,t])=>[e,{...t.type?{type:t.type}:{},meta:t.meta,...t.on?{on:{STEP:t.on.STEP.map(e=>({target:e.target,...e.guard?{guard:o(e.guard)}:{},...e.actions?{actions:e.actions.map(e=>o(e))}:{}}))}}:{}}]))}),l=t(s);l.start();try{for(;l.getSnapshot().status!==`done`;){let e=String(l.getSnapshot().value),t=a[a.indexOf(e)+1];if(t===void 0)throw Error(`The statechart has no state after ${e}.`);if(await this.runCapability(r,t),l.send({type:`STEP`}),String(l.getSnapshot().value)===e)throw Error(`The statechart stayed in ${e} after the capability of ${t} ran.`)}}finally{l.stop(),this.etl.clear(e.NAME,r)}return this.active}async runCapability(t,n){let r=`${e.CAPABILITY_ID_PREFIX}${n}`;await new(await(this.capabilityFor(r)))().execute({requestId:t,state:n,etl:this.etl,parameters:`globalId`in this.request?{item:this.request.item,globalId:this.request.globalId}:{item:this.request.item,x:String(this.request.x),y:String(this.request.y)}})}async capabilityFor(e){for(let t of Object.values(l))for(let n of Object.values(await t())){let t=n?.METADATA;if(typeof n==`function`&&t?.id===e)return n}throw Error(`IFC element inspection capability not found: ${e}`)}};export{f as t};