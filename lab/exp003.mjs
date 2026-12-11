export function theory(dt,environment,noise){
 if(![dt,environment,noise].every(Number.isFinite)||dt<=0||environment<=0||noise<0||noise>100||dt/environment<.01||dt/environment>10)throw RangeError('Require 0.01 <= dt/Tenv <= 10 and 0 <= noise variance <= 100');
 const h=dt/environment,a=Math.exp(-h),Q=-Math.expm1(-2*h),b=Q*(noise-1),disc=Math.sqrt(b*b+4*Q*noise);
 const P=noise===0?Q:b>=0?2*Q*noise/(disc+b):(disc-b)/2;
 const K=P/(P+noise),q=a*(1-K),alpha=1-q,beta=a*K/alpha;
 const tau=q===0?0:-dt/Math.log(q);
 return {h,a,Q,noise,P,K,q,alpha,beta,tau,rho:tau/environment,currentRisk:1-a*a/(1+noise),priorRisk:1};
}

export function riskAt(a,noise,alpha){
 if(![a,noise,alpha].every(Number.isFinite)||a<0||a>=1||noise<0||alpha<=0||alpha>1)throw RangeError('Invalid risk parameters');
 const q=1-alpha,cov=alpha*a/(1-q*a),variance=alpha/(2-alpha)*((1+q*a)/(1-q*a)+noise),beta=cov/variance;
 return {risk:1-cov*cov/variance,beta,variance,cov};
}

function random(seed){let x=seed>>>0;return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return (x+.5)/4294967296}}

function series(n,seed,a,noise){const u=random(seed),normal=()=>Math.sqrt(-2*Math.log(u()))*Math.cos(2*Math.PI*u());let x=normal(),sd=Math.sqrt(1-a*a),err=Math.sqrt(noise);const states=[],obs=[];for(let t=0;t<n;t++){if(t)x=a*x+sd*normal();states.push(x);obs.push(x+err*normal())}return {states,obs}}

function fit(obs,alpha,burn){let m=0,xx=0,xy=0,yy=0,n=0;for(let t=0;t<obs.length-1;t++){m=(1-alpha)*m+alpha*obs[t];if(t<burn)continue;const y=obs[t+1];xx+=m*m;xy+=m*y;yy+=y*y;n++}const beta=xx?xy/xx:0;return {alpha,beta,trainLoss:(yy-2*beta*xy+beta*beta*xx)/n}}

function evaluate(data,model,burn){let m=0,loss=0,n=0;for(let t=0;t<data.obs.length-1;t++){m=(1-model.alpha)*m+model.alpha*data.obs[t];if(t<burn)continue;loss+=(model.beta*m-data.states[t+1])**2;n++}return loss/n}

export function run(config){
 const {dt,environment,noise,n=2048,seed=42}=config;
 if(!Number.isInteger(n)||n<256||n>10000||!Number.isInteger(seed)||seed<0||seed>4294967295)throw RangeError('Invalid sample size or seed');
 const t=theory(dt,environment,noise),burn=512,train=series(n+burn+1,seed,t.a,noise),test=series(n+burn+1,(seed^0x9e3779b9)>>>0,t.a,noise);
 const baseline=fit(train.obs,1,burn),candidates=[baseline,...Array.from({length:35},(_,i)=>fit(train.obs,Math.exp(-.15*(i+1)),burn))].sort((a,b)=>a.trainLoss-b.trainLoss||b.alpha-a.alpha),best=candidates[0];
 const current=evaluate(test,baseline,burn),memory=evaluate(test,best,burn),oracle=evaluate(test,t,burn),tau=best.alpha===1?0:-dt/Math.log1p(-best.alpha);
 return {version:'EXP-003/1.0',config:{dt,environment,noise,n,seed},theory:t,fit:best,baseline,learnedRho:tau/environment,test:{current,memory,oracle,delta:current-memory},burn};
}

export function ensemble(config,repeats=16){if(!Number.isInteger(repeats)||repeats<1||repeats>64)throw RangeError('Invalid repetitions');const results=Array.from({length:repeats},(_,i)=>run({...config,seed:((config.seed??42)+Math.imul(i,2654435761))>>>0}));const mean=f=>results.reduce((a,x)=>a+f(x),0)/repeats,ds=results.map(x=>x.test.delta).sort((a,b)=>a-b);return {repeats,meanCurrent:mean(x=>x.test.current),meanMemory:mean(x=>x.test.memory),meanOracle:mean(x=>x.test.oracle),meanDelta:mean(x=>x.test.delta),winRate:results.filter(x=>x.test.delta>1e-12).length/repeats,q05:ds[Math.floor(.05*(repeats-1))],q95:ds[Math.ceil(.95*(repeats-1))],results}}
