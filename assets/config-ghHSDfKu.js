import{n as e,t}from"./browser-tmivFPXG.js";var n=`
metadata:
  name: InfoBIM
  brand: 
    plain: Info
    colored: BIM
    color: "#008bd2"
  version: 0.0.1
  description: A web application for managing BIM projects.


lang:
  applicationWelcome:
    en: to InfoBIM
    pt-BR: ao InfoBIM
    es-ES: a InfoBIM
  # What InfoBIM calls a container, with the articles it is used with: the messages write \`{kind}\`, \`{the_kind}\`, \`{of_the_kind}\`…
  # (see the config of the core). \`o\` is the vowel that ends the words that agree with it: \`abert{o}\`.
  containerKind:
    en:
      kind: project
      kinds: projects
      the_kind: the project
      the_kinds: the projects
      a_kind: a project
      of_the_kind: of the project
      in_the_kind: in the project
      to_the_kind: to the project
      by_the_kind: by the project
      no_kind: no project
      this_kind: this project
      in_this_kind: in this project
      o: ""
    pt-BR:
      kind: projeto
      kinds: projetos
      the_kind: o projeto
      the_kinds: os projetos
      a_kind: um projeto
      of_the_kind: do projeto
      in_the_kind: no projeto
      to_the_kind: ao projeto
      by_the_kind: pelo projeto
      no_kind: nenhum projeto
      this_kind: este projeto
      in_this_kind: neste projeto
      o: o
    es-ES:
      kind: proyecto
      kinds: proyectos
      the_kind: el proyecto
      the_kinds: los proyectos
      a_kind: un proyecto
      of_the_kind: del proyecto
      in_the_kind: en el proyecto
      to_the_kind: al proyecto
      by_the_kind: por el proyecto
      no_kind: ningún proyecto
      this_kind: este proyecto
      in_this_kind: en este proyecto
      o: o

job:
  # The graph that holds the procedure the job of "Federate whole model" executes: the one that comes with the infobim the server runs.
  federateModelGraph: package:infobim/project/ontology/job.ttl
`,r=`/assets/logo-system-D5lG-lGR.png`,i=`# The assistant.
assistant:
  intent:
    # How close (the cosine, from 0 to 1) a message has to be to a catalog command description to be taken
    # for it; a message no command comes this close to is left to the usage ontology. Measured with multilingual-e5-small.
    minimumScore: 0.92
    # How close a catalog command has to be for the assistant to treat it as sure: one complete line at this score runs,
    # and more than one at this score is shown without the ones that only reached the minimum.
    autoExecuteScore: 0.98
  phrase:
    # How close a message has to be to a way of asking for a command, or of greeting, to be taken for it.
    minimumScore: 0.92
    # How close a resolved phrase has to be for the assistant to treat it as sure: one complete line at this score runs,
    # and more than one at this score is shown without the ones that only reached the minimum. A greeting always shows its offers.
    autoExecuteScore: 0.98
  options:
    # How close (the cosine, from 0 to 1) a message has to be to a catalog command description or to a usage-ontology
    # phrase to be offered as a best option, after neither of the previous machines took it. Measured with multilingual-e5-small.
    minimumScore: 0.85
    # How many of the closest resolved suggestions to show as buttons, best first. Fewer are shown when fewer qualify.
    offered: 5
  graphQuery:
    # How close (the cosine, from 0 to 1) a span of the question has to be to an ontology term to be linked to it.
    # A lexical match of a label or a local name scores 1. Measured with multilingual-e5-small.
    minimumScore: 0.85
    # How many result items to show in the reply. The rest are counted.
    shown: 8
    operators:
      count:
        en: ["how many", "count of", "number of"]
        pt-BR: ["quantos", "quantas", "quantidade de", "numero de", "número de"]
        es-ES: ["cuantos", "cuantas", "cuántos", "cuántas", "cantidad de", "numero de", "número de"]
      negation:
        en: ["without", "with no", "that have no", "that has no"]
        pt-BR: ["sem", "que nao tem", "que não tem", "que nao têm", "que não têm"]
        es-ES: ["sin", "que no tiene", "que no tienen"]
      greater:
        en: ["greater than", "more than", "above", "over"]
        pt-BR: ["maior que", "maior do que", "acima de", "mais de"]
        es-ES: ["mayor que", "mayor de", "mas de", "más de", "por encima de"]
      less:
        en: ["less than", "smaller than", "below", "under"]
        pt-BR: ["menor que", "menor do que", "abaixo de", "menos de"]
        es-ES: ["menor que", "menor de", "menos de", "por debajo de"]
      greaterOrEqual:
        en: ["at least", "greater than or equal"]
        pt-BR: ["pelo menos", "maior ou igual"]
        es-ES: ["al menos", "mayor o igual"]
      lessOrEqual:
        en: ["at most", "less than or equal"]
        pt-BR: ["no maximo", "no máximo", "menor ou igual"]
        es-ES: ["como maximo", "como máximo", "menor o igual"]
      orderAsc:
        en: ["in order", "ascending", "from smallest"]
        pt-BR: ["em ordem", "crescente", "do menor"]
        es-ES: ["en orden", "ascendente", "del menor"]
      orderDesc:
        en: ["descending", "from largest"]
        pt-BR: ["decrescente", "do maior"]
        es-ES: ["descendente", "del mayor"]
      recent:
        en: ["most recent", "latest", "newest"]
        pt-BR: ["mais recente", "mais recentes", "ultimo", "último", "ultima", "última"]
        es-ES: ["mas reciente", "más reciente", "mas recientes", "más recientes", "ultimo", "último"]
      limit:
        en: ["top", "first", "limit"]
        pt-BR: ["primeiros", "primeiras", "top"]
        es-ES: ["primeros", "primeras", "top"]

# The addresses the application talks to. Read through the config adapter.
server:
  client_id: me.infobim.app
  url: https://app.brasibim.com
  login: https://app.brasibim.com/login
  token: https://app.brasibim.com/token
  profile: https://app.brasibim.com/profile
  account: https://app.brasibim.com/admin/
  containers: https://app.brasibim.com/cmd/infobim/project
override:
  runtime: browser
  command:
  - org.infobim
  - com.brasibim.app
  logo: org.infobim
  title: InfoBIM
  subtitle:
    en: A web application for managing BIM projects.
    pt-BR: Uma aplicação web para gerenciar projetos BIM.
    es-ES: Una aplicación web para gestionar proyectos BIM.
  metadata:
    description:
      en: A web application for managing BIM projects.
      pt-BR: Uma aplicação web para gerenciar projetos BIM.
      es-ES: Una aplicación web para gestionar proyectos BIM.
lang:
  applicationWelcome:
    en: to OntoBDC
    pt-BR: ao OntoBDC
    es-ES: a OntoBDC
  # What the application calls a container, with the articles it is used with: a message writes \`{kind}\` for the word, and \`{the_kind}\`,
  # \`{a_kind}\`, \`{of_the_kind}\`… for the word with the article it takes there, because the article follows the gender of the word. A
  # brand that calls it otherwise gives all of them in its own config. \`o\` is the vowel that ends the words that agree with it:
  # \`abert{o}\` is aberto, or aberta for a word of the other gender. A form with a capital (\`{The_kind}\`) and \`{KIND}\` come from these.
  containerKind:
    en:
      kind: container
      kinds: containers
      the_kind: the container
      the_kinds: the containers
      a_kind: a container
      of_the_kind: of the container
      in_the_kind: in the container
      to_the_kind: to the container
      by_the_kind: by the container
      no_kind: no container
      this_kind: this container
      in_this_kind: in this container
      o: ""
    pt-BR:
      kind: contêiner
      kinds: contêineres
      the_kind: o contêiner
      the_kinds: os contêineres
      a_kind: um contêiner
      of_the_kind: do contêiner
      in_the_kind: no contêiner
      to_the_kind: ao contêiner
      by_the_kind: pelo contêiner
      no_kind: nenhum contêiner
      this_kind: este contêiner
      in_this_kind: neste contêiner
      o: o
    es-ES:
      kind: contenedor
      kinds: contenedores
      the_kind: el contenedor
      the_kinds: los contenedores
      a_kind: un contenedor
      of_the_kind: del contenedor
      in_the_kind: en el contenedor
      to_the_kind: al contenedor
      by_the_kind: por el contenedor
      no_kind: ningún contenedor
      this_kind: este contenedor
      in_this_kind: en este contenedor
      o: o
  accessLocal:
    en: local
    pt-BR: local
    es-ES: local
version: 1.2.1
name: infobim.me
machine_packages:
- infobim
`,a=`/assets/logo-system-O0vHocZU.png`,o={plain:`Onto`,colored:`BDC`,color:`#00c8e8`},s=Object.assign({"/addon/org.infobim/ddock/asset/config.yaml":n}),c=Object.assign({"/addon/org.infobim/ddock/asset/logo-system.png":r}),l=e=>typeof e==`object`&&!!e&&!Array.isArray(e),u=e=>{let n=t(e);return l(n)?n:{}};function d(e,t){let n={...e};for(let[r,i]of Object.entries(t))n[r]=l(i)&&l(e[r])?d(e[r],i):i;return n}var f;function p(e){let t=e.override,n=l(t)?t.logo:void 0;if(n!==void 0){if(typeof n!=`string`||!n.trim())throw Error(`The config has no addon name at "override.logo".`);return n}}function m(e){let t=e.override,n=l(t)?t.command:void 0;if(n===void 0)return[];let r=Array.isArray(n)?n:[n];if(r.some(e=>typeof e!=`string`||!e.trim()))throw Error(`The config has no addon name at "override.command".`);return r}function h(e,t){let n=[...e].sort();if(t===void 0)return n;let r=`/addon/${t}/ddock/asset/config.yaml`,i=n.filter(e=>e.includes(r));if(i.length===0)throw Error(`The config asks for the addon "${t}", which has no ddock/asset/config.yaml.`);return[...n.filter(e=>!e.includes(r)),...i]}var g=u(i),_=p(g),v=m(g);function y(){if(f===void 0){let e=g;for(let t of h(Object.keys(s),_))e=d(e,u(s[t]));f=e}return f}function b(e){let t=y();for(let n of e.split(`.`))t=l(t)?t[n]:void 0;return t}function x(e,t){let n=b(e);if(n===void 0)return t;if(typeof n!=`string`||!n.trim())throw Error(`The config has no text at "${e}".`);return n}var S=class t{static text(e){let t=b(e);if(typeof t!=`string`||!t.trim())throw Error(`The config has no text at "${e}".`);return t}static application(){let e=b(`version`);if(e===void 0)return null;if(typeof e!=`string`||!e.trim())throw Error(`The config has no text at "version".`);let n=b(`name`);if(n===void 0)return{name:t.text(`override.title`),version:e};if(typeof n!=`string`||!n.trim())throw Error(`The config has no text at "name".`);return{name:n,version:e}}static localized(e,t){let n=b(e);if(!l(n))throw Error(`The config has no texts at "${e}".`);let r=n[t];if(typeof r!=`string`||!r.trim())throw Error(`The config has no text at "${e}.${t}".`);return r}static number(e){let t=b(e);if(typeof t!=`number`||!Number.isFinite(t))throw Error(`The config has no number at "${e}".`);return t}static strings(e){let t=b(e);if(!Array.isArray(t)||t.length===0||t.some(e=>typeof e!=`string`||!e.trim()))throw Error(`The config has no list of texts at "${e}".`);return t}static lang(e,t){let n=b(`lang.${e}`);if(!l(n))throw Error(`The config has no texts at "lang.${e}".`);let r=n[t];if(typeof r!=`string`||!r.trim())throw Error(`The config has no text at "lang.${e}.${t}".`);return r}static noun(e,t,n,r){let i=b(`lang.${e}.${t}`);if(!l(i))throw Error(`The config has no forms at "lang.${e}.${t}".`);let a={};for(let o of n){let n=i[o];if(typeof n!=`string`||!n.trim()&&!r.includes(o))throw Error(`The config has no text at "lang.${e}.${t}.${o}".`);a[o]=n}return a}static url(e){let t=b(e);if(typeof t!=`string`||!t.trim())throw Error(`The config has no URL at "${e}".`);let n;try{n=new URL(t)}catch{throw Error(`The config has an invalid URL at "${e}".`)}if(n.protocol!==`https:`&&n.protocol!==`http:`)throw Error(`The config URL at "${e}" is not http or https.`);return t}static brand(){return{plain:x(`metadata.brand.plain`,o.plain),colored:x(`metadata.brand.colored`,o.colored),color:x(`metadata.brand.color`,o.color)}}static containerBody(){let t=b(`constraint`);if(t!==void 0&&!l(t))throw Error(`The config has "constraint" as something other than a mapping.`);let n=b(`machine_packages`);if(n!==void 0&&(!Array.isArray(n)||!n.every(e=>typeof e==`string`&&e.trim())))throw Error(`The config has "machine_packages" as something other than a list of package names.`);return e({constraint:t??{},machine_packages:n??[]})}static commandAddons(){return[...v]}static logo(){if(_===void 0)return a;let e=`/addon/${_}/ddock/asset/logo-system.png`,t=Object.keys(c).find(t=>t.includes(e));return t===void 0?a:c[t]}};export{S as t};