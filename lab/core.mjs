// UCA 0.2: deterministic synthetic experiments; no empirical claims.
export function allocate(weights,total=10000){
 if(!Array.isArray(weights)||!weights.length||!Number.isInteger(total)||total<0||weights.some(x=>!Number.isFinite(x)||x<0))throw new RangeError('Invalid composition');
 const sum=weights.reduce((a,b)=>a+b,0);if(!Number.isFinite(sum))throw new RangeError('Overflow');
 const raw=weights.map(w=>total*(sum?w/sum:1/weights.length)),out=raw.map(Math.floor);
 const order=raw.map((v,i)=>[i,v-out[i]]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]);
 for(let j=0,n=total-out.reduce((a,b)=>a+b,0);j<n;j++)out[order[j%order.length][0]]++;
 return out;
}
function valid(p){return Array.isArray(p)&&p.length>=2&&p.every(x=>Number.isInteger(x)&&x>=0)&&p.reduce((a,b)=>a+b,0)===10000}
export function setShare(p,i,v){if(!valid(p)||!Number.isInteger(i)||i<0||i>=p.length||!Number.isInteger(v)||v<0||v>10000)throw new RangeError('Invalid share');let rest=allocate(p.filter((_,j)=>j!==i),10000-v),k=0;return p.map((_,j)=>j===i?v:rest[k++])}
export function transfer(p,a,b,n){if(!valid(p)||![a,b,n].every(Number.isInteger)||a<0||b<0||a>=p.length||b>=p.length||a===b||n<0||n>p[a])throw new RangeError('Invalid transfer');let x=p.slice();x[a]-=n;x[b]+=n;return x}
export function random(seed){let x=seed>>>0;return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}}
export function generate({seed,n,persistence,noise}){if(!Number.isInteger(seed)||seed<0||seed>4294967295||!Number.isInteger(n)||n<40||n>5000||!Number.isFinite(persistence)||persistence<0||persistence>1||!Number.isFinite(noise)||noise<0||noise>.5)throw new RangeError('Invalid scenario');let rng=random(seed),state=rng()<.5?0:1;return Array.from({length:n},(_,i)=>{if(i&&rng()>=persistence)state=1-state;return rng()<noise?1-state:state})}
export function fitAndTest(obs,cost=0){if(!Array.isArray(obs)||obs.length<40||obs.some(x=>x!==0&&x!==1)||!Number.isFinite(cost)||cost<0||cost>1)throw new RangeError('Invalid fit');const split=Math.floor(obs.length*.6),train=obs.slice(0,split),baseline=(1+train.reduce((a,b)=>a+b,0))/(split+2),candidates=[];
 for(let i=1;i<=20;i++)for(const direction of [1,-1]){const alpha=i/20;let m=.5,loss=0;for(const y of train){loss+=(.5+direction*(m-.5)-y)**2;m=(1-alpha)*m+alpha*y}candidates.push({alpha,direction,trainLoss:loss/split})}
 candidates.sort((a,b)=>a.trainLoss-b.trainLoss||a.alpha-b.alpha||b.direction-a.direction);const best=candidates[0];let m=.5;for(const y of train)m=(1-best.alpha)*m+best.alpha*y;
 let b=0,a=0;const points=[];for(let t=split;t<obs.length;t++){const y=obs[t],prediction=.5+best.direction*(m-.5),n=t-split+1;b+=(baseline-y)**2;a+=(prediction-y)**2;points.push({t,y,baseline,prediction,baseLoss:b/n,memoryLoss:a/n,net:(b-a)/n-cost});m=(1-best.alpha)*m+best.alpha*y}const last=points.at(-1);return {split,baseline,best,candidates,points,baseLoss:last.baseLoss,memoryLoss:last.memoryLoss,delta:last.baseLoss-last.memoryLoss,net:last.net};}
export function run(config){return {version:'EXP-002/1.0',config:{...config},...fitAndTest(generate(config),config.cost)}}
export function ensemble(config,repeats=32){if(!Number.isInteger(repeats)||repeats<1||repeats>128)throw new RangeError('Invalid repeats');const results=Array.from({length:repeats},(_,i)=>{const a=run({...config,seed:(config.seed+i)>>>0});return {seed:a.config.seed,net:a.net,delta:a.delta,alpha:a.best.alpha,direction:a.best.direction}}),s=results.map(x=>x.net).sort((a,b)=>a-b);return {repeats,mean:s.reduce((a,b)=>a+b,0)/repeats,winRate:s.filter(x=>x>0).length/repeats,q05:s[Math.floor(.05*(repeats-1))],q95:s[Math.ceil(.95*(repeats-1))],results}}
export function normalizedTime(t,reference,rate){if(![t,reference,rate].every(Number.isFinite)||t<0||reference<=0||rate<0)throw new RangeError('Invalid time');let tau=t/reference,events=t*rate;if(!Number.isFinite(tau)||!Number.isFinite(events))throw new RangeError('Overflow');return {tau,events}}
