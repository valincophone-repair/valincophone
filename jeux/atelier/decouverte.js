(function(){
  'use strict';
  const C=window.VPDiscovery,D=window.VPDiscoveryData,root=document.getElementById('game-content');
  let game='',state=null,config=null,original=null,practice=false;
  const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const button=(label,action,extra='',primary=false)=>`<button type="button" class="button${primary?' primary':''}" data-action="${action}" ${extra}>${label}</button>`;
  function focus(selector){const el=root.querySelector(selector);if(el){el.setAttribute('tabindex','-1');el.focus({preventScroll:true});el.scrollIntoView({block:'nearest',behavior:'instant'});}}
  function heading(title,subtitle){return `<span class="eyebrow">LES DÉFIS DE L’ATELIER</span><h1>${title}</h1><p class="lead">${subtitle}</p>`;}
  const titles={paires:'Retrouvez les paires',composants:'À l’intérieur du téléphone',modele:'Retrouvez le modèle du téléphone'};
  function route(){
    game=location.hash.slice(1);state=null;config=null;original=null;practice=false;
    if(!titles[game]){
      root.innerHTML=heading('À vous de jouer.','Choisissez l’un de ces trois défis, à votre rythme.')+`<div class="game-menu"><a class="game-choice" href="#paires"><span class="tag">Mémoire</span><small>6 ou 10 paires</small><span class="launch">Retrouver les paires</span></a><a class="game-choice" href="#composants"><span class="tag">Observation</span><small>10 pièces · 2 manches</small><span class="launch">Explorer le téléphone</span></a><a class="game-choice" href="#modele"><span class="tag">Pratique</span><small>iPhone ou Android</small><span class="launch">Retrouver son modèle</span></a></div>`;
      return;
    }
    intro();
  }
  function intro(){
    state=null;original=null;practice=false;
    let copy='',options='';
    if(game==='paires'){
      copy='Retournez deux cartes et retrouvez les images identiques. Téléphones, consoles et accessoires se cachent dans le jeu.';
      options=[6,10].map(n=>`<button class="start-option" type="button" data-action="start-memory" data-value="${n}"><strong>${n} paires</strong><span>${n===6?'Pour commencer · 12 cartes':'Un peu plus de défi · 20 cartes'}</span></button>`).join('');
    }else if(game==='composants'){
      copy='Observez un téléphone dessiné et touchez la zone numérotée qui correspond à la pièce demandée. Un indice est disponible si vous hésitez.';
      options=`<button class="start-option" type="button" data-action="start-parts" data-value="0"><strong>Manche 1 · 5 pièces</strong><span>Du côté de la batterie et de l’appareil photo</span></button><button class="start-option" type="button" data-action="start-parts" data-value="1"><strong>Manche 2 · 5 pièces</strong><span>Du côté de l’écran et des petits composants</span></button>`;
    }else{
      copy='Apprenez à trouver le modèle exact, en cinq étapes. Touchez les bonnes rubriques dans des écrans d’entraînement, puis repérez les informations utiles à l’atelier.';
      options=`<button class="start-option" type="button" data-action="start-model" data-value="iphone"><strong>Parcours iPhone</strong><span>Réglages, informations et nom du modèle</span></button><button class="start-option" type="button" data-action="start-model" data-value="android"><strong>Parcours Android</strong><span>Exemple Samsung · Nom et référence du modèle</span></button>`;
    }
    root.innerHTML=heading(titles[game],copy)+`<div class="start-options">${options}</div><p class="footnote">Sans chronomètre · Au doigt, à la souris ou au clavier</p>`+(game==='modele'?`<p class="footnote">Ce jeu utilise des exemples. Il ne consulte pas votre téléphone. Les menus peuvent varier selon la marque et la version du système.</p><a class="button" href="/trouver-modele-telephone.html">Consulter le guide pour mon téléphone</a>`:'');
    focus('h1');
  }
  function icon(symbol){return `<svg viewBox="0 0 80 80" aria-hidden="true">${symbol.art}</svg>`;}
  function startMemory(n){config={n};state=C.memory(D.symbols.map(s=>s.id),n);renderMemory();focus('h1');}
  function memoryLabel(i){const symbol=D.symbols.find(s=>s.id===state.deck[i]);const open=state.selected.includes(i)||state.matched.includes(i);return `Carte ${i+1}, ${open?symbol.label:'face cachée'}${state.matched.includes(i)?', paire trouvée':''}`;}
  function renderMemory(active){
    const found=state.matched.length/2;
    const message=state.done?`Bravo, les ${config.n} paires sont retrouvées en ${state.turns} tentatives !`:state.pending?'Ces deux cartes sont différentes. Observez-les, puis retournez-les pour continuer.':state.selected.length?'Choisissez une deuxième carte.':found?'Paire trouvée ! Continuez à votre rythme.':'Choisissez une première carte.';
    const grid=state.deck.map((id,i)=>{
      const symbol=D.symbols.find(s=>s.id===id),matched=state.matched.includes(i),revealed=matched||state.selected.includes(i),disabled=matched||state.selected.includes(i)||state.pending||state.done;
      return `<button type="button" class="memory-card${revealed?' revealed':''}${matched?' matched':''}${state.pending&&!revealed?' pending':''}" data-action="flip" data-index="${i}" aria-label="${e(memoryLabel(i))}" aria-pressed="${revealed}"${disabled?' disabled':''}><span class="card-number" aria-hidden="true">${i+1}</span>${revealed?icon(symbol)+`<span class="symbol-name" aria-hidden="true">${symbol.label}</span>`:'<span class="back-mark" aria-hidden="true">?</span>'}${matched?'<span class="match-mark" aria-hidden="true">✓</span>':''}</button>`;
    }).join('');
    root.innerHTML=heading(titles.paires,'Deux cartes à la fois, sans se presser.')+`<div class="stage-header"><strong>${found} / ${config.n} paires</strong><span>${state.turns} tentative${state.turns>1?'s':''}</span></div><div class="memory-grid" aria-label="Cartes à retourner">${grid}</div><p class="game-message" id="memory-message" role="status" aria-live="polite" aria-atomic="true">${message}</p>`+(state.pending?button('Retourner ces deux cartes','hide','',true):'')+(state.done?`<section class="result-panel" aria-labelledby="memory-win"><div class="result-emblem" aria-hidden="true">✓</div><h2 id="memory-win">Toutes les paires sont réunies !</h2><p>Votre mémoire a bien travaillé. Une autre partie ?</p></section>`:'')+`<div class="actions">${button('Nouvelle partie','new-memory')}${button('Changer de niveau','intro')}<a class="button" href="/jeux.html">Tous les jeux</a></div>`;
    if(state.done)focus('#memory-win');
    else if(state.pending)focus('[data-action="hide"]');
    else if(Number.isInteger(active)){
      const next=root.querySelector(`[data-index="${active}"]:not(:disabled)`)||root.querySelector('[data-action="flip"]:not(:disabled)');if(next)next.focus({preventScroll:true});
    }
  }
  const parts=[
    [{id:'battery',n:1,x:180,y:250,desc:'grand bloc au centre'},{id:'camera',n:2,x:126,y:90,desc:'module à objectifs ronds, en haut à gauche'},{id:'speaker',n:3,x:270,y:345,desc:'bloc à grille, en bas à droite'},{id:'port',n:4,x:180,y:420,desc:'ouverture au bord inférieur'},{id:'vibration',n:5,x:80,y:348,desc:'bloc avec traits de mouvement, en bas à gauche'}],
    [{id:'screen',n:1,x:255,y:258,desc:'grande surface sur la face avant'},{id:'front',n:2,x:315,y:110,desc:'petit objectif rond sur la face avant'},{id:'earpiece',n:3,x:190,y:110,desc:'fente en haut de la face avant'},{id:'board',n:4,x:78,y:325,desc:'pièce à circuits, présentée à gauche'},{id:'sim',n:5,x:78,y:445,desc:'support avec découpe, présenté à gauche'}]
  ];
  function diagramArt(round){
    if(round===0)return `<rect x="65" y="15" width="230" height="470" rx="33" fill="#284965"/><rect x="75" y="27" width="210" height="444" rx="25" fill="#cadbea"/><rect x="90" y="162" width="180" height="192" rx="12" fill="#8eb8de" stroke="#477eaf" stroke-width="3"/><rect x="160" y="153" width="40" height="9" rx="2" fill="#477eaf"/><path d="m187 203-24 47h20l-10 38 28-50h-21Z" fill="#dcefff"/><rect x="81" y="43" width="92" height="98" rx="18" fill="#678cae"/><circle cx="109" cy="69" r="18" fill="#193e61" stroke="#a3c8e8" stroke-width="5"/><circle cx="144" cy="113" r="18" fill="#193e61" stroke="#a3c8e8" stroke-width="5"/><circle cx="225" cy="90" r="8" fill="#f2d89d"/><rect x="211" y="367" width="63" height="57" rx="9" fill="#50799d"/><path d="M218 376h48m-48 8h48m-48 8h48m-48 8h48m-48 8h48" stroke="#c6dcec" stroke-width="3"/><rect x="86" y="377" width="89" height="38" rx="8" fill="#7395b4" stroke="#456c92" stroke-width="3"/><path d="m82 376-7 7 7 9-7 8 7 9m96-33 7 7-7 9 7 8-7 9" fill="none" stroke="#376fa1" stroke-width="2"/><rect x="145" y="440" width="70" height="27" rx="12" fill="#254b6d" stroke="#86abc9" stroke-width="4"/><path d="m270 345-25 34m-65 41v20m-100-92 35 32" fill="none" stroke="#155fa8" stroke-width="2" stroke-dasharray="3 3"/>`;
    return `<rect x="165" y="15" width="180" height="470" rx="31" fill="#284965"/><rect x="175" y="85" width="160" height="374" rx="12" fill="#a8d1f4"/><path d="m176 365 159-150v115l-134 129h-25Z" fill="#8ebee6"/><path d="M189 102h55M189 117h89" stroke="#e9f5ff" stroke-width="5"/><rect x="196" y="46" width="58" height="14" rx="7" fill="#9cbed9"/><circle cx="303" cy="50" r="12" fill="#173d60" stroke="#9cbed9" stroke-width="4"/><rect x="18" y="163" width="119" height="142" rx="10" fill="#5488b6" stroke="#285e8c" stroke-width="3"/><g fill="#173f65"><rect x="37" y="181" width="39" height="36" rx="3"/><rect x="90" y="240" width="30" height="47" rx="3"/><rect x="35" y="257" width="26" height="25" rx="3"/></g><path d="M79 180v40h40M29 240h52v53M95 179h25v42M31 227h30" fill="none" stroke="#b4d7f0" stroke-width="3"/><rect x="27" y="354" width="104" height="57" rx="7" fill="#91b0c9" stroke="#395f82" stroke-width="3"/><path d="M44 363h49l16 16v22H44Z" fill="#dce8f3" stroke="#577b9b" stroke-width="3"/><path d="M132 354v57" stroke="#395f82" stroke-width="6"/><path d="m315 110-12-45m-113 45 35-49m-147 264v-20m0 140v-34" fill="none" stroke="#155fa8" stroke-width="2" stroke-dasharray="3 3"/>`;
  }
  function diagram(){const q=state.questions[state.index],a=state.answers[state.index];return `<div class="component-board"><svg viewBox="0 0 360 500" aria-hidden="true">${diagramArt(config.round)}</svg>${parts[config.round].map(p=>`<button type="button" class="part-target${state.locked&&p.id===q.correct?' correct':''}${state.locked&&a.choice===p.id&&!a.correct?' wrong':''}" style="left:${p.x/360*100}%;top:${p.y/500*100}%" data-action="answer" data-value="${p.id}" aria-label="Zone ${p.n} : ${p.desc}${state.locked&&p.id===q.correct?', bonne réponse':''}"${state.locked?' disabled':''}>${state.locked&&p.id===q.correct?'✓':p.n}</button>`).join('')}</div>`;}
  function startParts(round){
    config={type:'parts',round,label:`Manche ${round+1} · 5 pièces`};
    const qs=C.shuffle(D.components.slice(round*5,round*5+5)).map(p=>({...p,correct:p.id,choices:parts[round].map(item=>({id:item.id,label:`Zone ${item.n}`})),source:'parts'}));
    begin(qs);
  }
  function startModel(path){config={type:'model',path,label:path==='iphone'?'Parcours iPhone':'Parcours Android · Exemple Samsung'};begin(D.models[path]);}
  function begin(qs){state=C.quiz(qs);original=null;practice=false;renderQuiz();focus('h1');}
  function feedback(){
    if(!state.locked)return '';
    const q=state.questions[state.index],a=state.answers[state.index];
    const correct=config.type==='parts'?`C’est ${q.name}, dans la zone ${parts[config.round].find(p=>p.id===q.correct).n}.`:`La bonne réponse : ${q.choices.find(c=>c.id===q.correct).label}.`;
    return `<div class="feedback-box" id="answer-feedback" role="status" aria-live="polite" aria-atomic="true"><strong>${a.correct?'Bien vu !':'À retenir'} ${e(correct)}</strong><p>${e(q.explanation)}</p>${q.source?`<a href="${e(D.sources[q.source])}" target="_blank" rel="noopener">Consulter la source ${q.source==='samsung'?'Samsung':'Apple'} ↗</a>`:''}</div>`;
  }
  function renderQuiz(){
    const q=state.questions[state.index],a=state.answers[state.index];
    root.innerHTML=heading(titles[game],config.type==='parts'?'Touchez la zone qui correspond à la pièce demandée.':'Touchez la bonne réponse dans l’écran d’entraînement.')+`<div class="stage-header"><strong>${practice?'Entraînement sur les erreurs':config.label}</strong><span>Question ${state.index+1} / ${state.questions.length}</span></div><progress class="game-progress" value="${state.answers.length}" max="${state.questions.length}" aria-label="Questions terminées"></progress><h2 id="current-question">${e(q.question)}</h2>`+(q.context?`<p>${e(q.context)}</p>`:'');
    if(config.type==='parts'){
      root.insertAdjacentHTML('beforeend',`<div class="component-layout"><div>${diagram()}<p class="diagram-caption">Schéma pédagogique simplifié${config.round===1?' : face avant et deux pièces présentées à côté':''}. La forme et la position des pièces varient selon le modèle.</p></div><div class="component-side"><details class="hint"><summary>Un petit indice</summary><p>${e(q.hint)}</p></details>${feedback()}${state.locked?`<div class="actions">${button(state.index+1===state.questions.length?'Voir mon résultat':'Question suivante','next','',true)}</div>`:''}</div></div>`);
    }else{
      root.insertAdjacentHTML('beforeend',`<div class="mock-phone"><div class="screen-title">${e(q.screen)}</div><div class="quiz-choices">${q.choices.map(c=>`<button type="button" class="quiz-choice${state.locked&&c.id===q.correct?' correct':''}${state.locked&&a.choice===c.id&&!a.correct?' wrong':''}" data-action="answer" data-value="${c.id}"${state.locked?' disabled':''}><span><strong>${e(c.label)}</strong>${c.detail?`<small>${e(c.detail)}</small>`:''}</span>${state.locked&&c.id===q.correct?'<span class="choice-result">✓ Correct</span>':state.locked&&a.choice===c.id?'<span class="choice-result">À revoir</span>':'<span aria-hidden="true">›</span>'}</button>`).join('')}</div></div><p class="simulation-note">Écran d’entraînement · Exemple fictif${config.path==='android'?' Samsung':''}</p>${feedback()}${state.locked?`<div class="actions">${button(state.index+1===state.questions.length?'Voir mon résultat':'Étape suivante','next','',true)}</div>`:''}`);
    }
    root.insertAdjacentHTML('beforeend',`<div class="actions">${button(config.type==='parts'?'Changer de manche':'Changer de parcours','intro')}<a class="button" href="/jeux.html">Tous les jeux</a></div>`);
  }
  function finish(){
    if(!practice)original=state;
    const score=C.score(original),total=original.questions.length,miss=C.errors(state),perfect=score===total;
    const title=practice?(miss.length?'L’entraînement continue':'Toutes les corrections sont comprises !'):(perfect?'Bravo, un sans-faute !':'Défi terminé, bravo !');
    const copy=practice?'Votre score de la première manche est conservé.':perfect?'Vous avez trouvé toutes les bonnes réponses.':'Chaque réponse est une occasion d’apprendre. Vous pouvez revoir les explications et rejouer les erreurs.';
    const recap=original.questions.map((q,i)=>`<li><strong>${original.answers[i].correct?'✓':'À revoir ·'} ${e(q.question)}</strong><p>${e(q.explanation)}</p></li>`).join('');
    root.innerHTML=heading(titles[game],config.label)+`<section class="result-panel"><div class="result-emblem" aria-hidden="true">✓</div><h2 id="quiz-win">${title}</h2><p class="result-score">${score} / ${total}</p><p>${copy}</p><div class="actions">${miss.length?button('Rejouer les erreurs','practice','',true):''}${button(config.type==='parts'?'Jouer l’autre manche':'Essayer l’autre parcours','other','',!miss.length)}${button('Recommencer','restart')}</div></section>`+(game==='modele'?`<section class="feedback-box"><strong>À vous de retrouver votre propre modèle !</strong><p>${config.path==='iphone'?'Ouvrez Réglages → Général → Informations. Relevez le nom complet et, si nécessaire, le numéro du modèle.':'Ouvrez Paramètres → À propos du téléphone, puis relevez le nom du produit et la référence du modèle. Les intitulés varient selon la marque.'}</p><a class="button primary" href="/trouver-modele-telephone.html">Trouver le modèle de mon téléphone</a></section>`:'')+`<details><summary>Revoir les réponses et leurs explications</summary><ol class="recap">${recap}</ol></details>${game==='modele'?`<details><summary>Les guides des constructeurs</summary><ul class="sources-list"><li><a href="${D.sources.apple}" target="_blank" rel="noopener">Apple · Trouver le numéro de modèle</a></li><li><a href="${D.sources.samsung}" target="_blank" rel="noopener">Samsung · Trouver le modèle</a></li><li><a href="${D.sources.google}" target="_blank" rel="noopener">Google Pixel · Trouver le modèle</a></li></ul></details>`:''}<div class="actions"><a class="button" href="/jeux/atelier/">Les cinq défis de l’atelier</a><a class="button" href="/jeux.html">Tous les jeux</a></div>`;
    focus('#quiz-win');
  }
  root.addEventListener('click',event=>{
    const el=event.target.closest('button[data-action]');if(!el||el.disabled)return;
    const action=el.dataset.action;
    if(action==='intro')intro();
    else if(action==='start-memory')startMemory(Number(el.dataset.value));
    else if(action==='new-memory')startMemory(config.n);
    else if(action==='flip'){const i=Number(el.dataset.index);if(C.flip(state,i))renderMemory(i);}
    else if(action==='hide'){C.hide(state);renderMemory(0);}
    else if(action==='start-parts')startParts(Number(el.dataset.value));
    else if(action==='start-model')startModel(el.dataset.value);
    else if(action==='answer'){if(C.answer(state,el.dataset.value)){renderQuiz();focus('#answer-feedback');}}
    else if(action==='next'){if(C.next(state)){if(state.done)finish();else{renderQuiz();focus('#current-question');}}}
    else if(action==='practice'){const qs=C.errors(state);if(qs.length){state=C.quiz(qs);practice=true;renderQuiz();focus('#current-question');}}
    else if(action==='other'){if(config.type==='parts')startParts(config.round===0?1:0);else startModel(config.path==='iphone'?'android':'iphone');}
    else if(action==='restart'){if(config.type==='parts')startParts(config.round);else startModel(config.path);}
  });
  window.addEventListener('hashchange',route);
  route();
})();
