(function(root){
'use strict';
function sorted(phones){return [...phones].sort((a,b)=>a.value-b.value);}
function results(order){const values=sorted(order).map(p=>p.value);return order.map((p,i)=>p.value===values[i]);}
function shuffled(phones,random=Math.random){const a=[...phones];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}if(a.length>1&&results(a).every(Boolean))a.push(a.shift());return a;}
function move(order,from,to){const a=[...order];if(from<0||to<0||from>=a.length||to>=a.length)return a;const [p]=a.splice(from,1);a.splice(to,0,p);return a;}
function nextGame(games,current,played){return games.find(g=>g.kind===current.kind&&!played.has(g.id))||games.find(g=>!played.has(g.id))||null;}
const api={sorted,results,shuffled,move,nextGame};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ValincoGameCore=api;
})(typeof window!=='undefined'?window:globalThis);
