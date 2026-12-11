// UCA EXP-006: bounded Bayesian experimental design on synthetic systems.
export function hypotheses(){
 const result=[];for(const mechanism of ["external","internal"])for(const tau of [8,20,40])for(const b of [.15,.35,.55])result.push({mechanism,tau,b});return result;
}

export function actions(){
 const result=[];for(const t of [10,25,40,55,70,100])for(const intervention of [false,true]){if(intervention&&t<=40)continue;for(const threshold of [.25,.5])result.push({id:`${intervention?"I":"P"}-${t}-${threshold}`,t,intervention,threshold,cost:1+Math.ceil(t/40)+(intervention?2:0)})}return result;
}

export function response(h,a){
 const {tau,b,mechanism}=h;const y=b+(1-b)*Math.exp(-a.t/tau);
 return a.intervention&&mechanism==="external"&&a.t>40?(b+(1-b)*Math.exp(-40/tau))*Math.exp(-(a.t-40)/tau):y;
}

export function probability(h,a,scale,bias=0){
 const z=(response(h,a)+bias-a.threshold)/scale;
 return Math.min(1-1e-12,Math.max(1e-12,1/(1+Math.exp(-z))));
}

function entropy(p){return -p.reduce((s,v)=>s+(v>0?v*Math.log2(v):0),0)}

function mechanismProb(p,h){return p.reduce((s,v,i)=>s+(h[i].mechanism==="external"?v:0),0)}

function uncertainty(p,h,target){const q=mechanismProb(p,h);return entropy(target==="joint"?p:[q,1-q])}

export function posterior(p,likelihood,y){
 const w=p.map((v,i)=>v*(y?likelihood[i]:1-likelihood[i]));const z=w.reduce((a,b)=>a+b,0);if(!(z>0))throw Error("Invalid posterior normalization");return w.map(v=>v/z);
}

export function information(p,likelihood,h,target="mechanism"){
 const q=p.reduce((s,v,i)=>s+v*likelihood[i],0);
 return Math.max(0,uncertainty(p,h,target)-q*uncertainty(posterior(p,likelihood,1),h,target)-(1-q)*uncertainty(posterior(p,likelihood,0),h,target));
}

function rng(seed){let x=seed>>>0;return ()=>{x=(x+0x6D2B79F5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}

function validate(c){
 if(!c||!Number.isInteger(c.budget)||c.budget<2||c.budget>30||!Number.isFinite(c.scale)||c.scale<.05||c.scale>.5||!Number.isInteger(c.seed)||c.seed<0||c.seed>4294967295||!["grid","offgrid","shift"].includes(c.scenario))throw RangeError("Invalid EXP-006 configuration");
}

function prepare(config){
 const h=hypotheses(),a=actions();return {h,a,likelihood:a.map(d=>h.map(x=>probability(x,d,config.scale)))};
}

function trueCase(config,h,trial){
 const r=rng((config.seed+Math.imul(trial+1,0x9e3779b9))>>>0);
 const truth=config.scenario==="grid"?{...h[Math.floor(r()*h.length)]}:{mechanism:r()<.5?"external":"internal",tau:6+39*r(),b:.1+.5*r()};
 return {truth,scale:config.scale*(config.scenario==="shift"?2:1),bias:config.scenario==="shift"?.12:0,noiseSeed:Math.floor(r()*4294967296),policySeed:Math.floor(r()*4294967296)};
}

function trajectory(config,prepared,actual,policy,keep=false){
 const {h,a,likelihood}=prepared;let p=h.map(()=>1/h.length),left=config.budget,trace=[],counts=0;
 const draw=rng(actual.noiseSeed),select=rng(actual.policySeed);
 while(left>=2){
  const feasible=a.map((d,i)=>i).filter(i=>a[i].cost<=left);if(!feasible.length)break;
  let idx=feasible[0],gain=null;
  if(policy==="random")idx=feasible[Math.floor(select()*feasible.length)];
  else{let best=-1;for(const i of feasible){const g=information(p,likelihood[i],h,policy),score=g/a[i].cost;if(score>best+1e-14){best=score;idx=i;gain=g}}}
  const action=a[idx],q=probability(actual.truth,action,actual.scale,actual.bias),y=draw()<q?1:0;
  p=posterior(p,likelihood[idx],y);left-=action.cost;counts++;
  if(keep)trace.push({action,y,gain,spent:config.budget-left,pExternal:mechanismProb(p,h),entropy:uncertainty(p,h,"mechanism")});
 }
 const q=mechanismProb(p,h),truth=actual.truth.mechanism==="external"?1:0,correctProbability=truth?q:1-q;
 return {correctProbability,accuracy:Math.abs(q-.5)<1e-12?.5:(q>.5?1:0)===truth?1:0,logLossBits:-Math.log2(Math.max(1e-12,correctProbability)),brier:(q-truth)**2,wrongConfident:correctProbability<=.1?1:0,spent:config.budget-left,measurements:counts,pExternal:q,trace};
}

function mean(data,key){return data.reduce((s,r)=>s+r[key],0)/data.length}

export function compare(config,repeats=256){
 validate(config);if(!Number.isInteger(repeats)||repeats<1||repeats>1024)throw RangeError("Invalid repetitions");
 const prepared=prepare(config),policies=["random","mechanism","joint"],data=Object.fromEntries(policies.map(p=>[p,[]]));let example=null;
 for(let j=0;j<repeats;j++){const actual=trueCase(config,prepared.h,j);for(const policy of policies){const r=trajectory(config,prepared,actual,policy,j===0);data[policy].push(r)}if(j===0)example={truth:actual.truth,scale:actual.scale,bias:actual.bias,traces:Object.fromEntries(policies.map(p=>[p,data[p][0].trace]))}}
 const results=Object.fromEntries(policies.map(p=>[p,Object.fromEntries(["accuracy","logLossBits","brier","wrongConfident","spent","measurements"].map(k=>[k,mean(data[p],k)]))]));
 const paired={};for(const p of policies.slice(1)){const d=data[p].map((r,i)=>data.random[i].logLossBits-r.logLossBits),m=d.reduce((s,v)=>s+v,0)/repeats;paired[p]={logLossImprovementBits:m,monteCarloSE:repeats>1?Math.sqrt(d.reduce((s,v)=>s+(v-m)**2,0)/(repeats*(repeats-1))):null}}
 return {version:"EXP-006/1.0",synthetic:true,config:{...config},repeats,candidateModels:prepared.h.length,candidateActions:prepared.a.length,results,paired,example,note:"Equal budget ceiling, costs and times are synthetic. Each measurement uses a newly prepared independent copy conditional on the same latent parameters. Bernoulli logistic sensor; no biological calibration."};
}
