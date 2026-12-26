const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),chunk=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+a.length);assert(i>=0&&j>i,[a,b]);return s.slice(i,j)};
const notices=chunk('function noticeKind144(','function toast(t,col){');
const api=vm.runInNewContext(notices+'\n({noticeKind144,notice144,hideNotice144})');
for(const [msg,col,kind] of [['+1200 ОЧКОВ','#ffb23d','score'],['КРУГ 2 · 00:45.12','#19e6ff','score'],['ПРИМЕРКА · GT','#d1f855','preview'],['НЕ ХВАТАЕТ ¥10 000','#ff5a6a','error'],['УСТАНОВЛЕНО · ¥5 000','#27e07a','success'],['ТРАФИК: ПЛОТНЫЙ','#19e6ff','info']])assert.equal(api.noticeKind144(msg,col),kind);
const els={},elem={style:{setProperty(k,v){this[k]=v}},dataset:{},querySelector(k){return els[k]||null},set innerHTML(v){for(const k of ['.noticeText144','.noticeTag144','svg'])els[k]={textContent:'',innerHTML:''}}};
api.notice144(elem,'<unsafe>','#27e07a');assert.equal(els['.noticeText144'].textContent,'<unsafe>');assert.equal(elem.dataset.kind144,'success');assert.equal(elem.style['--notice144-accent'],'var(--dk144-action)');assert.equal(elem.style.opacity,1);
api.hideNotice144(elem);assert.equal(elem.style.opacity,0);assert.equal(elem.dataset.visible144,'false');
assert(s.includes('role="status" aria-live="polite"')&&s.includes('aria-labelledby',s.indexOf('function vkOverlay')));
assert(s.includes('beginTutorial143()},true)')&&s.includes("tutorialMark143(save,'skipped',tutorialTest143);saveSave()"));
assert(s.includes('if(msgTimer<=0)hideNotice144'));
assert(s.includes("if(!consentOK())showConsent(tutorialOffer143);else tutorialOffer143()"));
console.log('Notification priorities, safe literal message rendering, show/hide, consent and tutorial actions: PASS');
// Optional DOM-only preview from the development source, exact style/HTML and actual UI functions;
// no production asset, renderer or saved user state is involved.
if(process.argv.includes('--preview')){
 const out=path.resolve(__dirname,'../out'),css=s.slice(s.indexOf('<style>'),s.indexOf('</style>')+8),markup=s.slice(s.indexOf('<canvas id="gl"'),s.indexOf('<script src="vendor/three.min.js">'));
 const overlay=chunk('function vkEl(','let memOK=false;')+chunk('function showConsent(done){','// --- VK Bridge ---');
 const teaching=chunk('function tutorialShouldOffer143(','function tutorialAdvance143(')+chunk('function tutorialCoach143(){','function tutorialTick143(');
 const code=`
 const $=id=>document.getElementById(id);
 const AGE='16+',LEGAL={terms:()=> 'Условия использования игры. Валюта и предметы существуют только внутри игры.',privacy:()=> 'На устройстве хранится игровой прогресс.'};
 let memOK=false,CONSENT_KEY='qa144_consent',tutorialOwner143='local',tutorialTest143=true,tutorial143=null,save={},TOUCH=true;
 const vkSet=()=>{},saveSave=()=>{},beginTutorial143=()=>{document.body.dataset.clicked='start';switchScene('coach')};
 `+notices+overlay+teaching+`
 const scene=new URLSearchParams(location.search).get('scene')||'welcome';
 const theme=new URLSearchParams(location.search).get('theme');
 if(theme!=='standard')document.body.classList.add('ui-cyber72');
 $('loading').remove();$('loadTrack76').remove();$('gl').style.background='url("loading77/tutorial.webp") 50% 50% / cover';
 function switchScene(type){
  $('dkov')?.remove();document.body.classList.remove('racing','tutorial143','touchscreen');$('menu').classList.add('hidden');$('gbar').classList.add('hidden');$('ginfo').classList.add('hidden');$('touch').classList.add('hidden');$('hud').classList.add('hidden');$('tutorialCoach143').hidden=true;
  if(type==='welcome'){tutorial143=null;tutorialOffer143()}
  else if(type==='consent'){showConsent(()=>tutorialOffer143())}
  else if(type==='repair'){
    $('bill37').innerHTML='<div><span>Передний бампер</span><b>¥950</b></div><div><span>Крылья</span><b>¥600</b></div><div><span>Система охлаждения</span><b>¥1 400</b></div>'; $('cash37').textContent='Баланс ¥32 750';
    $('payBody107').textContent='Кузов · ¥1 550';$('payEngine107').textContent='Двигатель · ¥1 400';$('pay37').textContent='Всё · ¥2 950';$('back37').textContent='На трассу без ремонта';$('repair37').showModal()
  } else if(type==='garage'){
    $('menu').classList.remove('hidden');$('gbar').classList.remove('hidden');$('ginfo').classList.remove('hidden');$('wallet').textContent='¥32 750';notice144($('gtoast'),'Примерка · GT · ещё раз для покупки за ¥3 500','#ffd23d')
  }else{
    document.body.classList.add('racing','touchscreen');$('touch').classList.remove('hidden');$('hud').classList.remove('hidden');
    if(type==='race'){notice144($('msg'),'+1 250 ОЧКОВ','#ffb23d');return}
    document.body.classList.add('tutorial143');tutorial143={step:type==='done'?5:type==='drift'?4:0};tutorialCoach143();if(tutorial143.step>=4)$('tutorialPoints143').textContent='Очки: 75 + 120 · занос';if(type==='drift')notice144($('msg'),'+125 ОЧКОВ','#ffb23d');
    $('tutorialLeave143').onclick=()=>{document.body.dataset.clicked='skip';switchScene('garage')};
  }
 }
 switchScene(scene);
 `;
 fs.writeFileSync(path.join(out,'qa144-frame.html'),'<!doctype html><html lang="ru"><head><meta charset="utf-8">'+css+'</head><body>'+markup+'<script>'+code+'</script></body></html>');
 const rows=[['welcome',844,390],['coach',844,390],['welcome',568,320],['drift',568,320],['repair',667,375],['race',667,375],['garage',667,375],['consent',667,375],['welcome',375,812],['done',667,375],['welcome',667,375,'standard']];
 fs.writeFileSync(path.join(out,'qa144.html'),'<!doctype html><meta charset="utf-8"><title>Drift King — V144 UI review</title><style>body{background:#24252c;color:#ddd;font:14px Arial;margin:12px;display:grid;grid-template-columns:repeat(2,minmax(568px,1fr));gap:16px}article{overflow:auto}iframe{display:block;border:0;margin:6px 0;max-width:none}</style>'+rows.map(([t,w,h,theme],i)=>'<article><b>'+t+' '+w+'×'+h+(theme?' '+theme:'')+'</b><iframe id="qa'+i+'" title="'+t+' '+w+'×'+h+'" width="'+w+'" height="'+h+'" src="qa144-frame.html?scene='+t+(theme?'&theme='+theme:'')+'"></iframe></article>').join(''));
 console.log('QA fixture created: /qa144.html, /qa144-frame.html');
}
