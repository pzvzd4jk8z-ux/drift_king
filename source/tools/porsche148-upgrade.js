// Original game-drawn transparent brush lettering inspired by documented period club lettering.
// Physical diagonal bumper placement: https://www.midnightracingteam.jp/en/about-midnight/
// Photo reference: https://commons.wikimedia.org/wiki/File:Mid_Night.jpg
// No photograph or third-party logo texture is embedded.
function mnFoil154(gold=false){
 const T=THREE,cv=mkCanvas(640,192),c=cv.getContext('2d');
 c.clearRect(0,0,640,192);
 // Letter strokes only. The transparent gaps stay transparent at every mip
 // level; no plate, foil backing, border, outline or dark lettering.
 const foil=c.createLinearGradient(0,16,600,183);
 const colors=gold?['#c0933d','#ffe2a1','#d5a74d','#ffdc80','#c69840']:['#bcc8d1','#f5fbff','#c6d2dd','#eff7ff','#b8c5ce'];
 colors.forEach((v,i)=>foil.addColorStop(i/4,v));c.strokeStyle=foil;c.fillStyle=foil;c.lineCap='round';c.lineJoin='round';
 c.translate(0,-29);
 function pen(w,draw){c.lineWidth=w*1.16;c.beginPath();draw(c);c.stroke()}
 const M=(p,x,y)=>p.moveTo(x,y),L=(p,x,y)=>p.lineTo(x,y),Q=(p,a,b,x,y)=>p.quadraticCurveTo(a,b,x,y),B=(p,a,b,d,e,x,y)=>p.bezierCurveTo(a,b,d,e,x,y);
 // Large sweeping M and N capitals, attached lower-case brush forms.
 pen(16,p=>{M(p,31,115);B(p,59,80,89,53,102,62);B(p,112,71,82,117,54,170);Q(p,79,128,112,97);B(p,143,69,166,63,156,84);Q(p,144,113,113,158);Q(p,155,100,184,81);B(p,213,65,191,100,175,125);B(p,151,164,168,173,196,144)});
 pen(14,p=>{M(p,194,144);Q(p,207,129,223,99);Q(p,208,129,204,147);Q(p,200,163,231,141)});
 pen(12,p=>{M(p,231,141);B(p,245,113,269,101,278,112);B(p,290,127,263,156,245,152);Q(p,227,147,244,124);M(p,279,116);Q(p,301,76,306,55);Q(p,279,110,270,141);Q(p,265,157,293,137)});
 c.beginPath();c.ellipse(232,77,8,11,.42,0,Math.PI*2);c.fill();
 pen(16,p=>{M(p,305,103);B(p,321,72,349,47,359,54);B(p,367,62,349,93,328,151);Q(p,351,113,383,83);B(p,402,65,422,51,432,60);Q(p,410,83,398,117);Q(p,383,149,393,155);Q(p,409,160,427,139)});
 pen(13,p=>{M(p,425,140);Q(p,441,118,449,95);Q(p,436,119,435,144);Q(p,436,158,459,139)});
 c.beginPath();c.ellipse(460,74,7.5,10,.42,0,Math.PI*2);c.fill();
 pen(13,p=>{M(p,457,142);B(p,468,113,491,100,501,112);B(p,514,126,486,154,472,151);Q(p,459,150,471,130);M(p,501,116);B(p,488,143,480,177,457,191);B(p,438,202,427,186,444,175);Q(p,465,159,507,136)});
 pen(14,p=>{M(p,506,137);Q(p,528,95,542,57);Q(p,516,114,506,151);Q(p,535,115,547,111);Q(p,565,109,550,136);Q(p,534,162,568,136)});
 pen(13,p=>{M(p,567,138);Q(p,582,108,596,82);M(p,565,113);Q(p,588,112,610,108);M(p,581,110);Q(p,565,142,575,151);Q(p,586,157,611,136)});
 const tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;tex.anisotropy=4;tex.needsUpdate=true;
 return tex
}
// Raycast a compact grid on contiguous painted panel, reject gaps and strong
// steps. No arbitrary z fallback: sticker must really be attached to a panel.
// Cylindrical bumper curvature is preserved at every subdivision.
// Baked via the same projection on production NPC near/far mesh buffers; 0.12 mm quantization.
const MN_FOIL_GEOMETRY154={"rx7":[[[-0.5,0.47,0.36,0.108,-1,0,"V/U8DNS8Y/RuDMe8cvOcDMO8gvLNDLy8jfH/DMe8sfAUDdq9pO9RDXO9su59DbG9v+2sDfK9zezaDUC+2OsIDqK+5Oo4DiO/8OlmDsm/fvUTDau8i/RDDa28mvNxDbC8qPKnDbq8t/HWDc28wfD7DQS9ze8qDjO93e5YDmu96O2HDqS99+y1DvS9BOzjDk++D+sSD8y+GOpBD2S/pvXtDXq8tPQaDn+8wvNKDoy80fJ4Dpq83vGpDqy86/DXDs+8+e8FD/q8Bu8yDy+9Fe5hD2i9Ie2PD7O9Ley/Dwi+OevsD3y+ReodEBa/0PXGDki83/T1Dky87PMkD1y8+vJTD268B/KCD4a8FvGwD6a8I/DeD868MO8NEPy8P+49EDO9TO1qEHi9V+yZENC9YuvNEEK+cer8ENW++vWgDxu8CPXPDyC8FfT9Dy68I/MtEES8MfJcEGG8QPGKEIC8TfC4EKO8Wu/oENe8aO4WERC9dO1MEWC9hOyJEdW9lOu9EXe+n+rtEWO/",0],[-0.44,0.525,0.36,0.108,-1,1,"i+z0Dfk/f+0eDnFAb+5XDt1AX++MDkNBU/C4DqFBRPHnDvdBNvIXD0pCKPNJD5RCGfR3D9ZCDPWnDwxD//XWDzhD8fYKEFxD4/c4EHVDXuzbDvw/Ue0KD3ZARO43D+JANu94DztBKfCfD4lBGvHCD85BC/L4DyxC/PIjEHZC8PNVELdC4/SGEOVC1vW0EApDx/bmECJDufcWETZDP+zKD78/Ju3eDzpAG+4lEKtADO9JEAlB/u95EFhB7/CnEKFB4fHVEOtB1PIIES5CxvM3EWJCufRlEYtCq/WWEaJCnvbGEbBCj/f3EbFCCeyaEH4//ezJEPQ/8O35EFRA4u4nEahA0+9WEf5Ax/CJET9BuPG3EXhBq/LpEaZBnfMXEspBkPRIEthBgvV2EuBBdPakEudBZvfUEuJB3+t4Efw+0+yoEW4/xu3XEcg/ue4IEhlAq+82El9AnvBlEpJAkfGWErhAgvLDEttAdfPyEvBAZvQhE/1AWPVPEwlBS/aAEwJBPfevE+9A",0]],[[-0.5,0.47,0.36,0.108,-1,0,"V/U8DNS8Y/RuDMe8cvOcDMO8gvLNDLy8jfH/DMe8sfAUDdq9pO9RDXO9su59DbG9v+2sDfK9zezaDUC+2OsIDqK+5Oo4DiO/8OlmDsm/fvUTDau8i/RDDa28mvNxDbC8qPKnDbq8t/HWDc28wfD7DQS9ze8qDjO93e5YDmu96O2HDqS99+y1DvS9BOzjDk++D+sSD8y+GOpBD2S/pvXtDXq8tPQaDn+8wvNKDoy80fJ4Dpq83vGpDqy86/DXDs+8+e8FD/q8Bu8yDy+9Fe5hD2i9Ie2PD7O9Ley/Dwi+OevsD3y+ReodEBa/0PXGDki83/T1Dky87PMkD1y8+vJTD268B/KCD4a8FvGwD6a8I/DeD868MO8NEPy8P+49EDO9TO1qEHi9V+yZENC9YuvNEEK+cer8ENW++vWgDxu8CPXPDyC8FfT9Dy68I/MtEES8MfJcEGG8QPGKEIC8TfC4EKO8Wu/oENe8aO4WERC9dO1MEWC9hOyJEdW9lOu9EXe+n+rtEWO/",0],[-0.44,0.525,0.36,0.108,-1,1,"i+z0Dfk/f+0eDnFAb+5XDt1AX++MDkNBU/C4DqFBRPHnDvdBNvIXD0pCKPNJD5RCGfR3D9ZCDPWnDwxD//XWDzhD8fYKEFxD4/c4EHVDXuzbDvw/Ue0KD3ZARO43D+JANu94DztBKfCfD4lBGvHCD85BC/L4DyxC/PIjEHZC8PNVELdC4/SGEOVC1vW0EApDx/bmECJDufcWETZDP+zKD78/Ju3eDzpAG+4lEKtADO9JEAlB/u95EFhB7/CnEKFB4fHVEOtB1PIIES5CxvM3EWJCufRlEYtCq/WWEaJCnvbGEbBCj/f3EbFCCeyaEH4//ezJEPQ/8O35EFRA4u4nEahA0+9WEf5Ax/CJET9BuPG3EXhBq/LpEaZBnfMXEspBkPRIEthBgvV2EuBBdPakEudBZvfUEuJB3+t4Efw+0+yoEW4/xu3XEcg/ue4IEhlAq+82El9AnvBlEpJAkfGWErhAgvLDEttAdfPyEvBAZvQhE/1AWPVPEwlBS/aAEwJBPfevE+9A",0]]],"supra":[[[0.44,0.47,0.34,0.10200000000000001,1,0,"LRNkDPe8SRKRDHC8ZRG4DOi7fxDjDGW7mg8QDfC6sw4+DYu6zw1qDT+66wyWDfS5AwzCDbK5HwvrDVK5OwoXDiK5VglDDve4cghvDtG4VxM1Dey8cxJhDVK8jRGIDca7qRC0DTy7wQ/gDdW62w4MDnK69g03DiS6Eg1jDtm5KQyODo65Sgu6Diu5YgrmDve4fgkSD824mQg9D6i4fhMEDgS9oBIuDn68tBFVDrK7zhCCDim76A+tDr66Bg/YDlu6Hg4EDwm6Og0wD765VgxcD3O5dQuIDw65igq0D9O4pQngD6q4wQgMEIa4ohPWDjG9yBL7Dpy85BEnD6O79RBPDxm7EBB6D6e6LQ+mD0S6RQ7SD+65YQ39D6O5fQwpEFi5nAtWEPm4sQqCELe4zQmuEI646AjaEGq4zhOfD2+97xLID7m8CxL0D8G7HREcEAi7OBBHEJG6VQ9zEC26bA6fENO5iQ3LEIi5pQz2EDy5xgskEe+42QpQEaK49Al8EXm4EAmoEVa4",0],[-0.5,0.32499999999999996,0.26,0.078,-1,1,"FuxYCFxDxex5CNlDc+2bCFdEIe68CNRE0O7eCFFFge8GCahFLvAwCftF3fBSCUpGi/FzCZlGP/KPCctG7fKyCfpGnPPUCShHS/T2CVNH8usBCUFDoOwhCetDVO1DCXBEAu5kCd5Es+6HCUpFYe+oCaFFEPDICfhFv/DqCUtGcfEMCpRGIPIuCsZGz/JPCvRGffNxCiJHLPSTCk1H0+udCSNDgey+CdJDNO3hCVpE5O0BCtBEle4kCjhFQ+9FCo9F8e9nCuZFoPCICj5GU/GqCopGAvLLCrxGsPLsCu5GYPMOCxxHD/QxC0RHtes5CgtDY+xbCrpDFu1+CkFExO2fCr1Ed+7BCidFJe/iCn5F0+8MC9JFgfAuCyNGNfFHC39G5PFlC7NGlPKJC+RGQvOrCwpH8fPMCy9HmOvNCgBDRuz8CppD/OwNCydErO0qC5hEW+5LCwpFCe9tC3xFtu+ZC95FZPC9CzVGF/HiC3lGxfEEDK9Gd/ImDN1GJPNIDANH0/NpDChH",0]],[[0.44,0.47,0.34,0.10200000000000001,1,0,"LRNkDPe8SRKRDHC8ZRG4DOi7fxDjDGW7mg8QDfC6sw4+DYu6zw1qDT+66wyWDfS5AwzCDbK5HwvrDVK5OwoXDiK5VglDDve4cghvDtG4VxM1Dey8cxJhDVK8jRGIDca7qRC0DTy7wQ/gDdW62w4MDnK69g03DiS6Eg1jDtm5KQyODo65Sgu6Diu5YgrmDve4fgkSD824mQg9D6i4fhMEDgS9oBIuDn68tBFVDrK7zhCCDim76A+tDr66Bg/YDlu6Hg4EDwm6Og0wD765VgxcD3O5dQuIDw65igq0D9O4pQngD6q4wQgMEIa4ohPWDjG9yBL7Dpy85BEnD6O79RBPDxm7EBB6D6e6LQ+mD0S6RQ7SD+65YQ39D6O5fQwpEFi5nAtWEPm4sQqCELe4zQmuEI646AjaEGq4zhOfD2+97xLID7m8CxL0D8G7HREcEAi7OBBHEJG6VQ9zEC26bA6fENO5iQ3LEIi5pQz2EDy5xgskEe+42QpQEaK49Al8EXm4EAmoEVa4",0],[-0.5,0.32499999999999996,0.26,0.078,-1,1,"FuxYCFxDxex5CNlDc+2bCFdEIe68CNRE0O7eCFFFge8GCahFLvAwCftF3fBSCUpGi/FzCZlGP/KPCctG7fKyCfpGnPPUCShHS/T2CVNH8usBCUFDoOwhCetDVO1DCXBEAu5kCd5Es+6HCUpFYe+oCaFFEPDICfhFv/DqCUtGcfEMCpRGIPIuCsZGz/JPCvRGffNxCiJHLPSTCk1H0+udCSNDgey+CdJDNO3hCVpE5O0BCtBEle4kCjhFQ+9FCo9F8e9nCuZFoPCICj5GU/GqCopGAvLLCrxGsPLsCu5GYPMOCxxHD/QxC0RHtes5CgtDY+xbCrpDFu1+CkFExO2fCr1Ed+7BCidFJe/iCn5F0+8MC9JFgfAuCyNGNfFHC39G5PFlC7NGlPKJC+RGQvOrCwpH8fPMCy9HmOvNCgBDRuz8CppD/OwNCydErO0qC5hEW+5LCwpFCe9tC3xFtu+ZC95FZPC9CzVGF/HiC3lGxfEEDK9Gd/ImDN1GJPNIDANH0/NpDChH",0]]],"r34":[[[-0.44,0.47,0.36,0.108,-1,0,"P/c3DLO3TvZmDKu3XPWUDKa3ZPTDDLi3d/PvDOu3hvIeDfa3l/FPDf+3pfB+Dfy3re+tDSO4vO7aDVW4yu0FDqi40+w7Dve43utpDn65afcRDW63d/ZADWe3hvVvDWO3jfSeDW23ofPIDZG3r/L3DZy3vvEnDqi3yvBbDre32e+JDt635O61Dgy48O3lDk64/OwUD7y4COxCDzi5k/frDTC3ofYaDiu3sPVJDii3uvR3Di23zPOoDla32/LQDmC35vEED2S39PA2D4e3BPBkD6G3EO+RD9S3Gu6+DxW4Ju3tD4K4MuwbEPK4vffGDvq2y/b0Dva22fUjD/W25/RSD/e29fOBDx23BfOwDyS3EPLgD0K3H/EOEGK3LvA9EIO3Oe9qEKe3R+6YEOC3UO3HEEm4YOz1ELe45vegD8y29fbPD8q2A/b9D8q2EfUsEMy2FvRbEPy2LvOKEAW3OvK4EB+3SPHnEEG3V/AVEWK3Zu9EEYS3ce5zEba3e+2hERS4iOzOEX+4",0],[-0.5,0.565,0.28,0.084,-1,1,"zevmD9BDiOwKEC9ERO0+EIpE/e1WEN9Eu+54EEpFd++cEKtFMvDAEAxG7vDjEG9Gq/EGEc5GYfIqET9HHvNREdBH3fN2EUpIoPSYEY9IrOufEJJDZuy2EPVDIe3aEGNE3e3/ENBEm+4gEUtFVu9FEatFEvBoERBGzfCMEXVGivGvEdlGQPLTEUVH/fL6EchHvfMfEkNIfvRCEpRIjuspEbZDSOxfES9EBO2DEYdEwO2nEdpEdO7KET9FNe/wEa5F8O8UEhVGrfA1EntGafFZEt9GIvJ+EkxH3vKiEsNHnPPHEjtIXfTrEpRIa+vmEc1DJ+wKEiZE4+wsEn9Eoe1SEtREWe51EjlFFO+ZEqBF0O+9EgdGi/DhEm9GR/EFE9dGAPIpE0BHvfJLE75HefNvEzRIPPSUE5RITOubErVDCOy/EvlDxOzjEj1EfO3rEqtEOO4eEytF9O5CE5JFr+9mE/lFbPCLE19GJ/GwE8BG3/HSEy1HnPL2E61HWfMfFB9IG/RIFINI",0]],[[-0.44,0.47,0.36,0.108,-1,0,"P/c3DLO3TvZmDKu3XPWUDKa3ZPTDDLi3d/PvDOu3hvIeDfa3l/FPDf+3pfB+Dfy3re+tDSO4vO7aDVW4yu0FDqi40+w7Dve43utpDn65afcRDW63d/ZADWe3hvVvDWO3jfSeDW23ofPIDZG3r/L3DZy3vvEnDqi3yvBbDre32e+JDt635O61Dgy48O3lDk64/OwUD7y4COxCDzi5k/frDTC3ofYaDiu3sPVJDii3uvR3Di23zPOoDla32/LQDmC35vEED2S39PA2D4e3BPBkD6G3EO+RD9S3Gu6+DxW4Ju3tD4K4MuwbEPK4vffGDvq2y/b0Dva22fUjD/W25/RSD/e29fOBDx23BfOwDyS3EPLgD0K3H/EOEGK3LvA9EIO3Oe9qEKe3R+6YEOC3UO3HEEm4YOz1ELe45vegD8y29fbPD8q2A/b9D8q2EfUsEMy2FvRbEPy2LvOKEAW3OvK4EB+3SPHnEEG3V/AVEWK3Zu9EEYS3ce5zEba3e+2hERS4iOzOEX+4",0],[-0.5,0.565,0.28,0.084,-1,1,"zevmD9BDiOwKEC9ERO0+EIpE/e1WEN9Eu+54EEpFd++cEKtFMvDAEAxG7vDjEG9Gq/EGEc5GYfIqET9HHvNREdBH3fN2EUpIoPSYEY9IrOufEJJDZuy2EPVDIe3aEGNE3e3/ENBEm+4gEUtFVu9FEatFEvBoERBGzfCMEXVGivGvEdlGQPLTEUVH/fL6EchHvfMfEkNIfvRCEpRIjuspEbZDSOxfES9EBO2DEYdEwO2nEdpEdO7KET9FNe/wEa5F8O8UEhVGrfA1EntGafFZEt9GIvJ+EkxH3vKiEsNHnPPHEjtIXfTrEpRIa+vmEc1DJ+wKEiZE4+wsEn9Eoe1SEtREWe51EjlFFO+ZEqBF0O+9EgdGi/DhEm9GR/EFE9dGAPIpE0BHvfJLE75HefNvEzRIPPSUE5RITOubErVDCOy/EvlDxOzjEj1EfO3rEqtEOO4eEytF9O5CE5JFr+9mE/lFbPCLE19GJ/GwE8BG3/HSEy1HnPL2E61HWfMfFB9IG/RIFINI",0]]],"p930":[[[0.15,0.405,0.3,0.09,1,0,"YgnUCsXClwjvCp7CzAcVC3fCAQcwC2DCNQZKC07CagVrCzzCngSGCzHC0wOgCyfCCAO7Cx7CPQLVCxfCcQHwCxLCpgALDA7C2v8nDAzCdQmdC3/Crwi4C23C5AfSC1zCGQftC0rCTQYHDDzCggUkDDHCtgQ+DCfC6wNZDB7CIANzDBbCVQKODBHCiQGoDAzCvgDEDArC8v/eDAjCjQlWDHTCxwhwDGbC/AeLDFbCMAelDEbCZQbBDDnCmgXbDC/CzgT2DCXCAwQQDR3CNwMrDRbCbAJFDRHCoQFgDQzC1gB7DQrCCwCVDQnCpQkNDXDC3wgoDWfCEwhCDVfCSAddDUjCfQZ3DTvCsQWSDTDC5gStDSbCGwTHDR7CTwPiDRfChAL8DRLCuQEXDg3C7gAxDgvCIwBNDgrCvAnEDW7C9wjfDWnCKwj5DVnCYAcUDkrClAYuDjzCyQVKDjPC/gRlDirCMwR/DiPCZwOaDhzCnAK0DhjC0QHWDhjCBgHwDhzCOgAgD07C",0],[-0.25,1.48,0.36,0.108,-1,1,"e/KBFssxb/OfFq0xY/S8FpAxV/XYFnIxS/bzFlUxP/cOFzgxM/goFxoxKPkmF/wwHPo0F94wEPtAF8EwBPxMF6Mw+fxXF4Yw7f1hF2kwYPK+Fu8wVPPcFtIwSPT5FrQwPfUVF5YwMfYwF3kwJfdKF1wwGfhkFz4wDvlaFyAwAvpnFwMw9vp0F+Uv6vuAF8gv3vyKF6ov0v2UF40vRvL4FhMwOvMWF/YvLvQzF9gvIvVPF7svFvZqF54vCveFF4Av/vegF2Mv8/iNF0Qv5/maFycv3PqmFwkv0PuxF+wuxPy8F84uuP3FF7EuK/IxFzcvH/NOFxovE/RsF/0uCPWIF98u/PWiF8Eu8Pa9F6Qu5PfYF4cu2fi9F2kuzfnKF0suwfrXFy4utfviFxAuqfzsF/Mtnf31F9UtEfJmF1suBfOEFz4u+fOhFyEu7fS+FwMu4fXZF+Yt1fb0F8ktyfcPGKstvvjtF40tsvn6F28tp/oFGFItm/sQGDQtj/waGBctg/0iGPks",1]],[[0.15,0.405,0.3,0.09,1,0,"YgnUCsXClwjvCp7CzAcVC3fCAQcwC2DCNQZKC07CagVrCzzCngSGCzHC0wOgCyfCCAO7Cx7CPQLVCxfCcQHwCxLCpgALDA7C2v8nDAzCdQmdC3/Crwi4C23C5AfSC1zCGQftC0rCTQYHDDzCggUkDDHCtgQ+DCfC6wNZDB7CIANzDBbCVQKODBHCiQGoDAzCvgDEDArC8v/eDAjCjQlWDHTCxwhwDGbC/AeLDFbCMAelDEbCZQbBDDnCmgXbDC/CzgT2DCXCAwQQDR3CNwMrDRbCbAJFDRHCoQFgDQzC1gB7DQrCCwCVDQnCpQkNDXDC3wgoDWfCEwhCDVfCSAddDUjCfQZ3DTvCsQWSDTDC5gStDSbCGwTHDR7CTwPiDRfChAL8DRLCuQEXDg3C7gAxDgvCIwBNDgrCvAnEDW7C9wjfDWnCKwj5DVnCYAcUDkrClAYuDjzCyQVKDjPC/gRlDirCMwR/DiPCZwOaDhzCnAK0DhjC0QHWDhjCBgHwDhzCOgAgD07C",0],[-0.25,1.48,0.36,0.108,-1,1,"e/KBFssxb/OfFq0xY/S8FpAxV/XYFnIxS/bzFlUxP/cOFzgxM/goFxoxKPkmF/wwHPo0F94wEPtAF8EwBPxMF6Mw+fxXF4Yw7f1hF2kwYPK+Fu8wVPPcFtIwSPT5FrQwPfUVF5YwMfYwF3kwJfdKF1wwGfhkFz4wDvlaFyAwAvpnFwMw9vp0F+Uv6vuAF8gv3vyKF6ov0v2UF40vRvL4FhMwOvMWF/YvLvQzF9gvIvVPF7svFvZqF54vCveFF4Av/vegF2Mv8/iNF0Qv5/maFycv3PqmFwkv0PuxF+wuxPy8F84uuP3FF7EuK/IxFzcvH/NOFxovE/RsF/0uCPWIF98u/PWiF8Eu8Pa9F6Qu5PfYF4cu2fi9F2kuzfnKF0suwfrXFy4utfviFxAuqfzsF/Mtnf31F9UtEfJmF1suBfOEFz4u+fOhFyEu7fS+FwMu4fXZF+Yt1fb0F8ktyfcPGKstvvjtF40tsvn6F28tp/oFGFItm/sQGDQtj/waGBctg/0iGPks",1]]]};
// The TBK nose has real open cooling ducts and too little solid bumper
// face for the larger club script. Fit the front lettering to the actual
// luggage lid instead, with no text hanging over the intake.
function mnBonnetScript156(parent,targets,d,side,tex){
 const T=THREE,ray=new T.Raycaster(),N=12,H=4,x=side*.25,z=1.48,w=.36,h=w*.30,a=.12,cs=Math.cos(a),sn=Math.sin(a),pos=[];
 const meshes=(Array.isArray(targets)?targets:[targets]).filter(o=>o?.isMesh&&o.geometry?.attributes.position);
 parent.updateWorldMatrix(true,true);const inv=parent.matrixWorld.clone().invert();
 for(const m of meshes)m.updateWorldMatrix(true,false);
 for(let j=0;j<=H;j++)for(let i=0;i<=N;i++){const u=(i/N-.5)*w,v=(j/H-.5)*h,px=x+u*cs-v*sn,pz=z-u*sn-v*cs;
  ray.set(new T.Vector3(px,2,pz),new T.Vector3(0,-1,0));
  const hit=ray.intersectObjects(meshes,false).find(q=>{const n=q.face.normal.clone().applyMatrix3(new T.Matrix3().getNormalMatrix(q.object.matrixWorld)).normalize();return Math.abs(n.y)>.35});
  if(!hit)return null;const n=hit.face.normal.clone().applyMatrix3(new T.Matrix3().getNormalMatrix(hit.object.matrixWorld)).normalize();if(n.y<0)n.negate();
  const p=hit.point.clone().addScaledVector(n,.003).applyMatrix4(inv);pos.push(p.x,p.y,p.z)
 }
 return mnFoilMesh154(parent,pos,d,{x,y:z,w,h,side,front:true,top:true},tex)
}
function mnSticker154(parent,targets,d,side,front=false,tex=null,preferred=null){
 const cached=MN_FOIL_GEOMETRY154[d.id]?.[parent.userData.mnCrewLod154]?.[front?1:0];
 if(cached){const raw=atob(cached[6]),p=new Int16Array(raw.length/2);for(let i=0;i<p.length;i++){p[i]=raw.charCodeAt(2*i)|(raw.charCodeAt(2*i+1)<<8)}return mnFoilMesh154(parent,Float32Array.from(p,x=>x/8192),d,{x:cached[0],y:cached[1],w:cached[2],h:cached[3],side:cached[4],front:!!cached[5],top:!!cached[7]},tex)}
 if(d.id==='p930'&&front&&parent.userData.mnCrewLod154!==undefined)return mnBonnetScript156(parent,targets.filter(m=>m.geometry?.attributes.aPart),d,side,tex);
 if(d.id==='p930'&&!front&&parent.userData.mnCrewLod154!==undefined){targets=targets.filter(m=>m.geometry?.attributes.aPart&&/rear bumper|valance|impact bumper/i.test(m.name));preferred={x:.15,y:.405,w:.30,h:.09};}

 const T=THREE,sign=front?1:-1,ang=d.id==='p930'?(front?.06:.13):.19,cs=Math.cos(ang),sn=Math.sin(ang),ray=new T.Raycaster(),N=12,H=4;
 targets=(Array.isArray(targets)?targets:[targets]).flatMap(o=>{const a=[];o?.traverse(m=>{if(d.id==='p930'&&front&&m!==o&&/TBK recessed|TBK radiator support|TBK cooling grille|TBK projector pocket|projector reflector|projector bezel/.test(m.name))return;if(m?.isMesh&&m.geometry?.attributes.position&&m.material?.opacity!==0&&!m.material?.transparent&&!m.userData.mnSticker154)a.push(m)});return a});
 if(!targets.length)return null;
 parent.updateWorldMatrix(true,true);
 // Index the actual projected triangles into 4cm cells once, avoiding
 // repeated full Three.js raycasts on the 100k-triangle mobile NPC meshes.
 const inv=parent.matrixWorld.clone().invert(),bins=new Map(),cell=.04,pts=[new T.Vector3(),new T.Vector3(),new T.Vector3()],uvN=new T.Vector3(),edgeA=new T.Vector3(),edgeB=new T.Vector3();
 for(const m of targets){m.updateWorldMatrix(true,false);const g=m.geometry,pp=g.attributes.position,ii=g.index,count=ii?ii.count:pp.count;
  for(let k=0;k+2<count;k+=3){for(let j=0;j<3;j++)pts[j].fromBufferAttribute(pp,ii?ii.getX(k+j):k+j).applyMatrix4(m.matrixWorld);
   const [a,b,c]=pts;
   if(Math.max(a.z*sign,b.z*sign,c.z*sign)<d.L*.32)continue;
   const loX=Math.min(a.x,b.x,c.x),hiX=Math.max(a.x,b.x,c.x),loY=Math.min(a.y,b.y,c.y),hiY=Math.max(a.y,b.y,c.y);
   if(hiX<-.8||loX>.8||hiY<.14||loY>.72||hiX-loX>1.5||hiY-loY>.6)continue;
   uvN.crossVectors(edgeA.subVectors(b,a),edgeB.subVectors(c,a)).normalize();if(Math.abs(uvN.z)<(d.id==='p930'?.27:.45))continue;if(uvN.z*sign<0)uvN.negate();
   const den=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);if(Math.abs(den)<1e-10)continue;
   const q=[a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z,1/den,uvN.x,uvN.y,uvN.z];
   for(let ix=Math.floor(loX/cell);ix<=Math.floor(hiX/cell);ix++)for(let iy=Math.floor(loY/cell);iy<=Math.floor(hiY/cell);iy++){const key=ix+':'+iy;if(!bins.has(key))bins.set(key,[]);bins.get(key).push(q)}
  }
 }
 const sample=(x,y)=>{const bin=bins.get(Math.floor(x/cell)+':'+Math.floor(y/cell));if(!bin)return null;let best=null,zBest=-Infinity;
  for(const q of bin){const [ax,ay,az,bx,by,bz,cx,cy,cz,den,nx,ny,nz]=q,u=((by-cy)*(x-cx)+(cx-bx)*(y-cy))*den,v=((cy-ay)*(x-cx)+(ax-cx)*(y-cy))*den,w=1-u-v;
   if(Math.min(u,v,w)<-.000001)continue;const z=u*az+v*bz+w*cz;if(z*sign>zBest&&z*sign>d.L*.32){zBest=z*sign;best={z,p:new T.Vector3(x+nx*.004,y+ny*.004,z+nz*.004).applyMatrix4(inv),n:Math.abs(nz)}}
  }return best};
 const x0=side*(d.id==='p930'?(front?.26:.27):.50),y0=d.id==='p930'?(front?.345:.375):(front?.425:.47);
 const options=preferred?[preferred]:[];
 if(d.id==='p930'&&front)for(const y of [.34,.35,.33,.32,.36,.44,.45,.43,.46,.39])for(const x of [.25,.19,.31,.14,.37,.45,.51])for(const w of [.36,.34,.32,.30,.28,.26,.24])options.push({x:side*x,y,w,h:w*(d.id==='p930'&&front?.23:.3)});
 for(const w of [.36,.34,.32,.30,.28,.26,.24,.22])for(const dx of [0,-.06,.06,-.12,.12,-.18,.18,-.24])for(const dy of [0,-.03,.03,-.065,.065,-.10,.10,-.14,.14]){
  if(Math.abs(x0+side*dx)>.68||Math.abs(x0+side*dx)<.12)continue;
  options.push({x:x0+dx*side,y:y0+dy,w,h:w*(d.id==='p930'&&front?.23:.3)})
 }
 const xy=(o,i,j)=>{const u=(i-.5)*o.w,v=(j-.5)*o.h;return [o.x+sign*(u*cs-v*sn),o.y+u*sn+v*cs]};
 let best=null,score=Infinity,tries=0;
 for(const o of options){if(tries++>1800)break;const all=[];let minN=1;
  for(let j=0;j<=2;j++)for(let i=0;i<=4;i++){const hit=sample(...xy(o,i/4,j/2));if(hit){all.push(hit);minN=Math.min(minN,hit.n)}}
  if(all.length!==15)continue;
  const z=all.map(h=>h.z),spread=Math.max(...z)-Math.min(...z);
  let jump=0;for(let i=0;i<15;i++){if(i%5<4)jump=Math.max(jump,Math.abs(z[i]-z[i+1]));if(i<10)jump=Math.max(jump,Math.abs(z[i]-z[i+5]))}
  if(spread>.16||jump>.085)continue;
  const depth=sign*z[7],rank=3*Math.abs(o.x-x0)+3*Math.abs(o.y-y0)+9*(.36-o.w)+(1-minN)*.5+spread+Math.max(0,d.L*.5-depth-.20)*2;
  if(rank>=score)continue;
  const grid=[];for(let j=0;j<=H;j++)for(let i=0;i<=N;i++){const hit=sample(...xy(o,i/N,j/H));if(hit)grid.push(hit)}
  if(grid.length!==(N+1)*(H+1))continue;
  let discontinuity=false;for(let j=0;j<=H;j++)for(let i=0;i<=N;i++){const k=j*(N+1)+i;if(i<N&&Math.abs(grid[k].z-grid[k+1].z) >.055)discontinuity=true;if(j<H&&Math.abs(grid[k].z-grid[k+N+1].z) >.065)discontinuity=true}
  if(discontinuity)continue;
  best={o,grid};score=rank;if(preferred&&tries===1)break;
  if(rank<.10)break
 }
 if(!best)return null;
 const pos=[];for(const q of best.grid)pos.push(q.p.x,q.p.y,q.p.z);
 return mnFoilMesh154(parent,pos,d,{...best.o,side,front},tex)
}
function mnFoilMesh154(parent,pos,d,mark,tex){
 const T=THREE,N=12,H=4,uv=[],idx=[];
 for(let j=0;j<=H;j++)for(let i=0;i<=N;i++)uv.push(i/N,j/H);
 for(let j=0;j<H;j++)for(let i=0;i<N;i++){const k=j*(N+1)+i;idx.push(k,k+1,k+N+1,k+1,k+N+2,k+N+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const material=new T.MeshStandardMaterial({map:tex||mnFoil154(d.id==='p930'),color:0xffffff,roughness:.38,metalness:.12,emissive:0xffffff,emissiveIntensity:.44,transparent:true,alphaTest:.1,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 material.emissiveMap=material.map;
 const m=new T.Mesh(g,material);m.name='Mid Night foil sticker 154';m.userData.mnSticker154=mark;m.renderOrder=4;parent.add(m);return m
}

// Authentic 930 body geometry by Lionsharp Studios (CC BY 4.0), prepared in
// tools/prepare-porsche148.py. Yoshida-specific aero, interior, mechanics and
// game paint are original Drift King modifications. No other car modified.
function porscheUpgrade148(car,d,cust,mkMesh,assets){
 const T=THREE,bg=car.bodyG,kit=cust.porscheKit146!==false,tail=cust.porscheWing146!==false,valance=cust.porscheValance146!==false,env=dynEnvRT.texture;
 if(!assets?.length)throw Error('Porsche 930: отсутствует подготовленная геометрия');
 const interior=car.porscheCabin146,engine=car.porscheEngine146,under=car.porscheUnder146;engine.position.z=.165;engine.scale.y=.94;
 // Keep the bespoke sport cockpit, functional instruments and rear flat six,
 // remove every former procedural outer shell and optical part.
 const retain=new Set([interior,engine,under,car.inter]);
 for(const o of [...bg.children])if(!retain.has(o)){bg.remove(o);o.traverse(m=>m.geometry?.dispose())}
 car.deform.length=0;car.lights.length=0;
 car.porscheBrake148={value:0};car.porscheHead153={value:new T.Vector2()};const mats=new Map(),paintParts=[],frontPaint=[],rearPaint=[],frontHardware=[],rearHardware=[],tailHardware=[];
 const group=(name,parent=bg)=>{const g=new T.Group();g.name=name;parent.add(g);return g};
 const mat=(x,r=.55,m=.0)=>new T.MeshStandardMaterial({color:C(x),roughness:r,metalness:m,envMap:env,side:T.DoubleSide});
 const rubber=mat('#111214',.79,.02),chrome=mat('#b8c0c6',.18,.92),black=mat('#07090b',.83,.08),fin=mat('#373c40',.48,.57);
 const glass=new T.MeshPhysicalMaterial({color:C('#b9c9d1'),roughness:.08,metalness:.04,clearcoat:1,transparent:true,opacity:.2,depthWrite:false,envMap:env,envMapIntensity:1.55,side:T.DoubleSide});
 const lensGlass=new T.MeshPhysicalMaterial({color:C('#e9edf0'),roughness:.05,metalness:.05,clearcoat:1,transparent:true,opacity:.21,depthWrite:false,envMap:env,envMapIntensity:1.28,side:T.DoubleSide});
 const headInside=new T.MeshPhysicalMaterial({color:C('#aab7bf'),roughness:.23,metalness:.45,emissive:C('#4a5155'),emissiveIntensity:.07,clearcoat:1,envMap:env,side:T.DoubleSide});
 const mesh=(g,m,p=bg,name='')=>{let o=new T.Mesh(g,m);o.name=name;o.castShadow=!m.transparent;o.receiveShadow=true;p.add(o);return o};
 const grid=(nu,nv,fn,flip=false,omit=null)=>{const a=[],uv=[],ii=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const v=fn(i/nu,j/nv);a.push(...v);uv.push(i/nu,j/nv)}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){if(omit&&omit((i+.5)/nu,(j+.5)/nv))continue;const p=i*(nv+1)+j,q=p+nv+1;ii.push(...(flip?[p,p+1,q,p+1,q+1,q]:[p,q,p+1,p+1,q,q+1]))}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ii);g.computeVertexNormals();return g};
 const cloneMat=(m)=>{if(mats.has(m))return mats.get(m);const a=m.clone();a.envMap=env;a.envMapIntensity=1.05;a.side=T.DoubleSide;a.depthWrite=!a.transparent;
  // Texture clones protect the prepared source cache when changing styling.
  for(const k of ['map','normalMap','roughnessMap','metalnessMap','aoMap','emissiveMap'])if(m[k]){a[k]=m[k].clone();a[k].needsUpdate=true}
  if(m.name==='930_lights'){a.roughness=.25;a.metalness=.075;a.depthWrite=true;a.transparent=false;a.alphaTest=.07;a.emissive=new T.Color(0);a.emissiveMap=null}
  if(m.name==='930_chromes'){a.roughness=.27;a.metalness=.78;a.envMapIntensity=1.22}
  if(m.name==='930_plastics'){a.roughness=.57;a.metalness=.12;a.envMapIntensity=.78}
  if(m.name==='lamp_cover'){a.dispose();return lensGlass}
  mats.set(m,a);return a};
 const prepare=g=>{const n=g.attributes.position.count;g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(n*3).fill(1),3));const meta=new Float32Array(n*2);meta.fill(.5);g.userData.meta=meta;return g};
 const painted=(g,name,kind='porschePanel146')=>{const m=mkMesh(prepare(g),kind);m.name=name;m.userData.origNor=m.geometry.attributes.normal.array.slice();return m};
 const merge=gs=>{const pos=[],nor=[],uv=[],ids=[];let off=0;for(const g of gs){const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let k=0;k<p.count;k++){pos.push(p.getX(k),p.getY(k),p.getZ(k));nor.push(n.getX(k),n.getY(k),n.getZ(k));uv.push(u?u.getX(k):0,u?u.getY(k):0)}if(g.index)for(let k=0;k<g.index.count;k++)ids.push(g.index.getX(k)+off);else for(let k=0;k<p.count;k++)ids.push(k+off);off+=p.count;g.dispose()}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ids);return g};
 const curveTail=g=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const f=sstep(.75,.91,p.getY(i));p.setXYZ(i,p.getX(i)*(1+.29*f),p.getY(i)+.026*f,p.getZ(i)-.028*f)}p.needsUpdate=true;g.computeVertexNormals();return g};
 const deckGroup=group('930 Yoshida exclusive whale tail'),windPanes=[];
 const names={paint_shell:'930 pressed monocoque and fenders',paint_bonnet:'930 factory luggage lid',paint_roofInsert:'930 roof panel',paint_sillL:'930 left rocker',paint_sillR:'930 right rocker',paint_doorL:'930 door left',paint_doorR:'930 door right',paint_headRingL:'930 left headlamp rim',paint_headRingR:'930 right headlamp rim',paint_mirrorL:'930 left painted mirror',paint_mirrorR:'930 right painted mirror'};
 // Geometry is already baked into body rest coordinates with individual panels.
 for(const src of assets){const key=src.name.split('__')[0],g=src.geometry.clone();
  if(key.startsWith('paint_')){
   if(key==='paint_tailDeck'){if(tail)car.porscheDeck146=painted(curveTail(g),'930 rear engine cover');else g.dispose();continue}
   if(key==='paint_frontStock'){if(!kit)frontPaint.push(g);else g.dispose();continue}
   if(key==='paint_frontUpper'||key==='paint_frontLowerStrip'){frontPaint.push(g);continue}
   if(key==='paint_rearValance'){if(valance){const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),f=1-sstep(.23,.41,y);p.setY(i,y-.032*f)}g.computeVertexNormals()}rearPaint.push(g);continue}
   if(key==='paint_rearBumper'){rearPaint.push(g);continue}
   const m=painted(g,names[key]||'930 formed panel '+key);if(key==='paint_shell'){car.body=m;car.cabin=m}if(key==='paint_bonnet')car.porscheBonnet146=m;continue;
  }
  if(key==='frontGlass'||key==='rearGlass'||/^(side|quarter)[LR]$/.test(key)){
   const n=key==='frontGlass'?'930 curved front windshield':key==='rearGlass'?'930 sloped rear window':key.startsWith('side')?'930 main side glass':'930 rear quarter pane';
   // Both rear quarter windows are separate. Yoshida's NACA duct is fit to
   // the actual pane shape, rather than a floating plane inside the car.
   if(key.startsWith('quarter')&&kit){const p=g.attributes.position;const sign=p.getX(0)>0?1:-1;for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)+sign*.0045);g.computeVertexNormals();mesh(g,black,bg,'Yoshida quarter-window intake panel');
    const p0=src.geometry.attributes.position,bb=new T.Box3().setFromBufferAttribute(p0),cx=sign*(Math.abs(bb.max.x)+Math.abs(bb.min.x))*.5,cy=(bb.min.y+bb.max.y)*.5,cz=(bb.min.z+bb.max.z)*.5;
    // Recessed NACA scoop profile follows the swept plane; shallow ramps and
    // black throat are nested inside the actual rear quarter opening.
    const scoop=grid(28,16,(u,v)=>{const z=bb.max.z-.075-(bb.max.z-bb.min.z-.14)*u;const y=cy+.012+(v-.5)*(.035+.105*u);const x=sign*(Math.abs(cx)-.065*(y-cy)+.008);return[x,y,z]},sign<0);
    mesh(scoop,mat('#25272b',.56,.14),bg,'NACA sloping intake duct');
    const throat=grid(2,8,(u,v)=>[sign*(Math.abs(cx)+.012-.026*u),cy+.014+(v-.5)*.11,cz-.15-.018*u],sign<0);mesh(throat,rubber,bg,'NACA recessed black throat');continue;
   }
   const m=mesh(g,glass.clone(),bg,n);m.renderOrder=3;continue;
  }
  if(key==='frontStock'&&kit){g.dispose();continue}
  if(key==='tailTrim'){if(tail)tailHardware.push([curveTail(g),cloneMat(src.material),src.name]);else g.dispose();continue}
  // Do not mix light hardware with deformable painted sheet geometry.
  let optical=cloneMat(src.material);
  // The actual 930 atlas has very dark glass photographed under a showroom
  // HDRI. Retain the fluting, amber/red pigments, black PORSCHE letters and
  // clear reversing cells; recover the lens values in linear color, not paint.
  // Rest coordinates survive the fender splitter and collision deformation.
  if(src.material.name==='930_lights'){
   g.setAttribute('aLampRest153',g.attributes.position.clone());
   optical=optical.clone();
   const brake=car.porscheBrake148,head=car.porscheHead153;
   optical.onBeforeCompile=sh=>{
    sh.uniforms.uPorscheBrake148=brake;sh.uniforms.uPorscheHead153=head;
    sh.vertexShader=sh.vertexShader.replace('#include <common>',`#include <common>
attribute vec3 aLampRest153;
varying vec3 vPorscheLampRest153; varying float vPorscheLampX148;`).replace('#include <begin_vertex>',`#include <begin_vertex>
vPorscheLampRest153=aLampRest153;vPorscheLampX148=abs(aLampRest153.x);`);
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
uniform float uPorscheBrake148;uniform vec2 uPorscheHead153;
varying vec3 vPorscheLampRest153; varying float vPorscheLampX148;`).replace('#include <map_fragment>',`#include <map_fragment>
vec3 org153=diffuseColor.rgb;
float peak153=max(org153.r,max(org153.g,org153.b));
float pigment153=smoothstep(.001,.020,org153.r)*smoothstep(.20,.64,(org153.r-max(org153.g,org153.b))/max(.001,org153.r));
float warmLift153=min(.91,.10+.81*sqrt(max(0.,peak153)));
vec3 rich153=org153*mix(1.,warmLift153/max(.001,peak153),pigment153);
float head153=smoothstep(1.81,1.90,vPorscheLampRest153.z)*smoothstep(.49,.54,vPorscheLampRest153.y)*smoothstep(.48,.53,vPorscheLampX148);
float flutes153=sqrt(clamp(dot(org153,vec3(.2126,.7152,.0722))*2.8,0.,1.));
vec3 fluted153=vec3(.62,.69,.73)*(.27+.68*flutes153);
diffuseColor.rgb=mix(rich153,fluted153,head153*(1.-pigment153));`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
float rear153=1.-smoothstep(-1.65,-1.47,vPorscheLampRest153.z);
float stop148=rear153*smoothstep(.29,.36,vPorscheLampX148)*(1.-smoothstep(.59,.66,vPorscheLampX148))*smoothstep(.52,.92,1.-org153.g/max(.001,org153.r))*pigment153;
float hOn153=mix(uPorscheHead153.x,uPorscheHead153.y,step(0.,vPorscheLampRest153.x));
totalEmissiveRadiance+=diffuseColor.rgb*(.18*pigment153+.12*head153)+vec3(.85,.025,.008)*uPorscheBrake148*stop148+vec3(.80,.87,.90)*head153*hOn153*.68;`);
   };
   optical.customProgramCacheKey=()=>key==='rearLamp'?'930-tail-148':'930-optics-153';
  }
  const r=[g,optical,src.name];
  if(key==='frontCommon'||key==='frontStock')frontHardware.push(r);else if(key==='rearCommon')rearHardware.push(r);else if(key==='exhaust')g.dispose();else mesh(...r.slice(0,2),bg,r[2]);
 }
 // Small flush period-style bonnet lock pair. Find each local surface
 // directly on the real lid, then orient all hardware to its local tangent.
 // The meshes belong to the bonnet itself and follow its opening/damage/drop.
 if(car.porscheBonnet146){
  const lid=car.porscheBonnet146,probe=new T.Mesh(lid.geometry,new T.MeshBasicMaterial({side:T.DoubleSide}));
  probe.updateMatrixWorld(true);
  const seal=mat('#292929',.77,.04),stainless=mat('#8d9496',.31,.57),recess=mat('#333a3e',.56,.36);
  for(const sx of [-1,1]){
   const ray=new T.Raycaster(new T.Vector3(sx*.305,1.4,1.92),new T.Vector3(0,-1,0)),hit=ray.intersectObject(probe,false)[0];
   if(!hit)continue;
   const normal=hit.face.normal.clone();if(normal.y<0)normal.negate();normal.normalize();
   const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),normal);
   const fit=(geom,material,name)=>{geom.applyQuaternion(q);geom.translate(hit.point.x,hit.point.y,hit.point.z);const o=mesh(geom,material,lid,'930 bonnet lock '+name);o.userData.bonnetLock153=true;return o};
   const flange=(r,h,y,m,n)=>{const g=new T.CylinderGeometry(r,r,h,24,1);g.translate(0,y,0);fit(g,m,n)};
   flange(.018,.0018,.001,seal,'thin gasket');
   flange(.0168,.0022,.0027,stainless,'brushed flush mounting plate');
   flange(.0073,.0012,.0040,recess,'recessed pin well');
   flange(.0042,.0030,.0048,stainless,'small locking pin');
   for(let j=0;j<3;j++){const a=j*Math.PI*2/3,g=new T.CylinderGeometry(.0018,.0018,.0006,8);g.translate(.0128*Math.sin(a),.004,.0128*Math.cos(a));fit(g,recess,'countersunk fixing')}
   const bow=new T.TorusGeometry(.007,.0012,5,14,Math.PI*1.72);bow.rotateX(Math.PI/2);bow.translate(0,.0065,0);fit(bow,stainless,'flat retaining clip');
  }
  probe.material.dispose();
 }
 // Stock rear lid without the removable period wing. The measured boundary
 // from the original fitted rear deck is used for the clean closed panel.
 if(!tail){const rows=[[-1.859,.421,.575],[-1.8,.428,.601],[-1.7,.434,.674],[-1.6,.453,.728],[-1.5,.465,.779],[-1.4,.462,.831],[-1.297,.471,.864]];
  const sample=(z,k)=>{let i=0;while(i<rows.length-2&&z>rows[i+1][0])i++;let t=clamp((z-rows[i][0])/(rows[i+1][0]-rows[i][0]),0,1);return rows[i][k]*(1-t)+rows[i+1][k]*t};
  car.porscheDeck146=painted(grid(54,36,(u,v)=>{const z=-1.859+.562*u,w=sample(z,1),x=(v*2-1)*w,y=sample(z,2)+.018*(1-(x/w)**2);return[x,y,z]},true),'930 rear engine cover');
  const grill=grid(20,14,(u,v)=>{const z=-1.63+.26*u,x=(v*2-1)*.34,y=sample(z,2)+.024;return[x,y,z]},true);mesh(grill,black,deckGroup,'930 rear cooling grille');
  for(let k=0;k<13;k++){const z=-1.62+k*.019;const g=new T.BoxGeometry(.676,.009,.009);g.translate(0,sample(z,2)+.028,z);mesh(g,rubber,deckGroup,'rear grille vane')}
 }
 // Real TBK apron: the front impact bumper's actual molded top and original
 // amber lenses remain, the custom deep lower apron has physical apertures
 // and projectors seated behind the surrounding bodywork.
 if(kit){const surf=(u,v)=>{const s=2*u-1,w=.735+.015*v,x=w*s,y=.121+.027*Math.abs(s)**4+v*(.208-.027*Math.abs(s)**4),z=2.257-.316*Math.abs(s)**4-.032*(1-v)+.014*Math.sin(Math.PI*v);return[x,y,z]};
  const round=(x,y,cx,cy,hw,hh,r)=>{const dx=Math.max(0,Math.abs(x-cx)-hw+r),dy=Math.max(0,Math.abs(y-cy)-hh+r);return dx*dx+dy*dy<r*r&&Math.abs(x-cx)<hw&&Math.abs(y-cy)<hh};
  const holes=(u,v)=>{const [x,y]=surf(u,v);return round(x,y,0,.225,.335,.072,.020)||round(x,y,.535,.214,.137,.070,.040)||round(x,y,-.535,.214,.137,.070,.040)};
  frontPaint.push(grid(132,36,surf,false,holes));
  // Swept sculpted return joins the last apron station to the original front
  // wheel-opening edge. It is the same painted deformable bumper, never a
  // detached black filler or a face floating across the tire.
  for(const sx of [-1,1])frontPaint.push(grid(32,26,(u,v)=>{const a=surf(sx>0?1:0,v),k=u*u*(3-2*u),endX=sx*(.806-.018*(1-v)),endY=.183+.147*v,endZ=1.744+.020*v;return[a[0]+(endX-a[0])*k,a[1]+(endY-a[1])*k,a[2]+(endZ-a[2])*k]},sx>0));
  const xz=(x,y)=>{const t=clamp((y-.121)/.208,0,1),s=x/(.735+.015*t);return 2.257-.316*Math.abs(s)**4-.032*(1-t)+.014*Math.sin(Math.PI*t)};
  const recess=(cx,cy,w,h)=>grid(32,16,(u,v)=>{const x=cx+(2*u-1)*w,y=cy+(2*v-1)*h;return[x,y,xz(x,y)-.052]},false);
  frontHardware.push([recess(0,.225,.335,.074),black,'TBK recessed cooling inlet']);
  for(let k=0;k<7;k++){const x=-.30+.1*k;const g=new T.BoxGeometry(.011,.129,.015);g.translate(x,.225,xz(x,.225)-.041);frontHardware.push([g,fin,'TBK radiator support'])}
  for(let k=0;k<5;k++){const y=.17+k*.026;frontHardware.push([grid(32,1,(u,v)=>{const x=-.322+.644*u;return[x,y+.005*v,xz(x,y)-.036]}),rubber,'TBK cooling grille'])}
  for(const sx of [-1,1]){
   const x=sx*.535,y=.214;frontHardware.push([recess(x,y,.137,.071),black,'TBK projector pocket']);
   const lens=new T.SphereGeometry(1,28,18);lens.scale(.054,.054,.024);lens.translate(x-.020*sx,y,xz(x,y)-.038);frontHardware.push([lens,headInside,'recessed TBK projector reflector']);
   const ring=new T.TorusGeometry(.056,.004,8,36);ring.translate(x-.020*sx,y,xz(x,y)-.028);frontHardware.push([ring,chrome,'TBK projector bezel']);
   // Slightly smoked clear oval cover, flush with the lower bumper contour.
   const cover=grid(36,16,(u,v)=>{const a=2*Math.PI*u,r=v,xx=x+Math.sin(a)*.130*r,yy=y+Math.cos(a)*.065*r;return[xx,yy,xz(xx,yy)-.006]},false);frontHardware.push([cover,lensGlass,'TBK flush projector cover']);
  }
  // Rounded continuation along bottom edge rather than a floating flat splitter.
  frontPaint.push(grid(100,6,(u,v)=>{const p=surf(u,0);return[p[0],p[1]+.002*v,p[2]-.075*v]},true));
 }
 car.bumperF=painted(merge(frontPaint),'930 front impact bumper and TBK apron');car.bumperF.userData.kind='bumper';car.bumperF.userData.end='f';
 car.bumperR=painted(merge(rearPaint),'930 rear bumper and valance');car.bumperR.userData.kind='bumper';car.bumperR.userData.end='r';
 for(const [g,m,n] of frontHardware)mesh(g,m,car.bumperF,n);for(const [g,m,n] of rearHardware)mesh(g,m,car.bumperR,n);for(const [g,m,n] of tailHardware)mesh(g,m,deckGroup,n);
 // No transparent gaps under rear body: actual source valance plus exhaust pipe.
 car.exhaustPos=[new T.Vector3(.55,.235,-2.015)];const pipe=new T.CylinderGeometry(.055,.058,.20,32,1,true);pipe.rotateX(Math.PI/2);pipe.translate(.55,.235,-1.914);mesh(pipe,mat('#61666b',.34,.83),bg,'930 tailpipe');const ring=new T.TorusGeometry(.056,.006,8,36);ring.translate(.55,.235,-2.015);mesh(ring,chrome,bg,'930 tailpipe wall');const hole=new T.CircleGeometry(.051,32);hole.rotateY(Math.PI);hole.translate(.55,.235,-1.962);mesh(hole,black,bg,'930 exhaust interior');if(car.flames?.[0])car.flames[0].position.copy(car.exhaustPos[0]);if(car.bfLight)car.bfLight.position.set(.55,.235,-2.02);
 // The same photographed-style diagonal foil badge as the NPC crew:
 // gold for the unlock car, attached to its actual front and rear bumpers.
 {const foil=mnFoil154(true);mnSticker154(car.bumperR,car.bumperR,d,1,false,foil);mnBonnetScript156(car.porscheBonnet146,car.porscheBonnet146,d,-1,foil)}
 car.porscheWing146=deckGroup;car.porscheEngineView146=on=>{engine.visible=!!on;const a=on?.94:0,h=new T.Vector3(0,.862,-1.297),dv=h.clone().applyAxisAngle(new T.Vector3(1,0,0),a);h.sub(dv);for(const n of [car.porscheDeck146,deckGroup]){n.visible=true;n.rotation.x=a;n.position.copy(h)}};
 car.spots.forEach((s,i)=>s.position.set(i?.609:-.609,.635,1.98));car.porsche148=true;
 // Base source geometry has the authentic lamp surround, fenders, seams and
 // mirrors; custom parts use exactly the same paint shader as other cars.
 return car;
}
