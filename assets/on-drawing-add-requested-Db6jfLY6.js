const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/drawing_federated-efcptmBI.js","assets/command-request-B0C48rLQ.js","assets/event-bus-CCxnOj4M.js","assets/drawing_file_chosen-BQ1w0BGt.js","assets/paper-drawing-M8aGoZhq.js","assets/pdf-pages-B4Rm2k5X.js","assets/preload-helper-BZ1Pz5am.js","assets/i18n-Cpfr35lK.js","assets/config-j3HpQO2f.js","assets/browser-tmivFPXG.js","assets/container-documents-Cdz4Bhnz.js","assets/N3Parser-B_R4JZXu.js","assets/container-file-repository-BOZ6AGHK.js","assets/rolldown-runtime-COiEfhsA.js","assets/remote-container-repository-CAqMDEC8.js","assets/person-headers-D_Rf3eAi.js","assets/access-token-xtx0hssz.js","assets/container-format-C_cBZXN-.js","assets/document-picker-kuyL2oyA.js","assets/container-repository-Cg9Ob9hD.js","assets/file-thumbnails-mtLoL5rb.js","assets/alternative-files-B2Aslh2q.js","assets/document-iri-DR7QyOl0.js","assets/heic-convert-NkrQO9sw.js","assets/view-toggle-qy4GJngk.js","assets/port-Dz-vQWRo.js","assets/drawing_placement_chosen-D0U9qxhx.js","assets/federated-storeys-CbYhtrwK.js","assets/drawings_listed-9Uq7PuaD.js","assets/container-command-Clg2bOvL.js","assets/dwg_tab_opened-PtgMmjrG.js","assets/file-metadata-CeeWuSbM.js","assets/dxf_tab_opened-CS1lADdQ.js","assets/federation_place_created-CCsHHBVG.js","assets/federation_place_named-5TlCXsFR.js","assets/prompt-dialog-CGMUMQqO.js","assets/port-Cv8m4NEt.js","assets/ifc_element_entity_attached-DYIYL9Mt.js","assets/entity-repository-DA4aFQYq.js","assets/ifc_element_entity_tab_opened-ChCMgDOV.js","assets/ifc_element_fields_saved-qDV4olJN.js","assets/entity-field-key-BGLzPUMo.js","assets/ifc_element_highlighted-Dw7mwTPx.js","assets/ifc-view-repository-DVhPPnlL.js","assets/ifc_element_identified-CO9JKTpT.js","assets/ifc_element_inspected-CVmA98ai.js","assets/ifc_element_property_sets_completed-aNTmChA0.js","assets/ifc-labels-DvOzB3zi.js","assets/ifc_element_property_sets_listed-DXgqaiXP.js","assets/ifc_element_property_sets_saved-DUWi3xU9.js","assets/ifc-units-CamVcj88.js","assets/ifc_element_selected-rKlTg8Oh.js","assets/ifc_mesh_picked-ANNLPrFS.js","assets/ifc_project_name_checked-FZyRx7Z_.js","assets/project-title-Cp_2pQyM.js","assets/ifc_project_title_saved-BfamEbx1.js","assets/ifc_project_units_listed-2E9fnjSM.js","assets/ifc_project_units_saved-CzGKf8ng.js","assets/ifc_tab_opened-EAWyehM1.js","assets/ifc_view_found-CX7h1Rvi.js","assets/inspected_element_identified-5btCzZu9.js","assets/no-ifc-element-at-click-CEzW-6bh.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{s as t}from"./i18n-Cpfr35lK.js";import{t as n}from"./notice-l5hr_rGf.js";import{t as r}from"./command-request-B0C48rLQ.js";import{t as i}from"./port-Dz-vQWRo.js";import{r as a,t as o}from"./state-transition-handler-CFF83UWi.js";import{n as s}from"./statechart-converter-BNudmnYF.js";import{t as c}from"./process-state-f_-tHYso.js";var l=`statechart:
  name: DrawingAdd
  description: "Add a PDF or an image of the project as a drawing: the person chooses the file, then the storey, the page and the scale, the page is put in the federation as a layout of a DXF is, an annotation in the storey that refers to the file (\`infobim drawing --federate-paper\`), and the container is inspected again so that the Drawings of the Data Environment list it."

  root state:
    name: drawing_add
    initial: undefined

    states:
      - name: undefined
        label:
          en: "Undefined"
          pt-br: "Indefinido"
        description:
          en: "Initial state before the file was chosen."
          pt-br: "Estado inicial antes de o arquivo ser escolhido."
        transitions:
          - target: drawing_file_chosen
            guard: handler.can_transit_to(to_state = DrawingAddProcessStatePort.DRAWING_FILE_CHOSEN)
            action: handler.perform_state_transition(to_state = DrawingAddProcessStatePort.DRAWING_FILE_CHOSEN)
            contract:
              - after: handler.validate_state_transition(from_state = DrawingAddProcessStatePort.UNDEFINED, to_state = DrawingAddProcessStatePort.DRAWING_FILE_CHOSEN)

      - name: drawing_file_chosen
        label:
          en: "Drawing File Chosen"
          pt-br: "Arquivo do Desenho Escolhido"
        description:
          en: "The person chose a PDF or an image of the container in the file chooser. Closing the chooser gives the adding up."
          pt-br: "A pessoa escolheu um PDF ou uma imagem do contêiner no seletor de arquivos. Fechar o seletor desiste de adicionar."
        transitions:
          - target: drawing_placement_chosen
            guard: handler.can_transit_to(to_state = DrawingAddProcessStatePort.DRAWING_PLACEMENT_CHOSEN)
            action: handler.perform_state_transition(to_state = DrawingAddProcessStatePort.DRAWING_PLACEMENT_CHOSEN)
            contract:
              - after: handler.validate_state_transition(from_state = DrawingAddProcessStatePort.DRAWING_FILE_CHOSEN, to_state = DrawingAddProcessStatePort.DRAWING_PLACEMENT_CHOSEN)

      - name: drawing_placement_chosen
        label:
          en: "Drawing Placement Chosen"
          pt-br: "Posição do Desenho Escolhida"
        description:
          en: "The person gave the storey of the federation, the page of the PDF that is the drawing (an image has one), the scale it was drawn at and, for an image, its resolution, and confirmed. The size of the paper was read from the file. Cancelling the form gives the adding up."
          pt-br: "A pessoa disse o pavimento da federação, a página do PDF que é o desenho (a imagem tem uma), a escala em que foi desenhado e, para uma imagem, sua resolução, e confirmou. O tamanho do papel foi lido do arquivo. Cancelar o formulário desiste de adicionar."
        transitions:
          - target: drawing_federated
            guard: handler.can_transit_to(to_state = DrawingAddProcessStatePort.DRAWING_FEDERATED)
            action: handler.perform_state_transition(to_state = DrawingAddProcessStatePort.DRAWING_FEDERATED)
            contract:
              - after: handler.validate_state_transition(from_state = DrawingAddProcessStatePort.DRAWING_PLACEMENT_CHOSEN, to_state = DrawingAddProcessStatePort.DRAWING_FEDERATED)

      - name: drawing_federated
        label:
          en: "Drawing Federated"
          pt-br: "Desenho Federado"
        description:
          en: "The page is in the federation as a drawing, as \`infobim drawing --view <file> --federate-paper <title> --storey <GlobalId> --page <page> --scale 1:<scale> --paper-width <mm> --paper-height <mm>\` puts it: an annotation in the storey that refers to the file and the page, the same as a layout of a DXF, which the 3D view draws."
          pt-br: "A página está na federação como desenho, como o \`infobim drawing --view <arquivo> --federate-paper <título> --storey <GlobalId> --page <página> --scale 1:<escala> --paper-width <mm> --paper-height <mm>\` a põe: uma anotação no pavimento que refere o arquivo e a página, igual a um layout de DXF, que a vista 3D desenha."
        transitions:
          - target: drawings_listed
            guard: handler.can_transit_to(to_state = DrawingAddProcessStatePort.DRAWINGS_LISTED)
            action: handler.perform_state_transition(to_state = DrawingAddProcessStatePort.DRAWINGS_LISTED)
            contract:
              - after: handler.validate_state_transition(from_state = DrawingAddProcessStatePort.DRAWING_FEDERATED, to_state = DrawingAddProcessStatePort.DRAWINGS_LISTED)

      - name: drawings_listed
        label:
          en: "Drawings Listed"
          pt-br: "Desenhos Listados"
        description:
          en: "The container was inspected again, which makes the Drawings of the Data Environment list the new drawing."
          pt-br: "O contêiner foi inspecionado de novo, o que faz os Desenhos do Ambiente de Dados listarem o novo desenho."
        type: final
`,u=class e extends c{static UNDEFINED=new e(`__undefined__`);static DRAWING_FILE_CHOSEN=new e(`__drawing_file_chosen__`);static DRAWING_PLACEMENT_CHOSEN=new e(`__drawing_placement_chosen__`);static DRAWING_FEDERATED=new e(`__drawing_federated__`);static DRAWINGS_LISTED=new e(`__drawings_listed__`);static getState(t){return c.named([e.UNDEFINED,e.DRAWING_FILE_CHOSEN,e.DRAWING_PLACEMENT_CHOSEN,e.DRAWING_FEDERATED,e.DRAWINGS_LISTED],t)}},d=Object.assign({"../../capability/transformation/drawing_federated.ts":()=>e(()=>import(`./drawing_federated-efcptmBI.js`),__vite__mapDeps([0,1,2])),"../../capability/transformation/drawing_file_chosen.ts":()=>e(()=>import(`./drawing_file_chosen-BQ1w0BGt.js`),__vite__mapDeps([3,4,5,6,7,2,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25])),"../../capability/transformation/drawing_placement_chosen.ts":()=>e(()=>import(`./drawing_placement_chosen-D0U9qxhx.js`),__vite__mapDeps([26,7,2,8,9,19,12,13,14,15,16,27,11,4,5,6,25])),"../../capability/transformation/drawings_listed.ts":()=>e(()=>import(`./drawings_listed-9Uq7PuaD.js`),__vite__mapDeps([28,1,2,29])),"../../capability/transformation/dwg_tab_opened.ts":()=>e(()=>import(`./dwg_tab_opened-PtgMmjrG.js`),__vite__mapDeps([30,2,31])),"../../capability/transformation/dxf_tab_opened.ts":()=>e(()=>import(`./dxf_tab_opened-CS1lADdQ.js`),__vite__mapDeps([32,2,31])),"../../capability/transformation/federation_place_created.ts":()=>e(()=>import(`./federation_place_created-CCsHHBVG.js`),__vite__mapDeps([33,1,2])),"../../capability/transformation/federation_place_named.ts":()=>e(()=>import(`./federation_place_named-5TlCXsFR.js`),__vite__mapDeps([34,7,2,8,9,35,36])),"../../capability/transformation/ifc_element_entity_attached.ts":()=>e(()=>import(`./ifc_element_entity_attached-DYIYL9Mt.js`),__vite__mapDeps([37,2,38])),"../../capability/transformation/ifc_element_entity_tab_opened.ts":()=>e(()=>import(`./ifc_element_entity_tab_opened-ChCMgDOV.js`),__vite__mapDeps([39,2])),"../../capability/transformation/ifc_element_fields_saved.ts":()=>e(()=>import(`./ifc_element_fields_saved-qDV4olJN.js`),__vite__mapDeps([40,38,2,1,29,41])),"../../capability/transformation/ifc_element_highlighted.ts":()=>e(()=>import(`./ifc_element_highlighted-Dw7mwTPx.js`),__vite__mapDeps([42,43])),"../../capability/transformation/ifc_element_identified.ts":()=>e(()=>import(`./ifc_element_identified-CO9JKTpT.js`),__vite__mapDeps([44,43])),"../../capability/transformation/ifc_element_inspected.ts":()=>e(()=>import(`./ifc_element_inspected-CVmA98ai.js`),__vite__mapDeps([45,1,2,17,43])),"../../capability/transformation/ifc_element_property_sets_completed.ts":()=>e(()=>import(`./ifc_element_property_sets_completed-aNTmChA0.js`),__vite__mapDeps([46,1,2,47])),"../../capability/transformation/ifc_element_property_sets_listed.ts":()=>e(()=>import(`./ifc_element_property_sets_listed-DXgqaiXP.js`),__vite__mapDeps([48,1,2,43,47])),"../../capability/transformation/ifc_element_property_sets_saved.ts":()=>e(()=>import(`./ifc_element_property_sets_saved-DUWi3xU9.js`),__vite__mapDeps([49,38,2,1,41,50,47])),"../../capability/transformation/ifc_element_selected.ts":()=>e(()=>import(`./ifc_element_selected-rKlTg8Oh.js`),__vite__mapDeps([51,2])),"../../capability/transformation/ifc_mesh_picked.ts":()=>e(()=>import(`./ifc_mesh_picked-ANNLPrFS.js`),__vite__mapDeps([52,43])),"../../capability/transformation/ifc_project_name_checked.ts":()=>e(()=>import(`./ifc_project_name_checked-FZyRx7Z_.js`),__vite__mapDeps([53,38,2,54])),"../../capability/transformation/ifc_project_title_saved.ts":()=>e(()=>import(`./ifc_project_title_saved-BfamEbx1.js`),__vite__mapDeps([55,38,2,1,17,54])),"../../capability/transformation/ifc_project_units_listed.ts":()=>e(()=>import(`./ifc_project_units_listed-2E9fnjSM.js`),__vite__mapDeps([56,1,2,50,47])),"../../capability/transformation/ifc_project_units_saved.ts":()=>e(()=>import(`./ifc_project_units_saved-CzGKf8ng.js`),__vite__mapDeps([57,38,2,1,41,50,47])),"../../capability/transformation/ifc_tab_opened.ts":()=>e(()=>import(`./ifc_tab_opened-EAWyehM1.js`),__vite__mapDeps([58,2,31])),"../../capability/transformation/ifc_view_found.ts":()=>e(()=>import(`./ifc_view_found-CX7h1Rvi.js`),__vite__mapDeps([59,43])),"../../capability/transformation/inspected_element_identified.ts":()=>e(()=>import(`./inspected_element_identified-5btCzZu9.js`),__vite__mapDeps([60,38,2,43,61]))}),f=class extends a{},p=class e extends o{static NAME=`drawing_add`;static CAPABILITY_ID_PREFIX=`org.infobim.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`DrawingAddProcessStatePort`;static FINAL_STATE=u.DRAWINGS_LISTED;constructor(){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:s(l),states:u,capabilities:d,evaluator:f},{})}execute(){return this.run(()=>this.currentState)}},m=`presentation.data_environment.drawing.add.requested`,h=`org_infobim_on_drawing_add_requested`,g=class{static METADATA={id:h,logical_component:`org_infobim`,description:`Adds a PDF or an image of the container as a drawing, when the person chose Add as drawing in the menu of the Drawings of the Data Environment: they choose the file, then the storey, the page and the scale, and the page is put in the federation as a layout of a DXF is.`,arguments:[{listen:[m],valued:!1,description:`The person asked to add a PDF as a drawing.`,type:`str`}]};run(){this.add()}async add(){try{await new p().execute(),n(t(`drawing.add.done`),`info`)}catch(e){if(e instanceof i)return;n(t(`drawing.add.failed`,{message:r(e)}),`error`)}}};export{g as OnDrawingAddRequested};