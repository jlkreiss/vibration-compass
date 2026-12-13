import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {makeExample} from './analyzer.mjs';
const core=readFileSync('analyzer.mjs','utf8').replace(/^export /gm,'');
const shell=readFileSync('shell.html','utf8');
if(shell.split('/* CORE */').length!==2)throw Error('Missing core marker');
writeFileSync('Boussole-analyseur-hors-ligne.html',shell.replace('/* CORE */',()=>core));
mkdirSync('exemples',{recursive:true});for(const s of ['clear','tie','separate','flat','continuing','clipped','C'])writeFileSync('exemples/'+s+'.csv',makeExample(s));
