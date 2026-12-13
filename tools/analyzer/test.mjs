import assert from 'node:assert/strict';
import {analyze,parseCSV,makeExample} from './analyzer.mjs';
let n=0; const t=(name,fn)=>{fn();console.log('PASS '+name);n++;};
const cfg={sync:true,uncertaintyMs:.35,clip:1};
t('Earlier A even though C has largest amplitude',()=>{const r=analyze(makeExample(),cfg);assert.equal(r.first,'A');assert.ok(r.channels[2].peak>r.channels[0].peak);});
t('Earlier C on reversed fixture',()=>assert.equal(analyze(makeExample('C'),cfg).first,'C'));
for(const [x,read] of [['tie','cannot be separated'],['separate','coincidence'],['flat','no sustained'],['continuing','event'],['clipped','clipping']])
t(x+' yields abstention',()=>{const r=analyze(makeExample(x),cfg);assert.equal(r.first,null);assert.ok(r.reasons.some(z=>z.includes(read)),JSON.stringify(r));});
t('Unknown synchronization yields abstention',()=>assert.equal(analyze(makeExample(),{...cfg,sync:false}).first,null));
t('Unknown clipping setting yields abstention',()=>assert.equal(analyze(makeExample(),{...cfg,clip:null}).first,null));
t('Invalid header rejected',()=>assert.throws(()=>parseCSV(makeExample().replace('time_s','time_ms')),/Expected columns/));
t('Missing sample rejected',()=>{const s=makeExample().split('\n');s.splice(110,1);assert.throws(()=>parseCSV(s.join('\n')),/uniform/);});
t('Empty sample rejected',()=>{const s=makeExample().split('\n');s[85]=s[85].split(',').slice(0,3).join(',')+',';assert.throws(()=>parseCSV(s.join('\n')),/Invalid numeric/);});
t('Semicolon separators accepted',()=>assert.equal(analyze(makeExample().replaceAll(',',';'),cfg).first,'A'));
t('Measured timing uncertainty overrides lead',()=>assert.equal(analyze(makeExample(),{...cfg,uncertaintyMs:5}).first,null));
console.log(n+' tests passed; all signals synthetic.');
