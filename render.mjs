import { readFileSync, writeFileSync } from 'node:fs';

function check(data){
  const ids=new Set(),validTopologies=new Set(data.topologies.map(t=>t.name)),validFamilies=new Set(data.families.map(f=>f.code)),op=new Set(),root=new Set();
  for(const r of data.records){
    if(ids.has(r.id))throw Error("Duplicate "+r.id);ids.add(r.id);
    if(!validTopologies.has(r.topology)||r.participatesIn.some(t=>!validTopologies.has(t)))throw Error("Topology "+r.id);
    if(r.family&&!validFamilies.has(r.family))throw Error("Family "+r.id);
    if(!r.type||!r.policy||!r.policyDescription)throw Error("Incomplete "+r.id);
    if(r.role==="operator")op.add(r.implementation);if(r.role==="root")root.add(r.implementation);
  }
  for(const r of data.records)if(r.baseId&&!ids.has(r.baseId))throw Error("Missing base "+r.id);
  if(op.size!==114||root.size!==28)throw Error("Coverage "+op.size+"/"+root.size);
  if(data.records.filter(r=>r.role==="operator").length!==114||data.records.filter(r=>r.role==="root").length!==28)throw Error("Duplicate inventory");
  if(data.topologies.some(t=>!data.records.some(r=>r.topology===t.name)))throw Error("Empty topology");
  return {operator:op.size,root:root.size,variants:data.records.filter(r=>r.role==="variant").length,patterns:data.records.filter(r=>r.role==="pattern").length,total:data.records.length};
}

function expression(r){
  const group=s=>s&&s.includes(" -> ")&&!(s.startsWith("(")&&s.endsWith(")"))?"("+s+")":s;
  return [group(r.parameter),r.policy,group(r.type)].filter(Boolean).join(" ");
}

