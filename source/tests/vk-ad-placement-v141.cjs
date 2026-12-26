const assert=require('assert'),fs=require('fs'),vm=require('vm'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8');
const code=src.slice(src.indexOf('function mountVkAd141(){'),src.indexOf('function afterBoot(){'))+'\nmountVkAd141';
function fixture(vk,bridge,preview=false){
 const nodes={},classes=new Set(),clicked={n:0},queued={n:0};
 const el=tag=>({tag,id:'',children:[],textContent:'',style:{},setAttribute(k,v){this[k]=v},append(...xs){for(const x of xs)this.appendChild(x)},appendChild(x){if(x.parent){x.parent.children=x.parent.children.filter(y=>y!==x)}x.parent=this;this.children.push(x);if(x.id)nodes[x.id]=x},prepend(x){this.appendChild(x);this.children.unshift(this.children.pop())},querySelector(){return this.amount??=el('strong')}});
 const body=el('body');body.classList={add:c=>classes.add(c)};for(const id of ['tabs','wallet','pane-opt']){const x=el('div');x.id=id;body.appendChild(x)}nodes.wallet.textContent='¥22 296';
 const ctx=vm.createContext({document:{body,createElement:el},$:id=>nodes[id]||null,VK:{on:vk,br:bridge?{}:null},QS:{get:()=>preview?'1':null},VKCFG:{adBonus:5000},fmtY:n=>'¥'+n,vkCloud140:{text:'Облако подключено',color:'#abcdef'},vkQueue(){queued.n++},vkRewarded(){clicked.n++}});
 const mount=vm.runInContext(code,ctx);mount();return {nodes,body,classes,mount,clicked,queued}
}
const normal=fixture(false,true);assert(!normal.nodes.adBtn&&normal.nodes.wallet.parent===normal.body);
const unavailable=fixture(true,false);assert(!unavailable.nodes.adBtn);const preview=fixture(true,false,true);assert(preview.nodes.adBtn.disabled);
const f=fixture(true,true),dock=f.nodes.vkWallet141,ad=f.nodes.adBtn;
assert(dock.parent===f.nodes.tabs&&f.nodes.wallet.parent===dock&&ad.parent===dock);
assert.equal(f.nodes.wallet.textContent,'¥22 296');assert.equal(ad.amount.textContent,'+¥5000');assert.equal(ad.type,'button');
assert(ad['aria-label'].includes('Смотреть рекламу'));assert.equal(f.nodes.vkSync140.parent,f.nodes['pane-opt']);assert(f.classes.has('vk-ad141'));
ad.onclick();assert.equal(f.clicked.n,1);f.mount();assert.equal(f.queued.n,1);assert.equal(dock.children.length,2);
assert(src.includes('body.racing #vkWallet141,#vkWallet141 #wallet.hidden + #adBtn{display:none!important}'));
assert(src.includes("querySelectorAll('#tabs button[data-t]')"));
console.log('VK only; wallet and reward dock; settings status; click; no duplicated button; race hidden selector: PASS');
