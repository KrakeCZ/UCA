function rng(seed){let s=seed>>>0;return ()=>{s=(s+0x6D2B79F5)>>>0;let z=Math.imul(s^(s>>>15),s|1);z^=z+Math.imul(z^(z>>>7),z|61);return ((z^(z>>>14))>>>0)/4294967296}}

function overlapAnalysis(csv,data,{repeats=64,seed=42,swapsPerEdge=20}={}){
 if(!Number.isInteger(repeats)||repeats<2||repeats>256||!Number.isInteger(swapsPerEdge)||swapsPerEdge<1||swapsPerEdge>100)throw Error('Invalid config');
 const lines=csv.trim().split(/\r?\n/);if(lines.shift()!=='pre\tpost\ttype\tsynapses')throw Error('Invalid structural schema');
 const rows=lines.map(s=>{const [a,b,type,w]=s.split('\t');if(!a||!b||!['chemical','electrical'].includes(type)||!Number.isInteger(Number(w))||Number(w)<=0)throw Error('Invalid row');return {a,b,type,w:Number(w)}});
 const m=data.connections?.Functional,labels=data.nodes;if(!Array.isArray(labels)||new Set(labels).size!==labels.length||!Array.isArray(m)||m.length!==labels.length||m.some(r=>!Array.isArray(r)||r.length!==labels.length||r.some(v=>!Number.isFinite(v))))throw Error('Invalid functional matrix');
 const sn=new Set(rows.flatMap(r=>[r.a,r.b])),common=labels.filter(n=>sn.has(n)),n=common.length,id=new Map(common.map((s,i)=>[s,i])),fi=new Map(labels.map((s,i)=>[s,i]));
 if(n<2)throw Error('No matching cell labels');
 const func=new Map(),weights=new Map();
 let allFunctionalNonzero=0,allFunctionalDiagonal=0;
 for(let a=0;a<labels.length;a++)for(let b=0;b<labels.length;b++)if(m[a][b]!==0){allFunctionalNonzero++;if(a===b)allFunctionalDiagonal++;}
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b){const v=m[fi.get(common[a])][fi.get(common[b])];if(v!==0)func.set(a*n+b,v)}
 for(const r of rows)if(r.type==='chemical'&&r.a!==r.b&&id.has(r.a)&&id.has(r.b)){const k=id.get(r.a)*n+id.get(r.b);weights.set(k,(weights.get(k)||0)+r.w)}
 const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
 const functionalReciprocity=func.size?[...func.keys()].filter(k=>func.has(k%n*n+Math.floor(k/n))).length/func.size:null;
 const results=[1,5].map(threshold=>{
 const edges=[...weights].filter(([,w])=>w>=threshold).map(([k])=>[Math.floor(k/n),k%n]);
 if(!edges.length)throw Error('No chemical edges');
 const count=e=>e.reduce((s,[a,b])=>s+Number(func.has(a*n+b)),0);
 const observed=count(edges),samples=[],acceptance=[];
 for(let i=0;i<repeats;i++){
 const a=edges.map(e=>e.slice()),set=new Set(a.map(([u,v])=>u*n+v)),random=rng(seed+i);let accepted=0;
 for(let j=0;j<edges.length*swapsPerEdge;j++){const p=Math.floor(random()*a.length),q=Math.floor(random()*a.length);if(p===q)continue;const [u,v]=a[p],[x,y]=a[q];if(u===x||v===y||u===y||x===v||set.has(u*n+y)||set.has(x*n+v))continue;set.delete(u*n+v);set.delete(x*n+y);set.add(u*n+y);set.add(x*n+v);a[p]=[u,y];a[q]=[x,v];accepted++}
 samples.push(count(a));acceptance.push(accepted/(edges.length*swapsPerEdge));
 }
 const mu=mean(samples),sd=Math.sqrt(samples.reduce((s,v)=>s+(v-mu)**2,0)/(repeats-1));
 return {threshold,chemicalEdges:edges.length,overlap:observed,overlapFractionOfReportedFunctional:observed/func.size,overlapFractionOfChemical:observed/edges.length,nullMean:mu,nullSD:sd,kappaOverlap:sd>0?(observed-mu)/sd:null,enrichment:mu>0?observed/mu:null,meanAcceptance:mean(acceptance),nullSamples:samples};
 });
 return {status:'exploratory-empirical-graph-overlap',config:{repeats,seed,swapsPerEdge},structuralLabels:sn.size,functionalLabels:labels.length,commonLabels:n,unmatchedFunctional:labels.filter(x=>!sn.has(x)),allFunctionalNonzero,allFunctionalDiagonal,reportedFunctionalEdges:func.size,positive:[...func.values()].filter(v=>v>0).length,negative:[...func.values()].filter(v=>v<0).length,functionalReciprocity,results,notes:'Zero in cached functional matrix is not evidence of functional absence. Graph overlap is descriptive; measurement coverage, cell identity mapping, geometry, modality, and effective multi-hop pathways are not controlled. Null is not guaranteed uniform.'};
}
export {overlapAnalysis};
