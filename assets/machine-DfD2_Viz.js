const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/entity_comments_resolved-CLaA5RPj.js","assets/event-bus-CCxnOj4M.js","assets/i18n-DsA0OhXt.js","assets/config-DAp3PveT.js","assets/browser-tmivFPXG.js","assets/session-CPm8Cjx6.js","assets/command-request-B0C48rLQ.js","assets/confirm-dialog-DxuNuORD.js","assets/facade-labels-CDL5e0R1.js","assets/preload-helper-BZ1Pz5am.js","assets/command-pending-BSXHQEal.js","assets/entity_deletability_resolved-C4DO9OhF.js","assets/entity_editability_resolved-DcVZN5I_.js","assets/entity-references-BZg9MH0j.js","assets/entity-repository-DiX472y1.js","assets/entity_facade_found-BEk0ywVC.js","assets/mask_by_datatype-CMu_3Hhk.js","assets/entity-facade-loader-DkQhmbU6.js","assets/entity-facade-unavailable-C2aporQU.js","assets/visualization_by_iri-OeknHdu4.js","assets/entity_fields_ordered-CJiAp4Fg.js","assets/entity_header_resolved-B6EeNqq1.js","assets/entity_labels_resolved-BKpfmR58.js","assets/entity_masks_resolved-DqZ-hOQl.js","assets/entity-label-7M43yNHC.js","assets/entity_resource_fields_resolved-DOnuy_J2.js","assets/document-iri-DR7QyOl0.js","assets/entity-link-CfY4t-By.js","assets/document-link-CmL6kbzq.js","assets/entity_subclasses_resolved-rbfbEwVH.js","assets/entity_visualizations_resolved-CYZGh4YK.js","assets/table_columns_ordered-D2kIpay9.js","assets/facade-table-xNTPYgU0.js","assets/table_facade_found-B1ffGeh6.js","assets/table_labels_resolved-CNEyVoOP.js","assets/table_listing_resolved-DRADAGvZ.js","assets/table_masks_resolved-C_4XzSCE.js","assets/table_panel_mounted-Cp5JAQQh.js","assets/table_resource_fields_resolved-CGfGbPWW.js","assets/table_subclasses_resolved-gxZZY2td.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{r as t,t as n}from"./state-transition-handler-CFF83UWi.js";import{n as r}from"./statechart-converter-BNudmnYF.js";import{t as i}from"./state-Con2sEqh.js";var a=`statechart:
  name: SetUpGroupTable
  description: "Prepare the table of a group of the database: its columns, names and values by the facade, and what each column is in the card of a listing on a small screen."
  root state:
    name: set_up_group_table
    initial: undefined
    states:
      - name: undefined
        transitions:
          - target: table_panel_mounted
            guard: handler.can_transit_to(to_state = SetUpGroupTableProcessStatePort.TABLE_PANEL_MOUNTED)
            action: handler.perform_state_transition(to_state = SetUpGroupTableProcessStatePort.TABLE_PANEL_MOUNTED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpGroupTableProcessStatePort.UNDEFINED, to_state = SetUpGroupTableProcessStatePort.TABLE_PANEL_MOUNTED)
      - name: table_panel_mounted
        transitions:
          - target: table_facade_found
            guard: handler.can_transit_to(to_state = SetUpGroupTableProcessStatePort.TABLE_FACADE_FOUND)
            action: handler.perform_state_transition(to_state = SetUpGroupTableProcessStatePort.TABLE_FACADE_FOUND)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpGroupTableProcessStatePort.TABLE_PANEL_MOUNTED, to_state = SetUpGroupTableProcessStatePort.TABLE_FACADE_FOUND)
      - name: table_facade_found
        transitions:
          - target: table_columns_ordered
            guard: handler.can_transit_to(to_state = SetUpGroupTableProcessStatePort.TABLE_COLUMNS_ORDERED)
            action: handler.perform_state_transition(to_state = SetUpGroupTableProcessStatePort.TABLE_COLUMNS_ORDERED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpGroupTableProcessStatePort.TABLE_FACADE_FOUND, to_state = SetUpGroupTableProcessStatePort.TABLE_COLUMNS_ORDERED)
      - name: table_columns_ordered
        transitions:
          - target: table_labels_resolved
            guard: handler.can_transit_to(to_state = SetUpGroupTableProcessStatePort.TABLE_LABELS_RESOLVED)
            action: handler.perform_state_transition(to_state = SetUpGroupTableProcessStatePort.TABLE_LABELS_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpGroupTableProcessStatePort.TABLE_COLUMNS_ORDERED, to_state = SetUpGroupTableProcessStatePort.TABLE_LABELS_RESOLVED)
      - name: table_labels_resolved
        transitions:
          - target: table_resource_fields_resolved
            guard: handler.can_transit_to(to_state = SetUpGroupTableProcessStatePort.TABLE_RESOURCE_FIELDS_RESOLVED)
            action: handler.perform_state_transition(to_state = SetUpGroupTableProcessStatePort.TABLE_RESOURCE_FIELDS_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpGroupTableProcessStatePort.TABLE_LABELS_RESOLVED, to_state = SetUpGroupTableProcessStatePort.TABLE_RESOURCE_FIELDS_RESOLVED)
      - name: table_resource_fields_resolved
        transitions:
          - target: table_masks_resolved
            guard: handler.can_transit_to(to_state = SetUpGroupTableProcessStatePort.TABLE_MASKS_RESOLVED)
            action: handler.perform_state_transition(to_state = SetUpGroupTableProcessStatePort.TABLE_MASKS_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpGroupTableProcessStatePort.TABLE_RESOURCE_FIELDS_RESOLVED, to_state = SetUpGroupTableProcessStatePort.TABLE_MASKS_RESOLVED)
      - name: table_masks_resolved
        transitions:
          - target: table_subclasses_resolved
            guard: handler.can_transit_to(to_state = SetUpGroupTableProcessStatePort.TABLE_SUBCLASSES_RESOLVED)
            action: handler.perform_state_transition(to_state = SetUpGroupTableProcessStatePort.TABLE_SUBCLASSES_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpGroupTableProcessStatePort.TABLE_MASKS_RESOLVED, to_state = SetUpGroupTableProcessStatePort.TABLE_SUBCLASSES_RESOLVED)
      - name: table_subclasses_resolved
        transitions:
          - target: table_listing_resolved
            guard: handler.can_transit_to(to_state = SetUpGroupTableProcessStatePort.TABLE_LISTING_RESOLVED)
            action: handler.perform_state_transition(to_state = SetUpGroupTableProcessStatePort.TABLE_LISTING_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpGroupTableProcessStatePort.TABLE_SUBCLASSES_RESOLVED, to_state = SetUpGroupTableProcessStatePort.TABLE_LISTING_RESOLVED)
      - name: table_listing_resolved
        type: final
`,o=Object.assign({"../../capability/transformation/entity_comments_resolved.ts":()=>e(()=>import(`./entity_comments_resolved-CLaA5RPj.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10])),"../../capability/transformation/entity_deletability_resolved.ts":()=>e(()=>import(`./entity_deletability_resolved-C4DO9OhF.js`),__vite__mapDeps([11,1,8,9])),"../../capability/transformation/entity_editability_resolved.ts":()=>e(()=>import(`./entity_editability_resolved-DcVZN5I_.js`),__vite__mapDeps([12,1,2,3,4,8,9,13,14])),"../../capability/transformation/entity_facade_found.ts":()=>e(()=>import(`./entity_facade_found-BEk0ywVC.js`),__vite__mapDeps([15,14,1,8,9,16,2,3,4,17,6,18,19])),"../../capability/transformation/entity_fields_ordered.ts":()=>e(()=>import(`./entity_fields_ordered-CJiAp4Fg.js`),__vite__mapDeps([20,8,9,1])),"../../capability/transformation/entity_header_resolved.ts":()=>e(()=>import(`./entity_header_resolved-B6EeNqq1.js`),__vite__mapDeps([21,8,9,1])),"../../capability/transformation/entity_labels_resolved.ts":()=>e(()=>import(`./entity_labels_resolved-BKpfmR58.js`),__vite__mapDeps([22,8,9,1])),"../../capability/transformation/entity_masks_resolved.ts":()=>e(()=>import(`./entity_masks_resolved-DqZ-hOQl.js`),__vite__mapDeps([23,1,14,8,9,16,2,3,4,24])),"../../capability/transformation/entity_panel_mounted.ts":()=>e(()=>import(`./entity_panel_mounted-D5gjautw.js`),[]),"../../capability/transformation/entity_resource_fields_resolved.ts":()=>e(()=>import(`./entity_resource_fields_resolved-DOnuy_J2.js`),__vite__mapDeps([25,26,8,9,1,13,2,3,4,14,27,28])),"../../capability/transformation/entity_subclasses_resolved.ts":()=>e(()=>import(`./entity_subclasses_resolved-rbfbEwVH.js`),__vite__mapDeps([29,8,9,1,13,2,3,4,14])),"../../capability/transformation/entity_visualizations_resolved.ts":()=>e(()=>import(`./entity_visualizations_resolved-CYZGh4YK.js`),__vite__mapDeps([30,1,14,26,8,9,28,19])),"../../capability/transformation/table_columns_ordered.ts":()=>e(()=>import(`./table_columns_ordered-D2kIpay9.js`),__vite__mapDeps([31,8,9,1,32])),"../../capability/transformation/table_facade_found.ts":()=>e(()=>import(`./table_facade_found-B1ffGeh6.js`),__vite__mapDeps([33,14,1,6,32])),"../../capability/transformation/table_labels_resolved.ts":()=>e(()=>import(`./table_labels_resolved-CNEyVoOP.js`),__vite__mapDeps([34,8,9,1,32])),"../../capability/transformation/table_listing_resolved.ts":()=>e(()=>import(`./table_listing_resolved-DRADAGvZ.js`),__vite__mapDeps([35,8,9,1,32])),"../../capability/transformation/table_masks_resolved.ts":()=>e(()=>import(`./table_masks_resolved-C_4XzSCE.js`),__vite__mapDeps([36,8,9,1,16,2,3,4,32])),"../../capability/transformation/table_panel_mounted.ts":()=>e(()=>import(`./table_panel_mounted-Cp5JAQQh.js`),__vite__mapDeps([37,32])),"../../capability/transformation/table_resource_fields_resolved.ts":()=>e(()=>import(`./table_resource_fields_resolved-CGfGbPWW.js`),__vite__mapDeps([38,26,8,9,1,32])),"../../capability/transformation/table_subclasses_resolved.ts":()=>e(()=>import(`./table_subclasses_resolved-gxZZY2td.js`),__vite__mapDeps([39,8,9,1,32]))}),s=class extends t{},c=class e extends n{static NAME=`set_up_group_table`;static CAPABILITY_ID_PREFIX=`org.ontobdc.web.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`SetUpGroupTableProcessStatePort`;static FINAL_STATE=i.TABLE_LISTING_RESOLVED;constructor(t){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:r(a),states:i,capabilities:o,evaluator:s},{id:t.id,panelId:t.panelId})}execute(){return this.run(()=>this.currentState)}};export{c as t};