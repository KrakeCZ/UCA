export function predict(t,kind,config,intervene){
 const {tau,b,stop}=config;
 const equilibrium=b+(1-b)*Math.exp(-t/tau);
 return intervene&&kind==="external"&&b!==0&&t>stop?(b+(1-b)*Math.exp(-stop/tau))*Math.exp(-(t-stop)/tau):equilibrium;
}

function validate(c){
 if(![c.tau,c.b,c.stop,c.sigma].every(Number.isFinite)||c.tau<1||c.tau>100||c.b<0||c.b>1||c.stop<0||c.stop>100||c.sigma<0||c.sigma>1||!Number.isInteger(c.seed)||c.seed<0||c.seed>4294967295)throw RangeError("Invalid parameters");
}

function normalSource(seed){
 let x=seed>>>0;
 const u=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return (x+.5)/4294967296};
 return ()=>Math.sqrt(-2*Math.log(u()))*Math.cos(2*Math.PI*u());
}

function phi(z){
 if(z===Infinity)return 1;
 const t=1/(1+.2316419*z),pdf=Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
 return 1-pdf*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));
}

export function experiment(config,repeats=512){
 validate(config);if(!Number.isInteger(repeats)||repeats<1||repeats>2048)throw RangeError("Invalid repetitions");
 const times=Array.from({length:11},(_,i)=>10*i),normal=normalSource(config.seed),out={};
 for(const intervention of [false,true]){
   const external=times.map(t=>predict(t,"external",config,intervention)),internal=times.map(t=>predict(t,"internal",config,intervention));
   const distanceSquared=external.reduce((s,v,i)=>s+(v-internal[i])**2,0),d=Math.sqrt(distanceSquared);
   let correct=0,ties=0;
   for(const truth of [external,internal]){
     for(let r=0;r<repeats;r++){
       const obs=truth.map(y=>y+config.sigma*normal());
       const le=obs.reduce((s,y,i)=>s+(y-external[i])**2,0),li=obs.reduce((s,y,i)=>s+(y-internal[i])**2,0);
       if(Math.abs(le-li)<=1e-12){ties++;correct+=.5}else if((le<li)===(truth===external))correct++;
     }
   }
   out[intervention?"intervention":"passive"]={external,internal,distanceSquared,expectedAccuracy:d===0?.5:config.sigma===0?1:phi(d/(2*config.sigma)),accuracy:correct/(2*repeats),ties,trials:2*repeats,klNats:config.sigma>0?distanceSquared/(2*config.sigma**2):null};
 }
 return {version:"EXP-005/1.0",synthetic:true,config:{...config},times,repeatsPerModel:repeats,...out};
}
