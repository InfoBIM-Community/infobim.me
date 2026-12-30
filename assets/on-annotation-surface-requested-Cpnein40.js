const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/surface_document_read-Cvdz6Iw4.js","assets/container-repository-Cg9Ob9hD.js","assets/event-bus-CCxnOj4M.js","assets/container-file-repository-Dq6UU3Iv.js","assets/rolldown-runtime-COiEfhsA.js","assets/config-rWBe7Nji.js","assets/browser-tmivFPXG.js","assets/remote-container-repository-ir6lvoKn.js","assets/person-headers-9lpbfBBF.js","assets/i18n-DPUiq4k3.js","assets/access-token-xtx0hssz.js","assets/surface_renderer_found-AXehAE8l.js","assets/document-image-Dky7a_Dt.js","assets/preload-helper-BZ1Pz5am.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-BZ1Pz5am.js";import{t}from"./event-bus-CCxnOj4M.js";import{t as n}from"./command-request-B0C48rLQ.js";import{r,t as i}from"./state-transition-handler-CFF83UWi.js";import{n as a}from"./statechart-converter-BNudmnYF.js";import{t as o}from"./process-state-f_-tHYso.js";var s=`statechart:
  name: AnnotationSurfaceGeneration
  description: "Draw the document an annotation is made on as one image, which is the surface it is marked on."
  root state:
    name: annotation_surface_generation
    initial: undefined
    states:
      - name: undefined
        transitions:
          - target: surface_document_read
            guard: handler.can_transit_to(to_state = AnnotationSurfaceGenerationProcessStatePort.SURFACE_DOCUMENT_READ)
            action: handler.perform_state_transition(to_state = AnnotationSurfaceGenerationProcessStatePort.SURFACE_DOCUMENT_READ)
            contract:
              - after: handler.validate_state_transition(from_state = AnnotationSurfaceGenerationProcessStatePort.UNDEFINED, to_state = AnnotationSurfaceGenerationProcessStatePort.SURFACE_DOCUMENT_READ)
      - name: surface_document_read
        transitions:
          - target: surface_renderer_found
            guard: handler.can_transit_to(to_state = AnnotationSurfaceGenerationProcessStatePort.SURFACE_RENDERER_FOUND)
            action: handler.perform_state_transition(to_state = AnnotationSurfaceGenerationProcessStatePort.SURFACE_RENDERER_FOUND)
            contract:
              - after: handler.validate_state_transition(from_state = AnnotationSurfaceGenerationProcessStatePort.SURFACE_DOCUMENT_READ, to_state = AnnotationSurfaceGenerationProcessStatePort.SURFACE_RENDERER_FOUND)
      - name: surface_renderer_found
        transitions:
          - target: surface_image_rendered
            guard: handler.can_transit_to(to_state = AnnotationSurfaceGenerationProcessStatePort.SURFACE_IMAGE_RENDERED)
            action: handler.perform_state_transition(to_state = AnnotationSurfaceGenerationProcessStatePort.SURFACE_IMAGE_RENDERED)
            contract:
              - after: handler.validate_state_transition(from_state = AnnotationSurfaceGenerationProcessStatePort.SURFACE_RENDERER_FOUND, to_state = AnnotationSurfaceGenerationProcessStatePort.SURFACE_IMAGE_RENDERED)
      - name: surface_image_rendered
        type: final
`,c=class e extends o{static UNDEFINED=new e(`__undefined__`);static SURFACE_DOCUMENT_READ=new e(`__surface_document_read__`);static SURFACE_RENDERER_FOUND=new e(`__surface_renderer_found__`);static SURFACE_IMAGE_RENDERED=new e(`__surface_image_rendered__`);static getState(t){return o.named([e.UNDEFINED,e.SURFACE_DOCUMENT_READ,e.SURFACE_RENDERER_FOUND,e.SURFACE_IMAGE_RENDERED],t)}},l=Object.assign({"../../capability/transformation/surface_document_read.ts":()=>e(()=>import(`./surface_document_read-Cvdz6Iw4.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10])),"../../capability/transformation/surface_image_rendered.ts":()=>e(()=>import(`./surface_image_rendered-7tP2d-q7.js`),[]),"../../capability/transformation/surface_renderer_found.ts":()=>e(()=>import(`./surface_renderer_found-AXehAE8l.js`),__vite__mapDeps([11,12,4,13]))}),u=class extends r{},d=class e extends i{static NAME=`annotation_surface_generation`;static CAPABILITY_ID_PREFIX=`org.annotations.plugin.capability.transformation.target.`;static STATE_CONTEXT_NAME=`AnnotationSurfaceGenerationProcessStatePort`;static FINAL_STATE=c.SURFACE_IMAGE_RENDERED;constructor(t){super({name:e.NAME,capabilityIdPrefix:e.CAPABILITY_ID_PREFIX,stateContextName:e.STATE_CONTEXT_NAME,statechart:a(s),states:c,capabilities:l,evaluator:u},{document:t.document})}execute(){return this.run(()=>(this.context.etl.read(e.NAME,this.context.requestId,e.FINAL_STATE.name)?.result).image)}},f=`presentation.annotations.surface.requested`,p=`annotations_on_surface_requested`,m=class{static METADATA={id:p,logical_component:`annotations`,description:`Draws the document of an annotation as an image, by the machine that reads it and finds its renderer, and tells how it went.`,arguments:[{listen:[f],valued:!0,parameter:`id`,description:`Global id of the annotation whose document is drawn.`,type:`str`}]};request;constructor(e){this.request=e.payload}async run(){let{id:e,document:r}=this.request??{};if(!e||!r)throw Error(`The surface to draw carries no annotation id or document.`);t.publish(`presentation.annotations.surface.generation.started`,p,{id:e});try{let n=await new d({document:r}).execute();t.publish(`presentation.annotations.surface.generation.succeeded`,p,{id:e,image:URL.createObjectURL(n.blob),width:n.width,height:n.height})}catch(r){t.publish(`presentation.annotations.surface.generation.failed`,p,{id:e,message:n(r)})}}};export{m as OnAnnotationSurfaceRequested};