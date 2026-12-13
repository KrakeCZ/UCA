// UCA scenario simulator. A synthetic model, not an empirically calibrated law.
export function simulate({rate=.045,capacity=.92,forget=.006,experience=.8,change=65,shift=.4,adaptive=true}={}){
 const limits={rate:[0,.15],capacity:[0,1],forget:[0,.05],experience:[0,1],change:[0,160],shift:[0,1]};
 const cfg={rate,capacity,forget,experience,change,shift,adaptive};
 for(const [k,[lo,hi]] of Object.entries(limits))if(!Number.isFinite(cfg[k])||cfg[k]<lo||cfg[k]>hi)throw RangeError('Invalid '+k);
 if(!Number.isInteger(change)||typeof adaptive!=='boolean')throw RangeError('Invalid scenario');
 const clamp=x=>Math.max(0,Math.min(1,x));let a=.08,b=.08,c=.08;
 return {synthetic:true,config:cfg,rows:Array.from({length:161},(_,t)=>{
 const e=t<change?experience:experience*(1-shift);
 a=clamp(a+rate*experience*(capacity-a)-forget*a);
 b=clamp(b+rate*e*(capacity-b)-forget*b);
 c=clamp(c+rate*e*(adaptive&&t>=change?1.5:1)*(capacity-c)-forget*c);
 return {t,a,b,c};
 })};
}
// CSV time,value; normalized measurements only. No imputation or hidden normalization.
export function parseSeries(csv){
 const lines=csv.trim().split(/\r?\n/);if(lines.shift()?.trim()!=='time,value')throw Error('Use header time,value');
 if(lines.length<6||lines.length>10000)throw Error('Expected 6–10000 observations');
 return lines.map((s,i)=>{const a=s.split(',');if(a.length!==2||a.some(x=>!x.trim()))throw Error('Invalid row '+(i+2));const [t,y]=a.map(Number);if(!Number.isFinite(t)||t<0||!Number.isFinite(y)||y<0||y>1)throw Error('Invalid time or normalized value');return {t,y}});
}
export function fitSeries(rows,cut){
 if(!Array.isArray(rows)||rows.length<6||!Number.isInteger(cut)||cut<4||cut>rows.length-2||rows.some((r,i)=>!Number.isFinite(r.t)||r.t<0||!Number.isFinite(r.y)||r.y<0||r.y>1||(i>0&&r.t<=rows[i-1].t)))throw Error('Need strictly increasing time, values [0,1], at least 4 fit and 2 test points');
 const mean=a=>a.reduce((s,v)=>s+v,0)/a.length,clamp=x=>Math.max(0,Math.min(1,x));
 const train=rows.slice(0,cut),test=rows.slice(cut),t0=train[0].t,span=train.at(-1).t-t0;
 const x=t=>Math.log1p((t-t0)/span),xs=train.map(r=>x(r.t)),ys=train.map(r=>r.y),mx=mean(xs),my=mean(ys);
 const slope=xs.reduce((s,v,i)=>s+(v-mx)*(ys[i]-my),0)/xs.reduce((s,v)=>s+(v-mx)**2,0);
 let best={sse:Infinity};for(const factor of [.01,.03,.1,.3,1,3,10])for(let i=0;i<=100;i++){const tau=span*factor,k=i/100,sse=train.reduce((s,r)=>s+(k+(ys[0]-k)*Math.exp(-(r.t-t0)/tau)-r.y)**2,0);if(sse<best.sse)best={sse,tau,k}}
 const predictions={last:test.map(()=>ys.at(-1)),logTrend:test.map(r=>clamp(my+slope*(x(r.t)-mx))),saturation:test.map(r=>best.k+(ys[0]-best.k)*Math.exp(-(r.t-t0)/best.tau))};
 return {model:'user-series',task:'normalized value',train,test,predictions,parameters:{logTrend:{slope,mx,my,span,t0},saturation:{tau:best.tau,capacity:best.k}},metrics:Object.fromEntries(Object.entries(predictions).map(([k,p])=>[k,{mae:mean(p.map((v,i)=>Math.abs(v-test[i].y))),rmse:Math.sqrt(mean(p.map((v,i)=>(v-test[i].y)**2)))}]))};
}
