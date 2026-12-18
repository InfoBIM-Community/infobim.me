const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/drawing_federated-BZtfmlZr.js","assets/command-request-D4luc9fE.js","assets/event-bus-CCxnOj4M.js","assets/drawing_file_chosen-V9zbIkMv.js","assets/paper-drawing-CenYn0Xp.js","assets/pdf-pages-k5n7tOQ6.js","assets/preload-helper-BZ1Pz5am.js","assets/i18n-BCDGut2t.js","assets/config-h3UIlJb1.js","assets/browser-tmivFPXG.js","assets/container-documents-Cwc2JNg9.js","assets/container-origin-D2tCy3AB.js","assets/rolldown-runtime-COiEfhsA.js","assets/remote-container-repository-CtaWyT4q.js","assets/person-headers-CNCG3OVz.js","assets/access-token-xtx0hssz.js","assets/container-format-C_cBZXN-.js","assets/N3Parser-B_R4JZXu.js","assets/document-picker-CQd-N7NN.js","assets/container-repository-Cg9Ob9hD.js","assets/file-thumbnails-DptdRd2j.js","assets/alternative-files-C8EayF0c.js","assets/document-iri-DR7QyOl0.js","assets/heic-convert-NkrQO9sw.js","assets/view-toggle-BOHw2b_H.js","assets/port-Dz-vQWRo.js","assets/drawing_placement_chosen-BDsUEGs-.js","assets/federated-storeys-B0kOUIk4.js","assets/drawings_listed-DMNFgfLD.js","assets/container-command-Clg2bOvL.js","assets/dwg_tab_opened-PtgMmjrG.js","assets/file-metadata-CeeWuSbM.js","assets/dxf_tab_opened-CS1lADdQ.js","assets/ifc_element_entity_attached-DYIYL9Mt.js","assets/entity-repository-DA4aFQYq.js","assets/ifc_element_entity_tab_opened-ChCMgDOV.js","assets/ifc_element_fields_saved-Bu40jUJa.js","assets/entity-field-key-BGLzPUMo.js","assets/ifc_element_highlighted-Dw7mwTPx.js","assets/ifc-view-repository-DVhPPnlL.js","assets/ifc_element_identified-CO9JKTpT.js","assets/ifc_element_inspected-CAP0gc8I.js","assets/ifc_element_property_sets_completed-CCVrpcSg.js","assets/ifc-labels-DvOzB3zi.js","assets/ifc_element_property_sets_listed-CdPzU4xC.js","assets/ifc_element_property_sets_saved-D4flWeNO.js","assets/ifc-units-CamVcj88.js","assets/ifc_element_selected-rKlTg8Oh.js","assets/ifc_mesh_picked-ANNLPrFS.js","assets/ifc_project_name_checked-FZyRx7Z_.js","assets/project-title-Cp_2pQyM.js","assets/ifc_project_title_saved-CChBZHn6.js","assets/ifc_project_units_listed-0VAGPLVO.js","assets/ifc_project_units_saved-iYScNgqi.js","assets/ifc_tab_opened-EAWyehM1.js","assets/ifc_view_found-CX7h1Rvi.js","assets/inspected_element_identified-5btCzZu9.js","assets/no-ifc-element-at-click-CEzW-6bh.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{n as t,t as n}from"./xstate.esm-DgcPd8j5.js";import{t as r}from"./etl-32fpJKfx.js";import{n as i,r as a}from"./statechart-converter-55GVA_qc.js";var o={UNDEFINED:`undefined`,IFC_VIEW_FOUND:`ifc_view_found`,IFC_MESH_PICKED:`ifc_mesh_picked`,IFC_ELEMENT_IDENTIFIED:`ifc_element_identified`,IFC_ELEMENT_HIGHLIGHTED:`ifc_element_highlighted`,IFC_ELEMENT_SELECTED:`ifc_element_selected`},s=`statechart:
  name: IfcElementSelection
  description: "Select the element clicked in the 3D view of an IFC tab and publish the selection."

  root state:
    name: ifc_element_selection
    initial: undefined

    states:
      - name: undefined
        label:
          en: "Undefined"
          pt-br: "Indefinido"
        description:
          en: "Initial state before the view of the clicked tab was found."
          pt-br: "Estado inicial antes de a vista da aba clicada ser encontrada."
        transitions:
          - target: ifc_view_found
            guard: handler.can_transit_to(to_state = IfcElementSelectionStatePort.IFC_VIEW_FOUND)
            action: handler.perform_state_transition(to_state = IfcElementSelectionStatePort.IFC_VIEW_FOUND)

      - name: ifc_view_found
        label:
          en: "IFC View Found"
          pt-br: "Vista IFC Encontrada"
        description:
          en: "The 3D view of the clicked IFC tab was found."
          pt-br: "A vista 3D da aba IFC clicada foi encontrada."
        transitions:
          - target: ifc_mesh_picked
            guard: handler.can_transit_to(to_state = IfcElementSelectionStatePort.IFC_MESH_PICKED)
            action: handler.perform_state_transition(to_state = IfcElementSelectionStatePort.IFC_MESH_PICKED)

      - name: ifc_mesh_picked
        label:
          en: "IFC Mesh Picked"
          pt-br: "Malha IFC Apontada"
        description:
          en: "The element drawn at the click was picked, if there is one."
          pt-br: "O elemento desenhado no clique foi apontado, se houver."
        transitions:
          - target: ifc_element_identified
            guard: handler.can_transit_to(to_state = IfcElementSelectionStatePort.IFC_ELEMENT_IDENTIFIED)
            action: handler.perform_state_transition(to_state = IfcElementSelectionStatePort.IFC_ELEMENT_IDENTIFIED)

      - name: ifc_element_identified
        label:
          en: "IFC Element Identified"
          pt-br: "Elemento IFC Identificado"
        description:
          en: "What the IFC says about the picked element was read from the table of the view."
          pt-br: "O que o IFC diz sobre o elemento apontado foi lido da tabela da vista."
        transitions:
          - target: ifc_element_highlighted
            guard: handler.can_transit_to(to_state = IfcElementSelectionStatePort.IFC_ELEMENT_HIGHLIGHTED)
            action: handler.perform_state_transition(to_state = IfcElementSelectionStatePort.IFC_ELEMENT_HIGHLIGHTED)

      - name: ifc_element_highlighted
        label:
          en: "IFC Element Highlighted"
          pt-br: "Elemento IFC Destacado"
        description:
          en: "The picked element is highlighted in the view, and any other highlight was cleared."
          pt-br: "O elemento apontado está destacado na vista, e qualquer outro destaque foi removido."
        transitions:
          - target: ifc_element_selected
            guard: handler.can_transit_to(to_state = IfcElementSelectionStatePort.IFC_ELEMENT_SELECTED)
            action: handler.perform_state_transition(to_state = IfcElementSelectionStatePort.IFC_ELEMENT_SELECTED)

      - name: ifc_element_selected
        label:
          en: "IFC Element Selected"
          pt-br: "Elemento IFC Selecionado"
        description:
          en: "The selection was published."
          pt-br: "A seleção foi publicada."
        type: final
`,c=class e{static config(){return i(s)}static sequence(){return a(e.config())}},l=Object.assign({"../../capability/transformation/drawing_federated.ts":()=>e(()=>import(`./drawing_federated-BZtfmlZr.js`),__vite__mapDeps([0,1,2])),"../../capability/transformation/drawing_file_chosen.ts":()=>e(()=>import(`./drawing_file_chosen-V9zbIkMv.js`),__vite__mapDeps([3,4,5,6,7,2,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25])),"../../capability/transformation/drawing_placement_chosen.ts":()=>e(()=>import(`./drawing_placement_chosen-BDsUEGs-.js`),__vite__mapDeps([26,7,2,8,9,19,11,12,13,14,15,27,17,4,5,6,25])),"../../capability/transformation/drawings_listed.ts":()=>e(()=>import(`./drawings_listed-DMNFgfLD.js`),__vite__mapDeps([28,1,2,29])),"../../capability/transformation/dwg_tab_opened.ts":()=>e(()=>import(`./dwg_tab_opened-PtgMmjrG.js`),__vite__mapDeps([30,2,31])),"../../capability/transformation/dxf_tab_opened.ts":()=>e(()=>import(`./dxf_tab_opened-CS1lADdQ.js`),__vite__mapDeps([32,2,31])),"../../capability/transformation/ifc_element_entity_attached.ts":()=>e(()=>import(`./ifc_element_entity_attached-DYIYL9Mt.js`),__vite__mapDeps([33,2,34])),"../../capability/transformation/ifc_element_entity_tab_opened.ts":()=>e(()=>import(`./ifc_element_entity_tab_opened-ChCMgDOV.js`),__vite__mapDeps([35,2])),"../../capability/transformation/ifc_element_fields_saved.ts":()=>e(()=>import(`./ifc_element_fields_saved-Bu40jUJa.js`),__vite__mapDeps([36,34,2,1,29,37])),"../../capability/transformation/ifc_element_highlighted.ts":()=>e(()=>import(`./ifc_element_highlighted-Dw7mwTPx.js`),__vite__mapDeps([38,39])),"../../capability/transformation/ifc_element_identified.ts":()=>e(()=>import(`./ifc_element_identified-CO9JKTpT.js`),__vite__mapDeps([40,39])),"../../capability/transformation/ifc_element_inspected.ts":()=>e(()=>import(`./ifc_element_inspected-CAP0gc8I.js`),__vite__mapDeps([41,16,1,2,39])),"../../capability/transformation/ifc_element_property_sets_completed.ts":()=>e(()=>import(`./ifc_element_property_sets_completed-CCVrpcSg.js`),__vite__mapDeps([42,1,2,43])),"../../capability/transformation/ifc_element_property_sets_listed.ts":()=>e(()=>import(`./ifc_element_property_sets_listed-CdPzU4xC.js`),__vite__mapDeps([44,1,2,39,43])),"../../capability/transformation/ifc_element_property_sets_saved.ts":()=>e(()=>import(`./ifc_element_property_sets_saved-D4flWeNO.js`),__vite__mapDeps([45,34,2,1,37,46,43])),"../../capability/transformation/ifc_element_selected.ts":()=>e(()=>import(`./ifc_element_selected-rKlTg8Oh.js`),__vite__mapDeps([47,2])),"../../capability/transformation/ifc_mesh_picked.ts":()=>e(()=>import(`./ifc_mesh_picked-ANNLPrFS.js`),__vite__mapDeps([48,39])),"../../capability/transformation/ifc_project_name_checked.ts":()=>e(()=>import(`./ifc_project_name_checked-FZyRx7Z_.js`),__vite__mapDeps([49,34,2,50])),"../../capability/transformation/ifc_project_title_saved.ts":()=>e(()=>import(`./ifc_project_title_saved-CChBZHn6.js`),__vite__mapDeps([51,16,34,2,1,50])),"../../capability/transformation/ifc_project_units_listed.ts":()=>e(()=>import(`./ifc_project_units_listed-0VAGPLVO.js`),__vite__mapDeps([52,1,2,46,43])),"../../capability/transformation/ifc_project_units_saved.ts":()=>e(()=>import(`./ifc_project_units_saved-iYScNgqi.js`),__vite__mapDeps([53,34,2,1,37,46,43])),"../../capability/transformation/ifc_tab_opened.ts":()=>e(()=>import(`./ifc_tab_opened-EAWyehM1.js`),__vite__mapDeps([54,2,31])),"../../capability/transformation/ifc_view_found.ts":()=>e(()=>import(`./ifc_view_found-CX7h1Rvi.js`),__vite__mapDeps([55,39])),"../../capability/transformation/inspected_element_identified.ts":()=>e(()=>import(`./inspected_element_identified-5btCzZu9.js`),__vite__mapDeps([56,34,2,39,57]))}),u=`IfcElementSelectionStatePort`,d=e=>{let[t,n]=e.split(`.`),r=o[n];if(t!==u||r===void 0)throw Error(`Unknown state constant: ${e}`);return r},f=class e{request;etl;static NAME=`ifc_element_selection`;static CAPABILITY_ID_PREFIX=`org.infobim.plugin.capability.transformation.target.`;static FINAL_STATE=o.IFC_ELEMENT_SELECTED;active=o.UNDEFINED;constructor(e,t=new r){this.request=e,this.etl=t}canTransitTo(e){let t=c.sequence();return t[t.indexOf(this.active)+1]===e}performStateTransition(e){this.active=e}async execute(){let r=crypto.randomUUID(),i=c.config(),a=c.sequence(),o=e=>{let t=d(e.params.to_state);if(e.type===`handler.can_transit_to`)return()=>this.canTransitTo(t)!==e.negated;if(e.type===`handler.perform_state_transition`)return()=>this.performStateTransition(t);throw Error(`Unknown statechart call: ${e.type}`)},s=n({id:i.id,initial:i.initial,states:Object.fromEntries(Object.entries(i.states).map(([e,t])=>[e,{...t.type?{type:t.type}:{},meta:t.meta,...t.on?{on:{STEP:t.on.STEP.map(e=>({target:e.target,...e.guard?{guard:o(e.guard)}:{},...e.actions?{actions:e.actions.map(e=>o(e))}:{}}))}}:{}}]))}),l=t(s);l.start();try{for(;l.getSnapshot().status!==`done`;){let e=String(l.getSnapshot().value),t=a[a.indexOf(e)+1];if(t===void 0)throw Error(`The statechart has no state after ${e}.`);if(await this.runCapability(r,t),l.send({type:`STEP`}),String(l.getSnapshot().value)===e)throw Error(`The statechart stayed in ${e} after the capability of ${t} ran.`)}}finally{l.stop(),this.etl.clear(e.NAME,r)}return this.active}async runCapability(t,n){let r=`${e.CAPABILITY_ID_PREFIX}${n}`;await new(await(this.capabilityFor(r)))().execute({requestId:t,state:n,etl:this.etl,parameters:{item:this.request.item,x:String(this.request.x),y:String(this.request.y)}})}async capabilityFor(e){for(let t of Object.values(l))for(let n of Object.values(await t())){let t=n?.METADATA;if(typeof n==`function`&&t?.id===e)return n}throw Error(`IFC element selection capability not found: ${e}`)}},p=`presentation.ifc.view.clicked`,m=class{static METADATA={id:`org_infobim_on_ifc_view_clicked`,logical_component:`org_infobim`,description:`Responds when the user clicks in the 3D view of an IFC tab.`,arguments:[{listen:[p],valued:!0,parameter:`item`,description:`Path of the IFC file whose tab was clicked.`,type:`str`}]};request;constructor(e){this.request=e.payload}async run(){if(!this.request?.item)throw Error(`The click carries no IFC file.`);await new f(this.request).execute()}};export{m as OnIfcViewClicked};