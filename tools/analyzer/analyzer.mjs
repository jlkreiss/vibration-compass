const median = a => { const s = Array.from(a).sort((a,b)=>a-b); const i=Math.floor(s.length/2); return s.length%2?s[i]:(s[i-1]+s[i])/2; };
export function parseCSV(raw) {
 if (typeof raw!=='string'||raw.length>8_000_000) throw Error('Use a CSV under 8 MB.');
 const ls=raw.replace(/^\uFEFF/,'').trim().split(/\r?\n/).filter(s=>s.trim());
 const dl=ls[0]?.includes(';')?';':',';
 if(ls.shift()?.split(dl).map(x=>x.trim().toLowerCase()).join(',')!=='time_s,a,b,c') throw Error('Expected columns time_s,A,B,C.');
 if(ls.length<100 || ls.length>150000) throw Error('Expected 100 to 150,000 samples.');
 const data=ls.map((s,i)=>{const a=s.split(dl).map(x=>x.trim());const v=a.map(Number);if(a.length!==4||a.some(x=>!x)||v.some(x=>!Number.isFinite(x)||Math.abs(x)>1e8))throw Error('Invalid numeric data on line '+(i+2));return v;});
 const t=data.map(x=>x[0]);const steps=t.slice(1).map((x,i)=>x-t[i]);
 const dt=median(steps);
 if(!(dt>0)||steps.some(x=>x<=0||Math.abs(x-dt)>dt*0.05)) throw Error('Timestamps must be increasing and uniform within 5%; no dropped rows.');
 if(dt<0.000002||dt>0.005) throw Error('Sampling rates from 200 to 500,000 samples/s are supported.');
 return {t,dt,vs:[1,2,3].map(i=>data.map(x=>x[i]))};
}
export function analyze(raw, cfg={}) {
 const {t,dt,vs}=parseCSV(raw),{quietMs=10,windowMs=8,uncertaintyMs=null,sync=false,clip=null}=cfg;
 if(!Number.isFinite(quietMs)||quietMs<=0||!Number.isFinite(windowMs)||windowMs<=0||
 (uncertaintyMs!==null&&(!Number.isFinite(uncertaintyMs)||uncertaintyMs<=0))||
 (clip!==null&&(!Number.isFinite(clip)||clip<=0))) throw Error('Timing and scale settings must be positive.');
 const k=Math.round(quietMs/1000/dt); if(k<12||k>t.length-20) throw Error('Quiet interval must contain at least 12 samples, leaving at least 20 for the event.');
 const result={version:'0.1.0', samples:t.length,rateHz:1/dt,config:{quietMs,windowMs,uncertaintyMs,sync,clip},channels:[],status:'indeterminate',first:null,reasons:[],notes:['Timing consistency cannot prove a common physical source. No source location is estimated.']};
 if(!sync||uncertaintyMs===null)result.reasons.push('Common-clock setup and measured timing uncertainty are not both declared.');
 if(clip===null)result.reasons.push('Clipping level not supplied; cannot rule out clipping.');
 for(const [i,v] of vs.entries()) {
  const b=v.slice(0,k), center=median(b), amp=v.map(x=>Math.abs(x-center)), q=amp.slice(0,k);
  const noise=1.4826*median(q);const qp=q.reduce((m,x)=>Math.max(m,x),0);const peak=amp.slice(k).reduce((m,x)=>Math.max(m,x),0);
  const threshold=Math.max(6*noise, 1.15*qp, 0.06*peak, Number.EPSILON*32);
  let on=-1;
  for(let n=k;n+2<amp.length;n++){if(amp[n]>=threshold&&amp[n+1]>=threshold&&amp[n+2]>=threshold){on=n;break;}}
  const code='ABC'[i], saturated=clip!==null&&v.some(x=>Math.abs(x)>=clip*0.999);
  const good=on>=k+3&&peak>Math.max(qp*3,noise*9,Number.EPSILON*32)&&!saturated;
  if(!good)result.reasons.push(code+': '+(saturated?'clipping or full-scale sample':on===-1?'no sustained event':on<k+3?'event too close to the quiet-window boundary':'event not sufficiently above the quiet baseline')+'.');
  result.channels.push({channel:code,onsetMs:on<0?null:(t[on]-t[0])*1000,peak,baselinePeak:qp,threshold,clipped:saturated,usable:good});
 }
 if(result.channels.every(c=>c.usable)){
   const ord=result.channels.slice().sort((a,b)=>a.onsetMs-b.onsetMs);
   const spread=ord[2].onsetMs-ord[0].onsetMs, lead=ord[1].onsetMs-ord[0].onsetMs;
   const minimum=Math.max(dt*4000,uncertaintyMs??0);
   result.spreadMs=spread;result.leadMs=lead;result.minLeadMs=minimum;
   if(spread>windowMs)result.reasons.push('Arrivals exceed the coincidence window; one common event is not supported.');
   if(lead<=minimum)result.reasons.push('The first two arrivals cannot be separated at the stated timing resolution.');
   if(!result.reasons.length){result.status='arrival_order_only';result.first=ord[0].channel;}
 }
 return result;
}
export function makeExample(which='clear') {
 const fs=8000, dt=1/fs, n=480;
 const onset=({clear:[140,174,197],tie:[140,141,177],separate:[140,210,270],flat:[140,174,-1],continuing:[0,0,0],clipped:[140,174,197],C:[197,174,140]})[which]??[140,174,197];
 const amp=which==='clipped'?[.40,.53,1.3]:[.25,.44,.78];
 const lines=['time_s,A,B,C'];
 for(let i=0;i<n;i++){const vals=onset.map((j,c)=>{const z=i-j;const noise=.001*Math.sin((i+2)*(c+1)*1.13);
  const signal=j<0||z<0?0:which==='continuing'?amp[c]*Math.sin(i*.32+c):amp[c]*Math.exp(-z/45)*Math.cos(.28*z);
  return Math.max(-1,Math.min(1,signal+noise)).toFixed(7);
 });lines.push([(i*dt).toFixed(7),...vals].join(','));}
 return lines.join('\n')+'\n';
}
