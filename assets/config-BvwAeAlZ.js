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
`,r=`/assets/logo-system-D5lG-lGR.png`,i=`# The addresses the application talks to. Read through the config adapter.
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
assistant:
  intent:
    # How close (the cosine, from 0 to 1) a message has to be to a way of asking for a command, or of greeting, to be taken
    # for it; a message no way comes this close to is not understood. Measured with multilingual-e5-small on the utterances
    # in pt-BR: the messages that meant a command came from 0.93 up, the ones that meant none (a recipe, a joke, the weather)
    # up to 0.90.
    minimumScore: 0.92
  # The tools of InfoBIM that a language model may call, and which of them it is told of for a message.
  tool:
    # How close (the cosine) the description of a tool, or another way it is said, has to be to a message for the tool to count as one the
    # message may mean. Measured with multilingual-e5-small on the 28 tools in pt-BR, en and es-ES, with 19 messages that meant a tool and 6
    # that meant none (a recipe, a joke, the weather): the tool meant came first in 15 of the 19 and among the first three in all 19, with
    # 0.85 to 1.00; what the messages that meant none came closest to was 0.81 to 0.90.
    minimumScore: 0.90
    # How many tools have to be that close for the descriptions to be enough. With fewer, the ways of asking for them that the usage ontology
    # has are consulted too, and each tool keeps the closer of the two.
    confident: 3
    # How many tools the model is told of: a small model reads a few well, and badly many.
    offered: 5
    # How many calls a turn may make, the ones refused and the ones written badly included: with more, the model is stopped.
    maxCalls: 4

# The texts the placeholders of the messages take, by name and then by language: \`lang.<name>.<language>\`. The
# application declares the ones that are its own in its system.obdc, and \`ontobdc ddock --update\` copies them here.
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
version: 1.0.0
name: infobim.me
machine_packages:
- infobim
`,a=`/assets/logo-system-O0vHocZU.png`,o={plain:`Onto`,colored:`BDC`,color:`#00c8e8`},s=Object.assign({"/addon/org.infobim/ddock/asset/config.yaml":n}),c=Object.assign({"/addon/org.infobim/ddock/asset/logo-system.png":r}),l=e=>typeof e==`object`&&!!e&&!Array.isArray(e),u=e=>{let n=t(e);return l(n)?n:{}};function d(e,t){let n={...e};for(let[r,i]of Object.entries(t))n[r]=l(i)&&l(e[r])?d(e[r],i):i;return n}var f;function p(e){let t=e.override,n=l(t)?t.logo:void 0;if(n!==void 0){if(typeof n!=`string`||!n.trim())throw Error(`The config has no addon name at "override.logo".`);return n}}function m(e){let t=e.override,n=l(t)?t.command:void 0;if(n===void 0)return[];let r=Array.isArray(n)?n:[n];if(r.some(e=>typeof e!=`string`||!e.trim()))throw Error(`The config has no addon name at "override.command".`);return r}function h(e,t){let n=[...e].sort();if(t===void 0)return n;let r=`/addon/${t}/ddock/asset/config.yaml`,i=n.filter(e=>e.includes(r));if(i.length===0)throw Error(`The config asks for the addon "${t}", which has no ddock/asset/config.yaml.`);return[...n.filter(e=>!e.includes(r)),...i]}var g=u(i),_=p(g),v=m(g);function y(){if(f===void 0){let e=g;for(let t of h(Object.keys(s),_))e=d(e,u(s[t]));f=e}return f}function b(e){let t=y();for(let n of e.split(`.`))t=l(t)?t[n]:void 0;return t}function x(e,t){let n=b(e);if(n===void 0)return t;if(typeof n!=`string`||!n.trim())throw Error(`The config has no text at "${e}".`);return n}var S=class t{static text(e){let t=b(e);if(typeof t!=`string`||!t.trim())throw Error(`The config has no text at "${e}".`);return t}static application(){let e=b(`version`);if(e===void 0)return null;if(typeof e!=`string`||!e.trim())throw Error(`The config has no text at "version".`);let n=b(`name`);if(n===void 0)return{name:t.text(`override.title`),version:e};if(typeof n!=`string`||!n.trim())throw Error(`The config has no text at "name".`);return{name:n,version:e}}static localized(e,t){let n=b(e);if(!l(n))throw Error(`The config has no texts at "${e}".`);let r=n[t];if(typeof r!=`string`||!r.trim())throw Error(`The config has no text at "${e}.${t}".`);return r}static number(e){let t=b(e);if(typeof t!=`number`||!Number.isFinite(t))throw Error(`The config has no number at "${e}".`);return t}static lang(e,t){let n=b(`lang.${e}`);if(!l(n))throw Error(`The config has no texts at "lang.${e}".`);let r=n[t];if(typeof r!=`string`||!r.trim())throw Error(`The config has no text at "lang.${e}.${t}".`);return r}static noun(e,t,n,r){let i=b(`lang.${e}.${t}`);if(!l(i))throw Error(`The config has no forms at "lang.${e}.${t}".`);let a={};for(let o of n){let n=i[o];if(typeof n!=`string`||!n.trim()&&!r.includes(o))throw Error(`The config has no text at "lang.${e}.${t}.${o}".`);a[o]=n}return a}static url(e){let t=b(e);if(typeof t!=`string`||!t.trim())throw Error(`The config has no URL at "${e}".`);let n;try{n=new URL(t)}catch{throw Error(`The config has an invalid URL at "${e}".`)}if(n.protocol!==`https:`&&n.protocol!==`http:`)throw Error(`The config URL at "${e}" is not http or https.`);return t}static brand(){return{plain:x(`metadata.brand.plain`,o.plain),colored:x(`metadata.brand.colored`,o.colored),color:x(`metadata.brand.color`,o.color)}}static containerBody(){let t=b(`constraint`);if(t!==void 0&&!l(t))throw Error(`The config has "constraint" as something other than a mapping.`);let n=b(`machine_packages`);if(n!==void 0&&(!Array.isArray(n)||!n.every(e=>typeof e==`string`&&e.trim())))throw Error(`The config has "machine_packages" as something other than a list of package names.`);return e({constraint:t??{},machine_packages:n??[]})}static commandAddons(){return[...v]}static logo(){if(_===void 0)return a;let e=`/addon/${_}/ddock/asset/logo-system.png`,t=Object.keys(c).find(t=>t.includes(e));return t===void 0?a:c[t]}};export{S as t};