(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.VPDiscovery=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  function shuffle(items,random=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function memory(symbols,count,random=Math.random){
    if(!Number.isInteger(count)||count<1||count>symbols.length||new Set(symbols).size!==symbols.length)throw Error('Nombre de paires incorrect');
    const deck=shuffle(shuffle(symbols,random).slice(0,count).flatMap(symbol=>[symbol,symbol]),random);
    return {deck,selected:[],matched:[],turns:0,pending:false,done:false};
  }
  function flip(s,index){
    if(s.done||s.pending||!Number.isInteger(index)||index<0||index>=s.deck.length||s.selected.includes(index)||s.matched.includes(index))return false;
    s.selected.push(index);
    if(s.selected.length===2){s.turns++;const[a,b]=s.selected;if(s.deck[a]===s.deck[b]){s.matched.push(a,b);s.selected=[];s.done=s.matched.length===s.deck.length;}else s.pending=true;}
    return true;
  }
  function hide(s){if(!s.pending)return false;s.pending=false;s.selected=[];return true;}
  function quiz(questions){return {questions:questions.slice(),index:0,answers:[],locked:false,done:false};}
  function answer(s,id){if(s.done||s.locked)return false;const q=s.questions[s.index];if(!q.choices.some(c=>c.id===id))return false;s.answers.push({id:q.id,choice:id,correct:id===q.correct});s.locked=true;return true;}
  function next(s){if(!s.locked||s.done)return false;if(s.index+1===s.questions.length){s.done=true;return true;}s.index++;s.locked=false;return true;}
  function score(s){return s.answers.filter(a=>a.correct).length;}
  function errors(s){return s.questions.filter(q=>s.answers.some(a=>a.id===q.id&&!a.correct));}
  return {shuffle,memory,flip,hide,quiz,answer,next,score,errors};
});
