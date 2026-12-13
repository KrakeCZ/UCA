function forecast(data){
 const mean=a=>a.reduce((s,v)=>s+v,0)/a.length,clamp=x=>Math.max(0,Math.min(1,x));
 return data.tasks.map(task=>{
 const rows=data.rows.map(r=>({t:r.step,y:r.metrics[task].acc}));if(rows.length!==6||rows.some((r,i)=>!Number.isFinite(r.y)||r.y<0||r.y>1||!Number.isFinite(r.t)||r.t<0||(i>0&&r.t<=rows[i-1].t)))throw Error("Invalid series");
 const train=rows.slice(0,4),test=rows.slice(4),xs=train.map(r=>Math.log1p(r.t)),ys=train.map(r=>r.y),mx=mean(xs),my=mean(ys),slope=xs.reduce((s,x,i)=>s+(x-mx)*(ys[i]-my),0)/xs.reduce((s,x)=>s+(x-mx)**2,0);
 let best={sse:Infinity};for(const tau of [1000,3000,10000,30000,100000,300000])for(let cap=0;cap<=100;cap++){const k=cap/100,sse=train.reduce((s,r)=>s+(k+(ys[0]-k)*Math.exp(-(r.t-train[0].t)/tau)-r.y)**2,0);if(sse<best.sse)best={sse,tau,k}}
 const predictions={last:test.map(()=>ys.at(-1)),logTrend:test.map(r=>clamp(my+slope*(Math.log1p(r.t)-mx))),saturation:test.map(r=>best.k+(ys[0]-best.k)*Math.exp(-(r.t-train[0].t)/best.tau))};
 return {model:data.model,task,train,test,parameters:{logTrend:{slope,mx,my},saturation:{tau:best.tau,capacity:best.k}},predictions,metrics:Object.fromEntries(Object.entries(predictions).map(([k,p])=>[k,{mae:mean(p.map((v,i)=>Math.abs(v-test[i].y))),rmse:Math.sqrt(mean(p.map((v,i)=>(v-test[i].y)**2)))}]))};
 });
}
export {forecast};
