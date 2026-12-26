// Original deterministic game texture authoring function (uses game math/canvas helpers).
function noroRoad87(){
 const c=mkCanvas(1024,2048),g=c.getContext('2d'),r=rng41(87029),im=g.createImageData(c.width,c.height),p=im.data;
 const f=field50(8701,19,33),a=field50(8702,81,143),b=field50(8703,5,8);
 for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){
  const u=x/c.width,v=y/c.height,k=(x+y*c.width)*4,edge=1-sstep(0,.14,Math.min(u,1-u)),rub=Math.exp(-(((u-.34)*7)**2))+Math.exp(-(((u-.67)*7)**2));
  const tone=87+f(u,v)*7+a(u,v)*4+b(u,v)*12+(r()-.5)*8+edge*6-rub*9;
  p[k]=tone+1;p[k+1]=tone+.5;p[k+2]=tone-1;p[k+3]=255;
 }
 g.putImageData(im,0,0);
 // broken faded white edge lines, no fresh race lane markings.
 for(const x of [25,999])for(let y=0;y<2048;y+=19){if(r()<.14)continue;g.fillStyle='rgba(204,199,177,'+(.34+r()*.32)+')';g.fillRect(x+r()*2,y,7+r()*2,14+r()*7)}
 function crack(x,y,dx,dy,n,wide){g.strokeStyle='rgba(39,41,37,.48)';g.lineWidth=wide;g.beginPath();g.moveTo(x,y);for(let j=0;j<n;j++){x+=dx*(.55+r())+(r()-.5)*30;y+=dy*(.5+r())+(r()-.5)*40;g.lineTo(x,y)}g.stroke();return [x,y]}
 for(let i=0;i<38;i++){const side=r()<.5?1:-1,x=side===1?r()*115:1024-r()*115,y=r()*2048,dir=side*(15+r()*19),p=crack(x,y,dir,12*(r()-.5),3+Math.floor(r()*6),0.85+r()*1.25);crack(p[0],p[1],side*8,(r()<.5?1:-1)*(8+r()*15),3+r()*3,1)}
 for(let i=0;i<2;i++){const y=210+i*930+r()*110;crack(r()*160,y,42,3,18,.85+r()*.65)}
 // old tar patch repairs, not deep collision potholes.
 for(let i=0;i<8;i++){const x=85+r()*850,y=r()*2048,w=28+r()*110,h=35+r()*150;g.fillStyle='rgba(48,49,44,.16)';g.beginPath();g.moveTo(x,y+3);g.lineTo(x+w*.79,y-4);g.lineTo(x+w,y+h*.24);g.lineTo(x+w*.89,y+h);g.lineTo(x-3,y+h*.84);g.closePath();g.fill();g.strokeStyle='rgba(34,34,32,.15)';g.lineWidth=.9;g.stroke()}
 return noroTex87(c,false)
}
