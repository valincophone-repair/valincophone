(function(root){'use strict';
function shuffle(items,random=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function session(questions,practice=false){return {questions,index:0,answers:[],practice};}
function answer(s,id){if(s.answers.length>s.index||s.index>=s.questions.length)return false;const q=s.questions[s.index];if(!q.options.some(o=>o.id===id))return false;s.answers.push({question:q.id,chosen:id,correct:id===q.correct});return true;}
function advance(s){if(s.answers.length!==s.index+1)return false;s.index++;return true;}
function score(s){return s.answers.filter(a=>a.correct).length;}
function failed(s){const ids=new Set(s.answers.filter(a=>!a.correct).map(a=>a.question));return s.questions.filter(q=>ids.has(q.id));}
const api={shuffle,session,answer,advance,score,failed};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.VP_ENGINE=api;
})(typeof window!=='undefined'?window:globalThis);
