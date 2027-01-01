
const NISSAN_OEM217={
s15:{inch:16,width:.205,aspect:.55,track:[1.470,1.460],wheelbase:2.525},
sx180:{inch:15,width:.205,aspect:.60,track:[1.465,1.460],wheelbase:2.475},
r34:{inch:18,width:.245,aspect:.40,track:[1.480,1.490],wheelbase:2.665}
};
function nissanFactoryWheels217(gm,d){
const spec=NISSAN_OEM217[d.id],old=gm.userData.wheels;
if(!spec||!old?.every(Boolean)||gm.userData.nissanFactory217)return;
const R=spec.inch*.0254/2+spec.width*spec.aspect;
gm.userData.wheels=old.map((w,q)=>({...w,xc:spec.track[q<2?0:1]/2,cyv:R,rv:R/1.02,hw:spec.width/2}));
gm.userData.nissanFactory217={R,hw:spec.width/2,track:spec.track.slice(),wheelbase:spec.wheelbase,
scannedWheelbase:(old[0].cz+old[1].cz-old[2].cz-old[3].cz)/2,
originalRadius:old.map(w=>(w.rv||w.r)*1.02),originalTrack:[old[0].xc+old[1].xc,old[2].xc+old[3].xc]};
}
