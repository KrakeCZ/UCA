function parseWhite(text){
 const lines=text.trim().split(/\r?\n/);if(lines.shift()!=="pre\tpost\ttype\tsynapses")throw Error("Unexpected White schema");
 const rows=lines.map((l,i)=>{const a=l.split("\t"),w=Number(a[3]);if(a.length!==4||!a[0]||!a[1]||!["chemical","electrical"].includes(a[2])||!Number.isInteger(w)||w<=0)throw Error("Invalid row "+(i+2));return {pre:a[0],post:a[1],type:a[2],weight:w}});
 return rows;
}

function rng(seed){let s=seed>>>0;return ()=>{s=(s+0x6D2B79F5)>>>0;let z=Math.imul(s^(s>>>15),s|1);z^=z+Math.imul(z^(z>>>7),z|61);return ((z^(z>>>14))>>>0)/4294967296}}

function graphRows(rows,threshold){
 if(!Number.isInteger(threshold)||threshold<1)throw Error("Invalid threshold");
 const labels=[...new Set(rows.flatMap(r=>[r.pre,r.post]))].sort(),id=new Map(labels.map((x,i)=>[x,i])),weights=new Map();
 let self=0;
 for(const r of rows){if(r.type!=="chemical")continue;const a=id.get(r.pre),b=id.get(r.post);if(a===b){self++;continue}const k=a*labels.length+b;weights.set(k,(weights.get(k)||0)+r.weight)}
 const edges=[...weights].filter(([,w])=>w>=threshold).map(([k])=>[Math.floor(k/labels.length),k%labels.length]);return {n:labels.length,edges,self};
}

function degrees(n,edges){const inn=Array(n).fill(0),out=Array(n).fill(0);for(const [a,b] of edges){out[a]++;inn[b]++}return {in:inn,out}}

function reciprocal(n,edges){if(!edges.length)return null;const set=new Set(edges.map(([a,b])=>a*n+b));return edges.filter(([a,b])=>set.has(b*n+a)).length/edges.length}

function rewire(n,edges,seed,attempts){const a=edges.map(e=>e.slice()),set=new Set(a.map(([i,j])=>i*n+j)),random=rng(seed);let accepted=0;if(!a.length)return {edges:a,accepted};for(let k=0;k<attempts;k++){const i=Math.floor(random()*a.length),j=Math.floor(random()*a.length);if(i===j)continue;const [u,v]=a[i],[x,y]=a[j];if(u===x||v===y||u===y||x===v||set.has(u*n+y)||set.has(x*n+v))continue;set.delete(u*n+v);set.delete(x*n+y);set.add(u*n+y);set.add(x*n+v);a[i]=[u,y];a[j]=[x,v];accepted++}return {edges:a,accepted}}

function mean(a){return a.reduce((x,y)=>x+y,0)/a.length}

function analyzeWhite(text,{thresholds=[1,5],repeats=64,seed=42,swapsPerEdge=20}={}){
 if(!Number.isInteger(repeats)||repeats<2||repeats>256||!Number.isInteger(swapsPerEdge)||swapsPerEdge<1||swapsPerEdge>100)throw Error("Invalid simulation budget");
 const rows=parseWhite(text);
 const runs=thresholds.map(threshold=>{const g=graphRows(rows,threshold),m=g.edges.length;if(!m)throw Error("Empty graph");const observed=reciprocal(g.n,g.edges),samples=[],accept=[];for(let i=0;i<repeats;i++){const r=rewire(g.n,g.edges,(seed+i)>>>0,m*swapsPerEdge);samples.push(reciprocal(g.n,r.edges));accept.push(r.accepted/(m*swapsPerEdge))}const mu=mean(samples),sd=Math.sqrt(samples.reduce((s,x)=>s+(x-mu)**2,0)/(repeats-1));const sorted=samples.slice().sort((a,b)=>a-b),d=degrees(g.n,g.edges);return {threshold,n:g.n,edges:m,activeNodes:d.in.filter((x,i)=>x+d.out[i]>0).length,excludedChemicalSelfRows:g.self,reciprocity:observed,nullMean:mu,nullSD:sd,kappaNull:sd>0?(observed-mu)/sd:null,nullMin:sorted[0],nullMax:sorted.at(-1),meanAcceptance:mean(accept),samples}});
 return {experiment:"EXP-009A",status:"exploratory-empirical-structure",config:{thresholds,repeats,seed,swapsPerEdge},rows:rows.length,chemicalRows:rows.filter(r=>r.type==="chemical").length,electricalRows:rows.filter(r=>r.type==="electrical").length,runs};
}
export {parseWhite,graphRows,degrees,reciprocal,rewire,analyzeWhite};
