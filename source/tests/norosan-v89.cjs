const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const s=fs.readFileSync(path.resolve(__dirname,'../dist/index.html'),'utf8'),pure=s.slice(s.indexOf('/*PURE-START*/'),s.indexOf('/*PURE-END*/'));
const {Track,TRACKS,noroPrepare88,noroPlane88,noroGrade89,noroSurface88}=vm.runInNewContext(pure+'\n({Track,TRACKS,noroPrepare88,noroPlane88,noroGrade89,noroSurface88})',{console});
const t=new Track(TRACKS.arena),rr=noroPrepare88(t);let n=0,cross=0,raw=0,main=0,maxGrade=0,range=Math.max(...t.Y)-Math.min(...t.Y);
for(const R of rr)for(let i=0;i<R.N;i++){
 const h=d=>noroPlane88(t,R.X[i]+d*R.LX[i],R.Z[i]+d*R.LZ[i]),g=d=>noroGrade89(t,R.X[i]+d*R.LX[i],R.Z[i]+d*R.LZ[i]);
 const a=Math.abs(h(4)-h(-4))/8;cross+=a;raw+=Math.abs(g(4)-g(-4))/8;n++;
 if(R===t&&(i<65||i>640))main=Math.max(main,a);
 const j=(i+1)%R.N;maxGrade=Math.max(maxGrade,Math.abs(noroPlane88(t,R.X[j],R.Z[j])-noroPlane88(t,R.X[i],R.Z[i]))/R.ds);
}
assert(range>29&&range<31);assert(main<.005);assert(cross/raw<.14);assert(maxGrade<.17);
assert(t.noroBreaks88.length>=4&&t.noroHoles88.length>=45);
console.log({samples:n,range,mainCrossfall:main,meanCrossfall:cross/n,baseline:raw/n,maxGrade});
assert(s.includes("Bent Armco, bolted at one end")&&s.includes('Rooted ivy and native roadside broadleaf plants')&&s.includes("Period hipped corrugated roof")&&s.includes("Partly missing steel spectator canopy"));
