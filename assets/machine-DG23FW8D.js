const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/drawing_federated-efcptmBI.js","assets/command-request-B0C48rLQ.js","assets/event-bus-CCxnOj4M.js","assets/drawing_file_chosen-CmvHHuMD.js","assets/paper-drawing-CTtNssjq.js","assets/pdf-pages-CLXD-saU.js","assets/preload-helper-BZ1Pz5am.js","assets/i18n-DPUiq4k3.js","assets/config-rWBe7Nji.js","assets/browser-tmivFPXG.js","assets/container-documents-DUMddroE.js","assets/N3Parser-B_R4JZXu.js","assets/container-file-repository-Dq6UU3Iv.js","assets/rolldown-runtime-COiEfhsA.js","assets/remote-container-repository-ir6lvoKn.js","assets/person-headers-9lpbfBBF.js","assets/access-token-xtx0hssz.js","assets/container-format-C_cBZXN-.js","assets/document-picker-CgaLAJLg.js","assets/container-repository-Cg9Ob9hD.js","assets/file-thumbnails-CkFbIekH.js","assets/alternative-files-CPnvh-d8.js","assets/document-iri-DR7QyOl0.js","assets/heic-convert-NkrQO9sw.js","assets/view-toggle-CpvhIQh8.js","assets/port-Dz-vQWRo.js","assets/drawing_placement_chosen-CLF8FXXr.js","assets/federated-storeys-BABZ3SmL.js","assets/drawing_sheet_created-DaetfbKI.js","assets/drawing-sheets-Ds0xsY5L.js","assets/drawing_sheet_fields_named-ulTCxYdr.js","assets/port-BbTFdg9w.js","assets/drawing_sheet_opened-D7j8xh6O.js","assets/drawing-sheet-entity-B3m4Fdp8.js","assets/entity-repository-DiX472y1.js","assets/container-command-Clg2bOvL.js","assets/drawings_listed-9Uq7PuaD.js","assets/dwg_tab_opened-PtgMmjrG.js","assets/file-metadata-CeeWuSbM.js","assets/dxf_tab_opened-CS1lADdQ.js","assets/federation_place_created-CCsHHBVG.js","assets/federation_place_named-DrAH-bLi.js","assets/prompt-dialog-CGMUMQqO.js","assets/port-Cv8m4NEt.js","assets/icsx_tab_opened-Dgb2AzB4.js","assets/ids_tab_opened-B86ftehq.js","assets/ifc_element_entity_attached-DD5150Pc.js","assets/ifc_element_entity_tab_opened-ChCMgDOV.js","assets/ifc_element_fields_saved-BXIfyYJm.js","assets/entity-field-key-BGLzPUMo.js","assets/ifc_element_highlighted-Dw7mwTPx.js","assets/ifc-view-repository-DVhPPnlL.js","assets/ifc_element_identified-CO9JKTpT.js","assets/ifc_element_inspected-CVmA98ai.js","assets/ifc_element_property_sets_completed-aNTmChA0.js","assets/ifc-labels-DvOzB3zi.js","assets/ifc_element_property_sets_listed-DXgqaiXP.js","assets/ifc_element_property_sets_saved-BIcKMBXe.js","assets/ifc-units-CamVcj88.js","assets/ifc_element_selected-rKlTg8Oh.js","assets/ifc_mesh_picked-ANNLPrFS.js","assets/ifc_project_name_checked-CUALX4sK.js","assets/project-title-Cp_2pQyM.js","assets/ifc_project_title_saved-a78fThGc.js","assets/ifc_project_units_listed-2E9fnjSM.js","assets/ifc_project_units_saved-C9v2vksU.js","assets/ifc_tab_opened-EAWyehM1.js","assets/ifc_view_found-CX7h1Rvi.js","assets/inspected_element_identified-C_Vur6Ef.js","assets/no-ifc-element-at-click-CEzW-6bh.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{r as t,t as n}from"./state-transition-handler-CFF83UWi.js";import{n as r}from"./statechart-converter-BNudmnYF.js";import{t as i}from"./process-state-f_-tHYso.js";var a=`statechart:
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
            guard: handler.can_transit_to(to_state = IfcElementInspectionProcessStatePort.INSPECTED_ELEMENT_IDENTIFIED)
            action: handler.perform_state_transition(to_state = IfcElementInspectionProcessStatePort.INSPECTED_ELEMENT_IDENTIFIED)
            contract:
              - after: handler.validate_state_transition(from_state = IfcElementInspectionProcessStatePort.UNDEFINED, to_state = IfcElementInspectionProcessStatePort.INSPECTED_ELEMENT_IDENTIFIED)

      - name: inspected_element_identified
        label:
          en: "Inspected Element Identified"
          pt-br: "Elemento a Inspecionar Identificado"
        description:
          en: "The element drawn at the double click was identified: its GlobalId and its name."
          pt-br: "O elemento desenhado no duplo clique foi identificado: seu GlobalId e seu nome."
        transitions:
          - target: ifc_element_inspected
            guard: handler.can_transit_to(to_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_INSPECTED)
            action: handler.perform_state_transition(to_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_INSPECTED)
            contract:
              - after: handler.validate_state_transition(from_state = IfcElementInspectionProcessStatePort.INSPECTED_ELEMENT_IDENTIFIED, to_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_INSPECTED)

      - name: ifc_element_inspected
        label:
          en: "IFC Element Inspected"
          pt-br: "Elemento IFC Inspecionado"
        description:
          en: "InfoBIM answered the inspection of the element, \`infobim ifc --guid <GlobalId> --ifc-model-path <file> --inspect\`, with the element as an entity."
          pt-br: "O InfoBIM respondeu a inspeção do elemento, \`infobim ifc --guid <GlobalId> --ifc-model-path <arquivo> --inspect\`, com o elemento como uma entidade."
        transitions:
          - target: ifc_element_property_sets_listed
            guard: handler.can_transit_to(to_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_PROPERTY_SETS_LISTED)
            action: handler.perform_state_transition(to_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_PROPERTY_SETS_LISTED)
            contract:
              - after: handler.validate_state_transition(from_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_INSPECTED, to_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_PROPERTY_SETS_LISTED)

      - name: ifc_element_property_sets_listed
        label:
          en: "IFC Element Property Sets Listed"
          pt-br: "Property Sets do Elemento IFC Listados"
        description:
          en: "InfoBIM listed the property sets the element has, \`infobim ifc --guid <GlobalId> --ifc-model-path <file> --pset\`, and they were put in the entity the inspection answered, each set as a group."
          pt-br: "O InfoBIM listou os property sets que o elemento tem, \`infobim ifc --guid <GlobalId> --ifc-model-path <arquivo> --pset\`, e eles foram postos na entidade que a inspeção respondeu, cada set como um grupo."
        transitions:
          - target: ifc_element_property_sets_completed
            guard: handler.can_transit_to(to_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_PROPERTY_SETS_COMPLETED)
            action: handler.perform_state_transition(to_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_PROPERTY_SETS_COMPLETED)
            contract:
              - after: handler.validate_state_transition(from_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_PROPERTY_SETS_LISTED, to_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_PROPERTY_SETS_COMPLETED)

      - name: ifc_element_property_sets_completed
        label:
          en: "IFC Element Property Sets Completed"
          pt-br: "Property Sets do Elemento IFC Completados"
        description:
          en: "InfoBIM described the class of the element, \`infobim ifc --ifc-class <class> --describe\`, and every property of every property set and quantity set that applies to the class is in the entity, the ones the element has no value for with none."
          pt-br: "O InfoBIM descreveu a classe do elemento, \`infobim ifc --ifc-class <classe> --describe\`, e toda propriedade de todo property set e quantity set que se aplica à classe está na entidade, as que o elemento não tem valor com nenhum."
        transitions:
          - target: ifc_project_units_listed
            guard: handler.can_transit_to(to_state = IfcElementInspectionProcessStatePort.IFC_PROJECT_UNITS_LISTED)
            action: handler.perform_state_transition(to_state = IfcElementInspectionProcessStatePort.IFC_PROJECT_UNITS_LISTED)
            contract:
              - after: handler.validate_state_transition(from_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_PROPERTY_SETS_COMPLETED, to_state = IfcElementInspectionProcessStatePort.IFC_PROJECT_UNITS_LISTED)

      - name: ifc_project_units_listed
        label:
          en: "IfcProject Units Listed"
          pt-br: "Unidades do IfcProject Listadas"
        description:
          en: "InfoBIM listed the units of the IfcProject, \`infobim ifc --guid <GlobalId> --ifc-model-path <dataset> --units\`, a field for every type of unit of IFC, and they were put in the entity as one more group, after the property sets. Only the IfcProject has units: the entity of any other element goes on as it is."
          pt-br: "O InfoBIM listou as unidades do IfcProject, \`infobim ifc --guid <GlobalId> --ifc-model-path <dataset> --units\`, um campo para cada tipo de unidade do IFC, e elas foram postas na entidade como mais um grupo, depois dos property sets. Só o IfcProject tem unidades: a entidade de qualquer outro elemento segue como está."
        transitions:
          - target: ifc_element_entity_attached
            guard: handler.can_transit_to(to_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_ENTITY_ATTACHED)
            action: handler.perform_state_transition(to_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_ENTITY_ATTACHED)
            contract:
              - after: handler.validate_state_transition(from_state = IfcElementInspectionProcessStatePort.IFC_PROJECT_UNITS_LISTED, to_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_ENTITY_ATTACHED)

      - name: ifc_element_entity_attached
        label:
          en: "IFC Element Entity Attached"
          pt-br: "Entidade do Elemento IFC Anexada"
        description:
          en: "The entity, with its property sets and, for the IfcProject, its units, is in the repository of entities, and it was published."
          pt-br: "A entidade, com seus property sets e, no IfcProject, suas unidades, está no repositório de entidades, e foi publicada."
        transitions:
          - target: ifc_element_entity_tab_opened
            guard: handler.can_transit_to(to_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_ENTITY_TAB_OPENED)
            action: handler.perform_state_transition(to_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_ENTITY_TAB_OPENED)
            contract:
              - after: handler.validate_state_transition(from_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_ENTITY_ATTACHED, to_state = IfcElementInspectionProcessStatePort.IFC_ELEMENT_ENTITY_TAB_OPENED)

      - name: ifc_element_entity_tab_opened
        label:
          en: "IFC Element Entity Tab Opened"
          pt-br: "Aba da Entidade do Elemento IFC Aberta"
        description:
          en: "The tab of the entity of the element was asked to open."
          pt-br: "A abertura da aba da entidade do elemento foi pedida."
        type: final
`,o=class e extends i{static UNDEFINED=new e(`__undefined__`);static INSPECTED_ELEMENT_IDENTIFIED=new e(`__inspected_element_identified__`);static IFC_ELEMENT_INSPECTED=new e(`__ifc_element_inspected__`);static IFC_ELEMENT_PROPERTY_SETS_LISTED=new e(`__ifc_element_property_sets_listed__`);static IFC_ELEMENT_PROPERTY_SETS_COMPLETED=new e(`__ifc_element_property_sets_completed__`);static IFC_PROJECT_UNITS_LISTED=new e(`__ifc_project_units_listed__`);static IFC_ELEMENT_ENTITY_ATTACHED=new e(`__ifc_element_entity_attached__`);static IFC_ELEMENT_ENTITY_TAB_OPENED=new e(`__ifc_element_entity_tab_opened__`);static getState(t){return i.named([e.UNDEFINED,e.INSPECTED_ELEMENT_IDENTIFIED,e.IFC_ELEMENT_INSPECTED,e.IFC_ELEMENT_PROPERTY_SETS_LISTED,e.IFC_ELEMENT_PROPERTY_SETS_COMPLETED,e.IFC_PROJECT_UNITS_LISTED,e.IFC_ELEMENT_ENTITY_ATTACHED,e.IFC_ELEMENT_ENTITY_TAB_OPENED],t)}},s=Object.assign({"../../capability/transformation/drawing_federated.ts":()=>e(()=>import(`./drawing_federated-efcptmBI.js`),__vite__mapDeps([0,1,2])),"../../capability/transformation/drawing_file_chosen.ts":()=>e(()=>import(`./drawing_file_chosen-CmvHHuMD.js`),__vite__mapDeps([3,4,5,6,7,2,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25])),"../../capability/transformation/drawing_placement_chosen.ts":()=>e(()=>import(`./drawing_placement_chosen-CLF8FXXr.js`),__vite__mapDeps([26,7,2,8,9,19,12,13,14,15,16,27,11,4,5,6,25])),"../../capability/transformation/drawing_sheet_created.ts":()=>e(()=>import(`./drawing_sheet_created-DaetfbKI.js`),__vite__mapDeps([28,29,1,2])),"../../capability/transformation/drawing_sheet_fields_named.ts":()=>e(()=>import(`./drawing_sheet_fields_named-ulTCxYdr.js`),__vite__mapDeps([30,7,2,8,9,31])),"../../capability/transformation/drawing_sheet_opened.ts":()=>e(()=>import(`./drawing_sheet_opened-D7j8xh6O.js`),__vite__mapDeps([32,33,2,34,1,17,29,35])),"../../capability/transformation/drawings_listed.ts":()=>e(()=>import(`./drawings_listed-9Uq7PuaD.js`),__vite__mapDeps([36,1,2,35])),"../../capability/transformation/dwg_tab_opened.ts":()=>e(()=>import(`./dwg_tab_opened-PtgMmjrG.js`),__vite__mapDeps([37,2,38])),"../../capability/transformation/dxf_tab_opened.ts":()=>e(()=>import(`./dxf_tab_opened-CS1lADdQ.js`),__vite__mapDeps([39,2,38])),"../../capability/transformation/federation_place_created.ts":()=>e(()=>import(`./federation_place_created-CCsHHBVG.js`),__vite__mapDeps([40,1,2])),"../../capability/transformation/federation_place_named.ts":()=>e(()=>import(`./federation_place_named-DrAH-bLi.js`),__vite__mapDeps([41,7,2,8,9,42,43])),"../../capability/transformation/icsx_tab_opened.ts":()=>e(()=>import(`./icsx_tab_opened-Dgb2AzB4.js`),__vite__mapDeps([44,2,38])),"../../capability/transformation/ids_tab_opened.ts":()=>e(()=>import(`./ids_tab_opened-B86ftehq.js`),__vite__mapDeps([45,2,38])),"../../capability/transformation/ifc_element_entity_attached.ts":()=>e(()=>import(`./ifc_element_entity_attached-DD5150Pc.js`),__vite__mapDeps([46,2,34])),"../../capability/transformation/ifc_element_entity_tab_opened.ts":()=>e(()=>import(`./ifc_element_entity_tab_opened-ChCMgDOV.js`),__vite__mapDeps([47,2])),"../../capability/transformation/ifc_element_fields_saved.ts":()=>e(()=>import(`./ifc_element_fields_saved-BXIfyYJm.js`),__vite__mapDeps([48,34,2,1,35,49])),"../../capability/transformation/ifc_element_highlighted.ts":()=>e(()=>import(`./ifc_element_highlighted-Dw7mwTPx.js`),__vite__mapDeps([50,51])),"../../capability/transformation/ifc_element_identified.ts":()=>e(()=>import(`./ifc_element_identified-CO9JKTpT.js`),__vite__mapDeps([52,51])),"../../capability/transformation/ifc_element_inspected.ts":()=>e(()=>import(`./ifc_element_inspected-CVmA98ai.js`),__vite__mapDeps([53,1,2,17,51])),"../../capability/transformation/ifc_element_property_sets_completed.ts":()=>e(()=>import(`./ifc_element_property_sets_completed-aNTmChA0.js`),__vite__mapDeps([54,1,2,55])),"../../capability/transformation/ifc_element_property_sets_listed.ts":()=>e(()=>import(`./ifc_element_property_sets_listed-DXgqaiXP.js`),__vite__mapDeps([56,1,2,51,55])),"../../capability/transformation/ifc_element_property_sets_saved.ts":()=>e(()=>import(`./ifc_element_property_sets_saved-BIcKMBXe.js`),__vite__mapDeps([57,34,2,1,49,58,55])),"../../capability/transformation/ifc_element_selected.ts":()=>e(()=>import(`./ifc_element_selected-rKlTg8Oh.js`),__vite__mapDeps([59,2])),"../../capability/transformation/ifc_mesh_picked.ts":()=>e(()=>import(`./ifc_mesh_picked-ANNLPrFS.js`),__vite__mapDeps([60,51])),"../../capability/transformation/ifc_project_name_checked.ts":()=>e(()=>import(`./ifc_project_name_checked-CUALX4sK.js`),__vite__mapDeps([61,34,2,62])),"../../capability/transformation/ifc_project_title_saved.ts":()=>e(()=>import(`./ifc_project_title_saved-a78fThGc.js`),__vite__mapDeps([63,34,2,1,17,62])),"../../capability/transformation/ifc_project_units_listed.ts":()=>e(()=>import(`./ifc_project_units_listed-2E9fnjSM.js`),__vite__mapDeps([64,1,2,58,55])),"../../capability/transformation/ifc_project_units_saved.ts":()=>e(()=>import(`./ifc_project_units_saved-C9v2vksU.js`),__vite__mapDeps([65,34,2,1,49,58,55])),"../../capability/transformation/ifc_tab_opened.ts":()=>e(()=>import(`./ifc_tab_opened-EAWyehM1.js`),__vite__mapDeps([66,2,38])),"../../capability/transformation/ifc_view_found.ts":()=>e(()=>import(`./ifc_view_found-CX7h1Rvi.js`),__vite__mapDeps([67,51])),"../../capability/transformation/inspected_element_identified.ts":()=>e(()=>import(`./inspected_element_identified-C_Vur6Ef.js`),__vite__mapDeps([68,34,2,51,69]))}),c=class extends t{},l=class e extends n{static NAME=`ifc_element_inspection`;static CAPABILITY_ID_PREFIX=`org.infobim.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`IfcElementInspectionProcessStatePort`;static FINAL_STATE=o.IFC_ELEMENT_ENTITY_TAB_OPENED;constructor(t){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:r(a),states:o,capabilities:s,evaluator:c},`globalId`in t?{item:t.item,globalId:t.globalId}:{item:t.item,x:String(t.x),y:String(t.y)})}execute(){return this.run(()=>this.currentState)}};export{l as t};