const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/entity_comments_resolved-16JpU3b1.js","assets/event-bus-CCxnOj4M.js","assets/i18n-DPUiq4k3.js","assets/config-rWBe7Nji.js","assets/browser-tmivFPXG.js","assets/session-CPm8Cjx6.js","assets/command-request-B0C48rLQ.js","assets/confirm-dialog-DxuNuORD.js","assets/facade-labels-d98HHqZf.js","assets/preload-helper-BZ1Pz5am.js","assets/command-pending-BSXHQEal.js","assets/entity_deletability_resolved-DkcYQyQ3.js","assets/entity_editability_resolved-Bd2nveLW.js","assets/entity-references-62vivzxr.js","assets/entity-repository-DiX472y1.js","assets/entity_facade_found-C_VfuYRO.js","assets/mask_by_datatype-LHAE8tft.js","assets/entity-facade-loader-DkQhmbU6.js","assets/entity-facade-unavailable-C2aporQU.js","assets/visualization_by_iri-BTLK2lhg.js","assets/entity_fields_ordered-CMExpIJV.js","assets/entity_header_resolved-fPnvmX4L.js","assets/entity_labels_resolved-CuPohKsC.js","assets/entity_masks_resolved-BSDGlRiJ.js","assets/entity-label-BXAAMwwz.js","assets/entity_resource_fields_resolved-CgiimI5N.js","assets/document-iri-DR7QyOl0.js","assets/entity-link-BcxiNM0A.js","assets/document-link-CmL6kbzq.js","assets/entity_subclasses_resolved-D0KQ4GIC.js","assets/entity_visualizations_resolved-_B6RBfC4.js","assets/table_columns_ordered-DAcHdaKm.js","assets/facade-table-xNTPYgU0.js","assets/table_facade_found-B1ffGeh6.js","assets/table_labels_resolved-POFwrX3A.js","assets/table_listing_resolved-Dp5V30dh.js","assets/table_masks_resolved-Mb_ZauOD.js","assets/table_panel_mounted-Cp5JAQQh.js","assets/table_resource_fields_resolved-BSIJWi6L.js","assets/table_subclasses_resolved-DGW3WcUA.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{r as t,t as n}from"./state-transition-handler-CFF83UWi.js";import{n as r}from"./statechart-converter-BNudmnYF.js";import{t as i}from"./state-h6U3BeKr.js";var a=`statechart:
  name: SetUpEntityFacade
  description: "Prepare the facade of a mounted entity tab."
  root state:
    name: set_up_entity_facade
    initial: undefined
    states:
      - name: undefined
        transitions:
          - target: entity_panel_mounted
            guard: handler.can_transit_to(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_PANEL_MOUNTED)
            action: handler.perform_state_transition(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_PANEL_MOUNTED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpEntityFacadeProcessStatePort.UNDEFINED, to_state = SetUpEntityFacadeProcessStatePort.ENTITY_PANEL_MOUNTED)
      - name: entity_panel_mounted
        transitions:
          - target: entity_facade_found
            guard: handler.can_transit_to(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_FACADE_FOUND)
            action: handler.perform_state_transition(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_FACADE_FOUND)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpEntityFacadeProcessStatePort.ENTITY_PANEL_MOUNTED, to_state = SetUpEntityFacadeProcessStatePort.ENTITY_FACADE_FOUND)
      - name: entity_facade_found
        transitions:
          - target: entity_labels_resolved
            guard: handler.can_transit_to(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_LABELS_RESOLVED)
            action: handler.perform_state_transition(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_LABELS_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpEntityFacadeProcessStatePort.ENTITY_FACADE_FOUND, to_state = SetUpEntityFacadeProcessStatePort.ENTITY_LABELS_RESOLVED)
      - name: entity_labels_resolved
        transitions:
          - target: entity_header_resolved
            guard: handler.can_transit_to(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_HEADER_RESOLVED)
            action: handler.perform_state_transition(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_HEADER_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpEntityFacadeProcessStatePort.ENTITY_LABELS_RESOLVED, to_state = SetUpEntityFacadeProcessStatePort.ENTITY_HEADER_RESOLVED)
      - name: entity_header_resolved
        transitions:
          - target: entity_fields_ordered
            guard: handler.can_transit_to(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_FIELDS_ORDERED)
            action: handler.perform_state_transition(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_FIELDS_ORDERED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpEntityFacadeProcessStatePort.ENTITY_HEADER_RESOLVED, to_state = SetUpEntityFacadeProcessStatePort.ENTITY_FIELDS_ORDERED)
      - name: entity_fields_ordered
        transitions:
          - target: entity_editability_resolved
            guard: handler.can_transit_to(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_EDITABILITY_RESOLVED)
            action: handler.perform_state_transition(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_EDITABILITY_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpEntityFacadeProcessStatePort.ENTITY_FIELDS_ORDERED, to_state = SetUpEntityFacadeProcessStatePort.ENTITY_EDITABILITY_RESOLVED)
      - name: entity_editability_resolved
        transitions:
          - target: entity_resource_fields_resolved
            guard: handler.can_transit_to(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_RESOURCE_FIELDS_RESOLVED)
            action: handler.perform_state_transition(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_RESOURCE_FIELDS_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpEntityFacadeProcessStatePort.ENTITY_EDITABILITY_RESOLVED, to_state = SetUpEntityFacadeProcessStatePort.ENTITY_RESOURCE_FIELDS_RESOLVED)
      - name: entity_resource_fields_resolved
        transitions:
          - target: entity_masks_resolved
            guard: handler.can_transit_to(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_MASKS_RESOLVED)
            action: handler.perform_state_transition(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_MASKS_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpEntityFacadeProcessStatePort.ENTITY_RESOURCE_FIELDS_RESOLVED, to_state = SetUpEntityFacadeProcessStatePort.ENTITY_MASKS_RESOLVED)
      - name: entity_masks_resolved
        transitions:
          - target: entity_visualizations_resolved
            guard: handler.can_transit_to(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_VISUALIZATIONS_RESOLVED)
            action: handler.perform_state_transition(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_VISUALIZATIONS_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpEntityFacadeProcessStatePort.ENTITY_MASKS_RESOLVED, to_state = SetUpEntityFacadeProcessStatePort.ENTITY_VISUALIZATIONS_RESOLVED)
      - name: entity_visualizations_resolved
        transitions:
          - target: entity_deletability_resolved
            guard: handler.can_transit_to(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_DELETABILITY_RESOLVED)
            action: handler.perform_state_transition(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_DELETABILITY_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpEntityFacadeProcessStatePort.ENTITY_VISUALIZATIONS_RESOLVED, to_state = SetUpEntityFacadeProcessStatePort.ENTITY_DELETABILITY_RESOLVED)
      - name: entity_deletability_resolved
        transitions:
          - target: entity_comments_resolved
            guard: handler.can_transit_to(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_COMMENTS_RESOLVED)
            action: handler.perform_state_transition(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_COMMENTS_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpEntityFacadeProcessStatePort.ENTITY_DELETABILITY_RESOLVED, to_state = SetUpEntityFacadeProcessStatePort.ENTITY_COMMENTS_RESOLVED)
      - name: entity_comments_resolved
        transitions:
          - target: entity_subclasses_resolved
            guard: handler.can_transit_to(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_SUBCLASSES_RESOLVED)
            action: handler.perform_state_transition(to_state = SetUpEntityFacadeProcessStatePort.ENTITY_SUBCLASSES_RESOLVED)
            contract:
              - after: handler.validate_state_transition(from_state = SetUpEntityFacadeProcessStatePort.ENTITY_COMMENTS_RESOLVED, to_state = SetUpEntityFacadeProcessStatePort.ENTITY_SUBCLASSES_RESOLVED)
      - name: entity_subclasses_resolved
        type: final
`,o=Object.assign({"../../capability/transformation/entity_comments_resolved.ts":()=>e(()=>import(`./entity_comments_resolved-16JpU3b1.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10])),"../../capability/transformation/entity_deletability_resolved.ts":()=>e(()=>import(`./entity_deletability_resolved-DkcYQyQ3.js`),__vite__mapDeps([11,1,8,9])),"../../capability/transformation/entity_editability_resolved.ts":()=>e(()=>import(`./entity_editability_resolved-Bd2nveLW.js`),__vite__mapDeps([12,1,2,3,4,8,9,13,14])),"../../capability/transformation/entity_facade_found.ts":()=>e(()=>import(`./entity_facade_found-C_VfuYRO.js`),__vite__mapDeps([15,14,1,8,9,16,2,3,4,17,6,18,19])),"../../capability/transformation/entity_fields_ordered.ts":()=>e(()=>import(`./entity_fields_ordered-CMExpIJV.js`),__vite__mapDeps([20,8,9,1])),"../../capability/transformation/entity_header_resolved.ts":()=>e(()=>import(`./entity_header_resolved-fPnvmX4L.js`),__vite__mapDeps([21,8,9,1])),"../../capability/transformation/entity_labels_resolved.ts":()=>e(()=>import(`./entity_labels_resolved-CuPohKsC.js`),__vite__mapDeps([22,8,9,1])),"../../capability/transformation/entity_masks_resolved.ts":()=>e(()=>import(`./entity_masks_resolved-BSDGlRiJ.js`),__vite__mapDeps([23,1,14,8,9,16,2,3,4,24])),"../../capability/transformation/entity_panel_mounted.ts":()=>e(()=>import(`./entity_panel_mounted-D5gjautw.js`),[]),"../../capability/transformation/entity_resource_fields_resolved.ts":()=>e(()=>import(`./entity_resource_fields_resolved-CgiimI5N.js`),__vite__mapDeps([25,26,8,9,1,13,2,3,4,14,27,28])),"../../capability/transformation/entity_subclasses_resolved.ts":()=>e(()=>import(`./entity_subclasses_resolved-D0KQ4GIC.js`),__vite__mapDeps([29,8,9,1,13,2,3,4,14])),"../../capability/transformation/entity_visualizations_resolved.ts":()=>e(()=>import(`./entity_visualizations_resolved-_B6RBfC4.js`),__vite__mapDeps([30,1,14,26,8,9,28,19])),"../../capability/transformation/table_columns_ordered.ts":()=>e(()=>import(`./table_columns_ordered-DAcHdaKm.js`),__vite__mapDeps([31,8,9,1,32])),"../../capability/transformation/table_facade_found.ts":()=>e(()=>import(`./table_facade_found-B1ffGeh6.js`),__vite__mapDeps([33,14,1,6,32])),"../../capability/transformation/table_labels_resolved.ts":()=>e(()=>import(`./table_labels_resolved-POFwrX3A.js`),__vite__mapDeps([34,8,9,1,32])),"../../capability/transformation/table_listing_resolved.ts":()=>e(()=>import(`./table_listing_resolved-Dp5V30dh.js`),__vite__mapDeps([35,8,9,1,32])),"../../capability/transformation/table_masks_resolved.ts":()=>e(()=>import(`./table_masks_resolved-Mb_ZauOD.js`),__vite__mapDeps([36,8,9,1,16,2,3,4,32])),"../../capability/transformation/table_panel_mounted.ts":()=>e(()=>import(`./table_panel_mounted-Cp5JAQQh.js`),__vite__mapDeps([37,32])),"../../capability/transformation/table_resource_fields_resolved.ts":()=>e(()=>import(`./table_resource_fields_resolved-BSIJWi6L.js`),__vite__mapDeps([38,26,8,9,1,32])),"../../capability/transformation/table_subclasses_resolved.ts":()=>e(()=>import(`./table_subclasses_resolved-DGW3WcUA.js`),__vite__mapDeps([39,8,9,1,32]))}),s=class extends t{},c=class e extends n{static NAME=`set_up_entity_facade`;static CAPABILITY_ID_PREFIX=`org.ontobdc.web.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`SetUpEntityFacadeProcessStatePort`;static FINAL_STATE=i.ENTITY_SUBCLASSES_RESOLVED;constructor(t){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:r(a),states:i,capabilities:o,evaluator:s},{id:t.id,panelId:t.panelId})}execute(){return this.run(()=>this.currentState)}};export{c as t};