function render(data){
  const counts=check(data);
  const code=s=>"`"+String(s).replace(/\|/g,"\\|")+"`";
  const tableHead="| Topology | Family | Parameter | Policy | Type | RSN |\n| --- | --- | --- | --- | --- | --- |\n";
  const lines=[
    "# RxJS Reactive Semantic Matrix (RSM)",
    "> One knowledge model. Multiple perspectives. One canonical source.",
    "",
    "**RSM v"+data.version+" — RxJS "+data.rxjsVersion+"**",
    "",
    "A topology-first overview of reactive computations. The six columns integrate the First Principles Vocabulary with RSN Type Algebra and Policy Algebra. Operator names are possible realizations, not the starting point.",
    "",
    "## 1. The six columns",
    "",
    "| Column | Responsibility | Question |",
    "| --- | --- | --- |",
    "| Topology | Structure | Where do values flow? |",
    "| Family | Responsibility | What kind of computation? |",
    "| Parameter | Specialization | What parameterizes the behavior? |",
    "| Policy | Behavior | How do values flow? |",
    "| Type | Value structure | What flows in and out? |",
    "| RSN | Synthesis | How can we express the computation? |",
    "",
    "~~~text",
    "Topology - Family - Parameter - Policy - Type - RSN",
    "RSN = Parameter + Policy + Type",
    "~~~",
    "",
    "The RSN expression is generated from the three constituent fields; it is not stored separately. It is a teaching expression, not an executable language or a full operator specification.",
    "",
    "## 2. Coverage and reading rules",
    "",
    `The canonical [matrix.json](matrix.json) contains **${counts.total} records**: ${counts.operator} operator export names, ${counts.root} root-function export names, ${counts.variants} selected additional parameterization variants, and ${counts.patterns} boundary/workflow patterns. The source inventories come from TOF and the Strategy Atlas. Each record has one primary topology view and may reference additional topology memberships. API aliases remain distinguishable by role/name, without duplicating the record across sections. All ten topology patterns are populated.`,
    "",
    "The overview tables group identical six-column presentations within a topology for readability. Identical presentations do not imply full semantic equivalence. Expand each implementation cross-reference below the table to locate every matching canonical record. Exact behavior remains the responsibility of detailed operator semantics.",
    "",
    "The topology column includes the pattern name and port cardinality. In the primary value-flow view, control ports and internal connections may be omitted; Combination includes the coordinated input descriptions. A unary share signature is compatible with runtime fan-out. Buffering, Windowing, Dynamic Expansion and Flattening refine the 1 -> 1 structure, not four new port cardinalities. Feedback is a recurrence/cycle view, not an automatic graph property of stateful operators.",
    "",
    "The Family column uses the 11 existing canonical policy family codes. A trailing `~` marks a teaching affinity (e.g. TIM for time production) rather than a primary operator strategy; `-` means the source/sink boundary has no canonical operator policy family. This preserves the canonical vocabulary instead of inventing a twelfth family.",
    "",
    "Parameter is the selected essential specialization, not a complete TypeScript argument list. `-` means no separate parameter shown; `()` is a unit/factory input. `?` on a parameter denotes an optional supplied parameter in this overview. Static combinator types show all input streams; their pipeable counterparts put additional input descriptions into Parameter. Source factory Type shows the produced stream or factory result. Consumption Type may return Close or a Promise, neither an outgoing Observable. `T!` and `T?` describe intended next cardinality conditional on normal execution. Cancellation, failure and empty input can change observed results.",
    "",
    "Policies reuse RSN v0.3 and TOF named labels. Named labels are provisional readable descriptions, not new formal RSN syntax. For instance `--` is fixed waiting without downstream next, `---` upstream silence, `!|` first, `|!` latest, and `[P]*` repeats the whole interval. Scheduler, sharing, cancellation, renewal and terminal behavior remain explicit in complete semantic specifications. Default/representative signatures abstract away optional overloads; this is an overview, not an exhaustive overload catalogue.",
    "",
    "### Canonical families",
    "",
    "| Code | Family |",
    "| --- | --- |",
    ...data.families.map(f=>`| ${code(f.code)} | ${f.label} |`),
    "",
    "### Topology index",
    "",
    "| Topology | Ports | Canonical records | Overview rows |",
    "| --- | --- | ---: | ---: |",
  ];
  const views=data.topologies.map(t=>{
    const rows=data.records.filter(r=>r.topology===t.name).sort((a,b)=>(a.family??"~").localeCompare(b.family??"~")||a.policy.localeCompare(b.policy)||a.implementation.localeCompare(b.implementation)||a.id.localeCompare(b.id));
    const map=new Map();
    for(const r of rows){
      const f=r.family?(r.family+(r.familyKind==="affinity"?"~":"")):"-";
      const cells=[t.name+" ("+t.ports+")",f,r.parameter??"-",r.policy,r.type,expression(r)];
      const key=JSON.stringify(cells);
      if(!map.has(key))map.set(key,{cells,records:[]});map.get(key).records.push(r);
    }
    return {t,rows,groups:[...map.values()]};
  });
  views.forEach((v,i)=>lines.push(`| [${v.t.name}](#${i+1}-${v.t.name.toLowerCase().replace(/ /g,"-")}) | ${code(v.t.ports)} | ${v.rows.length} | ${v.groups.length} |`));
  lines.push("", "## 3. The Reactive Semantic Matrix", "");
  views.forEach((v,i)=>{
    lines.push(`### ${i+1}. ${v.t.name}`,"",v.t.meaning,"",tableHead.trimEnd());
    for(const g of v.groups)lines.push("| "+g.cells.map((c,j)=>j===0?c:code(c)).join(" | ")+" |");
    lines.push("","<details>","<summary>Implementation cross-reference (in table-row order)</summary>","","These are candidate realizations for the overview expressions; the canonical records retain the role, description, primary strategy and additional participation.","","| Row | Candidate realization(s) | Record ID(s) |","| ---: | --- | --- |");
    v.groups.forEach((g,j)=>lines.push(`| ${j+1} | ${g.records.map(r=>code(r.variant??r.implementation)+" ("+r.role+")").join("; ")} | ${g.records.map(r=>code(r.id)).join("; ")} |`));
    lines.push("","</details>","");
  });
  lines.push("## 4. One canonical knowledge model","",
    "~~~text",
    "rxjs-tdt / rxjs-vocabulary       -> topology, families, parameter roles",
    "rxjs-55-strategies               -> primary and participating strategies",
    "rxjs-tof / rxjs-rsn              -> essential types and policy expressions",
    "                  matrix.json  -> generated six-column README",
    "                               -> future filtered views and RKU mappings",
    "~~~text".replace("text",""),"",
    "The record IDs preserve API role (operator vs root function) and selected variant identity. Each record carries the principal policy description, source signature, family kind, strategy, participation and provenance. The JSON is canonical for RSM; the upstream repositories remain canonical for their respective vocabularies. A future update should reconcile changed source versions, not silently replace the semantics.","",
    "Regenerate and validate the README with `node render.mjs`. Check whether the checked-in README is current with `node render.mjs --check`. Node.js is sufficient; no dependencies or build tooling are required. The coverage check validates structural records and counts, not executable RxJS behavior.","",
    "## 5. Related projects and source provenance","",
    ...data.sources.map(s=>`- [${s.repository}/${s.path}](https://github.com/${s.repository}/blob/main/${s.path}) — imported content blob ${code(s.blob)}.`),
    "- [rxjs-tdt](https://github.com/hansschenker/rxjs-tdt) — Typed Dataflow Topology.",
    "- [rxjs-ops](https://github.com/hansschenker/rxjs-ops) — operator semantics.",
    "- [rxjs-semantic-topology](https://github.com/hansschenker/rxjs-semantic-topology) — semantic relationships.",
    "- [rxjs-rag](https://github.com/hansschenker/rxjs-rag) — Reactive Knowledge Units.",
    "- [rxjs-construction-engine](https://github.com/hansschenker/rxjs-construction-engine) — candidate selection and verified realization.","",
    "## Authors and acknowledgement","",
    "Hans Schenker — concept, direction and RxJS teaching research.","",
    "ChatGPT (OpenAI, GPT-6.2) — co-author and main contributor to the matrix synthesis, validation and documentation.","",
    "**The first five columns explain the computation. The sixth expresses it.**","");
  return lines.join("\n");
}

const data = JSON.parse(readFileSync(new URL('./matrix.json', import.meta.url), 'utf8'));
const result = render(data);
const target = new URL('./README.md', import.meta.url);
if (process.argv.includes('--check')) {
  if (readFileSync(target, 'utf8') !== result) throw new Error('README is not current');
  console.log('RSM structure and README verified:', check(data));
} else {
  writeFileSync(target, result);
  console.log('RSM README generated:', check(data));
}
