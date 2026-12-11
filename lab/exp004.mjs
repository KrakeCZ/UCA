function grid(){return [0.5,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256]}

export function response(t,m){return m.w*Math.exp(-t/m.tau1)+(1-m.w)*(m.kind==="plateau"?1:Math.exp(-t/m.tau2))}

function rng(seed){let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return (s+.5)/4294967296}}

function observe(times,truth,sigma,seed){const u=rng(seed);return times.map(t=>{const z=Math.sqrt(-2*Math.log(u()))*Math.cos(2*Math.PI*u());return {t,y:response(t,truth)+sigma*z,truth:response(t,truth)}})}

function loss(data,m,clean=false){return data.reduce((s,d)=>s+(response(d.t,m)-(clean?d.truth:d.y))**2,0)/data.length}

export function fit(data){
 if(!Array.isArray(data)||data.length<3||data.some(d=>!Number.isFinite(d.t)||d.t<0||!Number.isFinite(d.y)))throw RangeError("Invalid observations");
 const ts=grid(),candidates=[];
 function candidate(kind,tau1,tau2){let num=0,den=0;for(const {t,y} of data){const a=Math.exp(-t/tau1),b=kind==="plateau"?1:Math.exp(-t/tau2);num+=(a-b)*(y-b);den+=(a-b)**2}const w=kind==="single"?1:den?Math.max(0,Math.min(1,num/den)):1;const m={kind,tau1,tau2,w};candidates.push({...m,trainLoss:loss(data,m)})}
 for(const a of ts){candidate("single",a,a);candidate("plateau",a,a);for(const b of ts)if(a<b)candidate("mixture",a,b)}
 const models={};for(const m of candidates)if(!models[m.kind]||m.trainLoss<models[m.kind].trainLoss)models[m.kind]=m;
 return {models,candidates};
}

export function run(config){
 const {kind="mixture",sigma=.03,seed=42,window="early"}=config;
 if(!["mixture","single","plateau"].includes(kind)||!["early","wide"].includes(window)||!Number.isFinite(sigma)||sigma<0||sigma>.5||!Number.isInteger(seed)||seed<0||seed>4294967295)throw RangeError("Invalid parameters");
 const truth=kind==="single"?{kind,tau1:8,tau2:8,w:1}:kind==="plateau"?{kind,tau1:3,tau2:3,w:.7}:{kind,tau1:3,tau2:48,w:.7};
 const times=window==="early"?[0,.5,1,2,3,4,6,8,12,16]:[0,.5,1,2,3,4,6,8,12,16,24,32,48,64];
 const train=observe(times,truth,sigma,seed),test=observe([80,96,128,160,192,256],truth,sigma,(seed^0x9e3779b9)>>>0);
 const {models,candidates}=fit(train),tolerance=Math.min(...candidates.map(x=>x.trainLoss))+sigma*sigma;
 const near=candidates.filter(x=>x.trainLoss<=tolerance+1e-12);
 const late=near.map(m=>response(128,m));
 return {version:"EXP-004/1.0",config:{kind,sigma,seed,window},truth,train,test,models:Object.fromEntries(Object.entries(models).map(([k,m])=>[k,{...m,testLoss:loss(test,m),cleanLoss:loss(test,m,true)}])),compatible:{count:near.length,min128:Math.min(...late),max128:Math.max(...late),threshold:tolerance},note:"Synthetic normalized response; no biological or clinical calibration. Compatible range is a descriptive heuristic, not a confidence interval."};
}

export function ensemble(config,repeats=64){
 if(!Number.isInteger(repeats)||repeats<1||repeats>256)throw RangeError("Invalid repeats");
 const runs=Array.from({length:repeats},(_,i)=>run({...config,seed:((config.seed??42)+Math.imul(i,2654435761))>>>0}));
 const mean=f=>runs.reduce((a,r)=>a+f(r),0)/repeats;
 return {repeats,models:Object.fromEntries(["single","mixture","plateau"].map(k=>[k,{testMSE:mean(r=>r.models[k].testLoss),cleanMSE:mean(r=>r.models[k].cleanLoss),wins:runs.filter(r=>Object.values(r.models).every(x=>r.models[k].testLoss<=x.testLoss+1e-12)).length/repeats}])),meanCompatibleWidth:mean(r=>r.compatible.max128-r.compatible.min128)};
}
