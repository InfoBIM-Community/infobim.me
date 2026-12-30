(function(){let e=e=>e.split(`/`).length;function t(t,n){let r=[],i=[],a=[];for(let[e,a]of n){let n=t.get(e);a.kind===`dir`?n?.kind!==`dir`&&r.push(e):(n?.kind!==`file`||n.mtime!==a.mtime||n.size!==a.size)&&i.push(e)}for(let[e,r]of t)n.get(e)?.kind!==r.kind&&a.push(e);return r.sort((t,n)=>e(t)-e(n)),a.sort((t,n)=>e(n)-e(t)),{createDirs:r,writeFiles:i,remove:a}}function n(t,n){let r=[],i=[],a=[];for(let[e,i]of t)n.get(e)?.kind!==i.kind&&r.push(e);for(let[e,r]of n){let n=t.get(e);if(r.kind===`dir`)n?.kind!==`dir`&&i.push(e);else if(r.stub&&n?.kind===`file`)continue;else(n?.kind!==`file`||n.stub||n.mtime!==r.mtime||n.size!==r.size)&&a.push(e)}return i.sort((t,n)=>e(t)-e(n)),r.sort((t,n)=>e(n)-e(t)),{remove:r,createDirs:i,load:a}}let r=/* @__PURE__ */ new Set([`--help`,`--inspect`,`--list`,`--tree`,`--version`,`-h`,`-v`]),i=/* @__PURE__ */ new Set([`container`]),a=/* @__PURE__ */ new Set([`--attach`,`--create`,`--dataset`,`--delete`,`--move`,`--reconcile`,`--refresh`,`--update`]);function o(e){return e.some(e=>a.has(e))?!0:i.has(e[1])&&e.includes(`--entity`)?!1:!e.some(e=>r.has(e))}function s(e){return e.includes(`--refresh`)||e.includes(`--move`)}let c=`.__ontobdc__`,l=[`${c}/dataset.ttl`,`${c}/nid.ttl`,`linkset/datapackage.json`];function u(e){let t=/* @__PURE__ */ new Set;for(let n of e){let e=l.find(e=>n===e||n.endsWith(`/${e}`));e&&t.add(n.slice(0,Math.max(0,n.length-e.length-1)))}return t}function d(e,t,n){let r=globalThis.FileReaderSync;if(!r)throw Error(`A file cannot be read from disk while the runtime asks for it: FileReaderSync is not there.`);return new Uint8Array(new r().readAsArrayBuffer(e.slice(t,t+n)))}let f=[c,`ro-crate-metadata.json`];function p(e){let t=typeof e==`string`?/^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2})(?:\.(\d+))?(Z|[+-]\d{2}:\d{2})$/.exec(e):null;if(!t)return null;let n=(t[2]??``).padEnd(3,`0`).slice(0,3),r=Date.parse(`${t[1]}.${n}${t[3]}`);return Number.isNaN(r)?null:r}function m(e){let t=/* @__PURE__ */ new Map,n;try{n=JSON.parse(e)[`@graph`]}catch{return t}if(!Array.isArray(n))return t;for(let e of n){if(!Array.isArray(e?.fileHistory))continue;let n=/* @__PURE__ */ new Map;for(let t of e.fileHistory){if(typeof t?.relativePath!=`string`)continue;let e=p(t.timestamp),r=n.get(t.relativePath);r&&e!==null&&r.time!==null&&e<r.time||n.set(t.relativePath,{size:t.contentSize,time:e,ended:t.missingSince!==void 0})}for(let[e,{size:r,time:i,ended:a}]of n)!a&&i!==null&&typeof r==`number`&&r>=0&&t.set(e,{size:r,mtime:i})}return t}let h=e=>e.slice(0,Math.max(0,e.lastIndexOf(`/`))),g=(e,t)=>t===``||e===t||e.startsWith(`${t}/`),_=e=>{let t=e.split(`/`).slice(0,-1);return t.map((e,n)=>t.slice(0,n+1).join(`/`))};async function v(e,t,n){let r=e;for(let e of t)r=await r.getDirectoryHandle(e,{create:n});return r}async function y(e,t){for(let n=0;n<e.length;n+=16)await Promise.all(e.slice(n,n+16).map(t))}var b=class{path;handle;fs;now;local=/* @__PURE__ */ new Map;remote=/* @__PURE__ */ new Map;everything=!0;hinted=/* @__PURE__ */ new Set;lastFullPull=0;found=/* @__PURE__ */ new Map;crate=/* @__PURE__ */ new Map;constructor(e,t,n,r=Date.now){this.path=e,this.handle=t,this.fs=n,this.now=r}async isFor(e,t){if(e!==this.path)return!1;try{return await this.handle.isSameEntry(t)}catch{return!1}}invalidate(e){!e||e.length===0?this.everything=!0:e.forEach(e=>this.hinted.add(e.split(`/`).filter(Boolean).join(`/`)))}async refresh(e=!1){if(this.everything||e){!e&&this.lastFullPull>0&&this.now()-this.lastFullPull<1e3||(await this.pull(``,!e),this.lastFullPull=this.now()),this.everything=!1,this.hinted.clear();return}let t=[...this.hinted];this.hinted.clear();for(let e of t)await this.pull(e)}async pull(e,t=!1){let r=await this.look(e,t&&e===``),i=n(new Map([...this.remote].filter(([t])=>g(t,e))),r);for(let e of i.remove){let t=this.stat(e);if(t)try{this.fs.isDir(t.mode)?this.fs.rmdir(`${this.path}/${e}`):this.fs.unlink(`${this.path}/${e}`)}catch{}}for(let e of i.createDirs)this.fs.mkdirTree(`${this.path}/${e}`);let a=u([...this.remote.keys(),...r.keys()]);await y(i.load,async e=>{if(this.fs.mkdirTree(`${this.path}/${h(e)}`),r.get(e)?.stub&&this.fs.lazyFile){let t=await(await this.fileHandle(e)).getFile();this.drop(`${this.path}/${e}`),this.fs.lazyFile(`${this.path}/${e}`,t.size,t.lastModified,(e,n)=>d(t,e,n)),this.fs.utime(`${this.path}/${e}`,t.lastModified,t.lastModified);return}let t=this.found.get(e)??await(await this.fileHandle(e)).getFile();this.fs.lazyFile&&t.size>=262144&&!this.copied(e,a)?(this.drop(`${this.path}/${e}`),this.fs.lazyFile(`${this.path}/${e}`,t.size,t.lastModified,(e,n)=>d(t,e,n))):(this.drop(`${this.path}/${e}`),this.fs.writeFile(`${this.path}/${e}`,new Uint8Array(await t.arrayBuffer()))),this.fs.utime(`${this.path}/${e}`,t.lastModified,t.lastModified)}),this.found.clear();for(let e of i.remove)this.remote.delete(e),this.local.delete(e);for(let[e,t]of r)this.remote.set(e,t);for(let e of[...i.createDirs,...i.load]){for(let t of _(e))this.remote.has(t)||this.remote.set(t,{kind:`dir`,mtime:0,size:0});let t=this.stat(e);t&&this.local.set(e,this.entryOf(t));for(let t of _(e)){let e=this.stat(t);e&&!this.local.has(t)&&this.local.set(t,this.entryOf(e))}}}async writeBack(){let e=x(this.fs,this.path),n=t(this.local,e);for(let e of n.remove){let t=e.split(`/`);try{await(await v(this.handle,t.slice(0,-1),!1)).removeEntry(t[t.length-1])}catch(e){if(!(e instanceof DOMException))throw e;if(e.name===`NotFoundError`||e.name===`InvalidModificationError`)continue;throw e}this.remote.delete(e)}for(let e of n.createDirs)await v(this.handle,e.split(`/`),!0),this.remote.set(e,{kind:`dir`,mtime:0,size:0});for(let e of n.writeFiles){let t=e.split(`/`),n=await(await v(this.handle,t.slice(0,-1),!0)).getFileHandle(t[t.length-1],{create:!0}),r=await n.createWritable();await r.write(this.fs.readFile(`${this.path}/${e}`)),await r.close();let i=await n.getFile();this.remote.set(e,{kind:`file`,mtime:i.lastModified,size:i.size})}this.local=e}async look(e,t=!1){let n=/* @__PURE__ */ new Map;if(this.found.clear(),this.crate=t?await this.readCrate():/* @__PURE__ */ new Map,e===``){let e=[];await this.walk(this.handle,``,n,e);let t=u(e.map(({path:e})=>e)),r=({path:e})=>this.crate.has(e)&&!this.copied(e,t);for(let t of e.filter(r)){let e=this.crate.get(t.path);n.set(t.path,{kind:`file`,mtime:e.mtime,size:e.size,stub:!0})}return await y(e.filter(e=>!r(e)),async({path:e,handle:t})=>{let r=await t.getFile();n.set(e,{kind:`file`,mtime:r.lastModified,size:r.size}),this.found.set(e,r)}),n}let r=e.split(`/`),i;try{i=await v(this.handle,r.slice(0,-1),!1)}catch{return n}let a=r[r.length-1];try{let t=await(await i.getFileHandle(a)).getFile();return n.set(e,{kind:`file`,mtime:t.lastModified,size:t.size}),this.found.set(e,t),n}catch{}try{let t=await i.getDirectoryHandle(a);n.set(e,{kind:`dir`,mtime:0,size:0});let r=[];await this.walk(t,e,n,r),await y(r,async({path:e,handle:t})=>{let r=await t.getFile();n.set(e,{kind:`file`,mtime:r.lastModified,size:r.size}),this.found.set(e,r)})}catch{}return n}async readCrate(){try{return m(await(await(await(await v(this.handle,f.slice(0,-1),!1)).getFileHandle(f[f.length-1])).getFile()).text())}catch{return/* @__PURE__ */ new Map}}async walk(e,t,n,r){let i=[];for await(let a of e.values()){let e=t?`${t}/${a.name}`:a.name;a.kind===`directory`?(n.set(e,{kind:`dir`,mtime:0,size:0}),i.push({path:e,handle:a})):r.push({path:e,handle:a})}for(let{path:e,handle:t}of i)await this.walk(t,e,n,r)}copied(e,t){let n=e.split(`/`);return n.includes(c)?!0:n.slice(0,-1).some((e,r)=>t.has(n.slice(0,r+1).join(`/`)))||t.has(``)}drop(e){try{this.fs.unlink(e)}catch{}}async fileHandle(e){let t=e.split(`/`);return(await v(this.handle,t.slice(0,-1),!1)).getFileHandle(t[t.length-1])}stat(e){try{return this.fs.stat(`${this.path}/${e}`)}catch{return null}}entryOf(e){let t=this.fs.isDir(e.mode);return{kind:t?`dir`:`file`,mtime:new Date(e.mtime).getTime(),size:t?0:e.size}}};function x(e,t){let n=/* @__PURE__ */ new Map,r=i=>{let a=i?`${t}/${i}`:t;for(let o of e.readdir(a)){if(o===`.`||o===`..`)continue;let a=i?`${i}/${o}`:o,s=e.stat(`${t}/${a}`),c=e.isDir(s.mode);n.set(a,{kind:c?`dir`:`file`,mtime:new Date(s.mtime).getTime(),size:c?0:s.size}),c&&r(a)}};return r(``),n}let S=[`tool_catalog`,`prepare_call`,`finish_call`],C=new URL(`/python/`,self.location.origin).href,w=null,T=Promise.resolve();async function E(e){let t=`${C}${e}`,n=await fetch(t,{cache:`no-store`});if(!n.ok)throw Error(`Unable to load ${e}: HTTP ${n.status}`);if(!n.headers.get(`content-type`)?.includes(`application/json`))throw Error(`Unable to load ${t}: expected JSON, received ${n.headers.get(`content-type`)??`no content type`}. Restart the server after regenerating the Python runtime.`);let r=await n.json();if(!Array.isArray(r)||!r.every(e=>typeof e==`string`))throw Error(`${e} must contain a list of strings.`);return r}let D=`/addons`,O=[];async function k(e){let t=await fetch(`${C}addons.json`,{cache:`no-store`});if(!t.ok)throw Error(`Unable to load addons.json: HTTP ${t.status}`);let n=await t.json();if(typeof n!=`object`||!n||Array.isArray(n))throw Error(`addons.json must map each addon to the list of its files.`);let r=[],i=[],a=[];for(let[t,o]of Object.entries(n)){if(!Array.isArray(o)||!o.every(e=>typeof e==`string`))throw Error(`addons.json: the files of ${t} must be a list of strings.`);for(let n of o)a.push(fetch(`${C}addons/${t}/${n}`,{cache:`no-store`}).then(async r=>{if(!r.ok)throw Error(`Unable to load the file ${n} of the addon ${t}: HTTP ${r.status}`);let i=`${D}/${t}/${n}`;e.FS.mkdirTree(i.slice(0,i.lastIndexOf(`/`))),e.FS.writeFile(i,new Uint8Array(await r.arrayBuffer()))}));o.includes(`ontobdc/__init__.py`)&&r.push(`${D}/${t}`),o.includes(`ontology/usage/interpretation.ttl`)&&i.push(`${D}/${t}/ontology/usage`)}if(await Promise.all(a),O=i,r.length!==0){e.globals.set(`ADDON_FOLDERS`,r.join(`:`));try{await e.runPythonAsync(`import os
os.environ['ONTOBDC_ADDON_PATH'] = ADDON_FOLDERS`)}finally{e.globals.delete(`ADDON_FOLDERS`)}}}async function A(){let e=e=>self.postMessage({type:`progress`,stage:e});e(`runtime`);let{loadPyodide:t}=await import(
/* @vite-ignore */
`${C}pyodide/pyodide.mjs`),n=await t({indexURL:`${C}pyodide/`});e(`packages`),await n.loadPackage(await E(`packages.json`)),e(`wheels`);let r=(await E(`wheels.json`)).map(e=>`${C}wheels/${e}`),i=n.toPy(r);try{n.globals.set(`WHEELS`,i),await n.runPythonAsync(`import micropip
await micropip.install(WHEELS, deps=False)`)}finally{n.globals.delete(`WHEELS`),i.destroy()}await k(n);let a=await n.runPythonAsync(`from importlib.metadata import version
version("ontobdc")`);if(typeof a!=`string`||!a.trim())throw Error(`The installed OntoBDC package has no version metadata.`);let o={type:`ready`,ontobdcVersion:a};return self.postMessage(o),n}let j=`
import os, sys, json, io, contextlib
previous_cwd, previous_argv = os.getcwd(), sys.argv
output, errors = io.StringIO(), io.StringIO()
exit_code = 0
try:
    os.chdir(CWD)
    sys.argv = list(ARGV)
    # The program is OntoBDC, or the Python package of an addon that runs its own: the CLI of a package is its \`cli\` module.
    program = sys.argv[0]
    if program == 'ontobdc':
        from ontobdc.cli import main
    else:
        if not program.isidentifier():
            raise ValueError(f'{program!r} is not the name of a program the runtime runs.')
        import importlib
        main = importlib.import_module(f'{program}.cli').main
    with contextlib.redirect_stdout(output), contextlib.redirect_stderr(errors):
        try:
            main()
        except SystemExit as result:
            exit_code = result.code if isinstance(result.code, int) else (0 if result.code is None else 1)
finally:
    os.chdir(previous_cwd)
    sys.argv = previous_argv
json.dumps({"code": exit_code, "stdout": output.getvalue(), "stderr": errors.getvalue()})
`,M=[[`ontobdc`,`container`,`--list`,`--json`],[`ontobdc`,`annotate`,`--list`,`--json`]],N=`/tmp/warmup`;async function P(e){e.FS.mkdirTree(N);try{for(let t of M){let n=e.toPy(t);e.globals.set(`CWD`,N),e.globals.set(`ARGV`,n);try{await e.runPythonAsync(j)}catch{}finally{n.destroy(),e.globals.delete(`CWD`),e.globals.delete(`ARGV`)}}}finally{await G(e,N)}}function F(e){let t=e.FS;return{readdir:e=>t.readdir(e),stat:e=>t.stat(e),isDir:e=>t.isDir(e),mkdirTree:e=>t.mkdirTree(e),readFile:e=>t.readFile(e),writeFile:(e,n)=>t.writeFile(e,n),unlink:e=>t.unlink(e),rmdir:e=>t.rmdir(e),utime:(e,n,r)=>t.utime(e,n,r),lazyFile:(e,n,r,i)=>{t.writeFile(e,/* @__PURE__ */ new Uint8Array);let{node:a}=t.lookupPath(e);a.usedBytes=n,a.timestamp=r;let o=()=>{throw new t.ErrnoError(13)};a.stream_ops={...a.stream_ops,read:(e,r,a,o,s)=>{if(s>=n)return 0;let c;try{c=i(s,Math.min(o,n-s))}catch{throw new t.ErrnoError(5)}return r.set(c,a),c.length},write:o,allocate:o,mmap:o}}}}let I=null;async function L(e){if(!I)return;let t=I.path;I=null,await G(e,t)}async function R(e){let{requestId:t,argv:n,mount:r}=e;try{if(!w)throw Error(`Python has not been started by the layout.`);let e=await w;if(!r.path.startsWith(`/`)||r.path===`/`||r.path.split(`/`).some(e=>e===`..`||e===`.`))throw Error(`The container mount must be an absolute directory path.`);let i=r.cwd??r.path,a=r.path.startsWith(`${i}/`),c=i.startsWith(`${r.path}/`);if(i!==r.path&&(i===`/`||!i.startsWith(`/`)||i.split(`/`).some(e=>e===`..`||e===`.`)||!(a||c)))throw Error(`The working directory must be the container mount, a directory above it, or one inside it.`);I&&!(r.handle&&await I.isFor(r.path,r.handle))&&await L(e),a&&W!==r.path&&(await G(e,i),W=r.path);let l=o(n),u=e.toPy(n),d;try{if(r.handle){if(!I){if(e.FS.mkdirTree(r.path),e.FS.readdir(r.path).some(e=>e!==`.`&&e!==`..`))throw Error(`The registered container location conflicts with the runtime filesystem.`);I=new b(r.path,r.handle,F(e))}if(await I.refresh(s(n)),r.cwdFiles?.length){e.FS.mkdirTree(i);for(let t of r.cwdFiles){if(t.path.startsWith(`/`)||t.path.split(`/`).includes(`..`))throw Error(`Invalid metadata path.`);let n=`${i}/${t.path}`;e.FS.mkdirTree(n.slice(0,n.lastIndexOf(`/`))),e.FS.writeFile(n,new Uint8Array(t.data))}}}else{e.FS.mkdirTree(r.path);for(let t of r.files??[]){if(t.path.startsWith(`/`)||t.path.split(`/`).includes(`..`))throw Error(`Invalid metadata path.`);let n=`${r.path}/${t.path}`;e.FS.mkdirTree(n.slice(0,n.lastIndexOf(`/`))),e.FS.writeFile(n,new Uint8Array(t.data))}}e.globals.set(`CWD`,i),e.globals.set(`ARGV`,u),d=JSON.parse(String(await e.runPythonAsync(j))),l&&I&&await I.writeBack()}catch(t){throw await L(e),t}finally{u.destroy();for(let t of[`CWD`,`ARGV`])e.globals.has(t)&&e.globals.delete(t);r.handle||await G(e,r.path)}let f={type:`result`,requestId:t,...d};self.postMessage(f)}catch(e){let n={type:`command-failed`,requestId:t,message:e instanceof Error?e.message:String(e)};self.postMessage(n)}}async function z(e){let{requestId:t,identifier:n,device:r,environment:i,language:a,parameters:o}=e;try{if(!w)throw Error(`Python has not been started by the layout.`);let e=await w;e.globals.set(`IDENTIFIER`,n),e.globals.set(`DEVICE`,r),e.globals.set(`ENVIRONMENT`,i),e.globals.set(`LANGUAGE`,a);let s=e.toPy(o??{});e.globals.set(`PARAMETERS`,s);try{let n={type:`feature-message-result`,requestId:t,messages:JSON.parse(String(await e.runPythonAsync(`
import json
from brasidatacenter.tool.adapter.feature_message import first_message
json.dumps({"messages": first_message(IDENTIFIER, DEVICE, ENVIRONMENT, LANGUAGE, PARAMETERS)})
`))).messages?.map(e=>({text:e.text,options:e.options.map(e=>({label:e.label,icon:e.icon,event:e.event,initiallyEnabled:e.initially_enabled,enabledAfter:e.enabled_after,disabledAfter:e.disabled_after}))}))??null};self.postMessage(n)}finally{e.globals.delete(`IDENTIFIER`),e.globals.delete(`DEVICE`),e.globals.delete(`ENVIRONMENT`),e.globals.delete(`LANGUAGE`),e.globals.delete(`PARAMETERS`),s.destroy()}}catch(e){let n={type:`command-failed`,requestId:t,message:e instanceof Error?e.message:String(e)};self.postMessage(n)}}async function B(e){let{requestId:t,language:n}=e;try{if(!w)throw Error(`Python has not been started by the layout.`);let e=await w;e.globals.set(`LANGUAGE`,n),e.globals.set(`ADDON_USAGE_FOLDERS`,JSON.stringify(O));try{let{utterances:n,greetings:r}=JSON.parse(String(await e.runPythonAsync(`
import json
from pathlib import Path
from brasidatacenter.tool.adapter.interpretation_usage import addon_interpretation_utterances, greeting_utterances, interpretation_utterances
json.dumps({"utterances": [
    {"interpretation": item["interpretation"], "label": item["label"], "commandId": item["command_id"], "commandLine": item["command_line"], "parameters": item["parameters"], "utterance": item["utterance"]}
    for item in [
        *interpretation_utterances(LANGUAGE),
        *(item for folder in json.loads(ADDON_USAGE_FOLDERS) for item in addon_interpretation_utterances(LANGUAGE, Path(folder))),
    ]
], "greetings": greeting_utterances(LANGUAGE)})
`))),i={type:`command-utterances-result`,requestId:t,utterances:n,greetings:r};self.postMessage(i)}finally{e.globals.delete(`LANGUAGE`),e.globals.delete(`ADDON_USAGE_FOLDERS`)}}catch(e){let n={type:`command-failed`,requestId:t,message:e instanceof Error?e.message:String(e)};self.postMessage(n)}}async function V(e){let{requestId:t,operation:n,arguments:r}=e;try{if(!w)throw Error(`Python has not been started by the layout.`);if(!S.includes(n))throw Error(`${n} is not a function of the tools the page may call.`);let e=await w,i=e.toPy(r);e.globals.set(`TOOL_OPERATION`,n),e.globals.set(`TOOL_ARGUMENTS`,i);try{let n={type:`tool-result`,requestId:t,json:String(await e.runPythonAsync(`
import importlib
getattr(importlib.import_module('infobim.toolbox'), TOOL_OPERATION)(*TOOL_ARGUMENTS)
`))};self.postMessage(n)}finally{i.destroy();for(let t of[`TOOL_OPERATION`,`TOOL_ARGUMENTS`])e.globals.has(t)&&e.globals.delete(t)}}catch(e){let n={type:`command-failed`,requestId:t,message:e instanceof Error?e.message:String(e)};self.postMessage(n)}}async function H(e){let{requestId:t,mount:n,operation:r,sparql:i}=e;try{if(!w)throw Error(`Python has not been started by the layout.`);let e=await w;if(!n.path.startsWith(`/`)||n.path===`/`||n.path.split(`/`).some(e=>e===`..`||e===`.`))throw Error(`The container mount must be an absolute directory path.`);let a=n.cwd??n.path;if(I&&!(n.handle&&await I.isFor(n.path,n.handle))&&await L(e),n.handle){if(!I){if(e.FS.mkdirTree(n.path),e.FS.readdir(n.path).some(e=>e!==`.`&&e!==`..`))throw Error(`The registered container location conflicts with the runtime filesystem.`);I=new b(n.path,n.handle,F(e))}await I.refresh(!0)}else{e.FS.mkdirTree(n.path);for(let t of n.files??[]){if(t.path.startsWith(`/`)||t.path.split(`/`).includes(`..`))throw Error(`Invalid metadata path.`);let r=`${n.path}/${t.path}`;e.FS.mkdirTree(r.slice(0,r.lastIndexOf(`/`))),e.FS.writeFile(r,new Uint8Array(t.data))}}e.globals.set(`CONTAINER_PATH`,a),e.globals.set(`OPERATION_NAME`,r),e.globals.set(`SPARQL_TEXT`,i??``);try{let n={type:`graph-query-result`,requestId:t,json:String(await e.runPythonAsync(`
import csv, json, re
from pathlib import Path
from rdflib import Graph, Literal, URIRef, Namespace
from rdflib.namespace import RDF, RDFS, OWL, SKOS, DCTERMS, XSD

CONTAINER = Path(CONTAINER_PATH)
OPERATION = OPERATION_NAME
SPARQL = SPARQL_TEXT

FACADE = Namespace("http://datacenter.app.br/ontology/tool/ontobdc/facade/ns.ttl#")
SCHEMA = Namespace("http://schema.org/")
OBDC = Namespace("http://datacenter.app.br/ontology/tool/ontobdc/core/ns.ttl#")
AECO = Namespace("http://datacenter.app.br/ontology/domain/aeco/core/schema.ttl#")
IFC = Namespace("https://standards.buildingsmart.org/IFC/DEV/IFC4/FINAL/OWL#")

LABELS = (RDFS.label, SKOS.prefLabel, SKOS.altLabel, SCHEMA.name, DCTERMS.identifier)

def local_name(iri):
    text = str(iri)
    cut = max(text.rfind("#"), text.rfind("/"))
    return text if cut < 0 else text[cut + 1:]

_ONTOLOGY = None

def load_ontology():
    global _ONTOLOGY
    if _ONTOLOGY is not None:
        return _ONTOLOGY
    graph = Graph()
    try:
        import brasidatacenter
        root = Path(brasidatacenter.__file__).resolve().parent / "ontology"
        if root.is_dir():
            for path in root.rglob("*.ttl"):
                try:
                    graph.parse(path)
                except Exception as error:
                    raise RuntimeError(f"The ontology file {path} could not be read: {error}") from error
    except ImportError as error:
        raise RuntimeError("The brasidatacenter package is not installed, so the ontology cannot be read.") from error
    try:
        import infobim
        root = Path(infobim.__file__).resolve().parent
        for path in root.rglob("*.ttl"):
            try:
                graph.parse(path)
            except Exception as error:
                raise RuntimeError(f"The ontology file {path} could not be read: {error}") from error
    except ImportError:
        pass
    _ONTOLOGY = graph
    return graph

def parse_ttl(graph, path):
    try:
        graph.parse(path)
    except Exception as error:
        raise RuntimeError(f"The graph file {path} could not be read: {error}") from error

def facade_fields(path):
    graph = Graph()
    parse_ttl(graph, path)
    fields = []
    for field in graph.subjects(RDF.type, FACADE.FacadeField):
        identifier = graph.value(field, SCHEMA.identifier)
        mapped = graph.value(field, FACADE.mapsToResource) or graph.value(field, FACADE.mapsToProperty)
        if identifier is None or mapped is None:
            continue
        fields.append({
            "id": str(identifier),
            "property": str(mapped),
            "multivalued": str(graph.value(field, FACADE.isMultivalued) or "false").lower() == "true",
            "references": graph.value(field, FACADE.hasResourceFacade) is not None,
        })
    types = [str(item) for item in graph.objects(None, FACADE.isFacadeOf)]
    return fields, types

def newest_csv(dataset):
    folder = dataset / "payload" / "document"
    if not folder.is_dir():
        return None
    files = sorted(folder.glob("*_Dataset_*.csv"))
    return files[-1] if files else None

def find_facade(dataset, ontology, types):
    for candidate in [
        dataset / "payload" / "linkset" / "dataset_facade.ttl",
        dataset / ".__ontobdc__" / "facade.ttl",
    ]:
        if candidate.is_file():
            fields, facade_types = facade_fields(candidate)
            if any(item != str(OBDC.EntityDataset) for item in facade_types) or any(field["id"] == "global_id" for field in fields):
                return candidate
    wanted = {URIRef(item) for item in types}
    specific = wanted - {OBDC.DataEntity, OBDC.EntityDataset}
    search = specific or wanted
    best = None
    best_score = 0
    for facade in ontology.subjects(FACADE.isFacadeOf, None):
        declared = set(ontology.objects(facade, FACADE.isFacadeOf))
        score = len(declared & search)
        if score > best_score:
            best = facade
            best_score = score
    return best

def facade_fields_of(source, ontology):
    if isinstance(source, Path):
        return facade_fields(source)
    graph = ontology
    fields = []
    for field in graph.objects(source, FACADE.hasFacadeField):
        identifier = graph.value(field, SCHEMA.identifier)
        mapped = graph.value(field, FACADE.mapsToResource) or graph.value(field, FACADE.mapsToProperty)
        if identifier is None or mapped is None:
            continue
        fields.append({
            "id": str(identifier),
            "property": str(mapped),
            "multivalued": str(graph.value(field, FACADE.isMultivalued) or "false").lower() == "true",
            "references": graph.value(field, FACADE.hasResourceFacade) is not None or str(mapped) == str(OBDC.relatedEntity),
        })
    types = [str(item) for item in graph.objects(source, FACADE.isFacadeOf)]
    return fields, types

def entity_iri(global_id):
    return URIRef(f"urn:ontobdc:entity/{global_id}")

def lift_container(graph, ontology):
    if not CONTAINER.is_dir():
        raise RuntimeError(f"The container folder {CONTAINER} is not in the runtime.")
    ids = {}
    for path in CONTAINER.rglob("*.ttl"):
        if path.name in {"context.ttl"}:
            continue
        parse_ttl(graph, path)
    for dataset in CONTAINER.iterdir():
        if not dataset.is_dir() or dataset.name.startswith("."):
            continue
        csv_path = newest_csv(dataset)
        dataset_ttl = dataset / ".__ontobdc__" / "dataset.ttl"
        types = []
        if dataset_ttl.is_file():
            meta = Graph()
            parse_ttl(meta, dataset_ttl)
            types = [str(item) for item in meta.objects(None, RDF.type) if str(item) not in {str(OWL.Ontology), str(OBDC.EntityDataset)}]
        fields = []
        facade_path = find_facade(dataset, ontology, types)
        if facade_path:
            fields, facade_types = facade_fields_of(facade_path, ontology)
            if facade_types:
                types = facade_types
        if csv_path is None:
            continue
        with csv_path.open(encoding="utf-8", newline="") as handle:
            rows = list(csv.DictReader(handle))
        type_field = next((field for field in fields if field["property"] == str(RDF.type)), None)
        id_field = next((field for field in fields if field["id"] == "global_id"), None)
        for row in rows:
            global_id = (row.get("global_id") or "").strip()
            if not global_id:
                continue
            subject = entity_iri(global_id)
            ids[global_id] = subject
            graph.add((subject, DCTERMS.identifier, Literal(global_id)))
            graph.add((subject, RDF.type, OBDC.DataEntity))
            for type_iri in types:
                graph.add((subject, RDF.type, URIRef(type_iri)))
            if type_field:
                token = (row.get(type_field["id"]) or "").strip()
                if token:
                    graph.add((subject, URIRef("urn:ontobdc:typeToken"), Literal(token)))
            for field in fields:
                raw = (row.get(field["id"]) or "").strip()
                if not raw or field["id"] == "global_id":
                    continue
                values = [part.strip() for part in raw.split("|") if part.strip()] if field["multivalued"] or "|" in raw else [raw]
                for value in values:
                    if field["property"] == str(RDF.type):
                        graph.add((subject, URIRef("urn:ontobdc:typeToken"), Literal(value)))
                    elif field["references"] or field["property"] == str(OBDC.relatedEntity):
                        graph.add((subject, OBDC.relatedEntity, Literal(value)))
                    else:
                        graph.add((subject, URIRef(field["property"]), Literal(value)))
    # Resolve type tokens such as "issue" to the class that has that identifier.
    for subject, token in list(graph.subject_objects(URIRef("urn:ontobdc:typeToken"))):
        for cls in graph.subjects(DCTERMS.identifier, Literal(str(token))):
            graph.add((subject, RDF.type, cls))
        graph.remove((subject, URIRef("urn:ontobdc:typeToken"), token))
    # Resolve related global ids to entity IRIs, including IFC subjects already in the graph.
    for subject, obj in list(graph.subject_objects(OBDC.relatedEntity)):
        text = str(obj)
        if text.startswith("urn:") or text.startswith("http"):
            continue
        target = ids.get(text)
        if target is None:
            for candidate, ident in graph.subject_objects(DCTERMS.identifier):
                if str(ident) == text:
                    target = candidate
                    break
        if target is None:
            for candidate, ident in graph.subject_objects(IFC.globalId_IfcRoot):
                if str(ident) == text:
                    target = candidate
                    break
        if target is not None:
            graph.remove((subject, OBDC.relatedEntity, obj))
            graph.add((subject, OBDC.relatedEntity, target))
            graph.add((target, OBDC.relatedEntity, subject))
    return graph

def surfaces_of(graph, term):
    found = []
    for predicate in LABELS:
        for value in graph.objects(term, predicate):
            found.append({"text": str(value), "language": getattr(value, "language", None)})
    name = local_name(term)
    found.append({"text": name, "language": None})
    spaced = re.sub(r"([a-z])([A-Z])", lambda match: match.group(1) + " " + match.group(2), name)
    if spaced != name:
        found.append({"text": spaced, "language": None})
    return found

def class_parents(graph, term):
    return [str(parent) for parent in graph.objects(term, RDFS.subClassOf) if isinstance(parent, URIRef)]

def ifc_bindings(graph):
    found = {}
    for restriction in graph.subjects(OWL.onProperty, AECO.bindsIfcElementFor):
        target = graph.value(restriction, OWL.hasValue)
        if target is None:
            continue
        classes = found.setdefault(str(target), [])
        for binding in graph.subjects(RDFS.subClassOf, restriction):
            for parent in graph.objects(binding, RDFS.subClassOf):
                text = str(parent)
                name = local_name(text)
                if name.startswith("Ifc") and name != "IfcElementBinding" and text not in classes:
                    classes.append(text)
    return found

def build_index(graph):
    terms = []
    seen = set()
    classes = set(graph.subjects(RDF.type, OWL.Class)) | set(graph.subjects(RDF.type, RDFS.Class))
    properties = set(graph.subjects(RDF.type, OWL.ObjectProperty)) | set(graph.subjects(RDF.type, OWL.DatatypeProperty)) | set(graph.subjects(RDF.type, RDF.Property))
    bindings = ifc_bindings(graph)
    for term in classes:
        if not isinstance(term, URIRef) or str(term) in seen:
            continue
        seen.add(str(term))
        terms.append({
            "iri": str(term),
            "kind": "class",
            "surfaces": surfaces_of(graph, term),
            "domain": [],
            "range": [],
            "parents": class_parents(graph, term),
            "ifcClasses": bindings.get(str(term), []),
        })
    edges = []
    for term in properties:
        if not isinstance(term, URIRef) or str(term) in seen:
            continue
        seen.add(str(term))
        domains = [str(item) for item in graph.objects(term, RDFS.domain) if isinstance(item, URIRef)]
        ranges = [str(item) for item in graph.objects(term, RDFS.range) if isinstance(item, URIRef)]
        terms.append({
            "iri": str(term),
            "kind": "property",
            "surfaces": surfaces_of(graph, term),
            "domain": domains,
            "range": ranges,
            "parents": [str(parent) for parent in graph.objects(term, RDFS.subPropertyOf) if isinstance(parent, URIRef)],
            "ifcClasses": [],
        })
        for domain in domains or [str(OBDC.DataEntity)]:
            for range_ in ranges or [str(OBDC.DataEntity)]:
                edges.append({"property": str(term), "domain": domain, "range": range_})
    for term in graph.subjects(DCTERMS.identifier, None):
        if not isinstance(term, URIRef) or str(term) in seen:
            continue
        if (term, RDF.type, OWL.Class) in graph or (term, RDF.type, RDFS.Class) in graph:
            continue
        seen.add(str(term))
        terms.append({
            "iri": str(term),
            "kind": "individual",
            "surfaces": surfaces_of(graph, term),
            "domain": [],
            "range": [],
            "parents": [],
            "ifcClasses": [],
        })
    return {"terms": terms, "edges": edges, "containerOpen": True}

def run_sparql(graph, sparql):
    result = graph.query(sparql)
    columns = [str(var) for var in result.vars] if result.vars else []
    rows = []
    if result.type == "SELECT":
        for row in result:
            item = {}
            for column in columns:
                value = row[column]
                item[column] = "" if value is None else str(value)
            rows.append(item)
    elif result.type == "ASK":
        columns = ["ask"]
        rows = [{"ask": "true" if bool(result) else "false"}]
    else:
        raise RuntimeError("The graph query answered something other than a SELECT.")
    return {"columns": columns, "rows": rows}

ontology = load_ontology()
graph = Graph()
for triple in ontology:
    graph.add(triple)
lift_container(graph, ontology)
if OPERATION == "index":
    RESULT = json.dumps(build_index(graph))
elif OPERATION == "sparql":
    if not SPARQL or not str(SPARQL).strip():
        raise RuntimeError("The graph query has no SPARQL to run.")
    RESULT = json.dumps(run_sparql(graph, SPARQL))
else:
    raise RuntimeError(f"The graph query operation {OPERATION} is not one of index or sparql.")
RESULT
`))};self.postMessage(n)}finally{for(let t of[`CONTAINER_PATH`,`OPERATION_NAME`,`SPARQL_TEXT`])e.globals.has(t)&&e.globals.delete(t)}}catch(e){let n={type:`command-failed`,requestId:t,message:e instanceof Error?e.message:String(e)};self.postMessage(n)}}async function U(e){let{requestId:t,packages:n}=e;try{if(!w)throw Error(`Python has not been started by the layout.`);let e=await w,r=e.toPy(n);e.globals.set(`PACKAGES`,r);try{let n={type:`package-versions-result`,requestId:t,versions:JSON.parse(String(await e.runPythonAsync(`
import json
import micropip
installed = micropip.list()
json.dumps({name: (installed[name].version if name in installed else None) for name in PACKAGES})
`)))};self.postMessage(n)}finally{e.globals.delete(`PACKAGES`),r.destroy()}}catch(e){let n={type:`command-failed`,requestId:t,message:e instanceof Error?e.message:String(e)};self.postMessage(n)}}let W=null;async function G(e,t){e.globals.set(`DISCARD_PATH`,t);try{await e.runPythonAsync(`import shutil
shutil.rmtree(DISCARD_PATH, ignore_errors=True)`)}finally{e.globals.delete(`DISCARD_PATH`)}}self.onmessage=({data:e})=>{e.type===`start`&&!w?(w=A(),T=T.then(async()=>{try{await P(await w)}catch{}}),w.catch(e=>{let t={type:`failed`,message:e instanceof Error?e.message:String(e)};self.postMessage(t)})):e.type===`run`?T=T.then(()=>R(e)):e.type===`feature-message`?T=T.then(()=>z(e)):e.type===`command-utterances`?T=T.then(()=>B(e)):e.type===`tool`?T=T.then(()=>V(e)):e.type===`package-versions`?T=T.then(()=>U(e)):e.type===`graph-query`?T=T.then(()=>H(e)):e.type===`invalidate`&&(T=T.then(()=>I?.invalidate(e.paths)))}})();