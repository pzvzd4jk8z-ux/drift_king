const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),chunk=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+a.length));
const nodes=new Map(),$=id=>{if(!nodes.has(id))nodes.set(id,{style:{},textContent:'',classList:{add(){},remove(){}},setAttribute(){},resetKeys(){}});return nodes.get(id)};
const ctx=vm.createContext({$,performance:{now:()=>100},keys:{},console,requestAnimationFrame:()=>{},TRACKS:{}});
const a=vm.runInContext(chunk('let loading76Busy=false;','async function stage76(')+'\n({beginLoading76,progress77})',ctx);
assert(a.beginLoading76('garage'));
for(const [request,expected] of [[6,6],[12,12],[80,80],[50,80],[93,93],[100,100]]){
 a.progress77('stage',request);assert.equal($('loadPct77').textContent,expected+'%');assert.equal($('loadTrackBar76').style.width,expected+'%')
}
assert(!/transition/.test(s.match(/#loadTrackBar76\{[^}]+\}/)[0]));
assert(!s.includes('class="runner76"'),'no misleading independent fill animation');
assert(s.includes('id="loadTrackBar76"'));console.log('Real loading progress: percentage and painted fill use the same value, no transition delay, no backwards movement PASS');
