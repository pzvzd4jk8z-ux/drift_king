// V179: unify the duplicate Z33 showroom entries. Only the player catalogue changes;
// both exact GLBs continue to race as independent NPCs. Existing purchases and money survive.
function migrateNeo179(book){
 if(!book||book.neoGarage179)return;
 const r='neo_red',b='neo_blue',cars=book.cars||(book.cars={}),redOwn=!!cars[r],blueOwn=!!cars[b],redActive=book.car===r;
 const clone=v=>JSON.parse(JSON.stringify(v));
 const takeRed=redOwn&&(!blueOwn||redActive)||redActive&&!blueOwn;
 if(redOwn){cars[b]=cars[b]||cars[r];book.neo177=true}
 if(redActive)book.car=b;
 // Keep the inaccessible legacy build as a backup; the currently active owned
 // version takes precedence if a player bought both before the consolidation.
 if(takeRed){
  const archive={};
  for(const key of ['garageBuild86','engineBuild86','damage37']){
   const set=book[key];if(set&&Object.prototype.hasOwnProperty.call(set,b))archive[key]=clone(set[b]);
   if(set&&Object.prototype.hasOwnProperty.call(set,r))set[b]=clone(set[r]);
   else if(set&&blueOwn&&redOwn)delete set[b];
  }
  if(redActive&&book.cust&&typeof book.cust==='object'){
   const set=book.garageBuild86||(book.garageBuild86={});
   if(!set[b])set[b]=clone(book.cust)
  }
  if(Object.keys(archive).length)book.neoBlueBackup179=archive;
 }
 // Engine-specific purchased configurations from the other Z33 remain available
 // when the returned spare motor is installed on the one remaining car.
 if(redOwn&&blueOwn&&book.engineBuild86){
  const dst=book.engineBuild86[b]||(book.engineBuild86[b]={}),other=takeRed?book.neoBlueBackup179?.engineBuild86:book.engineBuild86[r];
  if(other)for(const [k,v] of Object.entries(other))if(!Object.prototype.hasOwnProperty.call(dst,k))dst[k]=clone(v);
 }
 const inv=book.motors28;
 if(inv){
  const installed=inv.installed||(inv.installed={}),stock=inv.stock||(inv.stock={});
  const redMotor=installed[r]||'vq35',blueMotor=installed[b]||'vq35';
  if(redOwn&&blueOwn){const unused=takeRed?blueMotor:redMotor;stock[unused]=(Number(stock[unused])||0)+1}
  if(redOwn&&takeRed)installed[b]=redMotor;
  // Preserve the removed car's motor as spare if both were owned, without
  // creating any additional stock for a mere showroom preview.
  delete installed[r];
 }
 delete cars[r];
 book.neoGarage179=1;
}
