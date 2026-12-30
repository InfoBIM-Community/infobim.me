const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/drawing_federated-efcptmBI.js","assets/command-request-B0C48rLQ.js","assets/event-bus-CCxnOj4M.js","assets/drawing_file_chosen-ChVDlUlO.js","assets/paper-drawing-IsJrOn52.js","assets/pdf-pages-DbbbtkgJ.js","assets/preload-helper-BZ1Pz5am.js","assets/i18n-DsA0OhXt.js","assets/config-DAp3PveT.js","assets/browser-tmivFPXG.js","assets/container-documents-CweVaRNC.js","assets/N3Parser-B_R4JZXu.js","assets/container-file-repository-VZoMZIfN.js","assets/rolldown-runtime-COiEfhsA.js","assets/remote-container-repository-CfG3L_qI.js","assets/person-headers-DBL1mxsg.js","assets/access-token-xtx0hssz.js","assets/container-format-C_cBZXN-.js","assets/document-picker-BH_E7LAM.js","assets/container-repository-Cg9Ob9hD.js","assets/file-thumbnails-BtUCyJkB.js","assets/alternative-files-CbbbpeSh.js","assets/document-iri-DR7QyOl0.js","assets/heic-convert-NkrQO9sw.js","assets/view-toggle-CpUD6Io-.js","assets/port-Dz-vQWRo.js","assets/drawing_placement_chosen-xu2176wv.js","assets/federated-storeys-B2EijhQF.js","assets/drawing_sheet_created-CyK8IHru.js","assets/drawing-sheets-D1kb3HlX.js","assets/drawing_sheet_fields_named-BU3EpZUn.js","assets/port-BbTFdg9w.js","assets/drawing_sheet_opened-o9WrBqJ7.js","assets/drawing-sheet-entity-CbaKbu0B.js","assets/entity-repository-DiX472y1.js","assets/container-command-Clg2bOvL.js","assets/drawings_listed-9Uq7PuaD.js","assets/dwg_tab_opened-PtgMmjrG.js","assets/file-metadata-CeeWuSbM.js","assets/dxf_tab_opened-CS1lADdQ.js","assets/federation_place_created-CCsHHBVG.js","assets/federation_place_named-C3Llbu7W.js","assets/prompt-dialog-CGMUMQqO.js","assets/port-Cv8m4NEt.js","assets/ifc_element_entity_attached-DD5150Pc.js","assets/ifc_element_entity_tab_opened-ChCMgDOV.js","assets/ifc_element_fields_saved-BXIfyYJm.js","assets/entity-field-key-BGLzPUMo.js","assets/ifc_element_highlighted-Dw7mwTPx.js","assets/ifc-view-repository-DVhPPnlL.js","assets/ifc_element_identified-CO9JKTpT.js","assets/ifc_element_inspected-CVmA98ai.js","assets/ifc_element_property_sets_completed-aNTmChA0.js","assets/ifc-labels-DvOzB3zi.js","assets/ifc_element_property_sets_listed-DXgqaiXP.js","assets/ifc_element_property_sets_saved-BIcKMBXe.js","assets/ifc-units-CamVcj88.js","assets/ifc_element_selected-rKlTg8Oh.js","assets/ifc_mesh_picked-ANNLPrFS.js","assets/ifc_project_name_checked-CUALX4sK.js","assets/project-title-Cp_2pQyM.js","assets/ifc_project_title_saved-a78fThGc.js","assets/ifc_project_units_listed-2E9fnjSM.js","assets/ifc_project_units_saved-C9v2vksU.js","assets/ifc_tab_opened-EAWyehM1.js","assets/ifc_view_found-CX7h1Rvi.js","assets/inspected_element_identified-C_Vur6Ef.js","assets/no-ifc-element-at-click-CEzW-6bh.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{r as t,t as n}from"./state-transition-handler-CFF83UWi.js";import{n as r}from"./statechart-converter-BNudmnYF.js";import{t as i}from"./process-state-f_-tHYso.js";var a=`statechart:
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
            guard: handler.can_transit_to(to_state = IfcElementSelectionProcessStatePort.IFC_VIEW_FOUND)
            action: handler.perform_state_transition(to_state = IfcElementSelectionProcessStatePort.IFC_VIEW_FOUND)
            contract:
              - after: handler.validate_state_transition(from_state = IfcElementSelectionProcessStatePort.UNDEFINED, to_state = IfcElementSelectionProcessStatePort.IFC_VIEW_FOUND)

      - name: ifc_view_found
        label:
          en: "IFC View Found"
          pt-br: "Vista IFC Encontrada"
        description:
          en: "The 3D view of the clicked IFC tab was found."
          pt-br: "A vista 3D da aba IFC clicada foi encontrada."
        transitions:
          - target: ifc_mesh_picked
            guard: handler.can_transit_to(to_state = IfcElementSelectionProcessStatePort.IFC_MESH_PICKED)
            action: handler.perform_state_transition(to_state = IfcElementSelectionProcessStatePort.IFC_MESH_PICKED)
            contract:
              - after: handler.validate_state_transition(from_state = IfcElementSelectionProcessStatePort.IFC_VIEW_FOUND, to_state = IfcElementSelectionProcessStatePort.IFC_MESH_PICKED)

      - name: ifc_mesh_picked
        label:
          en: "IFC Mesh Picked"
          pt-br: "Malha IFC Apontada"
        description:
          en: "The element drawn at the click was picked, if there is one."
          pt-br: "O elemento desenhado no clique foi apontado, se houver."
        transitions:
          - target: ifc_element_identified
            guard: handler.can_transit_to(to_state = IfcElementSelectionProcessStatePort.IFC_ELEMENT_IDENTIFIED)
            action: handler.perform_state_transition(to_state = IfcElementSelectionProcessStatePort.IFC_ELEMENT_IDENTIFIED)
            contract:
              - after: handler.validate_state_transition(from_state = IfcElementSelectionProcessStatePort.IFC_MESH_PICKED, to_state = IfcElementSelectionProcessStatePort.IFC_ELEMENT_IDENTIFIED)

      - name: ifc_element_identified
        label:
          en: "IFC Element Identified"
          pt-br: "Elemento IFC Identificado"
        description:
          en: "What the IFC says about the picked element was read from the table of the view."
          pt-br: "O que o IFC diz sobre o elemento apontado foi lido da tabela da vista."
        transitions:
          - target: ifc_element_highlighted
            guard: handler.can_transit_to(to_state = IfcElementSelectionProcessStatePort.IFC_ELEMENT_HIGHLIGHTED)
            action: handler.perform_state_transition(to_state = IfcElementSelectionProcessStatePort.IFC_ELEMENT_HIGHLIGHTED)
            contract:
              - after: handler.validate_state_transition(from_state = IfcElementSelectionProcessStatePort.IFC_ELEMENT_IDENTIFIED, to_state = IfcElementSelectionProcessStatePort.IFC_ELEMENT_HIGHLIGHTED)

      - name: ifc_element_highlighted
        label:
          en: "IFC Element Highlighted"
          pt-br: "Elemento IFC Destacado"
        description:
          en: "The picked element is highlighted in the view, and any other highlight was cleared."
          pt-br: "O elemento apontado está destacado na vista, e qualquer outro destaque foi removido."
        transitions:
          - target: ifc_element_selected
            guard: handler.can_transit_to(to_state = IfcElementSelectionProcessStatePort.IFC_ELEMENT_SELECTED)
            action: handler.perform_state_transition(to_state = IfcElementSelectionProcessStatePort.IFC_ELEMENT_SELECTED)
            contract:
              - after: handler.validate_state_transition(from_state = IfcElementSelectionProcessStatePort.IFC_ELEMENT_HIGHLIGHTED, to_state = IfcElementSelectionProcessStatePort.IFC_ELEMENT_SELECTED)

      - name: ifc_element_selected
        label:
          en: "IFC Element Selected"
          pt-br: "Elemento IFC Selecionado"
        description:
          en: "The selection was published."
          pt-br: "A seleção foi publicada."
        type: final
`,o=class e extends i{static UNDEFINED=new e(`__undefined__`);static IFC_VIEW_FOUND=new e(`__ifc_view_found__`);static IFC_MESH_PICKED=new e(`__ifc_mesh_picked__`);static IFC_ELEMENT_IDENTIFIED=new e(`__ifc_element_identified__`);static IFC_ELEMENT_HIGHLIGHTED=new e(`__ifc_element_highlighted__`);static IFC_ELEMENT_SELECTED=new e(`__ifc_element_selected__`);static getState(t){return i.named([e.UNDEFINED,e.IFC_VIEW_FOUND,e.IFC_MESH_PICKED,e.IFC_ELEMENT_IDENTIFIED,e.IFC_ELEMENT_HIGHLIGHTED,e.IFC_ELEMENT_SELECTED],t)}},s=Object.assign({"../../capability/transformation/drawing_federated.ts":()=>e(()=>import(`./drawing_federated-efcptmBI.js`),__vite__mapDeps([0,1,2])),"../../capability/transformation/drawing_file_chosen.ts":()=>e(()=>import(`./drawing_file_chosen-ChVDlUlO.js`),__vite__mapDeps([3,4,5,6,7,2,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25])),"../../capability/transformation/drawing_placement_chosen.ts":()=>e(()=>import(`./drawing_placement_chosen-xu2176wv.js`),__vite__mapDeps([26,7,2,8,9,19,12,13,14,15,16,27,11,4,5,6,25])),"../../capability/transformation/drawing_sheet_created.ts":()=>e(()=>import(`./drawing_sheet_created-CyK8IHru.js`),__vite__mapDeps([28,29,1,2])),"../../capability/transformation/drawing_sheet_fields_named.ts":()=>e(()=>import(`./drawing_sheet_fields_named-BU3EpZUn.js`),__vite__mapDeps([30,7,2,8,9,31])),"../../capability/transformation/drawing_sheet_opened.ts":()=>e(()=>import(`./drawing_sheet_opened-o9WrBqJ7.js`),__vite__mapDeps([32,33,2,34,1,17,29,35])),"../../capability/transformation/drawings_listed.ts":()=>e(()=>import(`./drawings_listed-9Uq7PuaD.js`),__vite__mapDeps([36,1,2,35])),"../../capability/transformation/dwg_tab_opened.ts":()=>e(()=>import(`./dwg_tab_opened-PtgMmjrG.js`),__vite__mapDeps([37,2,38])),"../../capability/transformation/dxf_tab_opened.ts":()=>e(()=>import(`./dxf_tab_opened-CS1lADdQ.js`),__vite__mapDeps([39,2,38])),"../../capability/transformation/federation_place_created.ts":()=>e(()=>import(`./federation_place_created-CCsHHBVG.js`),__vite__mapDeps([40,1,2])),"../../capability/transformation/federation_place_named.ts":()=>e(()=>import(`./federation_place_named-C3Llbu7W.js`),__vite__mapDeps([41,7,2,8,9,42,43])),"../../capability/transformation/ifc_element_entity_attached.ts":()=>e(()=>import(`./ifc_element_entity_attached-DD5150Pc.js`),__vite__mapDeps([44,2,34])),"../../capability/transformation/ifc_element_entity_tab_opened.ts":()=>e(()=>import(`./ifc_element_entity_tab_opened-ChCMgDOV.js`),__vite__mapDeps([45,2])),"../../capability/transformation/ifc_element_fields_saved.ts":()=>e(()=>import(`./ifc_element_fields_saved-BXIfyYJm.js`),__vite__mapDeps([46,34,2,1,35,47])),"../../capability/transformation/ifc_element_highlighted.ts":()=>e(()=>import(`./ifc_element_highlighted-Dw7mwTPx.js`),__vite__mapDeps([48,49])),"../../capability/transformation/ifc_element_identified.ts":()=>e(()=>import(`./ifc_element_identified-CO9JKTpT.js`),__vite__mapDeps([50,49])),"../../capability/transformation/ifc_element_inspected.ts":()=>e(()=>import(`./ifc_element_inspected-CVmA98ai.js`),__vite__mapDeps([51,1,2,17,49])),"../../capability/transformation/ifc_element_property_sets_completed.ts":()=>e(()=>import(`./ifc_element_property_sets_completed-aNTmChA0.js`),__vite__mapDeps([52,1,2,53])),"../../capability/transformation/ifc_element_property_sets_listed.ts":()=>e(()=>import(`./ifc_element_property_sets_listed-DXgqaiXP.js`),__vite__mapDeps([54,1,2,49,53])),"../../capability/transformation/ifc_element_property_sets_saved.ts":()=>e(()=>import(`./ifc_element_property_sets_saved-BIcKMBXe.js`),__vite__mapDeps([55,34,2,1,47,56,53])),"../../capability/transformation/ifc_element_selected.ts":()=>e(()=>import(`./ifc_element_selected-rKlTg8Oh.js`),__vite__mapDeps([57,2])),"../../capability/transformation/ifc_mesh_picked.ts":()=>e(()=>import(`./ifc_mesh_picked-ANNLPrFS.js`),__vite__mapDeps([58,49])),"../../capability/transformation/ifc_project_name_checked.ts":()=>e(()=>import(`./ifc_project_name_checked-CUALX4sK.js`),__vite__mapDeps([59,34,2,60])),"../../capability/transformation/ifc_project_title_saved.ts":()=>e(()=>import(`./ifc_project_title_saved-a78fThGc.js`),__vite__mapDeps([61,34,2,1,17,60])),"../../capability/transformation/ifc_project_units_listed.ts":()=>e(()=>import(`./ifc_project_units_listed-2E9fnjSM.js`),__vite__mapDeps([62,1,2,56,53])),"../../capability/transformation/ifc_project_units_saved.ts":()=>e(()=>import(`./ifc_project_units_saved-C9v2vksU.js`),__vite__mapDeps([63,34,2,1,47,56,53])),"../../capability/transformation/ifc_tab_opened.ts":()=>e(()=>import(`./ifc_tab_opened-EAWyehM1.js`),__vite__mapDeps([64,2,38])),"../../capability/transformation/ifc_view_found.ts":()=>e(()=>import(`./ifc_view_found-CX7h1Rvi.js`),__vite__mapDeps([65,49])),"../../capability/transformation/inspected_element_identified.ts":()=>e(()=>import(`./inspected_element_identified-C_Vur6Ef.js`),__vite__mapDeps([66,34,2,49,67]))}),c=class extends t{},l=class e extends n{static NAME=`ifc_element_selection`;static CAPABILITY_ID_PREFIX=`org.infobim.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`IfcElementSelectionProcessStatePort`;static FINAL_STATE=o.IFC_ELEMENT_SELECTED;constructor(t){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:r(a),states:o,capabilities:s,evaluator:c},{item:t.item,x:String(t.x),y:String(t.y)})}execute(){return this.run(()=>this.currentState)}},u=`presentation.ifc.view.clicked`,d=class{static METADATA={id:`org_infobim_on_ifc_view_clicked`,logical_component:`org_infobim`,description:`Responds when the user clicks in the 3D view of an IFC tab.`,arguments:[{listen:[u],valued:!0,parameter:`item`,description:`Path of the IFC file whose tab was clicked.`,type:`str`}]};request;constructor(e){this.request=e.payload}async run(){if(!this.request?.item)throw Error(`The click carries no IFC file.`);await new l(this.request).execute()}};export{d as OnIfcViewClicked};