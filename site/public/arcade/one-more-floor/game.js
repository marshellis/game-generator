(()=>{var zg=Object.create;var Gd=Object.defineProperty;var Wg=Object.getOwnPropertyDescriptor;var Gg=Object.getOwnPropertyNames;var Vg=Object.getPrototypeOf,Hg=Object.prototype.hasOwnProperty;var Lt=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(i){throw n=[i],i}};var Xg=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var qg=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Gg(e))!Hg.call(t,s)&&s!==n&&Gd(t,s,{get:()=>e[s],enumerable:!(i=Wg(e,s))||i.enumerable});return t};var Vd=(t,e,n)=>(n=t!=null?zg(Vg(t)):{},qg(e||!t||!t.__esModule?Gd(n,"default",{value:t,enumerable:!0}):n,t));function zn(t){let e=t>>>0;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var $g,Ia,cs=Lt(()=>{$g=(t,e,n)=>Math.max(e,Math.min(n,t)),Ia=class{constructor(e=1){this.rand=zn(e),this.t=0,this.floors=[],this.hearts=1,this.streak=0,this.bestStreak=0,this.perfects=0,this.glues=0,this.sway=0,this.swayV=0,this.wind=0,this.windLeft=0,this.windDir=0,this.nextWind=6,this.phase=0,this.over=!1,this.events=[],this.lean=0,this.balance={lean:0,danger:0,joint:-1},this.newBlock()}get n(){return this.floors.length}emit(e,n={}){this.events.push({type:e,...n})}take(){let e=this.events;return this.events=[],e}widthFor(e){return .9+(3.1-.9)*Math.exp(-e/30)}speedFor(e){return 1.6+e*.032}newBlock(){let e=this.n;this.block={state:"swing",w:this.widthFor(e),x:0,y:0,vy:0,id:e},this.amp=2.7+Math.min(.7,e*.012),this.speed=this.speedFor(e),this.phase=this.rand()<.5?-Math.PI/2:Math.PI/2,this.swing()}swing(){this.block.x=this.amp*Math.sin(this.phase),this.block.y=this.n*1.15+3.1}bend(e){let n=this.n;return n?this.sway*Math.pow((e+1)/n,1.7):0}slope(e){let n=this.n;return n?this.sway*1.7*Math.pow((e+1)/n,.7)/(n*1.15):0}floorX(e){return e<0?0:this.floors[e].x+this.bend(e)}topX(){return this.floorX(this.n-1)}topW(){return this.n?this.floors[this.n-1].w:6}measure(){let e=0,n=0,i=0,s=0,r=-1;for(let a=this.n-1;a>=0;a--){let o=this.floors[a],l=this.floorX(a);e+=o.w,n+=o.w*l;let h=a?this.floors[a-1]:{w:6},u=this.floorX(a-1),c=Math.max(l-o.w/2,u-h.w/2),f=Math.min(l+o.w/2,u+h.w/2),d=(c+f)/2,p=(f-c)/2,_=(n/e-d)/Math.max(.05,p);Math.abs(_)>i&&(i=Math.abs(_),s=_,r=a)}return this.balance={lean:$g(s,-1.2,1.2),danger:i,joint:r},this.balance}drop(){return this.over||this.block.state!=="swing"?!1:(this.block.state="fall",this.block.vy=0,this.emit("drop"),!0)}step(e){if(this.over)return;this.t+=e;let n=this.block,i=this.n,s=2*Math.PI*(.32+1.1/(1+i*.09));this.gust(e),this.swayV+=(-s*s*this.sway-(.5+.5/(1+i*.05))*this.swayV+this.wind)*e,this.sway+=this.swayV*e;let r=.35+Math.min(1.25,i*.03);Math.abs(this.sway)>r&&(this.sway=Math.sign(this.sway)*r,this.swayV*=-.3),n.state==="swing"?(this.phase+=this.speed*e,this.swing()):n.state==="fall"?(n.vy-=46*e,n.y+=n.vy*e,n.y<=i*1.15&&this.land()):n.state==="wait"&&(n.wait-=e,n.wait<=0&&this.newBlock()),this.n>1&&this.measure().danger>=1&&this.collapse(this.balance.joint,"tipped")}gust(e){this.n<15||(this.nextWind-=e,this.nextWind<=0&&(this.windDir=this.rand()<.5?-1:1,this.windLeft=1.6,this.nextWind=7+this.rand()*6,this.emit("wind",{dir:this.windDir})),this.windLeft=Math.max(0,this.windLeft-e),this.wind=this.windLeft>0?this.windDir*Math.min(3.4,.8+this.n*.035):0)}land(){let e=this.block,n=this.n,i=this.topX(),s=e.x-i,r=this.topW()/2;if(e.y=n*1.15,n&&Math.abs(s)>=r*.96){if(this.hearts--,this.streak=0,this.swayV+=Math.sign(s)*.8,this.emit("miss",{x:e.x,y:e.y,w:e.w,dir:Math.sign(s),id:n,hearts:this.hearts}),this.hearts<=0)return this.collapse(Math.max(0,Math.floor(n*.25)),"hearts");e.state="wait",e.wait=.55;return}let a=n>0&&Math.abs(s)<=.17,o=n?this.floors[n-1].x+(a?0:s):e.x*.35;this.floors.push({w:e.w,x:o,id:n}),a?(this.streak++,this.perfects++,this.bestStreak=Math.max(this.bestStreak,this.streak),this.swayV*=.45):(n&&(this.streak=0),this.swayV+=s*(.9+Math.min(1.3,n*.03))),this.emit("land",{floor:this.n,off:s,perfect:a,streak:this.streak,first:n===0}),a&&this.streak%5===0&&this.glue(),e.state="wait",e.wait=.16}glue(){this.glues++;let e=this.floors[0].x;this.floors.forEach(n=>{n.x+=(e-n.x)*.35}),this.sway*=.4,this.swayV=0,this.emit("glue")}revive(){let e=this.floors[0]?.x??0;this.floors.forEach(n=>{n.x=e}),this.over=!1,this.hearts=1,this.sway=this.swayV=this.wind=this.windLeft=0,this.nextWind=6,this.streak=0,this.events=[],this.measure(),this.newBlock()}collapse(e,n){this.over=!0,this.block.state="gone",this.emit("collapse",{joint:e,why:n,dir:Math.sign(this.balance.lean)||1})}}});function Yg(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Jg(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Ha(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function im(){let t=Ha("canvas");return t.style.display="block",t}function Qu(...t){let e="THREE."+t.shift();Jr?Jr("log",e,...t):console.log(e,...t)}function sm(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Xe(...t){t=sm(t);let e="THREE."+t.shift();if(Jr)Jr("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Ve(...t){t=sm(t);let e="THREE."+t.shift();if(Jr)Jr("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function bi(...t){let e=t.join(" ");e in Hd||(Hd[e]=!0,Xe(...t))}function rm(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function oa(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[t&255]+Sn[t>>8&255]+Sn[t>>16&255]+Sn[t>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[n&63|128]+Sn[n>>8&255]+"-"+Sn[n>>16&255]+Sn[n>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function mt(t,e,n){return Math.max(e,Math.min(n,t))}function Kg(t,e){return(t%e+e)%e}function Xh(t,e,n){return(1-n)*t+n*e}function ah(t){return Math.pow(2,Math.floor(Math.log2(t)))}function ef(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jg(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=ef(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Qg(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=ef(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}function ey(){let t={enabled:!0,workingColorSpace:Ga,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ct&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ga]:{primaries:e,whitePoint:i,transfer:Va,toXYZ:qd,fromXYZ:$d,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:qd,fromXYZ:$d,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),t}function Zi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function qr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}function Yh(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Yl.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}function Qh(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}function ou(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){$s.fromArray(t,r);let o=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=e.dot($s),h=n.dot($s),u=i.dot($s);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}function yy(t,e,n,i,s,r,a,o){let l;if(e.side===kn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===bs,o),l===null)return null;El.copy(o),El.applyMatrix4(t.matrixWorld);let h=n.ray.origin.distanceTo(El);return h<n.near||h>n.far?null:{distance:h,point:El.clone(),object:t}}function Cl(t,e,n,i,s,r,a,o,l,h){t.getVertexAttribute("position",o,_l),t.getVertexAttribute("position",l,bl),t.getVertexAttribute("position",h,Ml);let u=yy(t,e,n,i,_l,bl,Ml,op);if(u){let c=new z;Ya.getBarycoord(op,_l,bl,Ml,c),s&&(t.getVertexAttribute("uv",o,Sl),t.getVertexAttribute("uv",l,wl),t.getVertexAttribute("uv",h,Tl),u.uv=new ue().addScaledVector(Sl,c.x).addScaledVector(wl,c.y).addScaledVector(Tl,c.z)),r&&(t.getVertexAttribute("uv1",o,Sl),t.getVertexAttribute("uv1",l,wl),t.getVertexAttribute("uv1",h,Tl),u.uv1=new ue().addScaledVector(Sl,c.x).addScaledVector(wl,c.y).addScaledVector(Tl,c.z)),a&&(t.getVertexAttribute("normal",o,sp),t.getVertexAttribute("normal",l,rp),t.getVertexAttribute("normal",h,ap),u.normal=new z().addScaledVector(sp,c.x).addScaledVector(rp,c.y).addScaledVector(ap,c.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new z,materialIndex:0};Ya.getNormal(_l,bl,Ml,f.normal),u.face=f,u.barycoord=c}return u}function tf(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,u,c){let f=(a-r)/h-(o-r)/(h+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+c)+(l-o)/c;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}function dp(t,e,n,i,s){let r=(i-e)*.5,a=(s-n)*.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function _y(t,e){let n=1-t;return n*n*e}function by(t,e){return 2*(1-t)*t*e}function My(t,e){return t*t*e}function Ba(t,e,n,i){return _y(t,e)+by(t,n)+My(t,i)}function Sy(t,e){let n=1-t;return n*n*n*e}function wy(t,e){let n=1-t;return 3*n*n*t*e}function Ty(t,e){return 3*(1-t)*t*t*e}function Ay(t,e){return t*t*t*e}function za(t,e,n,i,s){return Sy(t,e)+wy(t,n)+Ty(t,i)+Ay(t,s)}function Ey(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=lm(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(i&&(r=Ly(t,e,r,n)),t.length>80*n){o=t[0],l=t[1];let u=o,c=l;for(let f=n;f<s;f+=n){let d=t[f],p=t[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>c&&(c=p)}h=Math.max(u-o,c-l),h=h!==0?32767/h:0}return lo(r,a,n,o,l,h,0),a}function lm(t,e,n,i,s){let r;if(s===Vy(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=pp(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=pp(a/i|0,t[a],t[a+1],r);return r&&na(r,r.next)&&(ho(r),r=r.next),r}function js(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(na(n,n.next)||Xt(n.prev,n,n.next)===0)){if(ho(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function lo(t,e,n,i,s,r,a){if(!t)return;!a&&r&&Dy(t,i,s,r);let o=t;for(;t.prev!==t.next;){let l=t.prev,h=t.next;if(r?Ry(t,i,s,r):Cy(t)){e.push(l.i,t.i,h.i),ho(t),t=h.next,o=h.next;continue}if(t=h,t===o){a?a===1?(t=Py(js(t),e),lo(t,e,n,i,s,r,2)):a===2&&Iy(t,e,n,i,s,r):lo(js(t),e,n,i,s,r,1);break}}}function Cy(t){let e=t.prev,n=t,i=t.next;if(Xt(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,h=i.y,u=Math.min(s,r,a),c=Math.min(o,l,h),f=Math.max(s,r,a),d=Math.max(o,l,h),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=c&&p.y<=d&&Oa(s,o,r,l,a,h,p.x,p.y)&&Xt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ry(t,e,n,i){let s=t.prev,r=t,a=t.next;if(Xt(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,u=s.y,c=r.y,f=a.y,d=Math.min(o,l,h),p=Math.min(u,c,f),_=Math.max(o,l,h),g=Math.max(u,c,f),m=Mu(d,p,e,n,i),v=Mu(_,g,e,n,i),x=t.prevZ,b=t.nextZ;for(;x&&x.z>=m&&b&&b.z<=v;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Oa(o,u,l,c,h,f,x.x,x.y)&&Xt(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=d&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Oa(o,u,l,c,h,f,b.x,b.y)&&Xt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Oa(o,u,l,c,h,f,x.x,x.y)&&Xt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=v;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Oa(o,u,l,c,h,f,b.x,b.y)&&Xt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Py(t,e){let n=t;do{let i=n.prev,s=n.next.next;!na(i,s)&&hm(i,n,n.next,s)&&co(i,s)&&co(s,i)&&(e.push(i.i,n.i,s.i),ho(n),ho(n.next),n=t=s),n=n.next}while(n!==t);return js(n)}function Iy(t,e,n,i,s,r){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zy(a,o)){let l=um(a,o);a=js(a,a.next),l=js(l,l.next),lo(a,e,n,i,s,r,0),lo(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function Ly(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,h=lm(t,o,l,i,!1);h===h.next&&(h.steiner=!0),s.push(By(h))}s.sort(Ny);for(let r=0;r<s.length;r++)n=ky(s[r],n);return n}function Ny(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}return n}function ky(t,e){let n=Uy(t,e);if(!n)return e;let i=um(n,t);return js(i,i.next),js(n,n.next)}function Uy(t,e){let n=e,i=t.x,s=t.y,r=-1/0,a;if(na(t,n))return n;do{if(na(t,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let c=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(c<=i&&c>r&&(r=c,a=n.x<n.next.x?n:n.next,c===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,h=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&cm(s<h?i:r,s,l,h,s<h?r:i,s,n.x,n.y)){let c=Math.abs(s-n.y)/(i-n.x);co(n,t)&&(c<u||c===u&&(n.x>a.x||n.x===a.x&&Fy(a,n)))&&(a=n,u=c)}n=n.next}while(n!==o);return a}function Fy(t,e){return Xt(t.prev,t,e.prev)<0&&Xt(e.next,t,t.next)<0}function Dy(t,e,n,i){let s=t;do s.z===0&&(s.z=Mu(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Oy(s)}function Oy(t){let e,n=1;do{let i=t,s;t=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let h=0;h<n&&(o++,a=a.nextZ,!!a);h++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(e>1);return t}function Mu(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function By(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function cm(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Oa(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&cm(t,e,n,i,s,r,a,o)}function zy(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Wy(t,e)&&(co(t,e)&&co(e,t)&&Gy(t,e)&&(Xt(t.prev,t,e.prev)||Xt(t,e.prev,e))||na(t,e)&&Xt(t.prev,t,t.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function na(t,e){return t.x===e.x&&t.y===e.y}function hm(t,e,n,i){let s=Ll(Xt(t,e,n)),r=Ll(Xt(t,e,i)),a=Ll(Xt(n,i,t)),o=Ll(Xt(n,i,e));return!!(s!==r&&a!==o||s===0&&Il(t,n,e)||r===0&&Il(t,i,e)||a===0&&Il(n,t,i)||o===0&&Il(n,e,i))}function Il(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Ll(t){return t>0?1:t<0?-1:0}function Wy(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&hm(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function co(t,e){return Xt(t.prev,t,t.next)<0?Xt(t,e,t.next)>=0&&Xt(t,t.prev,e)>=0:Xt(t,e,t.prev)<0||Xt(t,t.next,e)<0}function Gy(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function um(t,e){let n=Su(t.i,t.x,t.y),i=Su(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function pp(t,e,n,i){let s=Su(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ho(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Su(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vy(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}function mp(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function gp(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}function Xy(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}function sr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(yp(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(yp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Tn(t){let e={};for(let n=0;n<t.length;n++){let i=sr(t[n]);for(let s in i)e[s]=i[s]}return e}function yp(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function qy(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function nf(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}function Vr(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Nl(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}function dm(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function Zy(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function Jy(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=dm(r,e,n,i,s)-t;if(Math.abs(o)<1e-10)break;let l=Zy(r,e,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function xp(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function vp(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}function af(t,e,n,i){let s=rx(i);switch(n){case $u:return t*e;case Tc:return t*e/s.components*s.byteLength;case Ac:return t*e/s.components*s.byteLength;case Ss:return t*e*2/s.components*s.byteLength;case Ec:return t*e*2/s.components*s.byteLength;case Yu:return t*e*3/s.components*s.byteLength;case pi:return t*e*4/s.components*s.byteLength;case Cc:return t*e*4/s.components*s.byteLength;case So:case wo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case To:case Ao:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Lc:return Math.max(t,16)*Math.max(e,8)/4;case Rc:case Ic:return Math.max(t,8)*Math.max(e,8)/2;case Nc:case kc:case Fc:case Dc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Uc:case Eo:case Oc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case qc:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Qc:case eh:case th:return Math.ceil(t/4)*Math.ceil(e/4)*16;case nh:case ih:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Co:case sh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function rx(t){switch(t){case Dn:case Vu:return{byteLength:1,components:1};case aa:case Hu:case di:return{byteLength:2,components:1};case Sc:case wc:return{byteLength:2,components:4};case fi:case Mc:case qn:return{byteLength:4,components:1};case Xu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}var wp,Cu,Tp,Qs,Ap,sa,bs,kn,Ai,er,ra,_o,Ru,Pu,Ep,tr,Cp,Rp,Pp,Ip,Lp,Np,kp,Up,Iu,Lu,Fp,Dp,Op,Bp,zp,Wp,Gp,Vp,Hp,Bl,zl,Wl,$r,Gl,Vl,Hl,Xl,Nu,Xp,qp,Ei,ku,Uu,Fu,Du,Ou,Bu,zu,Wu,es,Ms,bo,Mo,Ks,_i,Yr,qt,bc,Gu,Ln,$p,nr,Dn,Vu,Hu,aa,Mc,fi,qn,di,Sc,wc,ir,Xu,qu,$u,Yu,pi,Mi,Ci,Tc,Ac,Ss,Ec,Cc,So,wo,To,Ao,Rc,Pc,Ic,Lc,Nc,kc,Uc,Fc,Dc,Eo,Oc,Bc,zc,Wc,Gc,Vc,Hc,Xc,qc,$c,Yc,Zc,Jc,Kc,jc,Qc,eh,th,nh,ih,Co,sh,Wa,ql,Dl,yu,xu,vu,_u,Yp,rh,Zp,ts,yn,Ga,Va,Ct,Ol,Jp,Kp,jp,Qp,Zu,em,tm,Ju,Ku,nm,ju,Zn,Zr,Zg,Hd,Jr,am,Si,Sn,Hh,$l,ue,wi,z,qh,Xd,Ke,$h,qd,$d,vt,Lr,Yl,ty,Kr,ny,Zh,Nn,Ft,Zl,Vn,Xa,Jl,Rt,Nr,si,iy,sy,hs,cl,Wn,Yd,Zd,Ji,qa,ry,Jd,kr,Hi,hl,La,ay,oy,Kd,jd,Qd,ep,ly,Ur,Jh,Kh,jh,xn,Jn,cy,jr,om,ri,Xs,Qe,wn,$a,ai,Xi,eu,qi,Fr,Dr,tp,tu,nu,iu,su,ru,au,Ya,Ti,$i,oi,ul,Or,Br,zr,us,fs,qs,Na,fl,dl,$s,hy,en,pl,uy,ci,Za,Ja,tn,fy,ka,lu,ps,dy,Yn,cu,Wr,Gn,Ua,xi,ml,gl,hi,hu,py,my,li,gy,ms,Yi,uu,yl,xl,Kl,Ki,np,Ys,vl,ip,_l,bl,Ml,sp,rp,ap,Sl,wl,Tl,fu,Al,op,El,Kt,Ka,ja,Gr,lp,Rl,cp,xy,Fa,Da,Qr,Zs,vy,Pl,gs,hp,jl,Qa,ys,ji,eo,to,Kn,no,Ql,Hn,ea,ec,up,fp,du,pu,mu,tc,io,nc,so,ic,ro,sc,ao,bu,rc,oo,ta,wu,Js,uo,Hy,fo,Qi,fm,$y,Yy,jn,ac,ui,oc,lc,xs,cc,hc,uc,fc,Xn,vs,dc,pc,mc,po,_s,gc,yc,pm,xc,mo,go,gu,_p,bp,vc,kl,Ul,vi,yo,ds,Mp,Sp,In,xo,Tu,vo,Hr,Xr,ia,_c,sf,Ky,rf,jy,Qy,ex,tx,nx,ix,sx,Fl,Au,zt,sS,Eu,of=Lt(()=>{wp=0,Cu=1,Tp=2,Qs=1,Ap=2,sa=3,bs=0,kn=1,Ai=2,er=0,ra=1,_o=2,Ru=3,Pu=4,Ep=5,tr=100,Cp=101,Rp=102,Pp=103,Ip=104,Lp=200,Np=201,kp=202,Up=203,Iu=204,Lu=205,Fp=206,Dp=207,Op=208,Bp=209,zp=210,Wp=211,Gp=212,Vp=213,Hp=214,Bl=0,zl=1,Wl=2,$r=3,Gl=4,Vl=5,Hl=6,Xl=7,Nu=0,Xp=1,qp=2,Ei=0,ku=1,Uu=2,Fu=3,Du=4,Ou=5,Bu=6,zu=7,Wu=300,es=301,Ms=302,bo=303,Mo=304,Ks=1e3,_i=1001,Yr=1002,qt=1003,bc=1004,Gu=1005,Ln=1006,$p=1007,nr=1008,Dn=1009,Vu=1010,Hu=1011,aa=1012,Mc=1013,fi=1014,qn=1015,di=1016,Sc=1017,wc=1018,ir=1020,Xu=35902,qu=35899,$u=1021,Yu=1022,pi=1023,Mi=1026,Ci=1027,Tc=1028,Ac=1029,Ss=1030,Ec=1031,Cc=1033,So=33776,wo=33777,To=33778,Ao=33779,Rc=35840,Pc=35841,Ic=35842,Lc=35843,Nc=36196,kc=37492,Uc=37496,Fc=37488,Dc=37489,Eo=37490,Oc=37491,Bc=37808,zc=37809,Wc=37810,Gc=37811,Vc=37812,Hc=37813,Xc=37814,qc=37815,$c=37816,Yc=37817,Zc=37818,Jc=37819,Kc=37820,jc=37821,Qc=36492,eh=36494,th=36495,nh=36283,ih=36284,Co=36285,sh=36286,Wa=2300,ql=2301,Dl=2302,yu=2303,xu=2400,vu=2401,_u=2402,Yp=3200,rh=0,Zp=1,ts="",yn="srgb",Ga="srgb-linear",Va="linear",Ct="srgb",Ol=7680,Jp=519,Kp=512,jp=513,Qp=514,Zu=515,em=516,tm=517,Ju=518,Ku=519,nm=35044,ju="300 es",Zn=2e3,Zr=2001;Zg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zg.Float16Array=Float16Array);Hd={},Jr=null;am={[Bl]:Bl,[Wl]:Hl,[Gl]:Gl,[$r]:Vl,[zl]:zl,[Hl]:Wl,[Xl]:Xl,[Vl]:$r},Si=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hh=Math.PI/180,$l=180/Math.PI;ue=class{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=mt(this.x,e.x,n.x),this.y=mt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=mt(this.x,e,n),this.y=mt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wi=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],h=i[s+1],u=i[s+2],c=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(c!==_||l!==f||h!==d||u!==p){let g=l*f+h*d+u*p+c*_;g<0&&(f=-f,d=-d,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),x=Math.sin(v);m=Math.sin(m*v)/x,o=Math.sin(o*v)/x,l=l*m+f*o,h=h*m+d*o,u=u*m+p*o,c=c*m+_*o}else{l=l*m+f*o,h=h*m+d*o,u=u*m+p*o,c=c*m+_*o;let v=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=v,h*=v,u*=v,c*=v}}e[n]=l,e[n+1]=h,e[n+2]=u,e[n+3]=c}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],u=i[s+3],c=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[n]=o*p+u*c+l*d-h*f,e[n+1]=l*p+u*f+h*c-o*d,e[n+2]=h*p+u*d+o*f-l*c,e[n+3]=u*p-o*c-l*f-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),u=o(s/2),c=o(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*c+h*d*p,this._y=h*d*c-f*u*p,this._z=h*u*p+f*d*c,this._w=h*u*c-f*d*p;break;case"YXZ":this._x=f*u*c+h*d*p,this._y=h*d*c-f*u*p,this._z=h*u*p-f*d*c,this._w=h*u*c+f*d*p;break;case"ZXY":this._x=f*u*c-h*d*p,this._y=h*d*c+f*u*p,this._z=h*u*p+f*d*c,this._w=h*u*c-f*d*p;break;case"ZYX":this._x=f*u*c-h*d*p,this._y=h*d*c+f*u*p,this._z=h*u*p-f*d*c,this._w=h*u*c+f*d*p;break;case"YZX":this._x=f*u*c+h*d*p,this._y=h*d*c+f*u*p,this._z=h*u*p-f*d*c,this._w=h*u*c-f*d*p;break;case"XZY":this._x=f*u*c-h*d*p,this._y=h*d*c-f*u*p,this._z=h*u*p+f*d*c,this._w=h*u*c+f*d*p;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],h=n[2],u=n[6],c=n[10],f=i+o+c;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(i>o&&i>c){let d=2*Math.sqrt(1+i-o-c);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>c){let d=2*Math.sqrt(1+o-i-c);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+c-i-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,h=n._z,u=n._w;return this._x=i*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-i*h,this._z=r*u+a*h+i*l-s*o,this._w=a*u-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,n=Math.sin(n*h)/u,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Xd.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Xd.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),u=2*(o*n-r*s),c=2*(r*i-a*n);return this.x=n+l*h+a*c-o*u,this.y=i+l*u+o*h-r*c,this.z=s+l*c+r*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=mt(this.x,e.x,n.x),this.y=mt(this.y,e.y,n.y),this.z=mt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=mt(this.x,e,n),this.y=mt(this.y,e,n),this.z=mt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qh.copy(this).projectOnVector(e),this.sub(qh)}reflect(e){return this.sub(qh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qh=new z,Xd=new wi,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,n,i,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,h)}set(e,n,i,s,r,a,o,l,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=n,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],u=i[4],c=i[7],f=i[2],d=i[5],p=i[8],_=s[0],g=s[3],m=s[6],v=s[1],x=s[4],b=s[7],S=s[2],M=s[5],y=s[8];return r[0]=a*_+o*v+l*S,r[3]=a*g+o*x+l*M,r[6]=a*m+o*b+l*y,r[1]=h*_+u*v+c*S,r[4]=h*g+u*x+c*M,r[7]=h*m+u*b+c*y,r[2]=f*_+d*v+p*S,r[5]=f*g+d*x+p*M,r[8]=f*m+d*b+p*y,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return n*a*u-n*o*h-i*r*u+i*o*l+s*r*h-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=u*a-o*h,f=o*l-u*r,d=h*r-a*l,p=n*c+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=c*_,e[1]=(s*h-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(u*n-s*l)*_,e[5]=(s*r-o*n)*_,e[6]=d*_,e[7]=(i*l-h*n)*_,e[8]=(a*n-i*r)*_,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+n,0,0,1),this}scale(e,n){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($h.makeScale(e,n)),this}rotate(e){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($h.makeRotation(-e)),this}translate(e,n){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($h.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$h=new Ke,qd=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);vt=ey();Yl=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Lr===void 0&&(Lr=Ha("canvas")),Lr.width=e.width,Lr.height=e.height;let s=Lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Lr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Ha("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Zi(n[i]/255)*255):n[i]=Zi(n[i]);return{data:n,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ty=0,Kr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=oa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yh(s[a].image)):r.push(Yh(s[a]))}else r=Yh(s);i.url=r}return n||(e.images[this.uuid]=i),i}};ny=0,Zh=new z,Nn=class t extends Si{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=_i,s=_i,r=Ln,a=nr,o=pi,l=Dn,h=t.DEFAULT_ANISOTROPY,u=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=oa(),this.name="",this.source=new Kr(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){Xe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Xe(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ks:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ks:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Wu;Nn.DEFAULT_ANISOTROPY=1;Ft=class{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let n=mt(e.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,h=l[0],u=l[4],c=l[8],f=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(c-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(c+_)<.1&&Math.abs(p+g)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(h+1)/2,b=(d+1)/2,S=(m+1)/2,M=(u+f)/4,y=(c+_)/4,w=(p+g)/4;return x>b&&x>S?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=M/i,r=y/i):b>S?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=y/r,s=w/r),this.set(i,s,r,n),this}let v=Math.sqrt((g-p)*(g-p)+(c-_)*(c-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(c-_)/v,this.z=(f-u)/v,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=mt(this.x,e.x,n.x),this.y=mt(this.y,e.y,n.y),this.z=mt(this.z,e.z,n.z),this.w=mt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=mt(this.x,e,n),this.y=mt(this.y,e,n),this.z=mt(this.z,e,n),this.w=mt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zl=class extends Si{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ft(0,0,e,n),this.scissorTest=!1,this.viewport=new Ft(0,0,e,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:e,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new Kr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Zl{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Xa=class extends Nn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Jl=class extends Nn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Rt=class t{static{this.prototype.isMatrix4=!0}constructor(e,n,i,s,r,a,o,l,h,u,c,f,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,h,u,c,f,d,p,_,g)}set(e,n,i,s,r,a,o,l,h,u,c,f,d,p,_,g){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=u,m[10]=c,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,s=1/Nr.setFromMatrixColumn(e,0).length(),r=1/Nr.setFromMatrixColumn(e,1).length(),a=1/Nr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*c,p=o*u,_=o*c;n[0]=l*u,n[4]=-l*c,n[8]=h,n[1]=d+p*h,n[5]=f-_*h,n[9]=-o*l,n[2]=_-f*h,n[6]=p+d*h,n[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*c,p=h*u,_=h*c;n[0]=f+_*o,n[4]=p*o-d,n[8]=a*h,n[1]=a*c,n[5]=a*u,n[9]=-o,n[2]=d*o-p,n[6]=_+f*o,n[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*c,p=h*u,_=h*c;n[0]=f-_*o,n[4]=-a*c,n[8]=p+d*o,n[1]=d+p*o,n[5]=a*u,n[9]=_-f*o,n[2]=-a*h,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*c,p=o*u,_=o*c;n[0]=l*u,n[4]=p*h-d,n[8]=f*h+_,n[1]=l*c,n[5]=_*h+f,n[9]=d*h-p,n[2]=-h,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*h,p=o*l,_=o*h;n[0]=l*u,n[4]=_-f*c,n[8]=p*c+d,n[1]=c,n[5]=a*u,n[9]=-o*u,n[2]=-h*u,n[6]=d*c+p,n[10]=f-_*c}else if(e.order==="XZY"){let f=a*l,d=a*h,p=o*l,_=o*h;n[0]=l*u,n[4]=-c,n[8]=h*u,n[1]=f*c+_,n[5]=a*u,n[9]=d*c-p,n[2]=p*c-d,n[6]=o*u,n[10]=_*c+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(iy,e,sy)}lookAt(e,n,i){let s=this.elements;return Wn.subVectors(e,n),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),hs.crossVectors(i,Wn),hs.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),hs.crossVectors(i,Wn)),hs.normalize(),cl.crossVectors(Wn,hs),s[0]=hs.x,s[4]=cl.x,s[8]=Wn.x,s[1]=hs.y,s[5]=cl.y,s[9]=Wn.y,s[2]=hs.z,s[6]=cl.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],u=i[1],c=i[5],f=i[9],d=i[13],p=i[2],_=i[6],g=i[10],m=i[14],v=i[3],x=i[7],b=i[11],S=i[15],M=s[0],y=s[4],w=s[8],A=s[12],T=s[1],E=s[5],I=s[9],P=s[13],N=s[2],k=s[6],F=s[10],D=s[14],$=s[3],H=s[7],Z=s[11],se=s[15];return r[0]=a*M+o*T+l*N+h*$,r[4]=a*y+o*E+l*k+h*H,r[8]=a*w+o*I+l*F+h*Z,r[12]=a*A+o*P+l*D+h*se,r[1]=u*M+c*T+f*N+d*$,r[5]=u*y+c*E+f*k+d*H,r[9]=u*w+c*I+f*F+d*Z,r[13]=u*A+c*P+f*D+d*se,r[2]=p*M+_*T+g*N+m*$,r[6]=p*y+_*E+g*k+m*H,r[10]=p*w+_*I+g*F+m*Z,r[14]=p*A+_*P+g*D+m*se,r[3]=v*M+x*T+b*N+S*$,r[7]=v*y+x*E+b*k+S*H,r[11]=v*w+x*I+b*F+S*Z,r[15]=v*A+x*P+b*D+S*se,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],u=e[2],c=e[6],f=e[10],d=e[14],p=e[3],_=e[7],g=e[11],m=e[15],v=l*d-h*f,x=o*d-h*c,b=o*f-l*c,S=a*d-h*u,M=a*f-l*u,y=a*c-o*u;return n*(_*v-g*x+m*b)-i*(p*v-g*S+m*M)+s*(p*x-_*S+m*y)-r*(p*b-_*M+g*y)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],u=e[10];return n*(a*u-o*h)-i*(r*u-o*l)+s*(r*h-a*l)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=e[9],f=e[10],d=e[11],p=e[12],_=e[13],g=e[14],m=e[15],v=n*o-i*a,x=n*l-s*a,b=n*h-r*a,S=i*l-s*o,M=i*h-r*o,y=s*h-r*l,w=u*_-c*p,A=u*g-f*p,T=u*m-d*p,E=c*g-f*_,I=c*m-d*_,P=f*m-d*g,N=v*P-x*I+b*E+S*T-M*A+y*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/N;return e[0]=(o*P-l*I+h*E)*k,e[1]=(s*I-i*P-r*E)*k,e[2]=(_*y-g*M+m*S)*k,e[3]=(f*M-c*y-d*S)*k,e[4]=(l*T-a*P-h*A)*k,e[5]=(n*P-s*T+r*A)*k,e[6]=(g*b-p*y-m*x)*k,e[7]=(u*y-f*b+d*x)*k,e[8]=(a*I-o*T+h*w)*k,e[9]=(i*T-n*I-r*w)*k,e[10]=(p*M-_*b+m*v)*k,e[11]=(c*b-u*M-d*v)*k,e[12]=(o*A-a*E-l*w)*k,e[13]=(n*E-i*A+s*w)*k,e[14]=(_*x-p*S-g*v)*k,e[15]=(u*S-c*x+f*v)*k,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,u=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+i,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,h=r+r,u=a+a,c=o+o,f=r*h,d=r*u,p=r*c,_=a*u,g=a*c,m=o*c,v=l*h,x=l*u,b=l*c,S=i.x,M=i.y,y=i.z;return s[0]=(1-(_+m))*S,s[1]=(d+b)*S,s[2]=(p-x)*S,s[3]=0,s[4]=(d-b)*M,s[5]=(1-(f+m))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+x)*y,s[9]=(g-v)*y,s[10]=(1-(f+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Nr.set(s[0],s[1],s[2]).length(),o=Nr.set(s[4],s[5],s[6]).length(),l=Nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let h=1/a,u=1/o,c=1/l;return si.elements[0]*=h,si.elements[1]*=h,si.elements[2]*=h,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=c,si.elements[9]*=c,si.elements[10]*=c,n.setFromRotationMatrix(si),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,s,r,a,o=Zn,l=!1){let h=this.elements,u=2*r/(n-e),c=2*r/(i-s),f=(n+e)/(n-e),d=(i+s)/(i-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Zn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Zr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=c,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=Zn,l=!1){let h=this.elements,u=2/(n-e),c=2/(i-s),f=-(n+e)/(n-e),d=-(i+s)/(i-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Zn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Zr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=c,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Nr=new z,si=new Rt,iy=new z(0,0,0),sy=new z(1,1,1),hs=new z,cl=new z,Wn=new z,Yd=new Rt,Zd=new wi,Ji=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],c=s[2],f=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yd,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ry=0,Jd=new z,kr=new wi,Hi=new Rt,hl=new z,La=new z,ay=new z,oy=new wi,Kd=new z(1,0,0),jd=new z(0,1,0),Qd=new z(0,0,1),ep={type:"added"},ly={type:"removed"},Ur={type:"childadded",child:null},Jh={type:"childremoved",child:null},Kh=!0,jh=!0,xn=class t extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new z,n=new Ji,i=new wi,s=new z(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new Ke}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=Kh,this.matrixWorldAutoUpdate=jh,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return kr.setFromAxisAngle(e,n),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,n){return kr.setFromAxisAngle(e,n),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis(jd,e)}rotateZ(e){return this.rotateOnAxis(Qd,e)}translateOnAxis(e,n){return Jd.copy(e).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis(jd,e)}translateZ(e){return this.translateOnAxis(Qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?hl.copy(e):hl.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(La,hl,this.up):Hi.lookAt(hl,La,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(Hi),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ep),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(ly),Jh.child=e,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ep),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,e,ay),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,oy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let c=l[h];r(e.shapes,c)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),u=a(e.images),c=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh=e}};xn.DEFAULT_UP=new z(0,1,0);Jn=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},cy={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let _ of e.hand.values()){let g=n.getJointPose(_,i),m=this._getHandJoint(h,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],f=u.position.distanceTo(c.position),d=.02,p=.005;h.inputState.pinching&&f>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Jn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Xs={h:0,s:0,l:0};Qe=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=vt.workingColorSpace){return this.r=e,this.g=n,this.b=i,vt.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=vt.workingColorSpace){if(e=Kg(e,1),n=mt(n,0,1),i=mt(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=Qh(a,r,e+1/3),this.g=Qh(a,r,e),this.b=Qh(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,n=yn){function i(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=yn){let i=om[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return vt.workingToColorSpace(wn.copy(this),e),Math.round(mt(wn.r*255,0,255))*65536+Math.round(mt(wn.g*255,0,255))*256+Math.round(mt(wn.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=vt.workingColorSpace){vt.workingToColorSpace(wn.copy(this),n);let i=wn.r,s=wn.g,r=wn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let c=a-o;switch(h=u<=.5?c/(a+o):c/(2-a-o),a){case i:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-i)/c+2;break;case r:l=(i-s)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,n=vt.workingColorSpace){return vt.workingToColorSpace(wn.copy(this),n),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=yn){vt.workingToColorSpace(wn.copy(this),e);let n=wn.r,i=wn.g,s=wn.b;return e!==yn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+n,ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ri),e.getHSL(Xs),ri.s===0&&(ri.h=Xs.h),Xs.s===0&&(Xs.h=ri.h);let i=Xh(ri.h,Xs.h,n),s=Xh(ri.s,Xs.s,n),r=Xh(ri.l,Xs.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Qe;Qe.NAMES=om;$a=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},ai=new z,Xi=new z,eu=new z,qi=new z,Fr=new z,Dr=new z,tp=new z,tu=new z,nu=new z,iu=new z,su=new Ft,ru=new Ft,au=new Ft,Ya=class t{constructor(e=new z,n=new z,i=new z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),ai.subVectors(e,n),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){ai.subVectors(s,n),Xi.subVectors(i,n),eu.subVectors(e,n);let a=ai.dot(ai),o=ai.dot(Xi),l=ai.dot(eu),h=Xi.dot(Xi),u=Xi.dot(eu),c=a*h-o*o;if(c===0)return r.set(0,0,0),null;let f=1/c,d=(h*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return su.setScalar(0),ru.setScalar(0),au.setScalar(0),su.fromBufferAttribute(e,n),ru.fromBufferAttribute(e,i),au.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(su,r.x),a.addScaledVector(ru,r.y),a.addScaledVector(au,r.z),a}static isFrontFacing(e,n,i,s){return ai.subVectors(i,n),Xi.subVectors(e,n),ai.cross(Xi).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),ai.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;Fr.subVectors(s,i),Dr.subVectors(r,i),tu.subVectors(e,i);let l=Fr.dot(tu),h=Dr.dot(tu);if(l<=0&&h<=0)return n.copy(i);nu.subVectors(e,s);let u=Fr.dot(nu),c=Dr.dot(nu);if(u>=0&&c<=u)return n.copy(s);let f=l*c-u*h;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),n.copy(i).addScaledVector(Fr,a);iu.subVectors(e,r);let d=Fr.dot(iu),p=Dr.dot(iu);if(p>=0&&d<=p)return n.copy(r);let _=d*h-l*p;if(_<=0&&h>=0&&p<=0)return o=h/(h-p),n.copy(i).addScaledVector(Dr,o);let g=u*p-d*c;if(g<=0&&c-u>=0&&d-p>=0)return tp.subVectors(r,s),o=(c-u)/(c-u+(d-p)),n.copy(s).addScaledVector(tp,o);let m=1/(g+_+f);return a=_*m,o=f*m,n.copy(i).addScaledVector(Fr,a).addScaledVector(Dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(oi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(oi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=oi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ul.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ul.copy(i.boundingBox)),ul.applyMatrix4(e.matrixWorld),this.union(ul)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Na),fl.subVectors(this.max,Na),Or.subVectors(e.a,Na),Br.subVectors(e.b,Na),zr.subVectors(e.c,Na),!ou(hy,Or,Br,zr,fl)))return!1;us.subVectors(Br,Or),fs.subVectors(zr,Br),qs.subVectors(Or,zr);let n=[0,-us.z,us.y,0,-fs.z,fs.y,0,-qs.z,qs.y,us.z,0,-us.x,fs.z,0,-fs.x,qs.z,0,-qs.x,-us.y,us.x,0,-fs.y,fs.x,0,-qs.y,qs.x,0];return ou(n,Or,Br,zr,fl)?(dl.crossVectors(us,fs),n=[dl.x,dl.y,dl.z],ou(n,Or,Br,zr,fl)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new z,new z,new z,new z,new z,new z,new z,new z],oi=new z,ul=new Ti,Or=new z,Br=new z,zr=new z,us=new z,fs=new z,qs=new z,Na=new z,fl=new z,dl=new z,$s=new z,hy=[1,0,0,0,1,0,0,0,1];en=new z,pl=new ue,uy=0,ci=class extends Si{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uy++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=nm,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?ef(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)pl.fromBufferAttribute(this,n),pl.applyMatrix3(e),this.setXY(n,pl.x,pl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyMatrix3(e),this.setXYZ(n,en.x,en.y,en.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyMatrix4(e),this.setXYZ(n,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyNormalMatrix(e),this.setXYZ(n,en.x,en.y,en.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.transformDirection(e),this.setXYZ(n,en.x,en.y,en.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):jg(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):Qg(e,this.array)}},Za=class extends ci{constructor(e,n,i){super(new Uint16Array(e),n,i)}},Ja=class extends ci{constructor(e,n,i){super(new Uint32Array(e),n,i)}},tn=class extends ci{constructor(e,n,i){super(new Float32Array(e),n,i)}},fy=new Ti,ka=new z,lu=new z,ps=class{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):fy.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);let n=ka.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(ka,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(lu)),this.expandByPoint(ka.copy(e.center).sub(lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dy=0,Yn=new Rt,cu=new xn,Wr=new z,Gn=new Ti,Ua=new Ti,xi=new z,ml=new z,gl=new z,hi=class t extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yg(e)?Ja:Za)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,n,i){return Yn.makeTranslation(e,n,i),this.applyMatrix4(Yn),this}scale(e,n,i){return Yn.makeScale(e,n,i),this.applyMatrix4(Yn),this}lookAt(e){return cu.lookAt(e),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tn(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ml.addVectors(this.boundingBox.min,Gn.min),gl.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(ml),this.boundingBox.expandByPoint(gl)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];Ua.setFromBufferAttribute(o),this.morphTargetsRelative?(ml.addVectors(Gn.min,Ua.min),gl.addVectors(Gn.max,Ua.max),Gn.expandByPoint(ml),Gn.expandByPoint(gl)):(Gn.expandByPoint(Ua.min),Gn.expandByPoint(Ua.max))}Gn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)xi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xi));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)xi.fromBufferAttribute(o,h),l&&(Wr.fromBufferAttribute(e,h),xi.add(Wr)),s=Math.max(s,i.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ci(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new z,l[A]=new z;let u=new z,c=new z,f=new z,d=new ue,p=new ue,_=new ue,g=new z,m=new z;function v(A,T,E){h[A]=h[T]=h[E]=1,u.fromBufferAttribute(i,A),c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,E),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,E),c.sub(u),f.sub(u),p.sub(d),_.sub(d);let I=1/(p.x*_.y-_.x*p.y);isFinite(I)&&(g.copy(c).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(c,-_.x).multiplyScalar(I),o[A].add(g),o[T].add(g),o[E].add(g),l[A].add(m),l[T].add(m),l[E].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let A=0,T=x.length;A<T;++A){let E=x[A],I=E.start,P=E.count;for(let N=I,k=Math.min(e.count,I+P);N<k;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new z,S=new z,M=new z,y=new z;function w(A){M.fromBufferAttribute(s,A),y.copy(M);let T=o[A];b.copy(T),b.sub(M.multiplyScalar(M.dot(T))).normalize(),b.lengthSq()===0&&(Math.abs(y.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(y,b).normalize()),S.crossVectors(y,T);let I=S.dot(l[A])<0?-1:1;a.setXYZW(A,b.x,b.y,b.z,I)}for(let A=0,T=i.count;A<T;++A)h[A]&&w(A);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new ci(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,h=new z,u=new z,c=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,_),a.fromBufferAttribute(n,g),u.subVectors(a,r),c.subVectors(s,r),u.cross(c),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,g),o.add(u),l.add(u),h.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,d=n.count;f<d;f+=3)s.fromBufferAttribute(n,f+0),r.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),u.subVectors(a,r),c.subVectors(s,r),u.cross(c),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)xi.fromBufferAttribute(e,n),xi.normalize(),e.setXYZ(n,xi.x,xi.y,xi.z)}toNonIndexed(){function e(o,l){let h=o.array,u=o.itemSize,c=o.normalized,f=new h.constructor(l.length*u),d=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let m=0;m<u;m++)f[p++]=h[d++]}return new ci(f,u,c)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);n.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,c=h.length;u<c;u++){let f=h[u],d=e(f,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let c=0,f=h.length;c<f;c++){let d=h[c];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(n))}let r=e.morphAttributes;for(let h in r){let u=[],c=r[h];for(let f=0,d=c.length;f<d;f++)u.push(c[f].clone(n));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},hu=new z,py=new z,my=new Ke,li=class{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=hu.subVectors(i,n).cross(py.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let s=e.delta(hu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||my.getNormalMatrix(e),s=this.coplanarPoint(hu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gy=0,ms=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gy++}),this.uuid=oa(),this.name="",this.type="Material",this.blending=ra,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Lu,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ol,this.stencilZFail=Ol,this.stencilZPass=Ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){Xe(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Xe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new li().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yi=new z,uu=new z,yl=new z,xl=new z,Kl=class{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Yi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,n),Yi.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){uu.copy(e).add(n).multiplyScalar(.5),yl.copy(n).sub(e).normalize(),xl.copy(this.origin).sub(uu);let r=e.distanceTo(n)*.5,a=-this.direction.dot(yl),o=xl.dot(this.direction),l=-xl.dot(yl),h=xl.lengthSq(),u=Math.abs(1-a*a),c,f,d,p;if(u>0)if(c=a*l-o,f=a*o-l,p=r*u,c>=0)if(f>=-p)if(f<=p){let _=1/u;c*=_,f*=_,d=c*(c+a*f+2*o)+f*(a*c+f+2*l)+h}else f=r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;else f=-r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;else f<=-p?(c=Math.max(0,-(-a*r+o)),f=c>0?-r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+h):f<=p?(c=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(c=Math.max(0,-(a*r+o)),f=c>0?r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+h);else f=a>0?-r:r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(uu).addScaledVector(yl,f),d}intersectSphere(e,n){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);let i=Yi.dot(this.direction),s=Yi.dot(Yi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,f=this.origin;return h>=0?(i=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(i=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),c>=0?(o=(e.min.z-f.z)*c,l=(e.max.z-f.z)*c):(o=(e.max.z-f.z)*c,l=(e.min.z-f.z)*c),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,n,i,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,c=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=n.x-a.x,_=n.y-a.y,g=n.z-a.z,m=i.x-a.x,v=i.y-a.y,x=i.z-a.z,b=Math.abs(l),S=Math.abs(h),M=Math.abs(u),y,w,A,T,E,I,P,N,k,F,D,$;if(b>=S&&b>=M?(A=l,I=c,k=p,$=m,l>=0?(y=h,w=u,T=f,E=d,P=_,N=g,F=v,D=x):(y=u,w=h,T=d,E=f,P=g,N=_,F=x,D=v)):S>=M?(A=h,I=f,k=_,$=v,h>=0?(y=u,w=l,T=d,E=c,P=g,N=p,F=x,D=m):(y=l,w=u,T=c,E=d,P=p,N=g,F=m,D=x)):(A=u,I=d,k=g,$=x,u>=0?(y=l,w=h,T=c,E=f,P=p,N=_,F=m,D=v):(y=h,w=l,T=f,E=c,P=_,N=p,F=v,D=m)),A===0)return null;let H=y/A,Z=w/A,se=1/A,_e=T-H*I,De=E-Z*I,V=P-H*k,ae=N-Z*k,me=F-H*$,Ue=D-Z*$,ce=me*ae-Ue*V,Ce=_e*Ue-De*me,ot=V*De-ae*_e;if(s){if(ce<0||Ce<0||ot<0)return null}else if((ce<0||Ce<0||ot<0)&&(ce>0||Ce>0||ot>0))return null;let ze=ce+Ce+ot;if(ze===0)return null;let it=se*(ce*I+Ce*k+ot*$);return(ze>0?it<0:it>0)?null:this.at(it/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ki=class extends ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},np=new Rt,Ys=new Kl,vl=new ps,ip=new z,_l=new z,bl=new z,Ml=new z,sp=new z,rp=new z,ap=new z,Sl=new ue,wl=new ue,Tl=new ue,fu=new Ft,Al=new Ft,op=new z,El=new z,Kt=class extends xn{constructor(e=new hi,n=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,n);let l=this.morphTargetInfluences;if(a&&l){Al.setScalar(0);for(let h=0,u=a.length;h<u;h++){let c=l[h];c!==0&&(fu.fromBufferAttribute(a[h],n),o?Al.addScaledVector(fu,c):Al.addScaledVector(fu.sub(i),c))}i.add(Al)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vl.copy(i.boundingSphere),vl.applyMatrix4(r),Ys.copy(e.ray).recast(e.near),!(vl.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(vl,ip)===null||Ys.origin.distanceToSquared(ip)>(e.far-e.near)**2))&&(np.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(np),!(i.boundingBox!==null&&Ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Ys)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,c=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=v,S=x;b<S;b+=3){let M=o.getX(b),y=o.getX(b+1),w=o.getX(b+2);s=Cl(this,m,e,i,h,u,c,M,y,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let v=o.getX(g),x=o.getX(g+1),b=o.getX(g+2);s=Cl(this,a,e,i,h,u,c,v,x,b),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],v=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=v,S=x;b<S;b+=3){let M=b,y=b+1,w=b+2;s=Cl(this,m,e,i,h,u,c,M,y,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let v=g,x=g+1,b=g+2;s=Cl(this,a,e,i,h,u,c,v,x,b),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};Ka=class extends Nn{constructor(e=null,n=1,i=1,s,r,a,o,l,h=qt,u=qt,c,f){super(null,a,o,l,h,u,s,r,c,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ja=class extends ci{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gr=new Rt,lp=new Rt,Rl=[],cp=new Ti,xy=new Rt,Fa=new Kt,Da=new ps,Qr=class extends Kt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new ja(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,xy)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Gr),cp.copy(e.boundingBox).applyMatrix4(Gr),this.boundingBox.union(cp)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Gr),Da.copy(e.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Da)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,n){let i=this.matrixWorld,s=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),e.ray.intersectsSphere(Da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),lp.multiplyMatrices(i,Gr),Fa.matrixWorld=lp,Fa.raycast(e,Rl);for(let a=0,o=Rl.length;a<o;a++){let l=Rl[a];l.instanceId=r,l.object=this,n.push(l)}Rl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new ja(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(s*this.count),s,this.count,Tc,qn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zs=new ps,vy=new ue(.5,.5),Pl=new z,gs=class{constructor(e=new li,n=new li,i=new li,s=new li,r=new li,a=new li){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Zn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],c=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],v=r[12],x=r[13],b=r[14],S=r[15];if(s[0].setComponents(h-a,d-u,m-p,S-v).normalize(),s[1].setComponents(h+a,d+u,m+p,S+v).normalize(),s[2].setComponents(h+o,d+c,m+_,S+x).normalize(),s[3].setComponents(h-o,d-c,m-_,S-x).normalize(),i)s[4].setComponents(l,f,g,b).normalize(),s[5].setComponents(h-l,d-f,m-g,S-b).normalize();else if(s[4].setComponents(h-l,d-f,m-g,S-b).normalize(),n===Zn)s[5].setComponents(h+l,d+f,m+g,S+b).normalize();else if(n===Zr)s[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let n=vy.distanceTo(e.center);return Zs.radius=.7071067811865476+n,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Pl.x=s.normal.x>0?e.max.x:e.min.x,Pl.y=s.normal.y>0?e.max.y:e.min.y,Pl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hp=new Rt,jl=class t{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];hp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new gs),i[s].setFromProjectionMatrix(hp,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new gs),n[s].copy(i[s]);return this._count=e._count,this}clone(){return new t().copy(this)}},Qa=class extends Nn{constructor(e=[],n=es,i,s,r,a,o,l,h,u){super(e,n,i,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ys=class extends Nn{constructor(e,n,i,s,r,a,o,l,h){super(e,n,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},ji=class extends Nn{constructor(e,n,i=fi,s,r,a,o=qt,l=qt,h,u=Mi,c=1){if(u!==Mi&&u!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:n,depth:c};super(f,s,r,a,o,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},eo=class extends ji{constructor(e,n=fi,i=es,s,r,a=qt,o=qt,l,h=Mi){let u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,n,i,s,r,a,o,l,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},to=class extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kn=class t extends hi{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],c=[],f=0,d=0;p("z","y","x",-1,-1,i,n,e,a,r,0),p("z","y","x",1,-1,i,n,-e,a,r,1),p("x","z","y",1,1,e,i,n,s,a,2),p("x","z","y",1,-1,e,i,-n,s,a,3),p("x","y","z",1,-1,e,n,i,s,r,4),p("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new tn(h,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(c,2));function p(_,g,m,v,x,b,S,M,y,w,A){let T=b/y,E=S/w,I=b/2,P=S/2,N=M/2,k=y+1,F=w+1,D=0,$=0,H=new z;for(let Z=0;Z<F;Z++){let se=Z*E-P;for(let _e=0;_e<k;_e++){let De=_e*T-I;H[_]=De*v,H[g]=se*x,H[m]=N,h.push(H.x,H.y,H.z),H[_]=0,H[g]=0,H[m]=M>0?1:-1,u.push(H.x,H.y,H.z),c.push(_e/y),c.push(1-Z/w),D+=1}}for(let Z=0;Z<w;Z++)for(let se=0;se<y;se++){let _e=f+se+k*Z,De=f+se+k*(Z+1),V=f+(se+1)+k*(Z+1),ae=f+(se+1)+k*Z;l.push(_e,De,ae),l.push(De,V,ae),$+=6}o.addGroup(d,$,A),d+=$,f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},no=class t extends hi{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],c=[],f=[],d=[],p=0,_=[],g=i/2,m=0;v(),a===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(f,3)),this.setAttribute("uv",new tn(d,2));function v(){let b=new z,S=new z,M=0,y=(n-e)/i;for(let w=0;w<=r;w++){let A=[],T=w/r,E=T*(n-e)+e;for(let I=0;I<=s;I++){let P=I/s,N=P*l+o,k=Math.sin(N),F=Math.cos(N);S.x=E*k,S.y=-T*i+g,S.z=E*F,c.push(S.x,S.y,S.z),b.set(k,y,F).normalize(),f.push(b.x,b.y,b.z),d.push(P,1-T),A.push(p++)}_.push(A)}for(let w=0;w<s;w++)for(let A=0;A<r;A++){let T=_[A][w],E=_[A+1][w],I=_[A+1][w+1],P=_[A][w+1];(e>0||A!==0)&&(u.push(T,E,P),M+=3),(n>0||A!==r-1)&&(u.push(E,I,P),M+=3)}h.addGroup(m,M,0),m+=M}function x(b){let S=p,M=new ue,y=new z,w=0,A=b===!0?e:n,T=b===!0?1:-1;for(let I=1;I<=s;I++)c.push(0,g*T,0),f.push(0,T,0),d.push(.5,.5),p++;let E=p;for(let I=0;I<=s;I++){let N=I/s*l+o,k=Math.cos(N),F=Math.sin(N);y.x=A*F,y.y=g*T,y.z=A*k,c.push(y.x,y.y,y.z),f.push(0,T,0),M.x=k*.5+.5,M.y=F*.5*T+.5,d.push(M.x,M.y),p++}for(let I=0;I<s;I++){let P=S+I,N=E+I;b===!0?u.push(N,N+1,P):u.push(N+1,N,P),w+=3}h.addGroup(m,w,b===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ql=class t extends hi{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};let r=[],a=[];o(s),h(i),u(),this.setAttribute("position",new tn(r,3)),this.setAttribute("normal",new tn(r.slice(),3)),this.setAttribute("uv",new tn(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let x=new z,b=new z,S=new z;for(let M=0;M<n.length;M+=3)d(n[M+0],x),d(n[M+1],b),d(n[M+2],S),l(x,b,S,v)}function l(v,x,b,S){let M=S+1,y=[];for(let w=0;w<=M;w++){y[w]=[];let A=v.clone().lerp(b,w/M),T=x.clone().lerp(b,w/M),E=M-w;for(let I=0;I<=E;I++)I===0&&w===M?y[w][I]=A:y[w][I]=A.clone().lerp(T,I/E)}for(let w=0;w<M;w++)for(let A=0;A<2*(M-w)-1;A++){let T=Math.floor(A/2);A%2===0?(f(y[w][T+1]),f(y[w+1][T]),f(y[w][T])):(f(y[w][T+1]),f(y[w+1][T+1]),f(y[w+1][T]))}}function h(v){let x=new z;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(v),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function u(){let v=new z;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let b=g(v)/2/Math.PI+.5,S=m(v)/Math.PI+.5;a.push(b,1-S)}p(),c()}function c(){for(let v=0;v<a.length;v+=6){let x=a[v+0],b=a[v+2],S=a[v+4],M=Math.max(x,b,S),y=Math.min(x,b,S);M>.9&&y<.1&&(x<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,x){let b=v*3;x.x=e[b+0],x.y=e[b+1],x.z=e[b+2]}function p(){let v=new z,x=new z,b=new z,S=new z,M=new ue,y=new ue,w=new ue;for(let A=0,T=0;A<r.length;A+=9,T+=6){v.set(r[A+0],r[A+1],r[A+2]),x.set(r[A+3],r[A+4],r[A+5]),b.set(r[A+6],r[A+7],r[A+8]),M.set(a[T+0],a[T+1]),y.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),S.copy(v).add(x).add(b).divideScalar(3);let E=g(S);_(M,T+0,v,E),_(y,T+2,x,E),_(w,T+4,b,E)}}function _(v,x,b,S){S<0&&v.x===1&&(a[x]=v.x-1),b.x===0&&b.z===0&&(a[x]=S/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.detail)}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new ue:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new z,s=[],r=[],a=[],o=new z,l=new Rt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),c=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),c<=h&&(h=c,i.set(0,1,0)),f<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(mt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(n===!0){let d=Math.acos(mt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ea=class extends Hn{constructor(e=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new ue){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),c=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*u-d*c+this.aX,h=f*c+d*u+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ec=class extends ea{constructor(e,n,i,s,r,a){super(e,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};up=new z,fp=new z,du=new tf,pu=new tf,mu=new tf,tc=class extends Hn{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new z){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(fp.subVectors(s[0],s[1]).add(s[0]),h=fp);let c=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(up.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=up),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(c),d),_=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),du.initNonuniformCatmullRom(h.x,c.x,f.x,u.x,p,_,g),pu.initNonuniformCatmullRom(h.y,c.y,f.y,u.y,p,_,g),mu.initNonuniformCatmullRom(h.z,c.z,f.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(du.initCatmullRom(h.x,c.x,f.x,u.x,this.tension),pu.initCatmullRom(h.y,c.y,f.y,u.y,this.tension),mu.initCatmullRom(h.z,c.z,f.z,u.z,this.tension));return i.set(du.calc(l),pu.calc(l),mu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};io=class extends Hn{constructor(e=new ue,n=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new ue){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(za(e,s.x,r.x,a.x,o.x),za(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nc=class extends Hn{constructor(e=new z,n=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new z){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(za(e,s.x,r.x,a.x,o.x),za(e,s.y,r.y,a.y,o.y),za(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},so=class extends Hn{constructor(e=new ue,n=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new ue){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new ue){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends Hn{constructor(e=new z,n=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new z){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new z){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends Hn{constructor(e=new ue,n=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new ue){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Ba(e,s.x,r.x,a.x),Ba(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Hn{constructor(e=new z,n=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new z){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Ba(e,s.x,r.x,a.x),Ba(e,s.y,r.y,a.y),Ba(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new ue){let i=n,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],c=s[a>s.length-3?s.length-1:a+2];return i.set(dp(o,l.x,h.x,u.x,c.x),dp(o,l.y,h.y,u.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new ue().fromArray(s))}return this}},bu=Object.freeze({__proto__:null,ArcCurve:ec,CatmullRomCurve3:tc,CubicBezierCurve:io,CubicBezierCurve3:nc,EllipseCurve:ea,LineCurve:so,LineCurve3:ic,QuadraticBezierCurve:ro,QuadraticBezierCurve3:sc,SplineCurve:ao}),rc=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bu[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,n)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let u=l[h];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(new bu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},oo=class extends rc{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new so(this.currentPoint.clone(),new ue(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,s){let r=new ro(this.currentPoint.clone(),new ue(e,n),new ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,n,i,s,r,a){let o=new io(this.currentPoint.clone(),new ue(e,n),new ue(i,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new ao(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,s,r,a),this}absarc(e,n,i,s,r,a){return this.absellipse(e,n,i,i,s,r,a),this}ellipse(e,n,i,s,r,a,o,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,n+u,i,s,r,a,o,l),this}absellipse(e,n,i,s,r,a,o,l){let h=new ea(e,n,i,s,r,a,o,l);if(this.curves.length>0){let c=h.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ta=class extends oo{constructor(e){super(e),this.uuid=oa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(new oo().fromJSON(s))}return this}};wu=class{static triangulate(e,n,i=2){return Ey(e,n,i)}},Js=class t{static area(e){let n=e.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],s=[],r=[];mp(e),gp(i,e);let a=e.length;n.forEach(mp);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,gp(i,n[l]);let o=wu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};uo=class t extends hi{constructor(e=new ta([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];a(h)}this.setAttribute("position",new tn(s,3)),this.setAttribute("uv",new tn(r,2)),this.computeVertexNormals();function a(o){let l=[],h=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,c=n.depth!==void 0?n.depth:1,f=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:d-.1,_=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,v=n.UVGenerator!==void 0?n.UVGenerator:Hy,x,b=!1,S,M,y,w;if(m){x=m.getSpacedPoints(u),b=!0,f=!1;let ee=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(u,ee),M=new z,y=new z,w=new z}f||(g=0,d=0,p=0,_=0);let A=o.extractPoints(h),T=A.shape,E=A.holes;!Js.isClockWise(T)&&(T=T.reverse());for(let ee=0,he=E.length;ee<he;ee++){let re=E[ee];Js.isClockWise(re)&&(E[ee]=re.reverse())}function P(ee){let re=10000000000000001e-36,be=ee[0];for(let de=1;de<=ee.length;de++){let Ye=de%ee.length,Ne=ee[Ye],st=Ne.x-be.x,ut=Ne.y-be.y,bt=st*st+ut*ut,O=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(be.x),Math.abs(be.y)),$t=re*O*O;if(bt<=$t){ee.splice(Ye,1),de--;continue}be=Ne}}P(T),E.forEach(P);let N=E.length,k=T;for(let ee=0;ee<N;ee++){let he=E[ee];T=T.concat(he)}function F(ee,he,re){return he||Ve("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(he,re)}let D=T.length;function $(ee,he,re){let be,de,Ye,Ne=ee.x-he.x,st=ee.y-he.y,ut=re.x-ee.x,bt=re.y-ee.y,O=Ne*Ne+st*st,$t=Ne*bt-st*ut;if(Math.abs($t)>Number.EPSILON){let lt=Math.sqrt(O),Tt=Math.sqrt(ut*ut+bt*bt),oe=he.x-st/lt,Yt=he.y+Ne/lt,Ge=re.x-bt/Tt,Je=re.y+ut/Tt,L=((Ge-oe)*bt-(Je-Yt)*ut)/(Ne*bt-st*ut);be=oe+Ne*L-ee.x,de=Yt+st*L-ee.y;let C=be*be+de*de;if(C<=2)return new ue(be,de);Ye=Math.sqrt(C/2)}else{let lt=!1;Ne>Number.EPSILON?ut>Number.EPSILON&&(lt=!0):Ne<-Number.EPSILON?ut<-Number.EPSILON&&(lt=!0):Math.sign(st)===Math.sign(bt)&&(lt=!0),lt?(be=-st,de=Ne,Ye=Math.sqrt(O)):(be=Ne,de=st,Ye=Math.sqrt(O/2))}return new ue(be/Ye,de/Ye)}let H=[];for(let ee=0,he=k.length,re=he-1,be=ee+1;ee<he;ee++,re++,be++)re===he&&(re=0),be===he&&(be=0),H[ee]=$(k[ee],k[re],k[be]);let Z=[],se,_e=H.concat();for(let ee=0,he=N;ee<he;ee++){let re=E[ee];se=[];for(let be=0,de=re.length,Ye=de-1,Ne=be+1;be<de;be++,Ye++,Ne++)Ye===de&&(Ye=0),Ne===de&&(Ne=0),se[be]=$(re[be],re[Ye],re[Ne]);Z.push(se),_e=_e.concat(se)}let De;if(g===0)De=Js.triangulateShape(k,E);else{let ee=[],he=[];for(let re=0;re<g;re++){let be=re/g,de=d*Math.cos(be*Math.PI/2),Ye=p*Math.sin(be*Math.PI/2)+_;for(let Ne=0,st=k.length;Ne<st;Ne++){let ut=F(k[Ne],H[Ne],Ye);Ce(ut.x,ut.y,-de),be===0&&ee.push(ut)}for(let Ne=0,st=N;Ne<st;Ne++){let ut=E[Ne];se=Z[Ne];let bt=[];for(let O=0,$t=ut.length;O<$t;O++){let lt=F(ut[O],se[O],Ye);Ce(lt.x,lt.y,-de),be===0&&bt.push(lt)}be===0&&he.push(bt)}}De=Js.triangulateShape(ee,he)}let V=De.length,ae=p+_;for(let ee=0;ee<D;ee++){let he=f?F(T[ee],_e[ee],ae):T[ee];b?(y.copy(S.normals[0]).multiplyScalar(he.x),M.copy(S.binormals[0]).multiplyScalar(he.y),w.copy(x[0]).add(y).add(M),Ce(w.x,w.y,w.z)):Ce(he.x,he.y,0)}for(let ee=1;ee<=u;ee++)for(let he=0;he<D;he++){let re=f?F(T[he],_e[he],ae):T[he];b?(y.copy(S.normals[ee]).multiplyScalar(re.x),M.copy(S.binormals[ee]).multiplyScalar(re.y),w.copy(x[ee]).add(y).add(M),Ce(w.x,w.y,w.z)):Ce(re.x,re.y,c/u*ee)}for(let ee=g-1;ee>=0;ee--){let he=ee/g,re=d*Math.cos(he*Math.PI/2),be=p*Math.sin(he*Math.PI/2)+_;for(let de=0,Ye=k.length;de<Ye;de++){let Ne=F(k[de],H[de],be);Ce(Ne.x,Ne.y,c+re)}for(let de=0,Ye=E.length;de<Ye;de++){let Ne=E[de];se=Z[de];for(let st=0,ut=Ne.length;st<ut;st++){let bt=F(Ne[st],se[st],be);b?Ce(bt.x,bt.y+x[u-1].y,x[u-1].x+re):Ce(bt.x,bt.y,c+re)}}}me(),Ue();function me(){let ee=s.length/3;if(f){let he=0,re=D*he;for(let be=0;be<V;be++){let de=De[be];ot(de[2]+re,de[1]+re,de[0]+re)}he=u+g*2,re=D*he;for(let be=0;be<V;be++){let de=De[be];ot(de[0]+re,de[1]+re,de[2]+re)}}else{for(let he=0;he<V;he++){let re=De[he];ot(re[2],re[1],re[0])}for(let he=0;he<V;he++){let re=De[he];ot(re[0]+D*u,re[1]+D*u,re[2]+D*u)}}i.addGroup(ee,s.length/3-ee,0)}function Ue(){let ee=s.length/3,he=0;ce(k,he),he+=k.length;for(let re=0,be=E.length;re<be;re++){let de=E[re];ce(de,he),he+=de.length}i.addGroup(ee,s.length/3-ee,1)}function ce(ee,he){let re=ee.length;for(;--re>=0;){let be=re,de=re-1;de<0&&(de=ee.length-1);for(let Ye=0,Ne=u+g*2;Ye<Ne;Ye++){let st=D*Ye,ut=D*(Ye+1),bt=he+be+st,O=he+de+st,$t=he+de+ut,lt=he+be+ut;ze(bt,O,$t,lt)}}}function Ce(ee,he,re){l.push(ee),l.push(he),l.push(re)}function ot(ee,he,re){it(ee),it(he),it(re);let be=s.length/3,de=v.generateTopUV(i,s,be-3,be-2,be-1);yt(de[0]),yt(de[1]),yt(de[2])}function ze(ee,he,re,be){it(ee),it(he),it(be),it(he),it(re),it(be);let de=s.length/3,Ye=v.generateSideWallUV(i,s,de-6,de-3,de-2,de-1);yt(Ye[0]),yt(Ye[1]),yt(Ye[3]),yt(Ye[1]),yt(Ye[2]),yt(Ye[3])}function it(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function yt(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return Xy(n,i,e)}static fromJSON(e,n){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=n[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new bu[s.type]().fromJSON(s)),new t(i,e.options)}},Hy={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],h=e[s*3],u=e[s*3+1];return[new ue(r,a),new ue(o,l),new ue(h,u)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],h=e[i*3],u=e[i*3+1],c=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new ue(a,1-l),new ue(h,1-c),new ue(f,1-p),new ue(_,1-m)]:[new ue(o,1-l),new ue(u,1-c),new ue(d,1-p),new ue(g,1-m)]}};fo=class t extends Ql{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Qi=class t extends hi{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),h=o+1,u=l+1,c=e/o,f=n/l,d=[],p=[],_=[],g=[];for(let m=0;m<u;m++){let v=m*f-a;for(let x=0;x<h;x++){let b=x*c-r;p.push(b,-v,0),_.push(0,0,1),g.push(x/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let x=v+h*m,b=v+h*(m+1),S=v+1+h*(m+1),M=v+1+h*m;d.push(x,b,M),d.push(b,S,M)}this.setIndex(d),this.setAttribute("position",new tn(p,3)),this.setAttribute("normal",new tn(_,3)),this.setAttribute("uv",new tn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};fm={clone:sr,merge:Tn},$y=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$y,this.fragmentShader=Yy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=qy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ac=class extends jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ui=class extends ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oc=class extends ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lc=class extends ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};xs=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break e}a=n.length;break t}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cc=class extends xs{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vu:r=e,o=2*n-i;break;case _u:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vu:a=e,l=2*i-n;break;case _u:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let h=(i-n)*.5,u=this.valueSize;this._weightPrev=h/(n-o),this._weightNext=h/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this._offsetPrev,c=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-n)/(s-n),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,v=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,x=(-1-d)*g+(1.5+d)*_+.5*p,b=d*g-d*_;for(let S=0;S!==o;++S)r[S]=m*a[u+S]+v*a[h+S]+x*a[l+S]+b*a[c+S];return r}},hc=class extends xs{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=(i-n)/(s-n),c=1-u;for(let f=0;f!==o;++f)r[f]=a[h+f]*c+a[l+f]*u;return r}},uc=class extends xs{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fc=class extends xs{interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this.inTangents,c=this.outTangents;if(!u||!c){let p=(i-n)/(s-n),_=1-p;for(let g=0;g!==o;++g)r[g]=a[h+g]*_+a[l+g]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let _=a[h+p],g=a[l+p],m=d*f+p*2,v=c[m],x=c[m+1],b=e*f+p*2,S=u[b],M=u[b+1],y=Jy(i,n,v,S,s);r[p]=dm(y,_,x,M,g)}return r}};Xn=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vr(n,this.TimeBufferType),this.values=Vr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Vr(e.times,Array),values:Vr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Nl(e.settings)&&(i.settings={inTangents:Vr(e.settings.inTangents,Array),outTangents:Vr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case Wa:n=this.InterpolantFactoryMethodDiscrete;break;case ql:n=this.InterpolantFactoryMethodLinear;break;case Dl:n=this.InterpolantFactoryMethodSmooth;break;case yu:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xe("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return ql;case this.InterpolantFactoryMethodSmooth:return Dl;case this.InterpolantFactoryMethodBezier:return yu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e;Nl(this.settings)&&(xp(this.settings.inTangents,e),xp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e;Nl(this.settings)&&(vp(this.settings.inTangents,e),vp(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Jg(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Ve("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Dl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],u=e[o+1];if(h!==u&&(o!==1||h!==e[0]))if(s)l=!0;else{let c=o*i,f=c-i,d=c+i;for(let p=0;p!==i;++p){let _=n[c+p];if(_!==n[f+p]||_!==n[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*i,f=a*i;for(let d=0;d!==i;++d)n[f+d]=n[c+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)n[l+h]=n[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,Nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=ql;vs=class extends Xn{constructor(e,n,i){super(e,n,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Wa;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;dc=class extends Xn{constructor(e,n,i,s){super(e,n,i,s)}};dc.prototype.ValueTypeName="color";pc=class extends Xn{constructor(e,n,i,s){super(e,n,i,s)}};pc.prototype.ValueTypeName="number";mc=class extends xs{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),h=e*o;for(let u=h+o;h!==u;h+=4)wi.slerpFlat(r,0,a,h-o,a,h,l);return r}},po=class extends Xn{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;_s=class extends Xn{constructor(e,n,i){super(e,n,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Wa;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;gc=class extends Xn{constructor(e,n,i,s){super(e,n,i,s)}};gc.prototype.ValueTypeName="vector";yc=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,c){return h.push(u,c),this},this.removeHandler=function(u){let c=h.indexOf(u);return c!==-1&&h.splice(c,2),this},this.getHandler=function(u){for(let c=0,f=h.length;c<f;c+=2){let d=h[c],p=h[c+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pm=new yc,xc=class{constructor(e){this.manager=e!==void 0?e:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";mo=class extends xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},go=class extends mo{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){let n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}},gu=new Rt,_p=new z,bp=new z,vc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera;_p.setFromMatrixPosition(e.matrixWorld),n.position.copy(_p),bp.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(bp),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,s){gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===Zr||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),n.multiply(gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kl=new z,Ul=new wi,vi=new z,yo=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kl,Ul,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Ul,vi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){let s=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(kl,Ul,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Ul,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ds=new z,Mp=new ue,Sp=new ue,In=class extends yo{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=$l*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $l*2*Math.atan(Math.tan(Hh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,n){return this.getViewBounds(e,Mp,Sp),n.subVectors(Sp,Mp)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Hh*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},xo=class extends yo{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Tu=class extends vc{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vo=class extends mo{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Tu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},Hr=-90,Xr=1,ia=class extends xn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(Hr,Xr,e,n);s.layers=this.layers,this.add(s);let r=new In(Hr,Xr,e,n);r.layers=this.layers,this.add(r);let a=new In(Hr,Xr,e,n);a.layers=this.layers,this.add(a);let o=new In(Hr,Xr,e,n);o.layers=this.layers,this.add(o);let l=new In(Hr,Xr,e,n);l.layers=this.layers,this.add(l);let h=new In(Hr,Xr,e,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let h of n)this.remove(h);if(e===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of n)this.add(h),h.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,c=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(c,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},_c=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sf="\\[\\]\\.:\\/",Ky=new RegExp("["+sf+"]","g"),rf="[^"+sf+"]",jy="[^"+sf.replace("\\.","")+"]",Qy=/((?:WC+[\/:])*)/.source.replace("WC",rf),ex=/(WCOD+)?/.source.replace("WCOD",jy),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rf),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rf),ix=new RegExp("^"+Qy+ex+tx+nx+"$"),sx=["material","materials","bones","map"],Fl=["__proto__","constructor","prototype"],Au=class{constructor(e,n,i){let s=i||zt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},zt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ky,"")}static parseTrackName(e){let n=ix.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fl.includes(i)||Fl.includes(n.objectIndex)||Fl.includes(s)||Fl.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=n.objectIndex;switch(i){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=n.nodeName;Ve("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Au;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];sS=new Float32Array(1),Eu=class{static{this.prototype.isMatrix2=!0}constructor(e,n,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,s){let r=this.elements;return r[0]=e,r[2]=n,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Fm(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function ox(t){let e=new WeakMap;function n(l,h){let u=l.array,c=l.usage,f=u.byteLength,d=t.createBuffer();t.bindBuffer(h,d),t.bufferData(h,u,c),l.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,h,u){let c=h.array,f=h.updateRanges;if(t.bindBuffer(u,l),f.length===0)t.bufferSubData(u,0,c);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],g=f[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let g=f[p];t.bufferSubData(u,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(t.deleteBuffer(h.buffer),e.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let c=e.get(l);(!c||c.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,n(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,h),u.version=l.version}}return{get:r,remove:a,update:o}}function hh(t,e,n){return new Io(t,{minFilter:nr,generateMipmaps:e,type:di,colorSpace:Ga,depthBuffer:n})}function ca(t,e,n){return new jn({name:t,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:n,side:kn,blending:er,depthTest:!1,depthWrite:!1})}function mm(t){return ca(t+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gm(t){return ca(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function V1(){return ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function X1(t,e,n,i,s,r){let a=new Qe(0),o=s===!0?0:1,l,h,u=null,c=0,f=null,d=new WeakMap,p=null;function _(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let y=M.mapping;(y===es||y===Ms||y===bo||y===Mo)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(S):M=e.get(M)}return M}function g(S){let M=S.background,y=d.get(S);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(S,y));let w=S.backgroundBlurriness;if(y.texture!==M||y.version!==M.pmremVersion||y.blurriness!==w){let A=M.image;if(!(A&&(M.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new hf(t)),y.renderTarget=p.fromTexture(M,w,y.renderTarget),y.texture!==M&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),M.addEventListener("dispose",y.onTextureDispose),y.texture=M),y.version=M.pmremVersion,y.blurriness=w}return y.renderTarget.texture}function m(S){let M=!1,y=_(S);y===null?x(a,o):y&&y.isColor&&(x(y,1),M=!0);let w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(S,M){let y=_(M);y&&y.isCubeTexture?(h===void 0&&(h=new Kt(new Kn(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:sr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(H1.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Dm),h.material.toneMapped=vt.getTransfer(y.colorSpace)!==Ct,(u!==y||c!==y.version||f!==t.toneMapping)&&(h.material.needsUpdate=!0,u=y,c=y.version,f=t.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Kt(new Qi(2,2),new jn({name:"BackgroundMaterial",uniforms:sr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=vt.getTransfer(y.colorSpace)!==Ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||c!==y.version||f!==t.toneMapping)&&(l.material.needsUpdate=!0,u=y,c=y.version,f=t.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function x(S,M){S.getRGB(oh,nf(t)),n.buffers.color.setClear(oh.r,oh.g,oh.b,M,r)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),o=M,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,x(a,o)},render:m,addToRenderList:v,dispose:b}}function q1(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(E,I,P,N,k){let F=!1,D=c(E,N,P,I);r!==D&&(r=D,h(r.object)),F=d(E,N,P,k),F&&p(E,N,P,k),k!==null&&e.update(k,t.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,b(E,I,P,N),k!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return t.createVertexArray()}function h(E){return t.bindVertexArray(E)}function u(E){return t.deleteVertexArray(E)}function c(E,I,P,N){let k=N.wireframe===!0,F=i[I.id];F===void 0&&(F={},i[I.id]=F);let D=E.isInstancedMesh===!0?E.id:0,$=F[D];$===void 0&&($={},F[D]=$);let H=$[P.id];H===void 0&&(H={},$[P.id]=H);let Z=H[k];return Z===void 0&&(Z=f(l()),H[k]=Z),Z}function f(E){let I=[],P=[],N=[];for(let k=0;k<n;k++)I[k]=0,P[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:N,object:E,attributes:{},index:null}}function d(E,I,P,N){let k=r.attributes,F=I.attributes,D=0,$=P.getAttributes();for(let H in $)if($[H].location>=0){let se=k[H],_e=F[H];if(_e===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(_e=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(_e=E.instanceColor)),se===void 0||se.attribute!==_e||_e&&se.data!==_e.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function p(E,I,P,N){let k={},F=I.attributes,D=0,$=P.getAttributes();for(let H in $)if($[H].location>=0){let se=F[H];se===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(se=E.instanceColor));let _e={};_e.attribute=se,se&&se.data&&(_e.data=se.data),k[H]=_e,D++}r.attributes=k,r.attributesNum=D,r.index=N}function _(){let E=r.newAttributes;for(let I=0,P=E.length;I<P;I++)E[I]=0}function g(E){m(E,0)}function m(E,I){let P=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;P[E]=1,N[E]===0&&(t.enableVertexAttribArray(E),N[E]=1),k[E]!==I&&(t.vertexAttribDivisor(E,I),k[E]=I)}function v(){let E=r.newAttributes,I=r.enabledAttributes;for(let P=0,N=I.length;P<N;P++)I[P]!==E[P]&&(t.disableVertexAttribArray(P),I[P]=0)}function x(E,I,P,N,k,F,D){D===!0?t.vertexAttribIPointer(E,I,P,k,F):t.vertexAttribPointer(E,I,P,N,k,F)}function b(E,I,P,N){_();let k=N.attributes,F=P.getAttributes(),D=I.defaultAttributeValues;for(let $ in F){let H=F[$];if(H.location>=0){let Z=k[$];if(Z===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor)),Z!==void 0){let se=Z.normalized,_e=Z.itemSize,De=e.get(Z);if(De===void 0)continue;let V=De.buffer,ae=De.type,me=De.bytesPerElement,Ue=ae===t.INT||ae===t.UNSIGNED_INT||Z.gpuType===Mc;if(Z.isInterleavedBufferAttribute){let ce=Z.data,Ce=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,ot=Z.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let ze=0;ze<H.locationSize;ze++)m(H.location+ze,ce.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ze=0;ze<H.locationSize;ze++)g(H.location+ze);t.bindBuffer(t.ARRAY_BUFFER,V);for(let ze=0;ze<H.locationSize;ze++)x(H.location+ze,_e/H.locationSize,ae,se,Ce*me,(ot+_e/H.locationSize*ze)*me,Ue)}else{if(Z.isInstancedBufferAttribute){for(let ce=0;ce<H.locationSize;ce++)m(H.location+ce,Z.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ce=0;ce<H.locationSize;ce++)g(H.location+ce);t.bindBuffer(t.ARRAY_BUFFER,V);for(let ce=0;ce<H.locationSize;ce++)x(H.location+ce,_e/H.locationSize,ae,se,_e*me,_e/H.locationSize*ce*me,Ue)}}else if(D!==void 0){let se=D[$];if(se!==void 0)switch(se.length){case 2:t.vertexAttrib2fv(H.location,se);break;case 3:t.vertexAttrib3fv(H.location,se);break;case 4:t.vertexAttrib4fv(H.location,se);break;default:t.vertexAttrib1fv(H.location,se)}}}}v()}function S(){A();for(let E in i){let I=i[E];for(let P in I){let N=I[P];for(let k in N){let F=N[k];for(let D in F)u(F[D].object),delete F[D];delete N[k]}}delete i[E]}}function M(E){if(i[E.id]===void 0)return;let I=i[E.id];for(let P in I){let N=I[P];for(let k in N){let F=N[k];for(let D in F)u(F[D].object),delete F[D];delete N[k]}}delete i[E.id]}function y(E){for(let I in i){let P=i[I];for(let N in P){let k=P[N];if(k[E.id]===void 0)continue;let F=k[E.id];for(let D in F)u(F[D].object),delete F[D];delete k[E.id]}}}function w(E){for(let I in i){let P=i[I],N=E.isInstancedMesh===!0?E.id:0,k=P[N];if(k!==void 0){for(let F in k){let D=k[F];for(let $ in D)u(D[$].object),delete D[$];delete k[F]}delete P[N],Object.keys(P).length===0&&delete i[I]}}}function A(){T(),a=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function $1(t,e,n){let i;function s(l){i=l}function r(l,h){t.drawArrays(i,l,h),n.update(h,i,1)}function a(l,h,u){u!==0&&(t.drawArraysInstanced(i,l,h,u),n.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let d=0;d<u;d++)f+=h[d];n.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Y1(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==pi&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let w=y===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Dn&&y!==qn&&!w&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp",u=l(h);u!==h&&(Xe("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let c=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&c===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),b=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),S=t.getParameter(t.MAX_SAMPLES),M=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:c,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:b,maxSamples:S,samples:M}}function Z1(t){let e=this,n=null,i=0,s=!1,r=!1,a=new li,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){let d=c.length!==0||f||i!==0||s;return s=f,i=c.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,f){n=u(c,f,0)},this.setState=function(c,f,d){let p=c.clippingPlanes,_=c.clipIntersection,g=c.clipShadows,m=t.get(c);if(!s||p===null||p.length===0||r&&!g)r?u(null):h();else{let v=r?0:i,x=v*4,b=m.clippingState||null;l.value=b,b=u(p,f,x,d);for(let S=0;S!==x;++S)b[S]=n[S];m.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(c,f,d,p){let _=c!==null?c.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,b=d;x!==_;++x,b+=4)a.copy(c[x]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function t_(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Om}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function n_(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function i_(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function s_(t){let e=new WeakMap,n=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===bo||d===Mo)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Io(p.height);return _.fromEquirectangularTexture(t,f),e.set(f,_),f.addEventListener("dispose",h),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===bo||d===Mo,_=d===es||d===Ms;if(p||_){let g=n.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new uh(t)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return p&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new uh(t)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===bo?f.mapping=es:d===Mo&&(f.mapping=Ms),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=n.get(d);p!==void 0&&(n.delete(d),p.dispose())}function c(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:c}}function r_(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&bi("WebGLRenderer: "+i+" extension not supported."),s}}}function a_(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function h(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++),_}function u(p){let _=p.attributes;for(let g in _)e.update(_[g],t.ARRAY_BUFFER)}function c(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,x=g.count>=65535?Ja:Za,b=new x(Math.ceil(v/3)*6,1),S=b.array;if(_!==null){let y=_.array;m=_.version;for(let w=0,A=0;w<v;w+=3){let T=y[w+0],E=y[w+1],I=y[w+2];S[A++]=T,S[A++]=E,S[A++]=E,S[A++]=I,S[A++]=I,S[A++]=T}}else{m=g.version;for(let y=0,w=0;y<v;y+=3){let A=y+0,T=y+1,E=y+2;S[w++]=A,S[w++]=T,S[w++]=T,S[w++]=E,S[w++]=E,S[w++]=A}}b.version=m;let M=r.get(p);M&&e.remove(M),r.set(p,b)}function f(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&c(p)}else c(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:h,update:u,getWireframeAttribute:f,dispose:d}}function o_(t,e,n){let i;function s(c){i=c}let r,a;function o(c){r=c.type,a=c.bytesPerElement}function l(c,f){t.drawElements(i,f,r,c*a),n.update(f,i,1)}function h(c,f,d){d!==0&&(t.drawElementsInstanced(i,f,r,c*a,d),n.update(f,i,d))}function u(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,c,0,d);let _=0;for(let g=0;g<d;g++)_+=f[g];n.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function l_(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function c_(t,e,n){let i=new WeakMap,s=new Ft;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==c){let A=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),_===!0&&(x=3);let b=o.attributes.position.count*x,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*S*4*c),y=new Xa(M,b,S,c);y.type=qn,y.needsUpdate=!0;let w=x*4;for(let T=0;T<c;T++){let E=g[T],I=m[T],P=v[T],N=b*S*4*T;for(let k=0;k<E.count;k++){let F=k*w;d===!0&&(s.fromBufferAttribute(E,k),M[N+F+0]=s.x,M[N+F+1]=s.y,M[N+F+2]=s.z,M[N+F+3]=0),p===!0&&(s.fromBufferAttribute(I,k),M[N+F+4]=s.x,M[N+F+5]=s.y,M[N+F+6]=s.z,M[N+F+7]=0),_===!0&&(s.fromBufferAttribute(P,k),M[N+F+8]=s.x,M[N+F+9]=s.y,M[N+F+10]=s.z,M[N+F+11]=P.itemSize===4?s.w:1)}}f={count:c,texture:y,size:new ue(b,S)},i.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let d=0;for(let _=0;_<h.length;_++)d+=h[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(t,"morphTargetBaseInfluence",p),l.getUniforms().setValue(t,"morphTargetInfluences",h)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:r}}function h_(t,e,n,i,s){let r=new WeakMap;function a(h){let u=s.render.frame,c=h.geometry,f=e.get(h,c);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(n.update(h.instanceMatrix,t.ARRAY_BUFFER),h.instanceColor!==null&&n.update(h.instanceColor,t.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:a,dispose:o}}function f_(t,e,n,i,s,r){let a=new Vn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new hi;u.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new tn([0,2,0,0,2,0],2));let c=new ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Kt(u,c),d=new xo(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,v=null,x=[],b=!1,S=performance.now();this.setSize=function(M,y){a.setSize(M,y),o!==null&&o.setSize(M,y),l!==null&&l.setSize(M,y);for(let w=0;w<x.length;w++){let A=x[w];A.setSize&&A.setSize(M,y)}},this.setEffects=function(M){x=M,b=x.length>0&&x[0].isRenderPass===!0;let y=a.width,w=a.height;x.length>0&&o===null&&(o=new Vn(y,w,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(y,w,{type:di,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&x.some(T=>T.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&h===null&&(h=new ji(y,w),r===!0&&(h.format=Ci,h.type=ir)),a.dispose(),a.depthTexture=A?h:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let T=0;T<x.length;T++){let E=x[T];E.setSize&&E.setSize(y,w),A&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(h)}},this.begin=function(M,y){if(g||M.toneMapping===Ei&&x.length===0)return!1;if(v=y,y!==null){let w=y.width,A=y.height;(a.width!==w||a.height!==A)&&this.setSize(w,A)}return b===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Ei,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=m,g=!0;let y=performance.now(),w=(y-S)/1e3;S=y;let A=a,T=o;for(let E=0;E<x.length;E++){let I=x[E];I.enabled!==!1&&(I.render(M,T,A,w),I.needsSwap!==!1&&(A=T,T=T===o?l:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,c.defines={},vt.getTransfer(p)===Ct&&(c.defines.SRGB_TRANSFER="");let E=u_[_];E&&(c.defines[E]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=A.texture,M.setRenderTarget(v),M.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),c.dispose()}}function ha(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=vm[s];if(r===void 0&&(r=new Float32Array(s),vm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function cn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function hn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function dh(t,e){let n=_m[e];n===void 0&&(n=new Int32Array(e),_m[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function d_(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function p_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(cn(n,e))return;t.uniform2fv(this.addr,e),hn(n,e)}}function m_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(cn(n,e))return;t.uniform3fv(this.addr,e),hn(n,e)}}function g_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(cn(n,e))return;t.uniform4fv(this.addr,e),hn(n,e)}}function y_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(cn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),hn(n,e)}else{if(cn(n,i))return;Sm.set(i),t.uniformMatrix2fv(this.addr,!1,Sm),hn(n,i)}}function x_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(cn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),hn(n,e)}else{if(cn(n,i))return;Mm.set(i),t.uniformMatrix3fv(this.addr,!1,Mm),hn(n,i)}}function v_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(cn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),hn(n,e)}else{if(cn(n,i))return;bm.set(i),t.uniformMatrix4fv(this.addr,!1,bm),hn(n,i)}}function __(t,e){let n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function b_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(cn(n,e))return;t.uniform2iv(this.addr,e),hn(n,e)}}function M_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(cn(n,e))return;t.uniform3iv(this.addr,e),hn(n,e)}}function S_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(cn(n,e))return;t.uniform4iv(this.addr,e),hn(n,e)}}function w_(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function T_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(cn(n,e))return;t.uniform2uiv(this.addr,e),hn(n,e)}}function A_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(cn(n,e))return;t.uniform3uiv(this.addr,e),hn(n,e)}}function E_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(cn(n,e))return;t.uniform4uiv(this.addr,e),hn(n,e)}}function ph(t){return t.version===0&&(t.compareFunction=Ku,t.needsUpdate=!0),t}function C_(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?r=ph(Wm):r=zm,n.setTexture2D(e||r,s)}function R_(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Hm,s)}function P_(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_CUBE_SHADOW?r=ph(Gm):r=Xm,n.setTextureCube(e||r,s)}function I_(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Vm,s)}function L_(t){switch(t){case 5126:return d_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return y_;case 35675:return x_;case 35676:return v_;case 5124:case 35670:return __;case 35667:case 35671:return b_;case 35668:case 35672:return M_;case 35669:case 35673:return S_;case 5125:return w_;case 36294:return T_;case 36295:return A_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}function N_(t,e){t.uniform1fv(this.addr,e)}function k_(t,e){let n=ha(e,this.size,2);t.uniform2fv(this.addr,n)}function U_(t,e){let n=ha(e,this.size,3);t.uniform3fv(this.addr,n)}function F_(t,e){let n=ha(e,this.size,4);t.uniform4fv(this.addr,n)}function D_(t,e){let n=ha(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function O_(t,e){let n=ha(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function B_(t,e){let n=ha(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function z_(t,e){t.uniform1iv(this.addr,e)}function W_(t,e){t.uniform2iv(this.addr,e)}function G_(t,e){t.uniform3iv(this.addr,e)}function V_(t,e){t.uniform4iv(this.addr,e)}function H_(t,e){t.uniform1uiv(this.addr,e)}function X_(t,e){t.uniform2uiv(this.addr,e)}function q_(t,e){t.uniform3uiv(this.addr,e)}function $_(t,e){t.uniform4uiv(this.addr,e)}function Y_(t,e,n){let i=this.cache,s=e.length,r=dh(n,s);cn(i,r)||(t.uniform1iv(this.addr,r),hn(i,r));let a;this.type===t.SAMPLER_2D_SHADOW?a=ph(Wm):a=zm;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function Z_(t,e,n){let i=this.cache,s=e.length,r=dh(n,s);cn(i,r)||(t.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Hm,r[a])}function J_(t,e,n){let i=this.cache,s=e.length,r=dh(n,s);cn(i,r)||(t.uniform1iv(this.addr,r),hn(i,r));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=ph(Gm):a=Xm;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function K_(t,e,n){let i=this.cache,s=e.length,r=dh(n,s);cn(i,r)||(t.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||Vm,r[a])}function j_(t){switch(t){case 5126:return N_;case 35664:return k_;case 35665:return U_;case 35666:return F_;case 35674:return D_;case 35675:return O_;case 35676:return B_;case 5124:case 35670:return z_;case 35667:case 35671:return W_;case 35668:case 35672:return G_;case 35669:case 35673:return V_;case 5125:return H_;case 36294:return X_;case 36295:return q_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return K_}}function wm(t,e){t.seq.push(e),t.map[e.id]=e}function Q_(t,e,n){let i=t.name,s=i.length;for(lf.lastIndex=0;;){let r=lf.exec(i),a=lf.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){wm(n,h===void 0?new uf(o,t,e):new ff(o,t,e));break}else{let c=n.map[o];c===void 0&&(c=new df(o),wm(n,c)),n=c}}}function Tm(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}function nb(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}function ib(t){vt._getMatrix(Am,vt.workingColorSpace,t);let e=`mat3( ${Am.elements.map(n=>n.toFixed(4))} )`;switch(vt.getTransfer(t)){case Va:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Em(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+nb(t.getShaderSource(e),o)}else return r}function sb(t,e){let n=ib(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function ab(t,e){let n=rb[e];return n===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function ob(){vt.getLuminanceCoefficients(lh);let t=lh.x.toFixed(4),e=lh.y.toFixed(4),n=lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function cb(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function hb(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Po(t){return t!==""}function Cm(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function pf(t){return t.replace(ub,fb)}function fb(t,e){let n=ht[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pf(n)}function Pm(t){return t.replace(db,pb)}function pb(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Im(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gb(t){return mb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function xb(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":yb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}function _b(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":vb[t.combine]||"ENVMAP_BLENDING_NONE"}function bb(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=gb(n),h=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=xb(n),c=_b(n),f=lb(n),d=cb(r),p=s.createProgram(),_,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Po).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Po).join(`
`),g.length>0&&(g+=`
`)):(_=[Im(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),g=[Im(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ei?"#define TONE_MAPPING":"",n.toneMapping!==Ei?ht.tonemapping_pars_fragment:"",n.toneMapping!==Ei?ab("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,sb("linearToOutputTexel",n.outputColorSpace),ob(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Po).join(`
`)),a=pf(a),a=Cm(a,n),a=Rm(a,n),o=pf(o),o=Cm(o,n),o=Rm(o,n),a=Pm(a),o=Pm(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",n.glslVersion===ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+a,x=m+g+o,b=Tm(s,s.VERTEX_SHADER,v),S=Tm(s,s.FRAGMENT_SHADER,x);s.attachShader(p,b),s.attachShader(p,S),n.index0AttributeName!==void 0?s.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(T){if(t.debug.checkShaderErrors){let E=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(S)||"",N=E.trim(),k=I.trim(),F=P.trim(),D=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,p,b,S);else{let H=Em(s,b,"vertex"),Z=Em(s,S,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+H+`
`+Z)}else N!==""?Xe("WebGLProgram: Program Info Log:",N):(k===""||F==="")&&($=!1);$&&(T.diagnostics={runnable:D,programLog:N,vertexShader:{log:k,prefix:_},fragmentShader:{log:F,prefix:g}})}s.deleteShader(b),s.deleteShader(S),y=new la(s,p),w=hb(s,p)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,eb)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=tb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=S,this}function Sb(t){return t===Ss||t===Eo||t===Co}function wb(t,e,n,i,s,r){let a=new qa,o=new mf,l=new Set,h=[],u=new Map,c=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,w,A,T,E,I){let P=T.fog,N=E.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,D=e.get(y.envMap||k,F),$=f[y.type],H=i.precision;y.precision!==null&&(H=i.getMaxPrecision(y.precision),H!==y.precision&&Xe("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,se=Z!==void 0?Z.length:0,_e=0;N.morphAttributes.position!==void 0&&(_e=1),N.morphAttributes.normal!==void 0&&(_e=2),N.morphAttributes.color!==void 0&&(_e=3);let De,V,ae,me;if($){let Se=Pi[$];De=Se.vertexShader,V=Se.fragmentShader}else{De=y.vertexShader,V=y.fragmentShader;let Se=o.getVertexShaderStage(y),ct=o.getFragmentShaderStage(y);o.update(y,Se,ct),ae=Se.id,me=ct.id}let Ue=t.getRenderTarget(),ce=t.state.buffers.depth.getReversed(),Ce=E.isInstancedMesh===!0,ot=E.isBatchedMesh===!0,ze=!!y.map,it=!!y.matcap,yt=!!D,ee=yt&&D.isPMREMTexture===!0,he=!!y.aoMap,re=!!y.lightMap,be=!!y.bumpMap&&y.wireframe===!1,de=!!y.normalMap,Ye=!!y.displacementMap,Ne=!!y.emissiveMap,st=!!y.metalnessMap,ut=!!y.roughnessMap,bt=y.anisotropy>0,O=y.clearcoat>0,$t=y.diffuseRoughness>0,lt=y.dispersion>0,Tt=y.retroreflectivity>0,oe=y.iridescence>0,Yt=y.sheen>0,Ge=y.transmission>0,Je=bt&&!!y.anisotropyMap,L=O&&!!y.clearcoatMap,C=O&&!!y.clearcoatNormalMap,W=O&&!!y.clearcoatRoughnessMap,te=$t&&!!y.diffuseRoughnessMap,Q=oe&&!!y.iridescenceMap,fe=oe&&!!y.iridescenceThicknessMap,ge=Yt&&!!y.sheenColorMap,K=Yt&&!!y.sheenRoughnessMap,j=!!y.specularMap,pe=!!y.specularColorMap,Re=!!y.specularIntensityMap,U=Ge&&!!y.transmissionMap,J=Ge&&!!y.thicknessMap,ne=!!y.gradientMap,le=!!y.alphaMap,ve=y.alphaTest>0,Me=!!y.alphaHash,He=!!y.extensions,ie=Ei;y.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ie=t.toneMapping);let rt=ee?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Fe={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:De,fragmentShader:V,defines:y.defines,customVertexShaderID:ae,customFragmentShaderID:me,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:ot,batchingColor:ot&&E._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&E.instanceColor!==null,instancingMorph:Ce&&E.morphTexture!==null,outputColorSpace:Ue===null?t.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ze,matcap:it,envMap:yt,envMapMode:yt&&D.mapping,envMapPMREM:ee,envMapMaxLod:ee?rt.length-1:null,envMapSize:ee?rt[0].width:null,aoMap:he,lightMap:re,bumpMap:be,normalMap:de,displacementMap:Ye,emissiveMap:Ne,normalMapObjectSpace:de&&y.normalMapType===Zp,normalMapTangentSpace:de&&y.normalMapType===rh,packedNormalMap:de&&y.normalMapType===rh&&Sb(y.normalMap.format),metalnessMap:st,roughnessMap:ut,anisotropy:bt,anisotropyMap:Je,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:W,diffuseRoughness:$t,diffuseRoughnessMap:te,dispersion:lt,retroreflection:Tt,iridescence:oe,iridescenceMap:Q,iridescenceThicknessMap:fe,sheen:Yt,sheenColorMap:ge,sheenRoughnessMap:K,specularMap:j,specularColorMap:pe,specularIntensityMap:Re,transmission:Ge,transmissionMap:U,thicknessMap:J,gradientMap:ne,opaque:y.transparent===!1&&y.blending===ra&&y.alphaToCoverage===!1,alphaMap:le,alphaTest:ve,alphaHash:Me,combine:y.combine,mapUv:ze&&d(y.map.channel),aoMapUv:he&&d(y.aoMap.channel),lightMapUv:re&&d(y.lightMap.channel),bumpMapUv:be&&d(y.bumpMap.channel),normalMapUv:de&&d(y.normalMap.channel),displacementMapUv:Ye&&d(y.displacementMap.channel),emissiveMapUv:Ne&&d(y.emissiveMap.channel),metalnessMapUv:st&&d(y.metalnessMap.channel),roughnessMapUv:ut&&d(y.roughnessMap.channel),anisotropyMapUv:Je&&d(y.anisotropyMap.channel),clearcoatMapUv:L&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(y.sheenRoughnessMap.channel),specularMapUv:j&&d(y.specularMap.channel),specularColorMapUv:pe&&d(y.specularColorMap.channel),specularIntensityMapUv:Re&&d(y.specularIntensityMap.channel),transmissionMapUv:U&&d(y.transmissionMap.channel),thicknessMapUv:J&&d(y.thicknessMap.channel),alphaMapUv:le&&d(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(de||bt),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!N.attributes.uv&&(ze||le),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&de===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:ce,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:_e,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&A.length>0,shadowMapType:t.shadowMap.type,toneMapping:ie,decodeVideoTexture:ze&&y.map.isVideoTexture===!0&&vt.getTransfer(y.map.colorSpace)===Ct,decodeVideoTextureEmissive:Ne&&y.emissiveMap.isVideoTexture===!0&&vt.getTransfer(y.emissiveMap.colorSpace)===Ct,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ai,flipSided:y.side===kn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:He&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&y.extensions.multiDraw===!0||ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function _(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)w.push(A),w.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(g(w,y),m(w,y)),w.push(y.customProgramCacheKey),w.join()}function g(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function m(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let w=f[y.type],A;if(w){let T=Pi[w];A=fm.clone(T.uniforms)}else A=y.uniforms;return A}function x(y,w){let A=u.get(w);return A!==void 0?++A.usedTimes:(A=new bb(t,w,y,s),h.push(A),u.set(w,A)),A}function b(y){if(--y.usedTimes===0){let w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),u.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:x,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:M}}function Tb(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Ab(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Lm(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Nm(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,g,m){let v=t[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},t[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=g,v.group=m),e++,v}function l(f,d,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);let x=o(f,d,p,_,g,m);p.transmission>0?i.push(x):p.transparent===!0?s.push(x):n.push(x)}function h(f,d,p,_,g,m){let v=o(f,d,p,_,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):n.unshift(v)}function u(f,d){n.length>1&&n.sort(f||Ab),i.length>1&&i.sort(d||Lm),s.length>1&&s.sort(d||Lm)}function c(){for(let f=e,d=t.length;f<d;f++){let p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:c,sort:u}}function Eb(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new Nm,t.set(i,[a])):s>=r.length?(a=new Nm,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Cb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new Qe};break;case"SpotLight":n={position:new z,direction:new z,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":n={color:new Qe,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function Rb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}function Ib(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Lb(t){let e=new Cb,n=Rb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Rt,a=new Rt;function o(h){let u=0,c=0,f=0,d=0,p=0,_=0,g=0,m=0,v=0,x=0,b=0,S=0,M=0,y=0,w=0,A=0;h.sort(Ib);for(let E=0,I=h.length;E<I;E++){let P=h[E],N=P.color,k=P.intensity,F=P.distance,D=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ss?D=P.shadow.map.texture:D=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=N.r*k,c+=N.g*k,f+=N.b*k;else if(P.isSunLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,Z=n.get(P);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[p]=Z,i.sunShadowMap[p]=D;let se=H.getViewportCount();for(let _e=0;_e<se;_e++)i.sunShadowMatrix[_+_e]=H.getMatrix(_e),i.sunShadowCascade[_+_e]=H._cascadeData[_e];_+=se,p++}i.sun[d]=$,d++}else if(P.isDirectionalLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,Z=n.get(P);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,i.directionalShadow[g]=Z,i.directionalShadowMap[g]=D,i.directionalShadowMatrix[g]=P.shadow.matrix,S++}i.directional[g]=$,g++}else if(P.isSpotLight){let $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(N).multiplyScalar(k),$.distance=F,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[v]=$;let H=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,H.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[v]=H.matrix,P.castShadow){let Z=n.get(P);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=D,y++}v++}else if(P.isRectAreaLight){let $=e.get(P);$.color.copy(N).multiplyScalar(k),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[x]=$,x++}else if(P.isPointLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let H=P.shadow,Z=n.get(P);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,Z.shadowCameraNear=H.camera.near,Z.shadowCameraFar=H.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=D,i.pointShadowMatrix[m]=P.shadow.matrix,M++}i.point[m]=$,m++}else if(P.isHemisphereLight){let $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(k),$.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[b]=$,b++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=c,i.ambient[2]=f;let T=i.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==x||T.hemiLength!==b||T.numSunShadows!==p||T.numDirectionalShadows!==S||T.numPointShadows!==M||T.numSpotShadows!==y||T.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=x,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,T.sunLength=d,T.directionalLength=g,T.pointLength=m,T.spotLength=v,T.rectAreaLength=x,T.hemiLength=b,T.numSunShadows=p,T.numDirectionalShadows=S,T.numPointShadows=M,T.numSpotShadows=y,T.numSpotMaps=w,i.version=Pb++)}function l(h,u){let c=0,f=0,d=0,p=0,_=0,g=0,m=u.matrixWorldInverse;for(let v=0,x=h.length;v<x;v++){let b=h[v];if(b.isSunLight){let S=i.sun[c];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),c++}else if(b.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(b.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function km(t){let e=new Lb(t),n=[],i=[],s=[];function r(c){u.camera=c,n.length=0,i.length=0,s.length=0}function a(c){c.isLightProbeGrid?s.push(c):n.push(c)}function o(c){i.push(c)}function l(){e.setup(n),s.sort((c,f)=>c.priority-f.priority||c.id-f.id)}function h(c){e.setupView(n,c)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Nb(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new km(t),e.set(s,[o])):r>=a.length?(o=new km(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}function Ob(t,e,n){let i=new gs,s=new ue,r=new ue,a=new Ft,o=new oc,l=new lc,h={},u=n.maxTextureSize,c={[bs]:kn,[kn]:bs,[Ai]:Ai},f=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:kb,fragmentShader:Ub}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new hi;p.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Kt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let m=this.type;this.render=function(M,y,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Ap&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);let A=t.getRenderTarget(),T=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),I=t.state;I.setBlending(er),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=m!==this.type;P&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(k=>k.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,k=M.length;N<k;N++){let F=M[N],D=F.shadow;if(D===void 0){Xe("WebGLShadowMap:",F,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let $=D.getFrameExtents();s.multiply($),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,D.mapSize.y=r.y));let H=t.state.buffers.depth.getReversed();if(D.camera._reversedDepth=H,D.map===null||P===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===sa){if(F.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Vn(s.x,s.y,{format:Ss,type:di,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),D.map.texture.name=F.name+".shadowMap",D.map.depthTexture=new ji(s.x,s.y,qn),D.map.depthTexture.name=F.name+".shadowMapDepth",D.map.depthTexture.format=Mi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=qt,D.map.depthTexture.magFilter=qt}else F.isPointLight?(D.map=new Io(s.x),D.map.depthTexture=new eo(s.x,fi)):(D.map=new Vn(s.x,s.y),D.map.depthTexture=new ji(s.x,s.y,fi)),D.map.depthTexture.name=F.name+".shadowMap",D.map.depthTexture.format=Mi,this.type===Qs?(D.map.depthTexture.compareFunction=H?Ju:Zu,D.map.depthTexture.minFilter=Ln,D.map.depthTexture.magFilter=Ln):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=qt,D.map.depthTexture.magFilter=qt);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let Z=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();F.isPointLight!==!0&&D.updateMatrices(F,w);let se=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:w.layers;for(let _e=0;_e<Z;_e++){let De=D.getCamera(_e);if(F.isPointLight){let V=D.camera,ae=D.matrix,me=F.distance||V.far;me!==V.far&&(V.far=me,V.updateProjectionMatrix()),Ro.setFromMatrixPosition(F.matrixWorld),V.position.copy(Ro),cf.copy(V.position),cf.add(Fb[_e]),V.up.copy(Db[_e]),V.lookAt(cf),V.updateMatrixWorld(),ae.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Um.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Um,V.coordinateSystem,V.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)t.setRenderTarget(D.map,_e),t.clear();else{_e===0&&(t.setRenderTarget(D.map),t.clear());let V=D.getViewport(_e);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),I.viewport(a)}i=D.getFrustum(_e),b(y,w,De,F,se,this.type)}D.isPointLightShadow!==!0&&this.type===sa&&v(D,w),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,t.setRenderTarget(A,T,E)};function v(M,y){let w=e.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Vn(s.x,s.y,{format:Ss,type:di}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(y,null,w,f,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(y,null,w,d,_,null)}function x(M,y,w,A){let T=null,E=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)T=E;else if(T=w.isPointLight===!0?l:o,t.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let I=T.uuid,P=y.uuid,N=h[I];N===void 0&&(N={},h[I]=N);let k=N[P];k===void 0&&(k=T.clone(),N[P]=k,y.addEventListener("dispose",S)),T=k}if(T.visible=y.visible,T.wireframe=y.wireframe,A===sa?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:c[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=t.properties.get(T);I.light=w}return T}function b(M,y,w,A,T,E){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===sa)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let N=e.update(M),k=M.material;if(Array.isArray(k)){let F=N.groups;for(let D=0,$=F.length;D<$;D++){let H=F[D],Z=k[H.materialIndex];if(Z&&Z.visible){let se=x(M,Z,A,E);M.onBeforeShadow(t,M,y,w,N,se,H),t.renderBufferDirect(w,null,N,se,M,H),M.onAfterShadow(t,M,y,w,N,se,H)}}}else if(k.visible){let F=x(M,k,A,E);M.onBeforeShadow(t,M,y,w,N,F,null),t.renderBufferDirect(w,null,N,F,M,null),M.onAfterShadow(t,M,y,w,N,F,null)}}let P=M.children;for(let N=0,k=P.length;N<k;N++)b(P[N],y,w,A,T,E)}function S(M){M.target.removeEventListener("dispose",S);for(let w in h){let A=h[w],T=M.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function Bb(t,e){function n(){let U=!1,J=new Ft,ne=null,le=new Ft(0,0,0,0);return{setMask:function(ve){ne!==ve&&!U&&(t.colorMask(ve,ve,ve,ve),ne=ve)},setLocked:function(ve){U=ve},setClear:function(ve,Me,He,ie,rt){rt===!0&&(ve*=ie,Me*=ie,He*=ie),J.set(ve,Me,He,ie),le.equals(J)===!1&&(t.clearColor(ve,Me,He,ie),le.copy(J))},reset:function(){U=!1,ne=null,le.set(-1,0,0,0)}}}function i(){let U=!1,J=!1,ne=null,le=null,ve=null;return{setReversed:function(Me){if(J!==Me){let He=e.get("EXT_clip_control");Me?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),J=Me;let ie=ve;ve=null,this.setClear(ie)}},getReversed:function(){return J},setTest:function(Me){Me?ce(t.DEPTH_TEST):Ce(t.DEPTH_TEST)},setMask:function(Me){ne!==Me&&!U&&(t.depthMask(Me),ne=Me)},setFunc:function(Me){if(J&&(Me=am[Me]),le!==Me){switch(Me){case Bl:t.depthFunc(t.NEVER);break;case zl:t.depthFunc(t.ALWAYS);break;case Wl:t.depthFunc(t.LESS);break;case $r:t.depthFunc(t.LEQUAL);break;case Gl:t.depthFunc(t.EQUAL);break;case Vl:t.depthFunc(t.GEQUAL);break;case Hl:t.depthFunc(t.GREATER);break;case Xl:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}le=Me}},setLocked:function(Me){U=Me},setClear:function(Me){ve!==Me&&(ve=Me,J&&(Me=1-Me),t.clearDepth(Me))},reset:function(){U=!1,ne=null,le=null,ve=null,J=!1}}}function s(){let U=!1,J=null,ne=null,le=null,ve=null,Me=null,He=null,ie=null,rt=null;return{setTest:function(Fe){U||(Fe?ce(t.STENCIL_TEST):Ce(t.STENCIL_TEST))},setMask:function(Fe){J!==Fe&&!U&&(t.stencilMask(Fe),J=Fe)},setFunc:function(Fe,Se,ct){(ne!==Fe||le!==Se||ve!==ct)&&(t.stencilFunc(Fe,Se,ct),ne=Fe,le=Se,ve=ct)},setOp:function(Fe,Se,ct){(Me!==Fe||He!==Se||ie!==ct)&&(t.stencilOp(Fe,Se,ct),Me=Fe,He=Se,ie=ct)},setLocked:function(Fe){U=Fe},setClear:function(Fe){rt!==Fe&&(t.clearStencil(Fe),rt=Fe)},reset:function(){U=!1,J=null,ne=null,le=null,ve=null,Me=null,He=null,ie=null,rt=null}}}let r=new n,a=new i,o=new s,l={},h=new WeakMap,u={},c={},f={},d=new WeakMap,p=[],_=null,g=!1,m=null,v=null,x=null,b=null,S=null,M=null,y=null,w=new Qe(0,0,0),A=0,T=!1,E=null,I=null,P=null,N=null,k=null,F=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,$=0,H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),D=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),D=$>=2);let Z=null,se={},_e=t.getParameter(t.SCISSOR_BOX),De=t.getParameter(t.VIEWPORT),V=new Ft().fromArray(_e),ae=new Ft().fromArray(De);function me(U,J,ne,le){let ve=new Uint8Array(4),Me=t.createTexture();t.bindTexture(U,Me),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let He=0;He<ne;He++)U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?t.texImage3D(J,0,t.RGBA,1,1,le,0,t.RGBA,t.UNSIGNED_BYTE,ve):t.texImage2D(J+He,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ve);return Me}let Ue={};Ue[t.TEXTURE_2D]=me(t.TEXTURE_2D,t.TEXTURE_2D,1),Ue[t.TEXTURE_CUBE_MAP]=me(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[t.TEXTURE_2D_ARRAY]=me(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ue[t.TEXTURE_3D]=me(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(t.DEPTH_TEST),a.setFunc($r),de(!1),Ye(Cu),ce(t.CULL_FACE),re(er);function ce(U){u[U]!==!0&&(t.enable(U),u[U]=!0)}function Ce(U){u[U]!==!1&&(t.disable(U),u[U]=!1)}function ot(U,J){return U===t.FRAMEBUFFER?f[t.DRAW_FRAMEBUFFER]===J&&f[t.READ_FRAMEBUFFER]===J?!1:(t.bindFramebuffer(t.FRAMEBUFFER,J),f[t.DRAW_FRAMEBUFFER]=J,f[t.READ_FRAMEBUFFER]=J,!0):f[U]===J?!1:(t.bindFramebuffer(U,J),f[U]=J,!0)}function ze(U){return U===t.FRAMEBUFFER&&(U=t.DRAW_FRAMEBUFFER),f[U]||null}function it(U,J){let ne=p,le=!1;if(U){ne=d.get(J),ne===void 0&&(ne=[],d.set(J,ne));let ve=U.textures;if(ne.length!==ve.length||ne[0]!==t.COLOR_ATTACHMENT0){for(let Me=0,He=ve.length;Me<He;Me++)ne[Me]=t.COLOR_ATTACHMENT0+Me;ne.length=ve.length,le=!0}}else ne[0]!==t.BACK&&(ne[0]=t.BACK,le=!0);le&&t.drawBuffers(ne)}function yt(U){return _!==U?(t.useProgram(U),_=U,!0):!1}let ee={[tr]:t.FUNC_ADD,[Cp]:t.FUNC_SUBTRACT,[Rp]:t.FUNC_REVERSE_SUBTRACT};ee[Pp]=t.MIN,ee[Ip]=t.MAX;let he={[Lp]:t.ZERO,[Np]:t.ONE,[kp]:t.SRC_COLOR,[Iu]:t.SRC_ALPHA,[zp]:t.SRC_ALPHA_SATURATE,[Op]:t.DST_COLOR,[Fp]:t.DST_ALPHA,[Up]:t.ONE_MINUS_SRC_COLOR,[Lu]:t.ONE_MINUS_SRC_ALPHA,[Bp]:t.ONE_MINUS_DST_COLOR,[Dp]:t.ONE_MINUS_DST_ALPHA,[Wp]:t.CONSTANT_COLOR,[Gp]:t.ONE_MINUS_CONSTANT_COLOR,[Vp]:t.CONSTANT_ALPHA,[Hp]:t.ONE_MINUS_CONSTANT_ALPHA};function re(U,J,ne,le,ve,Me,He,ie,rt,Fe){if(U===er){g===!0&&(Ce(t.BLEND),g=!1);return}if(g===!1&&(ce(t.BLEND),g=!0),U!==Ep){if(U!==m||Fe!==T){if((v!==tr||S!==tr)&&(t.blendEquation(t.FUNC_ADD),v=tr,S=tr),Fe)switch(U){case ra:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case _o:t.blendFunc(t.ONE,t.ONE);break;case Ru:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Pu:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Ve("WebGLState: Invalid blending: ",U);break}else switch(U){case ra:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case _o:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Ru:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",U);break}x=null,b=null,M=null,y=null,w.set(0,0,0),A=0,m=U,T=Fe}return}ve=ve||J,Me=Me||ne,He=He||le,(J!==v||ve!==S)&&(t.blendEquationSeparate(ee[J],ee[ve]),v=J,S=ve),(ne!==x||le!==b||Me!==M||He!==y)&&(t.blendFuncSeparate(he[ne],he[le],he[Me],he[He]),x=ne,b=le,M=Me,y=He),(ie.equals(w)===!1||rt!==A)&&(t.blendColor(ie.r,ie.g,ie.b,rt),w.copy(ie),A=rt),m=U,T=!1}function be(U,J){U.side===Ai?Ce(t.CULL_FACE):ce(t.CULL_FACE);let ne=U.side===kn;J&&(ne=!ne),de(ne),U.blending===ra&&U.transparent===!1?re(er):re(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let le=U.stencilWrite;o.setTest(le),le&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),st(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ce(t.SAMPLE_ALPHA_TO_COVERAGE):Ce(t.SAMPLE_ALPHA_TO_COVERAGE)}function de(U){E!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),E=U)}function Ye(U){U!==wp?(ce(t.CULL_FACE),U!==I&&(U===Cu?t.cullFace(t.BACK):U===Tp?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ce(t.CULL_FACE),I=U}function Ne(U){U!==P&&(D&&t.lineWidth(U),P=U)}function st(U,J,ne){U?(ce(t.POLYGON_OFFSET_FILL),(N!==J||k!==ne)&&(N=J,k=ne,a.getReversed()&&(J=-J,ne=-ne),t.polygonOffset(J,ne))):Ce(t.POLYGON_OFFSET_FILL)}function ut(U){U?ce(t.SCISSOR_TEST):Ce(t.SCISSOR_TEST)}function bt(U){U===void 0&&(U=t.TEXTURE0+F-1),Z!==U&&(t.activeTexture(U),Z=U)}function O(U,J,ne){ne===void 0&&(Z===null?ne=t.TEXTURE0+F-1:ne=Z);let le=se[ne];le===void 0&&(le={type:void 0,texture:void 0},se[ne]=le),(le.type!==U||le.texture!==J)&&(Z!==ne&&(t.activeTexture(ne),Z=ne),t.bindTexture(U,J||Ue[U]),le.type=U,le.texture=J)}function $t(){let U=se[Z];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function lt(){try{t.compressedTexImage2D(...arguments)}catch(U){Ve("WebGLState:",U)}}function Tt(){try{t.compressedTexImage3D(...arguments)}catch(U){Ve("WebGLState:",U)}}function oe(){try{t.texSubImage2D(...arguments)}catch(U){Ve("WebGLState:",U)}}function Yt(){try{t.texSubImage3D(...arguments)}catch(U){Ve("WebGLState:",U)}}function Ge(){try{t.compressedTexSubImage2D(...arguments)}catch(U){Ve("WebGLState:",U)}}function Je(){try{t.compressedTexSubImage3D(...arguments)}catch(U){Ve("WebGLState:",U)}}function L(){try{t.texStorage2D(...arguments)}catch(U){Ve("WebGLState:",U)}}function C(){try{t.texStorage3D(...arguments)}catch(U){Ve("WebGLState:",U)}}function W(){try{t.texImage2D(...arguments)}catch(U){Ve("WebGLState:",U)}}function te(){try{t.texImage3D(...arguments)}catch(U){Ve("WebGLState:",U)}}function Q(U){return c[U]!==void 0?c[U]:t.getParameter(U)}function fe(U,J){c[U]!==J&&(t.pixelStorei(U,J),c[U]=J)}function ge(U){V.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),V.copy(U))}function K(U){ae.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),ae.copy(U))}function j(U,J){let ne=h.get(J);ne===void 0&&(ne=new WeakMap,h.set(J,ne));let le=ne.get(U);le===void 0&&(le=t.getUniformBlockIndex(J,U.name),t.uniformBlockBinding(J,le,le),ne.set(U,le))}function pe(U,J,ne){let ve=h.get(J).get(U);l[ve]!==ne&&(t.bindBufferBase(t.UNIFORM_BUFFER,ve,ne),l[ve]=ne)}function Re(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},c={},Z=null,se={},f={},l={},d=new WeakMap,p=[],_=null,g=!1,m=null,v=null,x=null,b=null,S=null,M=null,y=null,w=new Qe(0,0,0),A=0,T=!1,E=null,I=null,P=null,N=null,k=null,V.set(0,0,t.canvas.width,t.canvas.height),ae.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Ce,bindFramebuffer:ot,getBoundFramebuffer:ze,drawBuffers:it,useProgram:yt,setBlending:re,setMaterial:be,setFlipSided:de,setCullFace:Ye,setLineWidth:Ne,setPolygonOffset:st,setScissorTest:ut,activeTexture:bt,bindTexture:O,unbindTexture:$t,compressedTexImage2D:lt,compressedTexImage3D:Tt,texImage2D:W,texImage3D:te,pixelStorei:fe,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:pe,texStorage2D:L,texStorage3D:C,texSubImage2D:oe,texSubImage3D:Yt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Je,scissor:ge,viewport:K,reset:Re}}function zb(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ue,u=new WeakMap,c=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,C){return g?new OffscreenCanvas(L,C):Ha("canvas")}function v(L,C,W){let te=1,Q=Je(L);if((Q.width>W||Q.height>W)&&(te=W/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let fe=Math.floor(te*Q.width),ge=Math.floor(te*Q.height);f===void 0&&(f=m(fe,ge));let K=C?m(fe,ge):f;return K.width=fe,K.height=ge,K.getContext("2d").drawImage(L,0,0,fe,ge),Xe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+fe+"x"+ge+")."),K}else return"data"in L&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function x(L){return L.type===qn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){t.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(L,C,W,te,Q,fe=!1){if(L!==null){if(t[L]!==void 0)return t[L];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ge;te&&(ge=e.get("EXT_texture_norm16"),ge||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=C;if(C===t.RED&&(W===t.FLOAT&&(K=t.R32F),W===t.HALF_FLOAT&&(K=t.R16F),W===t.UNSIGNED_BYTE&&(K=t.R8),W===t.UNSIGNED_SHORT&&ge&&(K=ge.R16_EXT),W===t.SHORT&&ge&&(K=ge.R16_SNORM_EXT)),C===t.RED_INTEGER&&(W===t.UNSIGNED_BYTE&&(K=t.R8UI),W===t.UNSIGNED_SHORT&&(K=t.R16UI),W===t.UNSIGNED_INT&&(K=t.R32UI),W===t.BYTE&&(K=t.R8I),W===t.SHORT&&(K=t.R16I),W===t.INT&&(K=t.R32I)),C===t.RG&&(W===t.FLOAT&&(K=t.RG32F),W===t.HALF_FLOAT&&(K=t.RG16F),W===t.UNSIGNED_BYTE&&(K=t.RG8),W===t.UNSIGNED_SHORT&&ge&&(K=ge.RG16_EXT),W===t.SHORT&&ge&&(K=ge.RG16_SNORM_EXT)),C===t.RG_INTEGER&&(W===t.UNSIGNED_BYTE&&(K=t.RG8UI),W===t.UNSIGNED_SHORT&&(K=t.RG16UI),W===t.UNSIGNED_INT&&(K=t.RG32UI),W===t.BYTE&&(K=t.RG8I),W===t.SHORT&&(K=t.RG16I),W===t.INT&&(K=t.RG32I)),C===t.RGB_INTEGER&&(W===t.UNSIGNED_BYTE&&(K=t.RGB8UI),W===t.UNSIGNED_SHORT&&(K=t.RGB16UI),W===t.UNSIGNED_INT&&(K=t.RGB32UI),W===t.BYTE&&(K=t.RGB8I),W===t.SHORT&&(K=t.RGB16I),W===t.INT&&(K=t.RGB32I)),C===t.RGBA_INTEGER&&(W===t.UNSIGNED_BYTE&&(K=t.RGBA8UI),W===t.UNSIGNED_SHORT&&(K=t.RGBA16UI),W===t.UNSIGNED_INT&&(K=t.RGBA32UI),W===t.BYTE&&(K=t.RGBA8I),W===t.SHORT&&(K=t.RGBA16I),W===t.INT&&(K=t.RGBA32I)),C===t.RGB&&(W===t.UNSIGNED_SHORT&&ge&&(K=ge.RGB16_EXT),W===t.SHORT&&ge&&(K=ge.RGB16_SNORM_EXT),W===t.UNSIGNED_INT_5_9_9_9_REV&&(K=t.RGB9_E5),W===t.UNSIGNED_INT_10F_11F_11F_REV&&(K=t.R11F_G11F_B10F)),C===t.RGBA){let j=fe?Va:vt.getTransfer(Q);W===t.FLOAT&&(K=t.RGBA32F),W===t.HALF_FLOAT&&(K=t.RGBA16F),W===t.UNSIGNED_BYTE&&(K=j===Ct?t.SRGB8_ALPHA8:t.RGBA8),W===t.UNSIGNED_SHORT&&ge&&(K=ge.RGBA16_EXT),W===t.SHORT&&ge&&(K=ge.RGBA16_SNORM_EXT),W===t.UNSIGNED_SHORT_4_4_4_4&&(K=t.RGBA4),W===t.UNSIGNED_SHORT_5_5_5_1&&(K=t.RGB5_A1)}return(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(L,C){let W;return L?C===null||C===fi||C===ir?W=t.DEPTH24_STENCIL8:C===qn?W=t.DEPTH32F_STENCIL8:C===aa&&(W=t.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===fi||C===ir?W=t.DEPTH_COMPONENT24:C===qn?W=t.DEPTH_COMPONENT32F:C===aa&&(W=t.DEPTH_COMPONENT16),W}function w(L,C){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==qt&&L.minFilter!==Ln?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function A(L){let C=new WeakRef(L);i.get(L).__ref=C,p.add(C),_.register(L,C,C)}function T(L){let C=i.get(L).__ref;C!==void 0&&(p.delete(C),_.unregister(C))}function E(L){P(L.target)}function I(L){N(L.target)}function P(L){L.removeEventListener("dispose",E),T(L),F(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&c.delete(L)}function N(L){L.removeEventListener("dispose",I),T(L),$(L)}function k(){for(let L of p){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?N(C):P(C))}p.clear(),c.clear()}function F(L){let C=i.get(L);if(C.__webglInit===void 0)return;let W=L.source,te=d.get(W);if(te){let Q=te[C.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&D(L),Object.keys(te).length===0&&d.delete(W)}i.remove(L)}function D(L){let C=i.get(L);t.deleteTexture(C.__webglTexture);let W=L.source,te=d.get(W);delete te[C.__cacheKey],a.memory.textures--}function $(L){let C=i.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&P(W),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(C.__webglFramebuffer[Q]))for(let fe=0;fe<C.__webglFramebuffer[Q].length;fe++)t.deleteFramebuffer(C.__webglFramebuffer[Q][fe]);else t.deleteFramebuffer(C.__webglFramebuffer[Q]);C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer[Q])}else{if(Array.isArray(C.__webglFramebuffer))for(let Q=0;Q<C.__webglFramebuffer.length;Q++)t.deleteFramebuffer(C.__webglFramebuffer[Q]);else t.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&t.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Q=0;Q<C.__webglColorRenderbuffer.length;Q++)C.__webglColorRenderbuffer[Q]&&t.deleteRenderbuffer(C.__webglColorRenderbuffer[Q]);C.__webglDepthRenderbuffer&&t.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let te=L.textures;for(let Q=0,fe=te.length;Q<fe;Q++){let ge=i.get(te[Q]);ge.__webglTexture&&(t.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(te[Q])}i.remove(L)}let H=0;function Z(){H=0}function se(){return H}function _e(L){H=L}function De(){let L=H;return L>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,L}function V(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function ae(L,C){let W=i.get(L);if(L.isVideoTexture&&Yt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let te=L.image;if(te===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{re(W,L,C);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,W.__webglTexture,t.TEXTURE0+C)}function me(L,C){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){re(W,L,C);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,W.__webglTexture,t.TEXTURE0+C)}function Ue(L,C){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){re(W,L,C);return}n.bindTexture(t.TEXTURE_3D,W.__webglTexture,t.TEXTURE0+C)}function ce(L,C){let W=i.get(L);if(L.version>0&&W.__version!==L.version){be(W,L,C);return}n.bindTexture(t.TEXTURE_CUBE_MAP,W.__webglTexture,t.TEXTURE0+C)}let Ce={[Ks]:t.REPEAT,[_i]:t.CLAMP_TO_EDGE,[Yr]:t.MIRRORED_REPEAT},ot={[qt]:t.NEAREST,[bc]:t.NEAREST_MIPMAP_NEAREST,[Gu]:t.NEAREST_MIPMAP_LINEAR,[Ln]:t.LINEAR,[$p]:t.LINEAR_MIPMAP_NEAREST,[nr]:t.LINEAR_MIPMAP_LINEAR},ze={[Kp]:t.NEVER,[Ku]:t.ALWAYS,[jp]:t.LESS,[Zu]:t.LEQUAL,[Qp]:t.EQUAL,[Ju]:t.GEQUAL,[em]:t.GREATER,[tm]:t.NOTEQUAL};function it(L,C){let W=C.magFilter,te=C.minFilter;if(C.type===qn&&C.format!==Mi&&C.format!==Ci&&e.has("OES_texture_float_linear")===!1&&((W!==qt||te!==qt&&te!==bc)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=qt,te=te!==qt&&te!==Ln&&C.mipmaps.length>0?bc:qt),t.texParameteri(L,t.TEXTURE_WRAP_S,Ce[C.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,Ce[C.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,Ce[C.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,ot[W]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,ot[te]),C.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,ze[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===qt||C.minFilter!==Gu&&C.minFilter!==nr||C.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function yt(L,C){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",E),A(C));let te=C.source,Q=d.get(te);Q===void 0&&(Q={},d.set(te,Q));let fe=V(C);if(fe!==L.__cacheKey){Q[fe]===void 0&&(Q[fe]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,W=!0),Q[fe].usedTimes++;let ge=Q[L.__cacheKey];ge!==void 0&&(Q[L.__cacheKey].usedTimes--,ge.usedTimes===0&&D(C)),L.__cacheKey=fe,L.__webglTexture=Q[fe].texture}return W}function ee(L,C,W){return Math.floor(Math.floor(L/W)/C)}function he(L,C,W,te){let fe=L.updateRanges;if(fe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,C.width,C.height,W,te,C.data);else{fe.sort((Re,U)=>Re.start-U.start);let ge=0;for(let Re=1;Re<fe.length;Re++){let U=fe[ge],J=fe[Re],ne=U.start+U.count,le=ee(J.start,C.width,4),ve=ee(U.start,C.width,4);J.start<=ne+1&&le===ve&&ee(J.start+J.count-1,C.width,4)===le?U.count=Math.max(U.count,J.start+J.count-U.start):(++ge,fe[ge]=J)}fe.length=ge+1;let K=n.getParameter(t.UNPACK_ROW_LENGTH),j=n.getParameter(t.UNPACK_SKIP_PIXELS),pe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,C.width);for(let Re=0,U=fe.length;Re<U;Re++){let J=fe[Re],ne=Math.floor(J.start/4),le=Math.ceil(J.count/4),ve=ne%C.width,Me=Math.floor(ne/C.width),He=le,ie=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(t.UNPACK_SKIP_ROWS,Me),n.texSubImage2D(t.TEXTURE_2D,0,ve,Me,He,ie,W,te,C.data)}L.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,K),n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,pe)}}function re(L,C,W){let te=t.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),C.isData3DTexture&&(te=t.TEXTURE_3D);let Q=yt(L,C),fe=C.source;n.bindTexture(te,L.__webglTexture,t.TEXTURE0+W);let ge=i.get(fe);if(fe.version!==ge.__version||Q===!0){if(n.activeTexture(t.TEXTURE0+W),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ie=vt.getPrimaries(vt.workingColorSpace),rt=C.colorSpace===ts?null:vt.getPrimaries(C.colorSpace),Fe=C.colorSpace===ts||ie===rt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}n.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment);let j=v(C.image,!1,s.maxTextureSize);j=Ge(C,j);let pe=r.convert(C.format,C.colorSpace),Re=r.convert(C.type),U=M(C.internalFormat,pe,Re,C.normalized,C.colorSpace,C.isVideoTexture);it(te,C);let J,ne=C.mipmaps,le=C.isVideoTexture!==!0,ve=ge.__version===void 0||Q===!0,Me=fe.dataReady,He=w(C,j);if(C.isDepthTexture)U=y(C.format===Ci,C.type),ve&&(le?n.texStorage2D(t.TEXTURE_2D,1,U,j.width,j.height):n.texImage2D(t.TEXTURE_2D,0,U,j.width,j.height,0,pe,Re,null));else if(C.isDataTexture)if(ne.length>0){le&&ve&&n.texStorage2D(t.TEXTURE_2D,He,U,ne[0].width,ne[0].height);for(let ie=0,rt=ne.length;ie<rt;ie++)J=ne[ie],le?Me&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,J.width,J.height,pe,Re,J.data):n.texImage2D(t.TEXTURE_2D,ie,U,J.width,J.height,0,pe,Re,J.data);C.generateMipmaps=!1}else le?(ve&&n.texStorage2D(t.TEXTURE_2D,He,U,j.width,j.height),Me&&he(C,j,pe,Re)):n.texImage2D(t.TEXTURE_2D,0,U,j.width,j.height,0,pe,Re,j.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){le&&ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,He,U,ne[0].width,ne[0].height,j.depth);for(let ie=0,rt=ne.length;ie<rt;ie++)if(J=ne[ie],C.format!==pi)if(pe!==null)if(le){if(Me)if(C.layerUpdates.size>0){let Fe=af(J.width,J.height,C.format,C.type);for(let Se of C.layerUpdates){let ct=J.data.subarray(Se*Fe/J.data.BYTES_PER_ELEMENT,(Se+1)*Fe/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,Se,J.width,J.height,1,pe,ct)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,J.width,J.height,j.depth,pe,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ie,U,J.width,J.height,j.depth,0,J.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Me&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,J.width,J.height,j.depth,pe,Re,J.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ie,U,J.width,J.height,j.depth,0,pe,Re,J.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{le&&ve&&n.texStorage2D(t.TEXTURE_2D,He,U,ne[0].width,ne[0].height);for(let ie=0,rt=ne.length;ie<rt;ie++)J=ne[ie],C.format!==pi?pe!==null?le?Me&&n.compressedTexSubImage2D(t.TEXTURE_2D,ie,0,0,J.width,J.height,pe,J.data):n.compressedTexImage2D(t.TEXTURE_2D,ie,U,J.width,J.height,0,J.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Me&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,J.width,J.height,pe,Re,J.data):n.texImage2D(t.TEXTURE_2D,ie,U,J.width,J.height,0,pe,Re,J.data)}else if(C.isDataArrayTexture)if(le){if(ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,He,U,j.width,j.height,j.depth),Me)if(C.layerUpdates.size>0){let ie=af(j.width,j.height,C.format,C.type);for(let rt of C.layerUpdates){let Fe=j.data.subarray(rt*ie/j.data.BYTES_PER_ELEMENT,(rt+1)*ie/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,rt,j.width,j.height,1,pe,Re,Fe)}C.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pe,Re,j.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,U,j.width,j.height,j.depth,0,pe,Re,j.data);else if(C.isData3DTexture)le?(ve&&n.texStorage3D(t.TEXTURE_3D,He,U,j.width,j.height,j.depth),Me&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pe,Re,j.data)):n.texImage3D(t.TEXTURE_3D,0,U,j.width,j.height,j.depth,0,pe,Re,j.data);else if(C.isFramebufferTexture){if(ve)if(le)n.texStorage2D(t.TEXTURE_2D,He,U,j.width,j.height);else{let ie=j.width,rt=j.height;for(let Fe=0;Fe<He;Fe++)n.texImage2D(t.TEXTURE_2D,Fe,U,ie,rt,0,pe,Re,null),ie>>=1,rt>>=1}}else if(C.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let ie=t.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ie){ie.appendChild(j),c.add(C),ie.onpaint=ct=>{let Qt=ct.changedElements;for(let ni of c)Qt.includes(ni.image)&&(ni.needsUpdate=!0)},ie.requestPaint();return}let rt;try{rt=ie.getElementImageDefaultSize(j)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;ie.requestPaint();return}let Fe=Math.ceil(rt.width),Se=Math.ceil(rt.height);if(Fe===0||Se===0)return;(ve||L.__width!==Fe||L.__height!==Se)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Fe,Se,0,t.RGBA,t.UNSIGNED_BYTE,null),L.__width=Fe,L.__height=Se),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,j,{width:Fe,height:Se}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ne.length>0){if(le&&ve){let ie=Je(ne[0]);n.texStorage2D(t.TEXTURE_2D,He,U,ie.width,ie.height)}for(let ie=0,rt=ne.length;ie<rt;ie++)J=ne[ie],le?Me&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,pe,Re,J):n.texImage2D(t.TEXTURE_2D,ie,U,pe,Re,J);C.generateMipmaps=!1}else if(le){if(ve){let ie=Je(j);n.texStorage2D(t.TEXTURE_2D,He,U,ie.width,ie.height)}Me&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,pe,Re,j)}else n.texImage2D(t.TEXTURE_2D,0,U,pe,Re,j);x(C)&&C.mipmapsAutoUpdate===!0&&b(te),ge.__version=fe.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function be(L,C,W){if(C.image.length!==6)return;let te=yt(L,C),Q=C.source;n.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+W);let fe=i.get(Q);if(Q.version!==fe.__version||te===!0){n.activeTexture(t.TEXTURE0+W);let ge=vt.getPrimaries(vt.workingColorSpace),K=C.colorSpace===ts?null:vt.getPrimaries(C.colorSpace),j=C.colorSpace===ts||ge===K?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pe=C.isCompressedTexture||C.image[0].isCompressedTexture,Re=C.image[0]&&C.image[0].isDataTexture,U=[];for(let Se=0;Se<6;Se++)!pe&&!Re?U[Se]=v(C.image[Se],!0,s.maxCubemapSize):U[Se]=Re?C.image[Se].image:C.image[Se],U[Se]=Ge(C,U[Se]);let J=U[0],ne=r.convert(C.format,C.colorSpace),le=r.convert(C.type),ve=M(C.internalFormat,ne,le,C.normalized,C.colorSpace),Me=C.isVideoTexture!==!0,He=fe.__version===void 0||te===!0,ie=Q.dataReady,rt=w(C,J);it(t.TEXTURE_CUBE_MAP,C);let Fe;if(C.isDepthTexture){if(ve=y(C.format===Ci,C.type),He)if(Me)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let Se=0;Se<6;Se++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,J.width,J.height,0,ne,le,null)}else if(pe){Me&&He&&n.texStorage2D(t.TEXTURE_CUBE_MAP,rt,ve,J.width,J.height);for(let Se=0;Se<6;Se++){Fe=U[Se].mipmaps;for(let ct=0;ct<Fe.length;ct++){let Qt=Fe[ct];C.format!==pi?ne!==null?Me?ie&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,0,0,Qt.width,Qt.height,ne,Qt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,ve,Qt.width,Qt.height,0,Qt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,0,0,Qt.width,Qt.height,ne,le,Qt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,ve,Qt.width,Qt.height,0,ne,le,Qt.data)}}}else{if(Fe=C.mipmaps,Me&&He){Fe.length>0&&rt++;let Se=Je(U[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,rt,ve,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Re){Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,U[Se].width,U[Se].height,ne,le,U[Se].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,U[Se].width,U[Se].height,0,ne,le,U[Se].data);for(let ct=0;ct<Fe.length;ct++){let ni=Fe[ct].image[Se].image;Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,0,0,ni.width,ni.height,ne,le,ni.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,ve,ni.width,ni.height,0,ne,le,ni.data)}}else{Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ne,le,U[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,ne,le,U[Se]);for(let ct=0;ct<Fe.length;ct++){let Qt=Fe[ct];Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,0,0,ne,le,Qt.image[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,ve,ne,le,Qt.image[Se])}}}x(C)&&C.mipmapsAutoUpdate===!0&&b(t.TEXTURE_CUBE_MAP),fe.__version=Q.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function de(L,C,W,te,Q,fe){let ge=r.convert(W.format,W.colorSpace),K=r.convert(W.type),j=M(W.internalFormat,ge,K,W.normalized,W.colorSpace),pe=i.get(C),Re=i.get(W);if(Re.__renderTarget=C,!pe.__hasExternalTextures){let U=Math.max(1,C.width>>fe),J=Math.max(1,C.height>>fe);Q===t.TEXTURE_3D||Q===t.TEXTURE_2D_ARRAY?n.texImage3D(Q,fe,j,U,J,C.depth,0,ge,K,null):n.texImage2D(Q,fe,j,U,J,0,ge,K,null)}n.bindFramebuffer(t.FRAMEBUFFER,L),oe(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,Q,Re.__webglTexture,0,Tt(C)):(Q===t.TEXTURE_2D||Q>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,Q,Re.__webglTexture,fe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ye(L,C,W){if(t.bindRenderbuffer(t.RENDERBUFFER,L),C.depthBuffer){let te=C.depthTexture,Q=te&&te.isDepthTexture?te.type:null,fe=y(C.stencilBuffer,Q),ge=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;oe(C)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Tt(C),fe,C.width,C.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,Tt(C),fe,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,fe,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ge,t.RENDERBUFFER,L)}else{let te=C.textures;for(let Q=0;Q<te.length;Q++){let fe=te[Q],ge=r.convert(fe.format,fe.colorSpace),K=r.convert(fe.type),j=M(fe.internalFormat,ge,K,fe.normalized,fe.colorSpace);oe(C)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Tt(C),j,C.width,C.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,Tt(C),j,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,j,C.width,C.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ne(L,C,W){let te=C.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(C.depthTexture);Q.__renderTarget=C;let fe=te?C.depthTexture.image[0]:C.depthTexture.image;(!Q.__webglTexture||fe.width!==C.width||fe.height!==C.height)&&(fe.width=C.width,fe.height=C.height,C.depthTexture.needsUpdate=!0),te?ce(C.depthTexture,0):ae(C.depthTexture,0);let ge=Q.__webglTexture,K=Tt(C),j=te?t.TEXTURE_CUBE_MAP_POSITIVE_X+W:t.TEXTURE_2D,pe=C.depthTexture.format===Ci?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(C.depthTexture.format===Mi)oe(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,j,ge,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,pe,j,ge,0);else if(C.depthTexture.format===Ci)oe(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,j,ge,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,pe,j,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(L){let C=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let te=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),te){let Q=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),C.__depthDisposeCallback=Q}C.__boundDepthTexture=te}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(W)for(let te=0;te<6;te++)Ne(C.__webglFramebuffer[te],L,te);else L.texture.mipmaps.length>0?Ne(C.__webglFramebuffer[0],L,0):Ne(C.__webglFramebuffer,L,0);else if(W){C.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[te]),C.__webglDepthbuffer[te]===void 0)C.__webglDepthbuffer[te]=t.createRenderbuffer(),Ye(C.__webglDepthbuffer[te],L,!1);else{let Q=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=C.__webglDepthbuffer[te];t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,fe)}}else if(L.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=t.createRenderbuffer(),Ye(C.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=C.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,fe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ut(L,C,W){let te=i.get(L);C!==void 0&&de(te.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),W!==void 0&&st(L)}function bt(L){let C=L.texture,W=i.get(L),te=i.get(C);L.addEventListener("dispose",I),A(L);let Q=L.textures,fe=L.isWebGLCubeRenderTarget===!0,ge=Q.length>1;if(ge||(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=C.version,a.memory.textures++),fe){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(C.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let j=0;j<C.mipmaps.length;j++)W.__webglFramebuffer[K][j]=t.createFramebuffer()}else W.__webglFramebuffer[K]=t.createFramebuffer()}else{if(C.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<C.mipmaps.length;K++)W.__webglFramebuffer[K]=t.createFramebuffer()}else W.__webglFramebuffer=t.createFramebuffer();if(ge)for(let K=0,j=Q.length;K<j;K++){let pe=i.get(Q[K]);pe.__webglTexture===void 0&&(pe.__webglTexture=t.createTexture(),a.memory.textures++)}if(L.samples>0&&oe(L)===!1){W.__webglMultisampledFramebuffer=t.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];W.__webglColorRenderbuffer[K]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let pe=r.convert(j.format,j.colorSpace),Re=r.convert(j.type),U=M(j.internalFormat,pe,Re,j.normalized,j.colorSpace,L.isXRRenderTarget===!0),J=Tt(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,U,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+K,t.RENDERBUFFER,W.__webglColorRenderbuffer[K])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=t.createRenderbuffer(),Ye(W.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(fe){n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),it(t.TEXTURE_CUBE_MAP,C);for(let K=0;K<6;K++)if(C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)de(W.__webglFramebuffer[K][j],L,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else de(W.__webglFramebuffer[K],L,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);x(C)?b(t.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),n.unbindTexture()}else if(ge){for(let K=0,j=Q.length;K<j;K++){let pe=Q[K],Re=i.get(pe),U=t.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(U,Re.__webglTexture),it(U,pe),de(W.__webglFramebuffer,L,pe,t.COLOR_ATTACHMENT0+K,U,0),x(pe)&&b(U)}n.unbindTexture()}else{let K=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(K=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(K,te.__webglTexture),it(K,C),C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)de(W.__webglFramebuffer[j],L,C,t.COLOR_ATTACHMENT0,K,j);else de(W.__webglFramebuffer,L,C,t.COLOR_ATTACHMENT0,K,0);x(C)?b(K):C.mipmaps.length>0&&t.texParameteri(K,t.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),n.unbindTexture()}L.depthBuffer&&st(L)}function O(L){let C=L.textures;for(let W=0,te=C.length;W<te;W++){let Q=C[W];if(x(Q)&&Q.mipmapsAutoUpdate===!0){let fe=S(L),ge=i.get(Q).__webglTexture;n.bindTexture(fe,ge),b(fe),n.unbindTexture()}}}let $t=[];function lt(L){if(L.samples>0){if(oe(L)===!1){let C=L.textures,W=L.width,te=L.height,Q=t.COLOR_BUFFER_BIT,fe=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=i.get(L),K=C.length>1;if(K)for(let pe=0;pe<C.length;pe++)n.bindFramebuffer(t.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ge.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let pe=0;pe<C.length;pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=t.STENCIL_BUFFER_BIT)),K){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let Re=i.get(C[pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Re,0)}t.blitFramebuffer(0,0,W,te,0,0,W,te,Q,t.NEAREST),l===!0&&($t.length=0,$t.push(t.COLOR_ATTACHMENT0+pe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&$t.push(fe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,$t))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),K)for(let pe=0;pe<C.length;pe++){n.bindFramebuffer(t.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let Re=i.get(C[pe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ge.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,Re,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let C=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[C])}}}function Tt(L){return Math.min(s.maxSamples,L.samples)}function oe(L){let C=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Yt(L){let C=a.render.frame;u.get(L)!==C&&(u.set(L,C),L.update())}function Ge(L,C){let W=L.colorSpace,te=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Ga&&W!==ts&&(vt.getTransfer(W)===Ct?(te!==pi||Q!==Dn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",W)),C}function Je(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=De,this.resetTextureUnits=Z,this.getTextureUnits=se,this.setTextureUnits=_e,this.setTexture2D=ae,this.setTexture2DArray=me,this.setTexture3D=Ue,this.setTextureCube=ce,this.rebindTextures=ut,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=de,this.useMultisampledRTT=oe,this.dispose=k}function Wb(t,e){function n(i,s=ts){let r,a=vt.getTransfer(s);if(i===Dn)return t.UNSIGNED_BYTE;if(i===Sc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===wc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Xu)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===qu)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vu)return t.BYTE;if(i===Hu)return t.SHORT;if(i===aa)return t.UNSIGNED_SHORT;if(i===Mc)return t.INT;if(i===fi)return t.UNSIGNED_INT;if(i===qn)return t.FLOAT;if(i===di)return t.HALF_FLOAT;if(i===$u)return t.ALPHA;if(i===Yu)return t.RGB;if(i===pi)return t.RGBA;if(i===Mi)return t.DEPTH_COMPONENT;if(i===Ci)return t.DEPTH_STENCIL;if(i===Tc)return t.RED;if(i===Ac)return t.RED_INTEGER;if(i===Ss)return t.RG;if(i===Ec)return t.RG_INTEGER;if(i===Cc)return t.RGBA_INTEGER;if(i===So||i===wo||i===To||i===Ao)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rc||i===Pc||i===Ic||i===Lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nc||i===kc||i===Uc||i===Fc||i===Dc||i===Eo||i===Oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nc||i===kc)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fc)return r.COMPRESSED_R11_EAC;if(i===Dc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Eo)return r.COMPRESSED_RG11_EAC;if(i===Oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bc||i===zc||i===Wc||i===Gc||i===Vc||i===Hc||i===Xc||i===qc||i===$c||i===Yc||i===Zc||i===Jc||i===Kc||i===jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$c)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qc||i===eh||i===th)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Qc)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nh||i===ih||i===Co||i===sh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ir?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}function Xb(t,e){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,nf(t)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,x,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),c(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,x):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===kn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===kn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),x=v.envMap,b=v.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(Hb.makeRotationFromEuler(b)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=x*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function c(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===kn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function qb(t,e,n,i){let s={},r={};function a(v,x){let b=x.program;i.uniformBlockBinding(v,b,s[v.id])}function o(v,x){let b=s[v.id];b===void 0&&(p(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",g));let S=x.program;i.updateUBOMapping(v,S);let M=e.render.frame;r[v.id]!==M&&(h(v),r[v.id]=M)}function l(v){let x=t.createBuffer(),b=v.__size,S=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,b,S),t.bindBuffer(t.UNIFORM_BUFFER,null),x}function h(v){let x=s[v.id],b=v.uniforms,S=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let M=0,y=b.length;M<y;M++){let w=b[M];if(Array.isArray(w))for(let A=0,T=w.length;A<T;A++)u(w[A],M,A,S);else u(w,M,0,S)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(v,x,b,S){if(f(v,x,b,S)===!0){let M=v.__offset,y=v.value;if(Array.isArray(y)){let w=0;for(let A=0;A<y.length;A++){let T=y[A],E=_(T,!0);c(T,v.__data,w),w+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else c(y,v.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,M,v.__data)}}function c(v,x,b){typeof v=="number"||typeof v=="boolean"?x[b]=v:v.isMatrix3?(x[b]=v.elements[0],x[b+1]=v.elements[1],x[b+2]=v.elements[2],x[b+3]=0,x[b+4]=v.elements[3],x[b+5]=v.elements[4],x[b+6]=v.elements[5],x[b+7]=0,x[b+8]=v.elements[6],x[b+9]=v.elements[7],x[b+10]=v.elements[8],x[b+11]=0):ArrayBuffer.isView(v)?x.set(v.subarray(0,x.length-b),b):v.toArray(x,b)}function f(v,x,b,S){let M=v.value,y=x+"_"+b;if(Array.isArray(M)){S[y]===void 0&&(S[y]=[]);let w=S[y],A=!1;for(let T=0;T<M.length;T++)d(M[T],w,T)===!0&&(A=!0);return A}return d(M,S,y)}function d(v,x,b){if(x[b]===void 0)return typeof v=="number"||typeof v=="boolean"?x[b]=v:ArrayBuffer.isView(v)?x[b]=v.slice():x[b]=v.clone(),!0;{let S=x[b];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return x[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function p(v){let x=v.uniforms,b=0,S=16;for(let y=0,w=x.length;y<w;y++){let A=Array.isArray(x[y])?x[y]:[x[y]];for(let T=0,E=A.length;T<E;T++){let I=A[T],P=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(x[y])||Array.isArray(I.value),k=b;for(let D=0,$=P.length;D<$;D++){let H=P[D],Z=_(H,N),se=b%S,_e=se%Z.boundary,De=se+_e;b+=_e,De!==0&&S-De<Z.storage&&(b+=S-De),D===0&&(k=b),b+=Z.storage}let F=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new F((b-k)/Float32Array.BYTES_PER_ELEMENT),I.__offset=k}}let M=b%S;return M>0&&(b+=S-M),v.__size=b,v.__cache={},this}function _(v,x){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),x===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(v){let x=v.target;x.removeEventListener("dispose",g),t.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let v in s)t.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}function Yb(){return Ri===null&&(Ri=new Ka($b,16,16,Ss,di),Ri.name="DFG_LUT",Ri.minFilter=Ln,Ri.magFilter=Ln,Ri.wrapS=_i,Ri.wrapT=_i,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var lx,cx,hx,ux,fx,dx,px,mx,gx,yx,xx,vx,_x,bx,Mx,Sx,wx,Tx,Ax,Ex,Cx,Rx,Px,Ix,Lx,Nx,kx,Ux,Fx,Dx,Ox,Bx,zx,Wx,Gx,Vx,Hx,Xx,qx,$x,Yx,Zx,Jx,Kx,jx,Qx,ev,tv,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,fv,dv,pv,mv,gv,yv,xv,vv,_v,bv,Mv,Sv,wv,Tv,Av,Ev,Cv,Rv,Pv,Iv,Lv,Nv,kv,Uv,Fv,Dv,Ov,Bv,zv,Wv,Gv,Vv,Hv,Xv,qv,$v,Yv,Zv,Jv,Kv,jv,Qv,e1,t1,n1,i1,s1,r1,a1,o1,l1,c1,h1,u1,f1,d1,p1,m1,g1,y1,x1,v1,_1,b1,M1,S1,w1,T1,A1,E1,C1,R1,P1,I1,L1,N1,k1,U1,F1,D1,O1,B1,z1,ht,Io,ch,W1,ym,G1,hf,we,Pi,oh,H1,Dm,xm,J1,K1,Om,Bm,j1,Q1,e_,uh,u_,zm,Wm,Gm,Vm,Hm,Xm,vm,_m,bm,Mm,Sm,uf,ff,df,lf,la,eb,tb,Am,rb,lh,ub,db,mb,yb,vb,Mb,mf,gf,Pb,kb,Ub,Fb,Db,Um,Ro,cf,Gb,Vb,yf,xf,Hb,qm,$b,Ri,fh,vf=Lt(()=>{of();of();lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,px=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_x=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Mx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ix=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Lx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Qx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,av=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ov=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,yv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_v=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Av=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Dv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,qv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$v=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Zv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Kv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,n1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,p1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,m1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,g1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,b1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,M1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,A1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,C1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,R1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,L1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,F1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,D1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,O1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,B1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,z1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ht={alphahash_fragment:lx,alphahash_pars_fragment:cx,alphamap_fragment:hx,alphamap_pars_fragment:ux,alphatest_fragment:fx,alphatest_pars_fragment:dx,aomap_fragment:px,aomap_pars_fragment:mx,batching_pars_vertex:gx,batching_vertex:yx,begin_vertex:xx,beginnormal_vertex:vx,bsdfs:_x,iridescence_fragment:bx,bumpmap_pars_fragment:Mx,clipping_planes_fragment:Sx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:Tx,clipping_planes_vertex:Ax,color_fragment:Ex,color_pars_fragment:Cx,color_pars_vertex:Rx,color_vertex:Px,common:Ix,defaultnormal_vertex:Lx,displacementmap_pars_vertex:Nx,displacementmap_vertex:kx,emissivemap_fragment:Ux,emissivemap_pars_fragment:Fx,colorspace_fragment:Dx,colorspace_pars_fragment:Ox,envmap_fragment:Bx,envmap_common_pars_fragment:zx,envmap_pars_fragment:Wx,envmap_pars_vertex:Gx,envmap_physical_pars_fragment:Qx,envmap_vertex:Vx,fog_vertex:Hx,fog_pars_vertex:Xx,fog_fragment:qx,fog_pars_fragment:$x,gradientmap_pars_fragment:Yx,lightmap_pars_fragment:Zx,lights_lambert_fragment:Jx,lights_lambert_pars_fragment:Kx,lights_pars_begin:jx,lights_toon_fragment:ev,lights_toon_pars_fragment:tv,lights_phong_fragment:nv,lights_phong_pars_fragment:iv,lights_physical_fragment:sv,lights_physical_pars_fragment:rv,lights_fragment_begin:av,lights_fragment_maps:ov,lights_fragment_end:lv,lightprobes_pars_fragment:cv,logdepthbuf_fragment:hv,logdepthbuf_pars_fragment:uv,logdepthbuf_pars_vertex:fv,logdepthbuf_vertex:dv,map_fragment:pv,map_pars_fragment:mv,map_particle_fragment:gv,map_particle_pars_fragment:yv,metalnessmap_fragment:xv,metalnessmap_pars_fragment:vv,morphinstance_vertex:_v,morphcolor_vertex:bv,morphnormal_vertex:Mv,morphtarget_pars_vertex:Sv,morphtarget_vertex:wv,normal_fragment_begin:Tv,normal_fragment_maps:Av,normal_pars_fragment:Ev,normal_pars_vertex:Cv,normal_vertex:Rv,normalmap_pars_fragment:Pv,clearcoat_normal_fragment_begin:Iv,clearcoat_normal_fragment_maps:Lv,clearcoat_pars_fragment:Nv,iridescence_pars_fragment:kv,opaque_fragment:Uv,packing:Fv,premultiplied_alpha_fragment:Dv,project_vertex:Ov,dithering_fragment:Bv,dithering_pars_fragment:zv,roughnessmap_fragment:Wv,roughnessmap_pars_fragment:Gv,shadowmap_pars_fragment:Vv,shadowmap_pars_vertex:Hv,shadowmap_vertex:Xv,shadowmask_pars_fragment:qv,skinbase_vertex:$v,skinning_pars_vertex:Yv,skinning_vertex:Zv,skinnormal_vertex:Jv,specularmap_fragment:Kv,specularmap_pars_fragment:jv,tonemapping_fragment:Qv,tonemapping_pars_fragment:e1,transmission_fragment:t1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:s1,uv_vertex:r1,worldpos_vertex:a1,background_vert:o1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:h1,cube_vert:u1,cube_frag:f1,depth_vert:d1,depth_frag:p1,distance_vert:m1,distance_frag:g1,equirect_vert:y1,equirect_frag:x1,linedashed_vert:v1,linedashed_frag:_1,meshbasic_vert:b1,meshbasic_frag:M1,meshlambert_vert:S1,meshlambert_frag:w1,meshmatcap_vert:T1,meshmatcap_frag:A1,meshnormal_vert:E1,meshnormal_frag:C1,meshphong_vert:R1,meshphong_frag:P1,meshphysical_vert:I1,meshphysical_frag:L1,meshtoon_vert:N1,meshtoon_frag:k1,points_vert:U1,points_frag:F1,shadow_vert:D1,shadow_frag:O1,sprite_vert:B1,sprite_frag:z1},Io=class extends Vn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qa(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Kn(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:er});r.uniforms.tEquirect.value=n;let a=new Kt(s,r),o=n.minFilter;return n.minFilter===nr&&(n.minFilter=Ln),new ia(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},ch=class{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new ia(1,10,null),this._boxMesh=new Kt(new Kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===es||e.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=n;let a=e.width>>n;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};W1=256,ym=256,G1=512,hf=class{constructor(e){this._cubeMapGenerator=new ch(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){let s=n*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ah(6/r),16),W1),o=Math.min(2*a,ym),l=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=hh(a,!1,!1),i.texture.minFilter=Ln);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=V1());let f=this._blurMaterial.uniforms;return f.envMap.value=c.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(c.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let n=e.image,s=e.mapping===es||e.mapping===Ms?n[0].width||n[0].image.width:n.width/8,r=Math.min(Math.max(ah(s),ym),G1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};we={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Pi={basic:{uniforms:Tn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Tn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Tn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Tn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Tn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Qe(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Tn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Tn([we.points,we.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Tn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Tn([we.common,we.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Tn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Tn([we.sprite,we.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Tn([we.common,we.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Tn([we.lights,we.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Pi.physical={uniforms:Tn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};oh={r:0,b:0,g:0},H1=new Rt,Dm=new Ke;Dm.set(-1,0,0,0,1,0,0,0,1);xm=256,J1=3,K1=20,Om=256,Bm=16,j1=3,Q1=new z,e_=new Qe,uh=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ch(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=Q1}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);let c=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(e_));let g=new ia(i,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=c,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,n)),this._applyPMREM(h),h}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(xm,ah(e))}_fromTexture(e,n){e.mapping===es||e.mapping===Ms?this._setSize(e.image.length===0?xm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=hh(e,!1,!1),i=Math.log2(e)-J1;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hh(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=t_(),this._integrationMaterial=n_());let n=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/Bm);for(let a=0;a<=i;a++){let o=t.lodToRoughness(a,i);if(a>i-j1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(Om*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=i_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};u_={[ku]:"LINEAR_TONE_MAPPING",[Uu]:"REINHARD_TONE_MAPPING",[Fu]:"CINEON_TONE_MAPPING",[Du]:"ACES_FILMIC_TONE_MAPPING",[Bu]:"AGX_TONE_MAPPING",[zu]:"NEUTRAL_TONE_MAPPING",[Ou]:"CUSTOM_TONE_MAPPING"};zm=new Nn,Wm=new ji(1,1),Gm=new eo(1),Vm=new Xa,Hm=new Jl,Xm=new Qa,vm=[],_m=[],bm=new Float32Array(16),Mm=new Float32Array(9),Sm=new Float32Array(4);uf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=L_(n.type)}},ff=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=j_(n.type)}},df=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},lf=/(\w+)(\])?(\[|\.)?/g;la=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);Q_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};eb=37297,tb=0;Am=new Ke;rb={[ku]:"Linear",[Uu]:"Reinhard",[Fu]:"Cineon",[Du]:"ACESFilmic",[Bu]:"AgX",[zu]:"Neutral",[Ou]:"Custom"};lh=new z;ub=/^[ \t]*#include +<([\w\d./]+)>/gm;db=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;mb={[Qs]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};yb={[Ms]:"ENVMAP_MODE_REFRACTION"};vb={[Nu]:"ENVMAP_BLENDING_MULTIPLY",[Xp]:"ENVMAP_BLENDING_MIX",[qp]:"ENVMAP_BLENDING_ADD"};Mb=0,mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new gf(e),n.set(e,i)),i}},gf=class{constructor(e){this.id=Mb++,this.code=e,this.usedTimes=0}};Pb=0;kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ub=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Fb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Db=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Um=new Rt,Ro=new z,cf=new z;Gb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new to(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new jn({vertexShader:Gb,fragmentShader:Vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Kt(new Qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xf=class extends Si{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,c=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new yf,m={},v=n.getContextAttributes(),x=null,b=null,S=[],M=[],y=new ue,w=null,A=null,T=new In;T.viewport=new Ft;let E=new In;E.viewport=new Ft;let I=[T,E],P=new _c,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ae=S[V];return ae===void 0&&(ae=new jr,S[V]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(V){let ae=S[V];return ae===void 0&&(ae=new jr,S[V]=ae),ae.getGripSpace()},this.getHand=function(V){let ae=S[V];return ae===void 0&&(ae=new jr,S[V]=ae),ae.getHandSpace()};function F(V){let ae=M.indexOf(V.inputSource);if(ae===-1)return;let me=S[ae];me!==void 0&&(me.update(V.inputSource,V.frame,h||a),me.dispatchEvent({type:V.type,data:V.inputSource}))}function D(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",$);for(let V=0;V<S.length;V++){let ae=M[V];ae!==null&&(M[V]=null,S[V].disconnect(ae))}N=null,k=null,g.reset();for(let V in m)delete m[V];if(e.setRenderTarget(x),d=null,f=null,c=null,s=null,b=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),A!==null){let V=A.camera;V.fov=A.fov,V.zoom=A.zoom,V.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(V){h=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return c===null&&_&&(c=new XRWebGLBinding(s,n)),c},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",D),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ue=null,ce=null;v.depth&&(ce=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,me=v.stencil?Ci:Mi,Ue=v.stencil?ir:fi);let Ce={colorFormat:n.RGBA8,depthFormat:ce,scaleFactor:r};c=this.getBinding(),f=c.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Vn(f.textureWidth,f.textureHeight,{format:pi,type:Dn,depthTexture:new ji(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,n,me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Vn(d.framebufferWidth,d.framebufferHeight,{format:pi,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(V){for(let ae=0;ae<V.removed.length;ae++){let me=V.removed[ae],Ue=M.indexOf(me);Ue>=0&&(M[Ue]=null,S[Ue].disconnect(me))}for(let ae=0;ae<V.added.length;ae++){let me=V.added[ae],Ue=M.indexOf(me);if(Ue===-1){for(let Ce=0;Ce<S.length;Ce++)if(Ce>=M.length){M.push(me),Ue=Ce;break}else if(M[Ce]===null){M[Ce]=me,Ue=Ce;break}if(Ue===-1)break}let ce=S[Ue];ce&&ce.connect(me)}}function H(V,ae){ae===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ae.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ae=V.near,me=V.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(me=g.depthFar)),P.near=E.near=T.near=ae,P.far=E.far=T.far=me,(N!==P.near||k!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,k=P.far),P.layers.mask=V.layers.mask|6,T.layers.mask=P.layers.mask&-5,E.layers.mask=P.layers.mask&-3;let Ue=V.parent,ce=P.cameras;H(P,Ue);for(let Ce=0;Ce<ce.length;Ce++)H(ce[Ce],Ue);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&V.isPerspectiveCamera&&(A={camera:V,fov:V.fov,zoom:V.zoom}),Z(V,P,Ue)};function Z(V,ae,me){me===null?V.matrix.copy(ae.matrixWorld):(V.matrix.copy(me.matrixWorld),V.matrix.invert(),V.matrix.multiply(ae.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ae.projectionMatrix),V.projectionMatrixInverse.copy(ae.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=$l*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(V){return m[V]};let se=null;function _e(V,ae){if(u=ae.getViewerPose(h||a),p=ae,u!==null){let me=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Ue=!1;me.length!==P.cameras.length&&(P.cameras.length=0,Ue=!0);for(let ze=0;ze<me.length;ze++){let it=me[ze],yt=null;if(d!==null)yt=d.getViewport(it);else{let he=c.getViewSubImage(f,it);yt=he.viewport,ze===0&&(e.setRenderTargetTextures(b,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(b))}let ee=I[ze];ee===void 0&&(ee=new In,ee.layers.enable(ze),ee.viewport=new Ft,I[ze]=ee),ee.matrix.fromArray(it.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(it.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(yt.x,yt.y,yt.width,yt.height),ze===0&&(P.matrix.copy(ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ue===!0&&P.cameras.push(ee)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){c=i.getBinding();let ze=c.getDepthInformation(me[0]);ze&&ze.isValid&&ze.texture&&g.init(ze,s.renderState)}if(ce&&ce.includes("camera-access")&&_){e.state.unbindTexture(),c=i.getBinding();for(let ze=0;ze<me.length;ze++){let it=me[ze].camera;if(it){let yt=m[it];yt||(yt=new to,m[it]=yt);let ee=c.getCameraImage(it);yt.sourceTexture=ee}}}}for(let me=0;me<S.length;me++){let Ue=M[me],ce=S[me];Ue!==null&&ce!==void 0&&ce.update(Ue,ae,h||a)}se&&se(V,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),p=null}let De=new Fm;De.setAnimationLoop(_e),this.setAnimationLoop=function(V){se=V},this.dispose=function(){}}},Hb=new Rt,qm=new Ke;qm.set(-1,0,0,0,1,0,0,0,1);$b=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;fh=class{constructor(e={}){let{canvas:n=im(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Dn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=d,g=new Set([Cc,Ec,Ac]),m=new Set([Dn,fi,aa,ir,Sc,wc]),v=new Uint32Array(4),x=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,y=[],w=[],A=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,I=null,P=null,N=null,k=null;this._outputColorSpace=yn;let F=0,D=0,$=null,H=-1,Z=null,se=new Ft,_e=new Ft,De=null,V=new Qe(0),ae=0,me=n.width,Ue=n.height,ce=1,Ce=null,ot=null,ze=new Ft(0,0,me,Ue),it=new Ft(0,0,me,Ue),yt=!1,ee=new gs,he=new jl,re=!1,be=!1,de=new Rt,Ye=new z,Ne=new Ft,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function bt(){return $===null?ce:1}let O=i;function $t(R,B){return n.getContext(R,B)}let lt,Tt,oe,Yt,Ge,Je,L,C,W,te,Q,fe,ge,K,j,pe,Re,U,J,ne,le,ve,Me;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",rt,!1),n.addEventListener("webglcontextrestored",Fe,!1),n.addEventListener("webglcontextcreationerror",Se,!1),O===null){let B="webgl2";if(O=$t(B,R),O===null)throw $t(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(R){throw n.removeEventListener("webglcontextlost",rt,!1),n.removeEventListener("webglcontextrestored",Fe,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),Ve("WebGLRenderer: "+R.message),R}function He(){lt=new r_(O),lt.init(),le=new Wb(O,lt),Tt=new Y1(O,lt,e,le),oe=new Bb(O,lt),Tt.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),P=O.createFramebuffer(),N=O.createFramebuffer(),k=O.createFramebuffer(),Yt=new l_(O),Ge=new Tb,Je=new zb(O,lt,oe,Ge,Tt,le,Yt),L=new s_(T),C=new ox(O),ve=new q1(O,C),W=new a_(O,C,Yt,ve),te=new h_(O,W,C,ve,Yt),U=new c_(O,Tt,Je),j=new Z1(Ge),Q=new wb(T,L,lt,Tt,ve,j),fe=new Xb(T,Ge),ge=new Eb,K=new Nb(lt),Re=new X1(T,L,oe,te,p,l),pe=new Ob(T,te,Tt),Me=new qb(O,Yt,Tt,oe),J=new $1(O,lt,Yt),ne=new o_(O,lt,Yt),Yt.programs=Q.programs,T.capabilities=Tt,T.extensions=lt,T.properties=Ge,T.renderLists=ge,T.shadowMap=pe,T.state=oe,T.info=Yt}_!==Dn&&(A=new f_(_,n.width,n.height,o,s,r));let ie=new xf(T,O);this.xr=ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(R){R===void 0||R===ce||(ce=R,this.setSize(me,Ue,!1))},this.getSize=function(R){return R.set(me,Ue)},this.setSize=function(R,B,Y=!0){if(ie.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}me=R,Ue=B,n.width=Math.floor(R*ce),n.height=Math.floor(B*ce),Y===!0&&(n.style.width=R+"px",n.style.height=B+"px"),A!==null&&A.setSize(n.width,n.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(me*ce,Ue*ce).floor()},this.setDrawingBufferSize=function(R,B,Y){me=R,Ue=B,ce=Y,n.width=Math.floor(R*Y),n.height=Math.floor(B*Y),A!==null&&A.setSize(n.width,n.height),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(_===Dn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(se)},this.getViewport=function(R){return R.copy(ze)},this.setViewport=function(R,B,Y,G){R.isVector4?ze.set(R.x,R.y,R.z,R.w):ze.set(R,B,Y,G),oe.viewport(se.copy(ze).multiplyScalar(bt()).round())},this.getScissor=function(R){return R.copy(it)},this.setScissor=function(R,B,Y,G){R.isVector4?it.set(R.x,R.y,R.z,R.w):it.set(R,B,Y,G),oe.scissor(_e.copy(it).multiplyScalar(bt()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(R){oe.setScissorTest(yt=R)},this.setOpaqueSort=function(R){Ce=R},this.setTransparentSort=function(R){ot=R},this.getClearColor=function(R){return R.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,Y=!0){let G=0;if(R){let q=!1;if($!==null){let ye=$.texture.format;q=g.has(ye)}if(q){let ye=$.texture.type,Pe=m.has(ye),xe=Re.getClearColor(),Ae=Re.getClearAlpha(),Be=xe.r,Ze=xe.g,xt=xe.b;Pe?(v[0]=Be,v[1]=Ze,v[2]=xt,v[3]=Ae,O.clearBufferuiv(O.COLOR,0,v)):(x[0]=Be,x[1]=Ze,x[2]=xt,x[3]=Ae,O.clearBufferiv(O.COLOR,0,x))}else G|=O.COLOR_BUFFER_BIT}B&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){n.removeEventListener("webglcontextlost",rt,!1),n.removeEventListener("webglcontextrestored",Fe,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),A!==null&&A.dispose(),Re.dispose(),ge.dispose(),K.dispose(),Je.dispose(),Ge.dispose(),L.dispose(),te.dispose(),W.dispose(),ve.dispose(),Me.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Ld),ie.removeEventListener("sessionend",Nd),Gs.stop()};function rt(R){R.preventDefault(),Qu("WebGLRenderer: Context Lost."),E=!0}function Fe(){Qu("WebGLRenderer: Context Restored."),E=!1;let R=Yt.autoReset,B=pe.enabled,Y=pe.autoUpdate,G=pe.needsUpdate,q=pe.type;He(),Yt.autoReset=R,pe.enabled=B,pe.autoUpdate=Y,pe.needsUpdate=G,pe.type=q}function Se(R){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ct(R){let B=R.target;B.removeEventListener("dispose",ct),Qt(B)}function Qt(R){ni(R),Ge.remove(R)}function ni(R){let B=Ge.get(R).programs;B!==void 0&&(B.forEach(function(Y){Q.releaseProgram(Y)}),(R.isShaderMaterial||R.isNodeMaterial)&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Y,G,q,ye){B===null&&(B=st);let Pe=q.isMesh&&q.matrixWorld.determinantAffine()<0,xe=Dg(R,B,Y,G,q);oe.setMaterial(G,Pe);let Ae=Y.index,Be=1;if(G.wireframe===!0){if(Ae=W.getWireframeAttribute(Y),Ae===void 0)return;Be=2}let Ze=Y.drawRange,xt=Y.attributes.position,ke=Ze.start*Be,pt=(Ze.start+Ze.count)*Be;ye!==null&&(ke=Math.max(ke,ye.start*Be),pt=Math.min(pt,(ye.start+ye.count)*Be)),Ae!==null?(ke=Math.max(ke,0),pt=Math.min(pt,Ae.count)):xt!=null&&(ke=Math.max(ke,0),pt=Math.min(pt,xt.count));let Zt=pt-ke;if(Zt<0||Zt===1/0)return;ve.setup(q,G,xe,Y,Ae);let Ut,It=J;if(Ae!==null&&(Ut=C.get(Ae),It=ne,It.setIndex(Ut)),q.isMesh)G.wireframe===!0?(oe.setLineWidth(G.wireframeLinewidth*bt()),It.setMode(O.LINES)):It.setMode(O.TRIANGLES);else if(q.isLine){let bn=G.linewidth;bn===void 0&&(bn=1),oe.setLineWidth(bn*bt()),q.isLineSegments?It.setMode(O.LINES):q.isLineLoop?It.setMode(O.LINE_LOOP):It.setMode(O.LINE_STRIP)}else q.isPoints?It.setMode(O.POINTS):q.isSprite&&It.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))It.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let bn=q._multiDrawStarts,Ie=q._multiDrawCounts,Pn=q._multiDrawCount,Et=Ae?C.get(Ae).bytesPerElement:1,Vs=Ge.get(G).currentProgram.getUniforms();for(let Mn=0;Mn<Pn;Mn++)Vs.setValue(O,"_gl_DrawID",Mn),It.render(bn[Mn]/Et,Ie[Mn])}else if(q.isInstancedMesh)It.renderInstances(ke,Zt,q.count);else if(Y.isInstancedBufferGeometry){let bn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ie=Math.min(Y.instanceCount,bn);It.renderInstances(ke,Zt,Ie)}else It.render(ke,Zt)};function Id(R,B,Y,G){I!==null&&R.isNodeMaterial&&I.setObject(G,R),re===!0&&j.setState(R,Y,!1),R.transparent===!0&&R.side===Ai&&R.forceSinglePass===!1?(R.side=kn,R.needsUpdate=!0,Pa(R,B,G),R.side=bs,R.needsUpdate=!0,Pa(R,B,G),R.side=Ai):Pa(R,B,G)}this.compile=function(R,B,Y=null){Y===null&&(Y=R),I!==null&&I.renderStart(R,B,Y),M=K.get(Y),M.init(B),w.push(M),Y.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),R!==Y&&R.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),be=this.localClippingEnabled,re=j.init(this.clippingPlanes,be),re===!0&&j.setGlobalState(this.clippingPlanes,B),I!==null&&pe.render(M.state.shadowsArray,Y,B);let G=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ye=q.material;if(ye)if(Array.isArray(ye))for(let Pe=0;Pe<ye.length;Pe++){let xe=ye[Pe];Id(xe,Y,B,q),G.add(xe)}else Id(ye,Y,B,q),G.add(ye)}),M=w.pop(),I!==null&&I.renderEnd(),G},this.compileAsync=function(R,B,Y=null){let G=this.compile(R,B,Y);return new Promise(q=>{function ye(){if(G.forEach(function(Pe){let Ae=Ge.get(Pe).currentProgram;(Ae===void 0||Ae.isReady())&&G.delete(Pe)}),G.size===0){q(R);return}setTimeout(ye,10)}lt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Gh=null;function Ug(R){Gh&&Gh(R)}function Ld(){Gs.stop()}function Nd(){Gs.start()}let Gs=new Fm;Gs.setAnimationLoop(Ug),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function(R){Gh=R,ie.setAnimationLoop(R),R===null?Gs.stop():Gs.start()},ie.addEventListener("sessionstart",Ld),ie.addEventListener("sessionend",Nd),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;I!==null&&I.renderStart(R,B);let Y=ie.enabled===!0&&ie.isPresenting===!0,G=A!==null&&($===null||Y)&&A.begin(T,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(B),B=ie.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,B,$),M=K.get(R,w.length),M.init(B),M.state.textureUnits=Je.getTextureUnits(),w.push(M),de.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?he.setFromArrayCamera(B):ee.setFromProjectionMatrix(de,Zn,B.reversedDepth),be=this.localClippingEnabled,re=j.init(this.clippingPlanes,be),S=ge.get(R,y.length),S.init(),y.push(S),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Pe=T.xr.getDepthSensingMesh();Pe!==null&&Vh(Pe,B,-1/0,T.sortObjects)}Vh(R,B,0,T.sortObjects),S.finish(),I!==null&&I.updateLights(M.state.lightsArray),T.sortObjects===!0&&S.sort(Ce,ot),ut=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ut&&Re.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),re===!0&&j.beginShadows();let q=M.state.shadowsArray;if(pe.render(q,R,B),re===!0&&j.endShadows(),(G&&A.hasRenderPass())===!1){let Pe=S.opaque,xe=S.transmissive;if(M.setupLights(),B.isArrayCamera){let Ae=B.cameras;if(xe.length>0)for(let Be=0,Ze=Ae.length;Be<Ze;Be++){let xt=Ae[Be];Ud(Pe,xe,R,xt)}ut&&Re.render(R);for(let Be=0,Ze=Ae.length;Be<Ze;Be++){let xt=Ae[Be];kd(S,R,xt,xt.viewport)}}else xe.length>0&&Ud(Pe,xe,R,B),ut&&Re.render(R),kd(S,R,B)}$!==null&&D===0&&(Je.updateMultisampleRenderTarget($),Je.updateRenderTargetMipmap($)),G&&A.end(T),R.isScene===!0&&R.onAfterRender(T,R,B),ve.resetDefaultState(),H=-1,Z=null,w.pop(),w.length>0?(M=w[w.length-1],Je.setTextureUnits(M.state.textureUnits),re===!0&&j.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,I!==null&&I.renderEnd()};function Vh(R,B,Y,G){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Pe=B.isArrayCamera?he:ee;if(!R.frustumCulled||R.intersectsFrustum(Pe)){G&&Ne.setFromMatrixPosition(R.matrixWorld).applyMatrix4(de);let xe=te.update(R),Ae=R.material;Ae.visible&&S.push(R,xe,Ae,Y,Ne.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){let Pe=B.isArrayCamera?he:ee;if(!R.frustumCulled||R.intersectsFrustum(Pe)){let xe=te.update(R),Ae=R.material;if(G&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ne.copy(R.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ne.copy(xe.boundingSphere.center)),Ne.applyMatrix4(R.matrixWorld).applyMatrix4(de)),Array.isArray(Ae)){let Be=xe.groups;for(let Ze=0,xt=Be.length;Ze<xt;Ze++){let ke=Be[Ze],pt=Ae[ke.materialIndex];pt&&pt.visible&&S.push(R,xe,pt,Y,Ne.z,ke,B)}}else Ae.visible&&S.push(R,xe,Ae,Y,Ne.z,null,B)}}}let ye=R.children;for(let Pe=0,xe=ye.length;Pe<xe;Pe++)Vh(ye[Pe],B,Y,G)}function kd(R,B,Y,G){let{opaque:q,transmissive:ye,transparent:Pe}=R;M.setupLightsView(Y),re===!0&&j.setGlobalState(T.clippingPlanes,Y),G&&oe.viewport(se.copy(G)),q.length>0&&ol(q,B,Y),ye.length>0&&ol(ye,B,Y),Pe.length>0&&ol(Pe,B,Y),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Ud(R,B,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){let ke=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new Vn(1,1,{generateMipmaps:!0,type:ke?di:Dn,minFilter:nr,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let ye=M.state.transmissionRenderTarget[G.id],Pe=G.viewport||se;ye.setSize(Pe.z*T.transmissionResolutionScale,Pe.w*T.transmissionResolutionScale);let xe=T.getRenderTarget(),Ae=T.getActiveCubeFace(),Be=T.getActiveMipmapLevel();T.setRenderTarget(ye),T.getClearColor(V),ae=T.getClearAlpha(),ae<1&&T.setClearColor(16777215,.5),T.clear(),ut&&Re.render(Y);let Ze=T.toneMapping;T.toneMapping=Ei;let xt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),re===!0&&j.setGlobalState(T.clippingPlanes,G),ol(R,Y,G),Je.updateMultisampleRenderTarget(ye),Je.updateRenderTargetMipmap(ye),lt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let pt=0,Zt=B.length;pt<Zt;pt++){let Ut=B[pt],{object:It,geometry:bn,material:Ie,group:Pn}=Ut;if(Ie.side===Ai&&It.layers.test(G.layers)){let Et=Ie.side;Ie.side=kn,Ie.needsUpdate=!0,Fd(It,Y,G,bn,Ie,Pn),Ie.side=Et,Ie.needsUpdate=!0,ke=!0}}ke===!0&&(Je.updateMultisampleRenderTarget(ye),Je.updateRenderTargetMipmap(ye))}T.setRenderTarget(xe,Ae,Be),T.setClearColor(V,ae),xt!==void 0&&(G.viewport=xt),T.toneMapping=Ze}function ol(R,B,Y){let G=B.isScene===!0?B.overrideMaterial:null;for(let q=0,ye=R.length;q<ye;q++){let Pe=R[q],{object:xe,geometry:Ae,group:Be}=Pe,Ze=Pe.material;Ze.allowOverride===!0&&G!==null&&(Ze=G),xe.layers.test(Y.layers)&&Fd(xe,B,Y,Ae,Ze,Be)}}function Fd(R,B,Y,G,q,ye){I!==null&&q.isNodeMaterial&&I.setObject(R,q),R.onBeforeRender(T,B,Y,G,q,ye),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(T,B,Y,G,R,ye),q.transparent===!0&&q.side===Ai&&q.forceSinglePass===!1?(q.side=kn,q.needsUpdate=!0,T.renderBufferDirect(Y,B,G,q,R,ye),q.side=bs,q.needsUpdate=!0,T.renderBufferDirect(Y,B,G,q,R,ye),q.side=Ai):T.renderBufferDirect(Y,B,G,q,R,ye),R.onAfterRender(T,B,Y,G,q,ye)}function Dd(R){let B=0;for(let Y of R)Y.texture!==null&&B++;return B}function Pa(R,B,Y){B.isScene!==!0&&(B=st);let G=Ge.get(R),q=M.state.lights,ye=M.state.shadowsArray,Pe=q.state.version,xe=Q.getParameters(R,q.state,ye,B,Y,M.state.lightProbeGridArray),Ae=Q.getProgramCacheKey(xe),Be=G.programs;G.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,G.fog=B.fog;let Ze=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;G.envMap=L.get(R.envMap||G.environment,Ze),G.envMapRotation=G.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Be===void 0&&(R.addEventListener("dispose",ct),Be=new Map,G.programs=Be,G.programVariants=new Map);let xt=Be.get(Ae);if(xt!==void 0){if(G.currentProgram===xt&&G.lightsStateVersion===Pe)return Bd(R,xe),xt}else xe.uniforms=Q.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,Y,xe),R.onBeforeCompile(xe,T),xt=Q.acquireProgram(xe,Ae),Be.set(Ae,xt),G.uniforms=xe.uniforms;let ke=G.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ke.clippingPlanes=j.uniform),Bd(R,xe),G.needsLights=Bg(R),G.lightsStateVersion=Pe,G.needsLights&&(ke.ambientLightColor.value=q.state.ambient,ke.sunLights.value=q.state.sun,ke.sunLightShadows.value=q.state.sunShadow,ke.directionalLights.value=q.state.directional,ke.directionalLightShadows.value=q.state.directionalShadow,ke.spotLights.value=q.state.spot,ke.spotLightShadows.value=q.state.spotShadow,ke.rectAreaLights.value=q.state.rectArea,ke.ltc_1.value=q.state.rectAreaLTC1,ke.ltc_2.value=q.state.rectAreaLTC2,ke.pointLights.value=q.state.point,ke.pointLightShadows.value=q.state.pointShadow,ke.hemisphereLights.value=q.state.hemi,ke.sunShadowMatrix.value=q.state.sunShadowMatrix,ke.sunShadowCascade.value=q.state.sunShadowCascade,ke.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ke.spotLightMatrix.value=q.state.spotLightMatrix,ke.spotLightMap.value=q.state.spotLightMap,ke.pointShadowMatrix.value=q.state.pointShadowMatrix),G.numLightProbeGrids=Dd(M.state.lightProbeGridArray),G.currentProgram=xt,G.uniformsList=null,xt}function Fg(R,B,Y,G,q){let ye=Ge.get(R),Pe=ye.currentProgram.id+","+G+","+q,xe=ye.programVariants.get(Pe);return xe===void 0?(xe=Pa(R,B,Y),ye.programVariants.set(Pe,xe)):(ye.currentProgram=xe,ye.uniformsList=null,ye.outputColorSpace=G,ye.toneMapping=q),xe}function Od(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=la.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Bd(R,B){let Y=Ge.get(R);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Dg(R,B,Y,G,q){B.isScene!==!0&&(B=st),Je.resetTextureUnits();let ye=B.fog,Pe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?B.environment:null,xe=$===null?T.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:vt.workingColorSpace,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Be=L.get(G.envMap||Pe,Ae),Ze=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,xt=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ke=!!Y.morphAttributes.position,pt=!!Y.morphAttributes.normal,Zt=!!Y.morphAttributes.color,Ut=Ei;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ut=T.toneMapping);let It=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,bn=It!==void 0?It.length:0,Ie=Ge.get(G),Pn=M.state.lights;if(re===!0&&(be===!0||R!==Z)){let Bt=R===Z&&G.id===H;j.setState(G,R,Bt)}let Et=!1,Vs=!1;G.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Pn.state.version||q.isBatchedMesh&&Ie.batching===!1||!q.isBatchedMesh&&Ie.batching===!0||q.isBatchedMesh&&Ie.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ie.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ie.instancing===!1||!q.isInstancedMesh&&Ie.instancing===!0||q.isSkinnedMesh&&Ie.skinning===!1||!q.isSkinnedMesh&&Ie.skinning===!0||q.isInstancedMesh&&Ie.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ie.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ie.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ie.instancingMorph===!1&&q.morphTexture!==null||Ie.envMap!==Be||G.fog===!0&&Ie.fog!==ye||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==j.numPlanes||Ie.numIntersection!==j.numIntersection)||Ie.vertexAlphas!==Ze||Ie.vertexTangents!==xt||Ie.morphTargets!==ke||Ie.morphNormals!==pt||Ie.morphColors!==Zt||Ie.morphTargetsCount!==bn||Ie.numLightProbeGrids!==Dd(M.state.lightProbeGridArray)?Et=!0:(Ie.outputColorSpace!==xe||Ie.toneMapping!==Ut)&&(Vs=!0):(Et=!0,Ie.__version=G.version);let Mn=Ie.currentProgram;(Et===!0||Vs===!0)&&(Mn=Vs===!0?Fg(G,B,q,xe,Ut):Pa(G,B,q),I&&G.isNodeMaterial&&I.onUpdateProgram(G,Mn,Ie));let ll=!1,ls=!1,Hs=!1,wt=Mn.getUniforms(),dn=Ie.uniforms;if(oe.useProgram(Mn.program)&&(ll=!0,ls=!0,Hs=!0),G.id!==H&&(H=G.id,ls=!0),ll||Z!==R){oe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),wt.setValue(O,"projectionMatrix",R.projectionMatrix),wt.setValue(O,"viewMatrix",R.matrixWorldInverse);let ln=wt.map.cameraPosition;ln!==void 0&&ln.setValue(O,Ye.setFromMatrixPosition(R.matrixWorld)),Tt.logarithmicDepthBuffer&&wt.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&wt.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,ls=!0,Hs=!0)}if(Ie.needsLights&&(Pn.state.sunShadowMap.length>0&&wt.setValue(O,"sunShadowMap",Pn.state.sunShadowMap,Je),Pn.state.directionalShadowMap.length>0&&wt.setValue(O,"directionalShadowMap",Pn.state.directionalShadowMap,Je),Pn.state.spotShadowMap.length>0&&wt.setValue(O,"spotShadowMap",Pn.state.spotShadowMap,Je),Pn.state.pointShadowMap.length>0&&wt.setValue(O,"pointShadowMap",Pn.state.pointShadowMap,Je)),q.isSkinnedMesh){wt.setOptional(O,q,"bindMatrix"),wt.setOptional(O,q,"bindMatrixInverse");let Bt=q.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),wt.setValue(O,"boneTexture",Bt.boneTexture,Je))}q.isBatchedMesh&&(wt.setOptional(O,q,"batchingTexture"),wt.setValue(O,"batchingTexture",q._matricesTexture,Je),wt.setOptional(O,q,"batchingIdTexture"),wt.setValue(O,"batchingIdTexture",q._indirectTexture,Je),wt.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&wt.setValue(O,"batchingColorTexture",q._colorsTexture,Je));let ii=Y.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&U.update(q,Y,Mn),(ls||Ie.receiveShadow!==q.receiveShadow)&&(Ie.receiveShadow=q.receiveShadow,wt.setValue(O,"receiveShadow",q.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&B.environment!==null&&(dn.envMapIntensity.value=B.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=Yb()),ls){if(wt.setValue(O,"toneMappingExposure",T.toneMappingExposure),Ie.needsLights&&Og(dn,Hs),ye&&G.fog===!0&&fe.refreshFogUniforms(dn,ye),fe.refreshMaterialUniforms(dn,G,ce,Ue,M.state.transmissionRenderTarget[R.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Bt=b,ln=0;for(let yi of M.state.lightProbeGridArray)yi.texture!==null&&(Bt.textures[ln]=yi.texture,Bt.min[ln]=yi.boundingBox.min,Bt.max[ln]=yi.boundingBox.max,Bt.resolution[ln]=yi.resolution,Bt.intensity[ln]=yi.intensity,ln++);for(let yi in Bt)Bt[yi].length=ln;dn.probesSH.value=Bt.textures,dn.probesMin.value=Bt.min,dn.probesMax.value=Bt.max,dn.probesResolution.value=Bt.resolution,dn.probesIntensity.value=Bt.intensity}la.upload(O,Od(Ie),dn,Je)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(la.upload(O,Od(Ie),dn,Je),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&wt.setValue(O,"center",q.center),wt.setValue(O,"modelViewMatrix",q.modelViewMatrix),wt.setValue(O,"normalMatrix",q.normalMatrix),wt.setValue(O,"modelMatrix",q.matrixWorld),G.uniformsGroups!==void 0){let Bt=G.uniformsGroups;for(let ln=0,yi=Bt.length;ln<yi;ln++){let Wd=Bt[ln];Me.update(Wd,Mn),Me.bind(Wd,Mn)}}return Mn}function Og(R,B){R.ambientLightColor.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Bg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,B,Y){let G=Ge.get(R);G.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ge.get(R.texture).__webglTexture=B,Ge.get(R.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let Y=Ge.get(R);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,Y=0){$=R,F=B,D=Y;let G=null,q=!1,ye=!1;if(R){let xe=Ge.get(R);if(xe.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(O.FRAMEBUFFER,xe.__webglFramebuffer),se.copy(R.viewport),_e.copy(R.scissor),De=R.scissorTest,oe.viewport(se),oe.scissor(_e),oe.setScissorTest(De),H=-1;return}else if(xe.__webglFramebuffer===void 0)Je.setupRenderTarget(R);else if(xe.__hasExternalTextures)Je.rebindTextures(R,Ge.get(R.texture).__webglTexture,Ge.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ze=R.depthTexture;if(xe.__boundDepthTexture!==Ze){if(Ze!==null&&Ge.has(Ze)&&(R.width!==Ze.image.width||R.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(R)}}let Ae=R.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ye=!0);let Be=Ge.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Be[B])?G=Be[B][Y]:G=Be[B],q=!0):R.samples>0&&Je.useMultisampledRTT(R)===!1?G=Ge.get(R).__webglMultisampledFramebuffer:Array.isArray(Be)?G=Be[Y]:G=Be,se.copy(R.viewport),_e.copy(R.scissor),De=R.scissorTest}else se.copy(ze).multiplyScalar(ce).round(),_e.copy(it).multiplyScalar(ce).round(),De=yt;if(Y!==0&&(G=P),oe.bindFramebuffer(O.FRAMEBUFFER,G)&&oe.drawBuffers(R,G),oe.viewport(se),oe.scissor(_e),oe.setScissorTest(De),q){let xe=Ge.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,xe.__webglTexture,Y)}else if(ye){let xe=B;for(let Ae=0;Ae<R.textures.length;Ae++){let Be=Ge.get(R.textures[Ae]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ae,Be.__webglTexture,Y,xe)}}else if(R!==null&&Y!==0){let xe=Ge.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,Y)}H=-1};function zd(R){let B=Ge.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=Tt.textureFormatReadable(R.format),B.__typeReadable=Tt.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,Y,G,q,ye,Pe,xe=0){if(!(R&&R.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Be=oe.getBoundFramebuffer(O.READ_FRAMEBUFFER);oe.bindFramebuffer(O.READ_FRAMEBUFFER,Ae);try{let Ze=R.textures[xe],xt=Ze.format,ke=Ze.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let pt=zd(Ze);if(pt.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-G&&Y>=0&&Y<=R.height-q&&O.readPixels(B,Y,G,q,le.convert(xt),le.convert(ke),ye)}finally{oe.bindFramebuffer(O.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(R,B,Y,G,q,ye,Pe,xe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(B>=0&&B<=R.width-G&&Y>=0&&Y<=R.height-q){let Be=oe.getBoundFramebuffer(O.READ_FRAMEBUFFER);oe.bindFramebuffer(O.READ_FRAMEBUFFER,Ae);let Ze=R.textures[xe],xt=Ze.format,ke=Ze.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let pt=zd(Ze);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Zt),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(B,Y,G,q,le.convert(xt),le.convert(ke),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(O.READ_FRAMEBUFFER,Be);let Ut=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await rm(O,Ut,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Zt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Zt),O.deleteSync(Ut),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,Y=0){let G=Math.pow(2,-Y),q=Math.floor(R.image.width*G),ye=Math.floor(R.image.height*G),Pe=B!==null?B.x:0,xe=B!==null?B.y:0;Je.setTexture2D(R,0),oe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Pe,xe,q,ye),oe.unbindTexture()},this.copyTextureToTexture=function(R,B,Y=null,G=null,q=0,ye=0){let Pe,xe,Ae,Be,Ze,xt,ke,pt,Zt,Ut=R.isCompressedTexture?R.mipmaps[ye]:R.image;if(Y!==null)Pe=Y.max.x-Y.min.x,xe=Y.max.y-Y.min.y,Ae=Y.isBox3?Y.max.z-Y.min.z:1,Be=Y.min.x,Ze=Y.min.y,xt=Y.isBox3?Y.min.z:0;else{let wt=Math.pow(2,-q);Pe=Math.floor(R.width*wt),xe=Math.floor(R.height*wt),R.isDataArrayTexture?Ae=Ut.depth:R.isData3DTexture?Ae=Math.floor(Ut.depth*wt):Ae=1,Be=0,Ze=0,xt=0}G!==null?(ke=G.x,pt=G.y,Zt=G.z):(ke=0,pt=0,Zt=0);let It=le.convert(B.format),bn=le.convert(B.type),Ie;B.isData3DTexture?(Je.setTexture3D(B,0),Ie=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Je.setTexture2DArray(B,0),Ie=O.TEXTURE_2D_ARRAY):(Je.setTexture2D(B,0),Ie=O.TEXTURE_2D),oe.activeTexture(O.TEXTURE0),oe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),oe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),oe.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let Pn=oe.getParameter(O.UNPACK_ROW_LENGTH),Et=oe.getParameter(O.UNPACK_IMAGE_HEIGHT),Vs=oe.getParameter(O.UNPACK_SKIP_PIXELS),Mn=oe.getParameter(O.UNPACK_SKIP_ROWS),ll=oe.getParameter(O.UNPACK_SKIP_IMAGES);oe.pixelStorei(O.UNPACK_ROW_LENGTH,Ut.width),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ut.height),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,Be),oe.pixelStorei(O.UNPACK_SKIP_ROWS,Ze),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,xt);let ls=R.isDataArrayTexture||R.isData3DTexture,Hs=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let wt=Ge.get(R),dn=Ge.get(B),ii=Ge.get(wt.__renderTarget),Bt=Ge.get(dn.__renderTarget);oe.bindFramebuffer(O.READ_FRAMEBUFFER,ii.__webglFramebuffer),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let ln=0;ln<Ae;ln++)ls&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(R).__webglTexture,q,xt+ln),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(B).__webglTexture,ye,Zt+ln)),O.blitFramebuffer(Be,Ze,Be+Pe,Ze+xe,ke,pt,ke+Pe,pt+xe,O.DEPTH_BUFFER_BIT,O.NEAREST);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||Ge.has(R)){let wt=Ge.get(R),dn=Ge.get(B);oe.bindFramebuffer(O.READ_FRAMEBUFFER,N),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let ii=0;ii<Ae;ii++)ls?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.__webglTexture,q,xt+ii):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wt.__webglTexture,q),Hs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,dn.__webglTexture,ye,Zt+ii):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dn.__webglTexture,ye),q!==0?O.blitFramebuffer(Be,Ze,Be+Pe,Ze+xe,ke,pt,ke+Pe,pt+xe,O.COLOR_BUFFER_BIT,O.NEAREST):Hs?O.copyTexSubImage3D(Ie,ye,ke,pt,Zt+ii,Be,Ze,Pe,xe):O.copyTexSubImage2D(Ie,ye,ke,pt,Be,Ze,Pe,xe);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Hs?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Ie,ye,ke,pt,Zt,Pe,xe,Ae,It,bn,Ut.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Ie,ye,ke,pt,Zt,Ut.width,Ut.height,Ae,It,Ut.data):O.texSubImage3D(Ie,ye,ke,pt,Zt,Pe,xe,Ae,It,bn,Ut):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,ke,pt,Pe,xe,It,bn,Ut.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,ke,pt,Ut.width,Ut.height,It,Ut.data):O.texSubImage2D(O.TEXTURE_2D,ye,ke,pt,Pe,xe,It,bn,Ut);oe.pixelStorei(O.UNPACK_ROW_LENGTH,Pn),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Et),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,Vs),oe.pixelStorei(O.UNPACK_SKIP_ROWS,Mn),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,ll),ye===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(Ie),oe.unbindTexture()},this.initRenderTarget=function(R){Ge.get(R).__webglFramebuffer===void 0&&Je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Je.setTextureCube(R,0):R.isData3DTexture?Je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Je.setTexture2DArray(R,0):Je.setTexture2D(R,0),oe.unbindTexture()},this.resetState=function(){F=0,D=0,$=null,oe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),n.unpackColorSpace=vt._getUnpackColorSpace()}}});function Qn(t,e,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Lo.copy(e),Lo[i]=0,Lo.normalize();let h=.5*a/(a+o),u=1-Lo.angleTo(t)/l;return Math.sign(Lo[n])===1?u*h:o/(a+o)+h+h*(1-u)}var Lo,rr,$m=Lt(()=>{vf();Lo=new z;rr=class t extends Kn{constructor(e=1,n=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,n/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,h=new z,u=new z(e,n,i).divideScalar(2).subScalar(r),c=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=c.length/6,_=new z,g=.5/a;for(let m=0,v=0;m<c.length;m+=3,v+=2)switch(l.fromArray(c,m),h.copy(l),h.x-=Math.sign(h.x)*g,h.y-=Math.sign(h.y)*g,h.z-=Math.sign(h.z)*g,h.normalize(),c[m+0]=u.x*Math.sign(l.x)+h.x*r,c[m+1]=u.y*Math.sign(l.y)+h.y*r,c[m+2]=u.z*Math.sign(l.z)+h.z*r,f[m+0]=h.x,f[m+1]=h.y,f[m+2]=h.z,Math.floor(m/p)){case 0:_.set(1,0,0),d[v+0]=Qn(_,h,"z","y",r,i),d[v+1]=1-Qn(_,h,"y","z",r,n);break;case 1:_.set(-1,0,0),d[v+0]=1-Qn(_,h,"z","y",r,i),d[v+1]=1-Qn(_,h,"y","z",r,n);break;case 2:_.set(0,1,0),d[v+0]=1-Qn(_,h,"x","z",r,e),d[v+1]=Qn(_,h,"z","x",r,i);break;case 3:_.set(0,-1,0),d[v+0]=1-Qn(_,h,"x","z",r,e),d[v+1]=1-Qn(_,h,"z","x",r,i);break;case 4:_.set(0,0,1),d[v+0]=1-Qn(_,h,"x","y",r,e),d[v+1]=1-Qn(_,h,"y","x",r,n);break;case 5:_.set(0,0,-1),d[v+0]=Qn(_,h,"x","y",r,e),d[v+1]=1-Qn(_,h,"y","x",r,n);break}}static fromJSON(e){return new t(e.width,e.height,e.depth,e.segments,e.radius)}}});var bf=Xg((No,_f)=>{(function(e,n){typeof No=="object"&&typeof _f=="object"?_f.exports=n():typeof define=="function"&&define.amd?define("Matter",[],n):typeof No=="object"?No.Matter=n():e.Matter=n()})(No,function(){return(function(t){var e={};function n(i){if(e[i])return e[i].exports;var s=e[i]={i,l:!1,exports:{}};return t[i].call(s.exports,s,s.exports,n),s.l=!0,s.exports}return n.m=t,n.c=e,n.d=function(i,s,r){n.o(i,s)||Object.defineProperty(i,s,{enumerable:!0,get:r})},n.r=function(i){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(i,"__esModule",{value:!0})},n.t=function(i,s){if(s&1&&(i=n(i)),s&8||s&4&&typeof i=="object"&&i&&i.__esModule)return i;var r=Object.create(null);if(n.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:i}),s&2&&typeof i!="string")for(var a in i)n.d(r,a,function(o){return i[o]}.bind(null,a));return r},n.n=function(i){var s=i&&i.__esModule?function(){return i.default}:function(){return i};return n.d(s,"a",s),s},n.o=function(i,s){return Object.prototype.hasOwnProperty.call(i,s)},n.p="",n(n.s=20)})([(function(t,e){var n={};t.exports=n,(function(){n._baseDelta=1e3/60,n._nextId=0,n._seed=0,n._nowStartTime=+new Date,n._warnedOnce={},n._decomp=null,n.extend=function(s,r){var a,o,l;typeof r=="boolean"?(a=2,l=r):(a=1,l=!0);for(var h=a;h<arguments.length;h++){var u=arguments[h];if(u)for(var c in u)l&&u[c]&&u[c].constructor===Object&&(!s[c]||s[c].constructor===Object)?(s[c]=s[c]||{},n.extend(s[c],l,u[c])):s[c]=u[c]}return s},n.clone=function(s,r){return n.extend({},r,s)},n.keys=function(s){if(Object.keys)return Object.keys(s);var r=[];for(var a in s)r.push(a);return r},n.values=function(s){var r=[];if(Object.keys){for(var a=Object.keys(s),o=0;o<a.length;o++)r.push(s[a[o]]);return r}for(var l in s)r.push(s[l]);return r},n.get=function(s,r,a,o){r=r.split(".").slice(a,o);for(var l=0;l<r.length;l+=1)s=s[r[l]];return s},n.set=function(s,r,a,o,l){var h=r.split(".").slice(o,l);return n.get(s,r,0,-1)[h[h.length-1]]=a,a},n.shuffle=function(s){for(var r=s.length-1;r>0;r--){var a=Math.floor(n.random()*(r+1)),o=s[r];s[r]=s[a],s[a]=o}return s},n.choose=function(s){return s[Math.floor(n.random()*s.length)]},n.isElement=function(s){return typeof HTMLElement<"u"?s instanceof HTMLElement:!!(s&&s.nodeType&&s.nodeName)},n.isArray=function(s){return Object.prototype.toString.call(s)==="[object Array]"},n.isFunction=function(s){return typeof s=="function"},n.isPlainObject=function(s){return typeof s=="object"&&s.constructor===Object},n.isString=function(s){return toString.call(s)==="[object String]"},n.clamp=function(s,r,a){return s<r?r:s>a?a:s},n.sign=function(s){return s<0?-1:1},n.now=function(){if(typeof window<"u"&&window.performance){if(window.performance.now)return window.performance.now();if(window.performance.webkitNow)return window.performance.webkitNow()}return Date.now?Date.now():new Date-n._nowStartTime},n.random=function(s,r){return s=typeof s<"u"?s:0,r=typeof r<"u"?r:1,s+i()*(r-s)};var i=function(){return n._seed=(n._seed*9301+49297)%233280,n._seed/233280};n.colorToNumber=function(s){return s=s.replace("#",""),s.length==3&&(s=s.charAt(0)+s.charAt(0)+s.charAt(1)+s.charAt(1)+s.charAt(2)+s.charAt(2)),parseInt(s,16)},n.logLevel=1,n.log=function(){console&&n.logLevel>0&&n.logLevel<=3&&console.log.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},n.info=function(){console&&n.logLevel>0&&n.logLevel<=2&&console.info.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},n.warn=function(){console&&n.logLevel>0&&n.logLevel<=3&&console.warn.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},n.warnOnce=function(){var s=Array.prototype.slice.call(arguments).join(" ");n._warnedOnce[s]||(n.warn(s),n._warnedOnce[s]=!0)},n.deprecated=function(s,r,a){s[r]=n.chain(function(){n.warnOnce("\u{1F505} deprecated \u{1F505}",a)},s[r])},n.nextId=function(){return n._nextId++},n.indexOf=function(s,r){if(s.indexOf)return s.indexOf(r);for(var a=0;a<s.length;a++)if(s[a]===r)return a;return-1},n.map=function(s,r){if(s.map)return s.map(r);for(var a=[],o=0;o<s.length;o+=1)a.push(r(s[o]));return a},n.topologicalSort=function(s){var r=[],a=[],o=[];for(var l in s)!a[l]&&!o[l]&&n._topologicalSort(l,a,o,s,r);return r},n._topologicalSort=function(s,r,a,o,l){var h=o[s]||[];a[s]=!0;for(var u=0;u<h.length;u+=1){var c=h[u];a[c]||r[c]||n._topologicalSort(c,r,a,o,l)}a[s]=!1,r[s]=!0,l.push(s)},n.chain=function(){for(var s=[],r=0;r<arguments.length;r+=1){var a=arguments[r];a._chained?s.push.apply(s,a._chained):s.push(a)}var o=function(){for(var l,h=new Array(arguments.length),u=0,c=arguments.length;u<c;u++)h[u]=arguments[u];for(u=0;u<s.length;u+=1){var f=s[u].apply(l,h);typeof f<"u"&&(l=f)}return l};return o._chained=s,o},n.chainPathBefore=function(s,r,a){return n.set(s,r,n.chain(a,n.get(s,r)))},n.chainPathAfter=function(s,r,a){return n.set(s,r,n.chain(n.get(s,r),a))},n.setDecomp=function(s){n._decomp=s},n.getDecomp=function(){var s=n._decomp;try{!s&&typeof window<"u"&&(s=window.decomp),!s&&typeof global<"u"&&(s=global.decomp)}catch{s=null}return s}})()}),(function(t,e){var n={};t.exports=n,(function(){n.create=function(i){var s={min:{x:0,y:0},max:{x:0,y:0}};return i&&n.update(s,i),s},n.update=function(i,s,r){i.min.x=1/0,i.max.x=-1/0,i.min.y=1/0,i.max.y=-1/0;for(var a=0;a<s.length;a++){var o=s[a];o.x>i.max.x&&(i.max.x=o.x),o.x<i.min.x&&(i.min.x=o.x),o.y>i.max.y&&(i.max.y=o.y),o.y<i.min.y&&(i.min.y=o.y)}r&&(r.x>0?i.max.x+=r.x:i.min.x+=r.x,r.y>0?i.max.y+=r.y:i.min.y+=r.y)},n.contains=function(i,s){return s.x>=i.min.x&&s.x<=i.max.x&&s.y>=i.min.y&&s.y<=i.max.y},n.overlaps=function(i,s){return i.min.x<=s.max.x&&i.max.x>=s.min.x&&i.max.y>=s.min.y&&i.min.y<=s.max.y},n.translate=function(i,s){i.min.x+=s.x,i.max.x+=s.x,i.min.y+=s.y,i.max.y+=s.y},n.shift=function(i,s){var r=i.max.x-i.min.x,a=i.max.y-i.min.y;i.min.x=s.x,i.max.x=s.x+r,i.min.y=s.y,i.max.y=s.y+a}})()}),(function(t,e){var n={};t.exports=n,(function(){n.create=function(i,s){return{x:i||0,y:s||0}},n.clone=function(i){return{x:i.x,y:i.y}},n.magnitude=function(i){return Math.sqrt(i.x*i.x+i.y*i.y)},n.magnitudeSquared=function(i){return i.x*i.x+i.y*i.y},n.rotate=function(i,s,r){var a=Math.cos(s),o=Math.sin(s);r||(r={});var l=i.x*a-i.y*o;return r.y=i.x*o+i.y*a,r.x=l,r},n.rotateAbout=function(i,s,r,a){var o=Math.cos(s),l=Math.sin(s);a||(a={});var h=r.x+((i.x-r.x)*o-(i.y-r.y)*l);return a.y=r.y+((i.x-r.x)*l+(i.y-r.y)*o),a.x=h,a},n.normalise=function(i){var s=n.magnitude(i);return s===0?{x:0,y:0}:{x:i.x/s,y:i.y/s}},n.dot=function(i,s){return i.x*s.x+i.y*s.y},n.cross=function(i,s){return i.x*s.y-i.y*s.x},n.cross3=function(i,s,r){return(s.x-i.x)*(r.y-i.y)-(s.y-i.y)*(r.x-i.x)},n.add=function(i,s,r){return r||(r={}),r.x=i.x+s.x,r.y=i.y+s.y,r},n.sub=function(i,s,r){return r||(r={}),r.x=i.x-s.x,r.y=i.y-s.y,r},n.mult=function(i,s){return{x:i.x*s,y:i.y*s}},n.div=function(i,s){return{x:i.x/s,y:i.y/s}},n.perp=function(i,s){return s=s===!0?-1:1,{x:s*-i.y,y:s*i.x}},n.neg=function(i){return{x:-i.x,y:-i.y}},n.angle=function(i,s){return Math.atan2(s.y-i.y,s.x-i.x)},n._temp=[n.create(),n.create(),n.create(),n.create(),n.create(),n.create()]})()}),(function(t,e,n){var i={};t.exports=i;var s=n(2),r=n(0);(function(){i.create=function(a,o){for(var l=[],h=0;h<a.length;h++){var u=a[h],c={x:u.x,y:u.y,index:h,body:o,isInternal:!1};l.push(c)}return l},i.fromPath=function(a,o){var l=/L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/ig,h=[];return a.replace(l,function(u,c,f){h.push({x:parseFloat(c),y:parseFloat(f)})}),i.create(h,o)},i.centre=function(a){for(var o=i.area(a,!0),l={x:0,y:0},h,u,c,f=0;f<a.length;f++)c=(f+1)%a.length,h=s.cross(a[f],a[c]),u=s.mult(s.add(a[f],a[c]),h),l=s.add(l,u);return s.div(l,6*o)},i.mean=function(a){for(var o={x:0,y:0},l=0;l<a.length;l++)o.x+=a[l].x,o.y+=a[l].y;return s.div(o,a.length)},i.area=function(a,o){for(var l=0,h=a.length-1,u=0;u<a.length;u++)l+=(a[h].x-a[u].x)*(a[h].y+a[u].y),h=u;return o?l/2:Math.abs(l)/2},i.inertia=function(a,o){for(var l=0,h=0,u=a,c,f,d=0;d<u.length;d++)f=(d+1)%u.length,c=Math.abs(s.cross(u[f],u[d])),l+=c*(s.dot(u[f],u[f])+s.dot(u[f],u[d])+s.dot(u[d],u[d])),h+=c;return o/6*(l/h)},i.translate=function(a,o,l){l=typeof l<"u"?l:1;var h=a.length,u=o.x*l,c=o.y*l,f;for(f=0;f<h;f++)a[f].x+=u,a[f].y+=c;return a},i.rotate=function(a,o,l){if(o!==0){var h=Math.cos(o),u=Math.sin(o),c=l.x,f=l.y,d=a.length,p,_,g,m;for(m=0;m<d;m++)p=a[m],_=p.x-c,g=p.y-f,p.x=c+(_*h-g*u),p.y=f+(_*u+g*h);return a}},i.contains=function(a,o){for(var l=o.x,h=o.y,u=a.length,c=a[u-1],f,d=0;d<u;d++){if(f=a[d],(l-c.x)*(f.y-c.y)+(h-c.y)*(c.x-f.x)>0)return!1;c=f}return!0},i.scale=function(a,o,l,h){if(o===1&&l===1)return a;h=h||i.centre(a);for(var u,c,f=0;f<a.length;f++)u=a[f],c=s.sub(u,h),a[f].x=h.x+c.x*o,a[f].y=h.y+c.y*l;return a},i.chamfer=function(a,o,l,h,u){typeof o=="number"?o=[o]:o=o||[8],l=typeof l<"u"?l:-1,h=h||2,u=u||14;for(var c=[],f=0;f<a.length;f++){var d=a[f-1>=0?f-1:a.length-1],p=a[f],_=a[(f+1)%a.length],g=o[f<o.length?f:o.length-1];if(g===0){c.push(p);continue}var m=s.normalise({x:p.y-d.y,y:d.x-p.x}),v=s.normalise({x:_.y-p.y,y:p.x-_.x}),x=Math.sqrt(2*Math.pow(g,2)),b=s.mult(r.clone(m),g),S=s.normalise(s.mult(s.add(m,v),.5)),M=s.sub(p,s.mult(S,x)),y=l;l===-1&&(y=Math.pow(g,.32)*1.75),y=r.clamp(y,h,u),y%2===1&&(y+=1);for(var w=Math.acos(s.dot(m,v)),A=w/y,T=0;T<y;T++)c.push(s.add(s.rotate(b,A*T),M))}return c},i.clockwiseSort=function(a){var o=i.mean(a);return a.sort(function(l,h){return s.angle(o,l)-s.angle(o,h)}),a},i.isConvex=function(a){var o=0,l=a.length,h,u,c,f;if(l<3)return null;for(h=0;h<l;h++)if(u=(h+1)%l,c=(h+2)%l,f=(a[u].x-a[h].x)*(a[c].y-a[u].y),f-=(a[u].y-a[h].y)*(a[c].x-a[u].x),f<0?o|=1:f>0&&(o|=2),o===3)return!1;return o!==0?!0:null},i.hull=function(a){var o=[],l=[],h,u;for(a=a.slice(0),a.sort(function(c,f){var d=c.x-f.x;return d!==0?d:c.y-f.y}),u=0;u<a.length;u+=1){for(h=a[u];l.length>=2&&s.cross3(l[l.length-2],l[l.length-1],h)<=0;)l.pop();l.push(h)}for(u=a.length-1;u>=0;u-=1){for(h=a[u];o.length>=2&&s.cross3(o[o.length-2],o[o.length-1],h)<=0;)o.pop();o.push(h)}return o.pop(),l.pop(),o.concat(l)}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(3),r=n(2),a=n(7),o=n(0),l=n(1),h=n(11);(function(){i._timeCorrection=!0,i._inertiaScale=4,i._nextCollidingGroupId=1,i._nextNonCollidingGroupId=-1,i._nextCategory=1,i._baseDelta=1e3/60,i.create=function(c){var f={id:o.nextId(),type:"body",label:"Body",parts:[],plugin:{},angle:0,vertices:s.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),position:{x:0,y:0},force:{x:0,y:0},torque:0,positionImpulse:{x:0,y:0},constraintImpulse:{x:0,y:0,angle:0},totalContacts:0,speed:0,angularSpeed:0,velocity:{x:0,y:0},angularVelocity:0,isSensor:!1,isStatic:!1,isSleeping:!1,motion:0,sleepThreshold:60,density:.001,restitution:0,friction:.1,frictionStatic:.5,frictionAir:.01,collisionFilter:{category:1,mask:4294967295,group:0},slop:.05,timeScale:1,render:{visible:!0,opacity:1,strokeStyle:null,fillStyle:null,lineWidth:null,sprite:{xScale:1,yScale:1,xOffset:0,yOffset:0}},events:null,bounds:null,chamfer:null,circleRadius:0,positionPrev:null,anglePrev:0,parent:null,axes:null,area:0,mass:0,inertia:0,deltaTime:16.666666666666668,_original:null},d=o.extend(f,c);return u(d,c),d},i.nextGroup=function(c){return c?i._nextNonCollidingGroupId--:i._nextCollidingGroupId++},i.nextCategory=function(){return i._nextCategory=i._nextCategory<<1,i._nextCategory};var u=function(c,f){f=f||{},i.set(c,{bounds:c.bounds||l.create(c.vertices),positionPrev:c.positionPrev||r.clone(c.position),anglePrev:c.anglePrev||c.angle,vertices:c.vertices,parts:c.parts||[c],isStatic:c.isStatic,isSleeping:c.isSleeping,parent:c.parent||c}),s.rotate(c.vertices,c.angle,c.position),h.rotate(c.axes,c.angle),l.update(c.bounds,c.vertices,c.velocity),i.set(c,{axes:f.axes||c.axes,area:f.area||c.area,mass:f.mass||c.mass,inertia:f.inertia||c.inertia});var d=c.isStatic?"#14151f":o.choose(["#f19648","#f5d259","#f55a3c","#063e7b","#ececd1"]),p=c.isStatic?"#555":"#ccc",_=c.isStatic&&c.render.fillStyle===null?1:0;c.render.fillStyle=c.render.fillStyle||d,c.render.strokeStyle=c.render.strokeStyle||p,c.render.lineWidth=c.render.lineWidth||_,c.render.sprite.xOffset+=-(c.bounds.min.x-c.position.x)/(c.bounds.max.x-c.bounds.min.x),c.render.sprite.yOffset+=-(c.bounds.min.y-c.position.y)/(c.bounds.max.y-c.bounds.min.y)};i.set=function(c,f,d){var p;typeof f=="string"&&(p=f,f={},f[p]=d);for(p in f)if(Object.prototype.hasOwnProperty.call(f,p))switch(d=f[p],p){case"isStatic":i.setStatic(c,d);break;case"isSleeping":a.set(c,d);break;case"mass":i.setMass(c,d);break;case"density":i.setDensity(c,d);break;case"inertia":i.setInertia(c,d);break;case"vertices":i.setVertices(c,d);break;case"position":i.setPosition(c,d);break;case"angle":i.setAngle(c,d);break;case"velocity":i.setVelocity(c,d);break;case"angularVelocity":i.setAngularVelocity(c,d);break;case"speed":i.setSpeed(c,d);break;case"angularSpeed":i.setAngularSpeed(c,d);break;case"parts":i.setParts(c,d);break;case"centre":i.setCentre(c,d);break;default:c[p]=d}},i.setStatic=function(c,f){for(var d=0;d<c.parts.length;d++){var p=c.parts[d];f?(p.isStatic||(p._original={restitution:p.restitution,friction:p.friction,mass:p.mass,inertia:p.inertia,density:p.density,inverseMass:p.inverseMass,inverseInertia:p.inverseInertia}),p.restitution=0,p.friction=1,p.mass=p.inertia=p.density=1/0,p.inverseMass=p.inverseInertia=0,p.positionPrev.x=p.position.x,p.positionPrev.y=p.position.y,p.anglePrev=p.angle,p.angularVelocity=0,p.speed=0,p.angularSpeed=0,p.motion=0):p._original&&(p.restitution=p._original.restitution,p.friction=p._original.friction,p.mass=p._original.mass,p.inertia=p._original.inertia,p.density=p._original.density,p.inverseMass=p._original.inverseMass,p.inverseInertia=p._original.inverseInertia,p._original=null),p.isStatic=f}},i.setMass=function(c,f){var d=c.inertia/(c.mass/6);c.inertia=d*(f/6),c.inverseInertia=1/c.inertia,c.mass=f,c.inverseMass=1/c.mass,c.density=c.mass/c.area},i.setDensity=function(c,f){i.setMass(c,f*c.area),c.density=f},i.setInertia=function(c,f){c.inertia=f,c.inverseInertia=1/c.inertia},i.setVertices=function(c,f){f[0].body===c?c.vertices=f:c.vertices=s.create(f,c),c.axes=h.fromVertices(c.vertices),c.area=s.area(c.vertices),i.setMass(c,c.density*c.area);var d=s.centre(c.vertices);s.translate(c.vertices,d,-1),i.setInertia(c,i._inertiaScale*s.inertia(c.vertices,c.mass)),s.translate(c.vertices,c.position),l.update(c.bounds,c.vertices,c.velocity)},i.setParts=function(c,f,d){var p;for(f=f.slice(0),c.parts.length=0,c.parts.push(c),c.parent=c,p=0;p<f.length;p++){var _=f[p];_!==c&&(_.parent=c,c.parts.push(_))}if(c.parts.length!==1){if(d=typeof d<"u"?d:!0,d){var g=[];for(p=0;p<f.length;p++)g=g.concat(f[p].vertices);s.clockwiseSort(g);var m=s.hull(g),v=s.centre(m);i.setVertices(c,m),s.translate(c.vertices,v)}var x=i._totalProperties(c);c.area=x.area,c.parent=c,c.position.x=x.centre.x,c.position.y=x.centre.y,c.positionPrev.x=x.centre.x,c.positionPrev.y=x.centre.y,i.setMass(c,x.mass),i.setInertia(c,x.inertia),i.setPosition(c,x.centre)}},i.setCentre=function(c,f,d){d?(c.positionPrev.x+=f.x,c.positionPrev.y+=f.y,c.position.x+=f.x,c.position.y+=f.y):(c.positionPrev.x=f.x-(c.position.x-c.positionPrev.x),c.positionPrev.y=f.y-(c.position.y-c.positionPrev.y),c.position.x=f.x,c.position.y=f.y)},i.setPosition=function(c,f,d){var p=r.sub(f,c.position);d?(c.positionPrev.x=c.position.x,c.positionPrev.y=c.position.y,c.velocity.x=p.x,c.velocity.y=p.y,c.speed=r.magnitude(p)):(c.positionPrev.x+=p.x,c.positionPrev.y+=p.y);for(var _=0;_<c.parts.length;_++){var g=c.parts[_];g.position.x+=p.x,g.position.y+=p.y,s.translate(g.vertices,p),l.update(g.bounds,g.vertices,c.velocity)}},i.setAngle=function(c,f,d){var p=f-c.angle;d?(c.anglePrev=c.angle,c.angularVelocity=p,c.angularSpeed=Math.abs(p)):c.anglePrev+=p;for(var _=0;_<c.parts.length;_++){var g=c.parts[_];g.angle+=p,s.rotate(g.vertices,p,c.position),h.rotate(g.axes,p),l.update(g.bounds,g.vertices,c.velocity),_>0&&r.rotateAbout(g.position,p,c.position,g.position)}},i.setVelocity=function(c,f){var d=c.deltaTime/i._baseDelta;c.positionPrev.x=c.position.x-f.x*d,c.positionPrev.y=c.position.y-f.y*d,c.velocity.x=(c.position.x-c.positionPrev.x)/d,c.velocity.y=(c.position.y-c.positionPrev.y)/d,c.speed=r.magnitude(c.velocity)},i.getVelocity=function(c){var f=i._baseDelta/c.deltaTime;return{x:(c.position.x-c.positionPrev.x)*f,y:(c.position.y-c.positionPrev.y)*f}},i.getSpeed=function(c){return r.magnitude(i.getVelocity(c))},i.setSpeed=function(c,f){i.setVelocity(c,r.mult(r.normalise(i.getVelocity(c)),f))},i.setAngularVelocity=function(c,f){var d=c.deltaTime/i._baseDelta;c.anglePrev=c.angle-f*d,c.angularVelocity=(c.angle-c.anglePrev)/d,c.angularSpeed=Math.abs(c.angularVelocity)},i.getAngularVelocity=function(c){return(c.angle-c.anglePrev)*i._baseDelta/c.deltaTime},i.getAngularSpeed=function(c){return Math.abs(i.getAngularVelocity(c))},i.setAngularSpeed=function(c,f){i.setAngularVelocity(c,o.sign(i.getAngularVelocity(c))*f)},i.translate=function(c,f,d){i.setPosition(c,r.add(c.position,f),d)},i.rotate=function(c,f,d,p){if(!d)i.setAngle(c,c.angle+f,p);else{var _=Math.cos(f),g=Math.sin(f),m=c.position.x-d.x,v=c.position.y-d.y;i.setPosition(c,{x:d.x+(m*_-v*g),y:d.y+(m*g+v*_)},p),i.setAngle(c,c.angle+f,p)}},i.scale=function(c,f,d,p){var _=0,g=0;p=p||c.position;for(var m=0;m<c.parts.length;m++){var v=c.parts[m];s.scale(v.vertices,f,d,p),v.axes=h.fromVertices(v.vertices),v.area=s.area(v.vertices),i.setMass(v,c.density*v.area),s.translate(v.vertices,{x:-v.position.x,y:-v.position.y}),i.setInertia(v,i._inertiaScale*s.inertia(v.vertices,v.mass)),s.translate(v.vertices,{x:v.position.x,y:v.position.y}),m>0&&(_+=v.area,g+=v.inertia),v.position.x=p.x+(v.position.x-p.x)*f,v.position.y=p.y+(v.position.y-p.y)*d,l.update(v.bounds,v.vertices,c.velocity)}c.parts.length>1&&(c.area=_,c.isStatic||(i.setMass(c,c.density*_),i.setInertia(c,g))),c.circleRadius&&(f===d?c.circleRadius*=f:c.circleRadius=null)},i.update=function(c,f){f=(typeof f<"u"?f:1e3/60)*c.timeScale;var d=f*f,p=i._timeCorrection?f/(c.deltaTime||f):1,_=1-c.frictionAir*(f/o._baseDelta),g=(c.position.x-c.positionPrev.x)*p,m=(c.position.y-c.positionPrev.y)*p;c.velocity.x=g*_+c.force.x/c.mass*d,c.velocity.y=m*_+c.force.y/c.mass*d,c.positionPrev.x=c.position.x,c.positionPrev.y=c.position.y,c.position.x+=c.velocity.x,c.position.y+=c.velocity.y,c.deltaTime=f,c.angularVelocity=(c.angle-c.anglePrev)*_*p+c.torque/c.inertia*d,c.anglePrev=c.angle,c.angle+=c.angularVelocity;for(var v=0;v<c.parts.length;v++){var x=c.parts[v];s.translate(x.vertices,c.velocity),v>0&&(x.position.x+=c.velocity.x,x.position.y+=c.velocity.y),c.angularVelocity!==0&&(s.rotate(x.vertices,c.angularVelocity,c.position),h.rotate(x.axes,c.angularVelocity),v>0&&r.rotateAbout(x.position,c.angularVelocity,c.position,x.position)),l.update(x.bounds,x.vertices,c.velocity)}},i.updateVelocities=function(c){var f=i._baseDelta/c.deltaTime,d=c.velocity;d.x=(c.position.x-c.positionPrev.x)*f,d.y=(c.position.y-c.positionPrev.y)*f,c.speed=Math.sqrt(d.x*d.x+d.y*d.y),c.angularVelocity=(c.angle-c.anglePrev)*f,c.angularSpeed=Math.abs(c.angularVelocity)},i.applyForce=function(c,f,d){var p={x:f.x-c.position.x,y:f.y-c.position.y};c.force.x+=d.x,c.force.y+=d.y,c.torque+=p.x*d.y-p.y*d.x},i._totalProperties=function(c){for(var f={mass:0,area:0,inertia:0,centre:{x:0,y:0}},d=c.parts.length===1?0:1;d<c.parts.length;d++){var p=c.parts[d],_=p.mass!==1/0?p.mass:1;f.mass+=_,f.area+=p.area,f.inertia+=p.inertia,f.centre=r.add(f.centre,r.mult(p.position,_))}return f.centre=r.div(f.centre,f.mass),f}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(0);(function(){i.on=function(r,a,o){for(var l=a.split(" "),h,u=0;u<l.length;u++)h=l[u],r.events=r.events||{},r.events[h]=r.events[h]||[],r.events[h].push(o);return o},i.off=function(r,a,o){if(!a){r.events={};return}typeof a=="function"&&(o=a,a=s.keys(r.events).join(" "));for(var l=a.split(" "),h=0;h<l.length;h++){var u=r.events[l[h]],c=[];if(o&&u)for(var f=0;f<u.length;f++)u[f]!==o&&c.push(u[f]);r.events[l[h]]=c}},i.trigger=function(r,a,o){var l,h,u,c,f=r.events;if(f&&s.keys(f).length>0){o||(o={}),l=a.split(" ");for(var d=0;d<l.length;d++)if(h=l[d],u=f[h],u){c=s.clone(o,!1),c.name=h,c.source=r;for(var p=0;p<u.length;p++)u[p].apply(r,[c])}}}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(5),r=n(0),a=n(1),o=n(4);(function(){i.create=function(l){return r.extend({id:r.nextId(),type:"composite",parent:null,isModified:!1,bodies:[],constraints:[],composites:[],label:"Composite",plugin:{},cache:{allBodies:null,allConstraints:null,allComposites:null}},l)},i.setModified=function(l,h,u,c){if(l.isModified=h,h&&l.cache&&(l.cache.allBodies=null,l.cache.allConstraints=null,l.cache.allComposites=null),u&&l.parent&&i.setModified(l.parent,h,u,c),c)for(var f=0;f<l.composites.length;f++){var d=l.composites[f];i.setModified(d,h,u,c)}},i.add=function(l,h){var u=[].concat(h);s.trigger(l,"beforeAdd",{object:h});for(var c=0;c<u.length;c++){var f=u[c];switch(f.type){case"body":if(f.parent!==f){r.warn("Composite.add: skipped adding a compound body part (you must add its parent instead)");break}i.addBody(l,f);break;case"constraint":i.addConstraint(l,f);break;case"composite":i.addComposite(l,f);break;case"mouseConstraint":i.addConstraint(l,f.constraint);break}}return s.trigger(l,"afterAdd",{object:h}),l},i.remove=function(l,h,u){var c=[].concat(h);s.trigger(l,"beforeRemove",{object:h});for(var f=0;f<c.length;f++){var d=c[f];switch(d.type){case"body":i.removeBody(l,d,u);break;case"constraint":i.removeConstraint(l,d,u);break;case"composite":i.removeComposite(l,d,u);break;case"mouseConstraint":i.removeConstraint(l,d.constraint);break}}return s.trigger(l,"afterRemove",{object:h}),l},i.addComposite=function(l,h){return l.composites.push(h),h.parent=l,i.setModified(l,!0,!0,!1),l},i.removeComposite=function(l,h,u){var c=r.indexOf(l.composites,h);if(c!==-1){var f=i.allBodies(h);i.removeCompositeAt(l,c);for(var d=0;d<f.length;d++)f[d].sleepCounter=0}if(u)for(var d=0;d<l.composites.length;d++)i.removeComposite(l.composites[d],h,!0);return l},i.removeCompositeAt=function(l,h){return l.composites.splice(h,1),i.setModified(l,!0,!0,!1),l},i.addBody=function(l,h){return l.bodies.push(h),i.setModified(l,!0,!0,!1),l},i.removeBody=function(l,h,u){var c=r.indexOf(l.bodies,h);if(c!==-1&&(i.removeBodyAt(l,c),h.sleepCounter=0),u)for(var f=0;f<l.composites.length;f++)i.removeBody(l.composites[f],h,!0);return l},i.removeBodyAt=function(l,h){return l.bodies.splice(h,1),i.setModified(l,!0,!0,!1),l},i.addConstraint=function(l,h){return l.constraints.push(h),i.setModified(l,!0,!0,!1),l},i.removeConstraint=function(l,h,u){var c=r.indexOf(l.constraints,h);if(c!==-1&&i.removeConstraintAt(l,c),u)for(var f=0;f<l.composites.length;f++)i.removeConstraint(l.composites[f],h,!0);return l},i.removeConstraintAt=function(l,h){return l.constraints.splice(h,1),i.setModified(l,!0,!0,!1),l},i.clear=function(l,h,u){if(u)for(var c=0;c<l.composites.length;c++)i.clear(l.composites[c],h,!0);return h?l.bodies=l.bodies.filter(function(f){return f.isStatic}):l.bodies.length=0,l.constraints.length=0,l.composites.length=0,i.setModified(l,!0,!0,!1),l},i.allBodies=function(l){if(l.cache&&l.cache.allBodies)return l.cache.allBodies;for(var h=[].concat(l.bodies),u=0;u<l.composites.length;u++)h=h.concat(i.allBodies(l.composites[u]));return l.cache&&(l.cache.allBodies=h),h},i.allConstraints=function(l){if(l.cache&&l.cache.allConstraints)return l.cache.allConstraints;for(var h=[].concat(l.constraints),u=0;u<l.composites.length;u++)h=h.concat(i.allConstraints(l.composites[u]));return l.cache&&(l.cache.allConstraints=h),h},i.allComposites=function(l){if(l.cache&&l.cache.allComposites)return l.cache.allComposites;for(var h=[].concat(l.composites),u=0;u<l.composites.length;u++)h=h.concat(i.allComposites(l.composites[u]));return l.cache&&(l.cache.allComposites=h),h},i.get=function(l,h,u){var c,f;switch(u){case"body":c=i.allBodies(l);break;case"constraint":c=i.allConstraints(l);break;case"composite":c=i.allComposites(l).concat(l);break}return c?(f=c.filter(function(d){return d.id.toString()===h.toString()}),f.length===0?null:f[0]):null},i.move=function(l,h,u){return i.remove(l,h),i.add(u,h),l},i.rebase=function(l){for(var h=i.allBodies(l).concat(i.allConstraints(l)).concat(i.allComposites(l)),u=0;u<h.length;u++)h[u].id=r.nextId();return l},i.translate=function(l,h,u){for(var c=u?i.allBodies(l):l.bodies,f=0;f<c.length;f++)o.translate(c[f],h);return l},i.rotate=function(l,h,u,c){for(var f=Math.cos(h),d=Math.sin(h),p=c?i.allBodies(l):l.bodies,_=0;_<p.length;_++){var g=p[_],m=g.position.x-u.x,v=g.position.y-u.y;o.setPosition(g,{x:u.x+(m*f-v*d),y:u.y+(m*d+v*f)}),o.rotate(g,h)}return l},i.scale=function(l,h,u,c,f){for(var d=f?i.allBodies(l):l.bodies,p=0;p<d.length;p++){var _=d[p],g=_.position.x-c.x,m=_.position.y-c.y;o.setPosition(_,{x:c.x+g*h,y:c.y+m*u}),o.scale(_,h,u)}return l},i.bounds=function(l){for(var h=i.allBodies(l),u=[],c=0;c<h.length;c+=1){var f=h[c];u.push(f.bounds.min,f.bounds.max)}return a.create(u)}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(4),r=n(5),a=n(0);(function(){i._motionWakeThreshold=.18,i._motionSleepThreshold=.08,i._minBias=.9,i.update=function(o,l){for(var h=l/a._baseDelta,u=i._motionSleepThreshold,c=0;c<o.length;c++){var f=o[c],d=s.getSpeed(f),p=s.getAngularSpeed(f),_=d*d+p*p;if(f.force.x!==0||f.force.y!==0){i.set(f,!1);continue}var g=Math.min(f.motion,_),m=Math.max(f.motion,_);f.motion=i._minBias*g+(1-i._minBias)*m,f.sleepThreshold>0&&f.motion<u?(f.sleepCounter+=1,f.sleepCounter>=f.sleepThreshold/h&&i.set(f,!0)):f.sleepCounter>0&&(f.sleepCounter-=1)}},i.afterCollisions=function(o){for(var l=i._motionSleepThreshold,h=0;h<o.length;h++){var u=o[h];if(u.isActive){var c=u.collision,f=c.bodyA.parent,d=c.bodyB.parent;if(!(f.isSleeping&&d.isSleeping||f.isStatic||d.isStatic)&&(f.isSleeping||d.isSleeping)){var p=f.isSleeping&&!f.isStatic?f:d,_=p===f?d:f;!p.isStatic&&_.motion>l&&i.set(p,!1)}}}},i.set=function(o,l){var h=o.isSleeping;l?(o.isSleeping=!0,o.sleepCounter=o.sleepThreshold,o.positionImpulse.x=0,o.positionImpulse.y=0,o.positionPrev.x=o.position.x,o.positionPrev.y=o.position.y,o.anglePrev=o.angle,o.speed=0,o.angularSpeed=0,o.motion=0,h||r.trigger(o,"sleepStart")):(o.isSleeping=!1,o.sleepCounter=0,h&&r.trigger(o,"sleepEnd"))}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(3),r=n(9);(function(){var a=[],o={overlap:0,axis:null},l={overlap:0,axis:null};i.create=function(h,u){return{pair:null,collided:!1,bodyA:h,bodyB:u,parentA:h.parent,parentB:u.parent,depth:0,normal:{x:0,y:0},tangent:{x:0,y:0},penetration:{x:0,y:0},supports:[null,null],supportCount:0}},i.collides=function(h,u,c){if(i._overlapAxes(o,h.vertices,u.vertices,h.axes),o.overlap<=0||(i._overlapAxes(l,u.vertices,h.vertices,u.axes),l.overlap<=0))return null;var f=c&&c.table[r.id(h,u)],d;f?d=f.collision:(d=i.create(h,u),d.collided=!0,d.bodyA=h.id<u.id?h:u,d.bodyB=h.id<u.id?u:h,d.parentA=d.bodyA.parent,d.parentB=d.bodyB.parent),h=d.bodyA,u=d.bodyB;var p;o.overlap<l.overlap?p=o:p=l;var _=d.normal,g=d.tangent,m=d.penetration,v=d.supports,x=p.overlap,b=p.axis,S=b.x,M=b.y,y=u.position.x-h.position.x,w=u.position.y-h.position.y;S*y+M*w>=0&&(S=-S,M=-M),_.x=S,_.y=M,g.x=-M,g.y=S,m.x=S*x,m.y=M*x,d.depth=x;var A=i._findSupports(h,u,_,1),T=0;if(s.contains(h.vertices,A[0])&&(v[T++]=A[0]),s.contains(h.vertices,A[1])&&(v[T++]=A[1]),T<2){var E=i._findSupports(u,h,_,-1);s.contains(u.vertices,E[0])&&(v[T++]=E[0]),T<2&&s.contains(u.vertices,E[1])&&(v[T++]=E[1])}return T===0&&(v[T++]=A[0]),d.supportCount=T,d},i._overlapAxes=function(h,u,c,f){var d=u.length,p=c.length,_=u[0].x,g=u[0].y,m=c[0].x,v=c[0].y,x=f.length,b=Number.MAX_VALUE,S=0,M,y,w,A,T,E;for(T=0;T<x;T++){var I=f[T],P=I.x,N=I.y,k=_*P+g*N,F=m*P+v*N,D=k,$=F;for(E=1;E<d;E+=1)A=u[E].x*P+u[E].y*N,A>D?D=A:A<k&&(k=A);for(E=1;E<p;E+=1)A=c[E].x*P+c[E].y*N,A>$?$=A:A<F&&(F=A);if(y=D-F,w=$-k,M=y<w?y:w,M<b&&(b=M,S=T,M<=0))break}h.axis=f[S],h.overlap=b},i._findSupports=function(h,u,c,f){var d=u.vertices,p=d.length,_=h.position.x,g=h.position.y,m=c.x*f,v=c.y*f,x=d[0],b=x,S=m*(_-b.x)+v*(g-b.y),M,y,w;for(w=1;w<p;w+=1)b=d[w],y=m*(_-b.x)+v*(g-b.y),y<S&&(S=y,x=b);return M=d[(p+x.index-1)%p],S=m*(_-M.x)+v*(g-M.y),b=d[(x.index+1)%p],m*(_-b.x)+v*(g-b.y)<S?(a[0]=x,a[1]=b,a):(a[0]=x,a[1]=M,a)}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(16);(function(){i.create=function(r,a){var o=r.bodyA,l=r.bodyB,h={id:i.id(o,l),bodyA:o,bodyB:l,collision:r,contacts:[s.create(),s.create()],contactCount:0,separation:0,isActive:!0,isSensor:o.isSensor||l.isSensor,timeCreated:a,timeUpdated:a,inverseMass:0,friction:0,frictionStatic:0,restitution:0,slop:0};return i.update(h,r,a),h},i.update=function(r,a,o){var l=a.supports,h=a.supportCount,u=r.contacts,c=a.parentA,f=a.parentB;r.isActive=!0,r.timeUpdated=o,r.collision=a,r.separation=a.depth,r.inverseMass=c.inverseMass+f.inverseMass,r.friction=c.friction<f.friction?c.friction:f.friction,r.frictionStatic=c.frictionStatic>f.frictionStatic?c.frictionStatic:f.frictionStatic,r.restitution=c.restitution>f.restitution?c.restitution:f.restitution,r.slop=c.slop>f.slop?c.slop:f.slop,r.contactCount=h,a.pair=r;var d=l[0],p=u[0],_=l[1],g=u[1];(g.vertex===d||p.vertex===_)&&(u[1]=p,u[0]=p=g,g=u[1]),p.vertex=d,g.vertex=_},i.setActive=function(r,a,o){a?(r.isActive=!0,r.timeUpdated=o):(r.isActive=!1,r.contactCount=0)},i.id=function(r,a){return r.id<a.id?r.id.toString(36)+":"+a.id.toString(36):a.id.toString(36)+":"+r.id.toString(36)}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(3),r=n(2),a=n(7),o=n(1),l=n(11),h=n(0);(function(){i._warming=.4,i._torqueDampen=1,i._minLength=1e-6,i.create=function(u){var c=u;c.bodyA&&!c.pointA&&(c.pointA={x:0,y:0}),c.bodyB&&!c.pointB&&(c.pointB={x:0,y:0});var f=c.bodyA?r.add(c.bodyA.position,c.pointA):c.pointA,d=c.bodyB?r.add(c.bodyB.position,c.pointB):c.pointB,p=r.magnitude(r.sub(f,d));c.length=typeof c.length<"u"?c.length:p,c.id=c.id||h.nextId(),c.label=c.label||"Constraint",c.type="constraint",c.stiffness=c.stiffness||(c.length>0?1:.7),c.damping=c.damping||0,c.angularStiffness=c.angularStiffness||0,c.angleA=c.bodyA?c.bodyA.angle:c.angleA,c.angleB=c.bodyB?c.bodyB.angle:c.angleB,c.plugin={};var _={visible:!0,lineWidth:2,strokeStyle:"#ffffff",type:"line",anchors:!0};return c.length===0&&c.stiffness>.1?(_.type="pin",_.anchors=!1):c.stiffness<.9&&(_.type="spring"),c.render=h.extend(_,c.render),c},i.preSolveAll=function(u){for(var c=0;c<u.length;c+=1){var f=u[c],d=f.constraintImpulse;f.isStatic||d.x===0&&d.y===0&&d.angle===0||(f.position.x+=d.x,f.position.y+=d.y,f.angle+=d.angle)}},i.solveAll=function(u,c){for(var f=h.clamp(c/h._baseDelta,0,1),d=0;d<u.length;d+=1){var p=u[d],_=!p.bodyA||p.bodyA&&p.bodyA.isStatic,g=!p.bodyB||p.bodyB&&p.bodyB.isStatic;(_||g)&&i.solve(u[d],f)}for(d=0;d<u.length;d+=1)p=u[d],_=!p.bodyA||p.bodyA&&p.bodyA.isStatic,g=!p.bodyB||p.bodyB&&p.bodyB.isStatic,!_&&!g&&i.solve(u[d],f)},i.solve=function(u,c){var f=u.bodyA,d=u.bodyB,p=u.pointA,_=u.pointB;if(!(!f&&!d)){f&&!f.isStatic&&(r.rotate(p,f.angle-u.angleA,p),u.angleA=f.angle),d&&!d.isStatic&&(r.rotate(_,d.angle-u.angleB,_),u.angleB=d.angle);var g=p,m=_;if(f&&(g=r.add(f.position,p)),d&&(m=r.add(d.position,_)),!(!g||!m)){var v=r.sub(g,m),x=r.magnitude(v);x<i._minLength&&(x=i._minLength);var b=(x-u.length)/x,S=u.stiffness>=1||u.length===0,M=S?u.stiffness*c:u.stiffness*c*c,y=u.damping*c,w=r.mult(v,b*M),A=(f?f.inverseMass:0)+(d?d.inverseMass:0),T=(f?f.inverseInertia:0)+(d?d.inverseInertia:0),E=A+T,I,P,N,k,F;if(y>0){var D=r.create();N=r.div(v,x),F=r.sub(d&&r.sub(d.position,d.positionPrev)||D,f&&r.sub(f.position,f.positionPrev)||D),k=r.dot(N,F)}f&&!f.isStatic&&(P=f.inverseMass/A,f.constraintImpulse.x-=w.x*P,f.constraintImpulse.y-=w.y*P,f.position.x-=w.x*P,f.position.y-=w.y*P,y>0&&(f.positionPrev.x-=y*N.x*k*P,f.positionPrev.y-=y*N.y*k*P),I=r.cross(p,w)/E*i._torqueDampen*f.inverseInertia*(1-u.angularStiffness),f.constraintImpulse.angle-=I,f.angle-=I),d&&!d.isStatic&&(P=d.inverseMass/A,d.constraintImpulse.x+=w.x*P,d.constraintImpulse.y+=w.y*P,d.position.x+=w.x*P,d.position.y+=w.y*P,y>0&&(d.positionPrev.x+=y*N.x*k*P,d.positionPrev.y+=y*N.y*k*P),I=r.cross(_,w)/E*i._torqueDampen*d.inverseInertia*(1-u.angularStiffness),d.constraintImpulse.angle+=I,d.angle+=I)}}},i.postSolveAll=function(u){for(var c=0;c<u.length;c++){var f=u[c],d=f.constraintImpulse;if(!(f.isStatic||d.x===0&&d.y===0&&d.angle===0)){a.set(f,!1);for(var p=0;p<f.parts.length;p++){var _=f.parts[p];s.translate(_.vertices,d),p>0&&(_.position.x+=d.x,_.position.y+=d.y),d.angle!==0&&(s.rotate(_.vertices,d.angle,f.position),l.rotate(_.axes,d.angle),p>0&&r.rotateAbout(_.position,d.angle,f.position,_.position)),o.update(_.bounds,_.vertices,f.velocity)}d.angle*=i._warming,d.x*=i._warming,d.y*=i._warming}}},i.pointAWorld=function(u){return{x:(u.bodyA?u.bodyA.position.x:0)+(u.pointA?u.pointA.x:0),y:(u.bodyA?u.bodyA.position.y:0)+(u.pointA?u.pointA.y:0)}},i.pointBWorld=function(u){return{x:(u.bodyB?u.bodyB.position.x:0)+(u.pointB?u.pointB.x:0),y:(u.bodyB?u.bodyB.position.y:0)+(u.pointB?u.pointB.y:0)}},i.currentLength=function(u){var c=(u.bodyA?u.bodyA.position.x:0)+(u.pointA?u.pointA.x:0),f=(u.bodyA?u.bodyA.position.y:0)+(u.pointA?u.pointA.y:0),d=(u.bodyB?u.bodyB.position.x:0)+(u.pointB?u.pointB.x:0),p=(u.bodyB?u.bodyB.position.y:0)+(u.pointB?u.pointB.y:0),_=c-d,g=f-p;return Math.sqrt(_*_+g*g)}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(2),r=n(0);(function(){i.fromVertices=function(a){for(var o={},l=0;l<a.length;l++){var h=(l+1)%a.length,u=s.normalise({x:a[h].y-a[l].y,y:a[l].x-a[h].x}),c=u.y===0?1/0:u.x/u.y;c=c.toFixed(3).toString(),o[c]=u}return r.values(o)},i.rotate=function(a,o){if(o!==0)for(var l=Math.cos(o),h=Math.sin(o),u=0;u<a.length;u++){var c=a[u],f;f=c.x*l-c.y*h,c.y=c.x*h+c.y*l,c.x=f}}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(3),r=n(0),a=n(4),o=n(1),l=n(2);(function(){i.rectangle=function(h,u,c,f,d){d=d||{};var p={label:"Rectangle Body",position:{x:h,y:u},vertices:s.fromPath("L 0 0 L "+c+" 0 L "+c+" "+f+" L 0 "+f)};if(d.chamfer){var _=d.chamfer;p.vertices=s.chamfer(p.vertices,_.radius,_.quality,_.qualityMin,_.qualityMax),delete d.chamfer}return a.create(r.extend({},p,d))},i.trapezoid=function(h,u,c,f,d,p){p=p||{},d>=1&&r.warn("Bodies.trapezoid: slope parameter must be < 1."),d*=.5;var _=(1-d*2)*c,g=c*d,m=g+_,v=m+g,x;d<.5?x="L 0 0 L "+g+" "+-f+" L "+m+" "+-f+" L "+v+" 0":x="L 0 0 L "+m+" "+-f+" L "+v+" 0";var b={label:"Trapezoid Body",position:{x:h,y:u},vertices:s.fromPath(x)};if(p.chamfer){var S=p.chamfer;b.vertices=s.chamfer(b.vertices,S.radius,S.quality,S.qualityMin,S.qualityMax),delete p.chamfer}return a.create(r.extend({},b,p))},i.circle=function(h,u,c,f,d){f=f||{};var p={label:"Circle Body",circleRadius:c};d=d||25;var _=Math.ceil(Math.max(10,Math.min(d,c)));return _%2===1&&(_+=1),i.polygon(h,u,_,c,r.extend({},p,f))},i.polygon=function(h,u,c,f,d){if(d=d||{},c<3)return i.circle(h,u,f,d);for(var p=2*Math.PI/c,_="",g=p*.5,m=0;m<c;m+=1){var v=g+m*p,x=Math.cos(v)*f,b=Math.sin(v)*f;_+="L "+x.toFixed(3)+" "+b.toFixed(3)+" "}var S={label:"Polygon Body",position:{x:h,y:u},vertices:s.fromPath(_)};if(d.chamfer){var M=d.chamfer;S.vertices=s.chamfer(S.vertices,M.radius,M.quality,M.qualityMin,M.qualityMax),delete d.chamfer}return a.create(r.extend({},S,d))},i.fromVertices=function(h,u,c,f,d,p,_,g){var m=r.getDecomp(),v,x,b,S,M,y,w,A,T,E,I;for(v=!!(m&&m.quickDecomp),f=f||{},b=[],d=typeof d<"u"?d:!1,p=typeof p<"u"?p:.01,_=typeof _<"u"?_:10,g=typeof g<"u"?g:.01,r.isArray(c[0])||(c=[c]),E=0;E<c.length;E+=1)if(y=c[E],S=s.isConvex(y),M=!S,M&&!v&&r.warnOnce("Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices."),S||!v)S?y=s.clockwiseSort(y):y=s.hull(y),b.push({position:{x:h,y:u},vertices:y});else{var P=y.map(function(V){return[V.x,V.y]});m.makeCCW(P),p!==!1&&m.removeCollinearPoints(P,p),g!==!1&&m.removeDuplicatePoints&&m.removeDuplicatePoints(P,g);var N=m.quickDecomp(P);for(w=0;w<N.length;w++){var k=N[w],F=k.map(function(V){return{x:V[0],y:V[1]}});_>0&&s.area(F)<_||b.push({position:s.centre(F),vertices:F})}}for(w=0;w<b.length;w++)b[w]=a.create(r.extend(b[w],f));if(d){var D=5;for(w=0;w<b.length;w++){var $=b[w];for(A=w+1;A<b.length;A++){var H=b[A];if(o.overlaps($.bounds,H.bounds)){var Z=$.vertices,se=H.vertices;for(T=0;T<$.vertices.length;T++)for(I=0;I<H.vertices.length;I++){var _e=l.magnitudeSquared(l.sub(Z[(T+1)%Z.length],se[I])),De=l.magnitudeSquared(l.sub(Z[T],se[(I+1)%se.length]));_e<D&&De<D&&(Z[T].isInternal=!0,se[I].isInternal=!0)}}}}}return b.length>1?(x=a.create(r.extend({parts:b.slice(0)},f)),a.setPosition(x,{x:h,y:u}),x):b[0]}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(0),r=n(8);(function(){i.create=function(a){var o={bodies:[],collisions:[],pairs:null};return s.extend(o,a)},i.setBodies=function(a,o){a.bodies=o.slice(0)},i.clear=function(a){a.bodies=[],a.collisions=[]},i.collisions=function(a){var o=a.pairs,l=a.bodies,h=l.length,u=i.canCollide,c=r.collides,f=a.collisions,d=0,p,_;for(l.sort(i._compareBoundsX),p=0;p<h;p++){var g=l[p],m=g.bounds,v=g.bounds.max.x,x=g.bounds.max.y,b=g.bounds.min.y,S=g.isStatic||g.isSleeping,M=g.parts.length,y=M===1;for(_=p+1;_<h;_++){var w=l[_],A=w.bounds;if(A.min.x>v)break;if(!(x<A.min.y||b>A.max.y)&&!(S&&(w.isStatic||w.isSleeping))&&u(g.collisionFilter,w.collisionFilter)){var T=w.parts.length;if(y&&T===1){var E=c(g,w,o);E&&(f[d++]=E)}else for(var I=M>1?1:0,P=T>1?1:0,N=I;N<M;N++)for(var k=g.parts[N],m=k.bounds,F=P;F<T;F++){var D=w.parts[F],A=D.bounds;if(!(m.min.x>A.max.x||m.max.x<A.min.x||m.max.y<A.min.y||m.min.y>A.max.y)){var E=c(k,D,o);E&&(f[d++]=E)}}}}}return f.length!==d&&(f.length=d),f},i.canCollide=function(a,o){return a.group===o.group&&a.group!==0?a.group>0:(a.mask&o.category)!==0&&(o.mask&a.category)!==0},i._compareBoundsX=function(a,o){return a.bounds.min.x-o.bounds.min.x}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(0);(function(){i.create=function(r){var a={};return r||s.log("Mouse.create: element was undefined, defaulting to document.body","warn"),a.element=r||document.body,a.absolute={x:0,y:0},a.position={x:0,y:0},a.mousedownPosition={x:0,y:0},a.mouseupPosition={x:0,y:0},a.offset={x:0,y:0},a.scale={x:1,y:1},a.wheelDelta=0,a.button=-1,a.pixelRatio=parseInt(a.element.getAttribute("data-pixel-ratio"),10)||1,a.sourceEvents={mousemove:null,mousedown:null,mouseup:null,mousewheel:null},a.mousemove=function(o){var l=i._getRelativeMousePosition(o,a.element,a.pixelRatio),h=o.changedTouches;h&&(a.button=0,o.preventDefault()),a.absolute.x=l.x,a.absolute.y=l.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y,a.sourceEvents.mousemove=o},a.mousedown=function(o){var l=i._getRelativeMousePosition(o,a.element,a.pixelRatio),h=o.changedTouches;h?(a.button=0,o.preventDefault()):a.button=o.button,a.absolute.x=l.x,a.absolute.y=l.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y,a.mousedownPosition.x=a.position.x,a.mousedownPosition.y=a.position.y,a.sourceEvents.mousedown=o},a.mouseup=function(o){var l=i._getRelativeMousePosition(o,a.element,a.pixelRatio),h=o.changedTouches;h&&o.preventDefault(),a.button=-1,a.absolute.x=l.x,a.absolute.y=l.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y,a.mouseupPosition.x=a.position.x,a.mouseupPosition.y=a.position.y,a.sourceEvents.mouseup=o},a.mousewheel=function(o){a.wheelDelta=Math.max(-1,Math.min(1,o.wheelDelta||-o.detail)),o.preventDefault(),a.sourceEvents.mousewheel=o},i.setElement(a,a.element),a},i.setElement=function(r,a){r.element=a,a.addEventListener("mousemove",r.mousemove,{passive:!0}),a.addEventListener("mousedown",r.mousedown,{passive:!0}),a.addEventListener("mouseup",r.mouseup,{passive:!0}),a.addEventListener("wheel",r.mousewheel,{passive:!1}),a.addEventListener("touchmove",r.mousemove,{passive:!1}),a.addEventListener("touchstart",r.mousedown,{passive:!1}),a.addEventListener("touchend",r.mouseup,{passive:!1})},i.clearSourceEvents=function(r){r.sourceEvents.mousemove=null,r.sourceEvents.mousedown=null,r.sourceEvents.mouseup=null,r.sourceEvents.mousewheel=null,r.wheelDelta=0},i.setOffset=function(r,a){r.offset.x=a.x,r.offset.y=a.y,r.position.x=r.absolute.x*r.scale.x+r.offset.x,r.position.y=r.absolute.y*r.scale.y+r.offset.y},i.setScale=function(r,a){r.scale.x=a.x,r.scale.y=a.y,r.position.x=r.absolute.x*r.scale.x+r.offset.x,r.position.y=r.absolute.y*r.scale.y+r.offset.y},i._getRelativeMousePosition=function(r,a,o){var l=a.getBoundingClientRect(),h=document.documentElement||document.body.parentNode||document.body,u=window.pageXOffset!==void 0?window.pageXOffset:h.scrollLeft,c=window.pageYOffset!==void 0?window.pageYOffset:h.scrollTop,f=r.changedTouches,d,p;return f?(d=f[0].pageX-l.left-u,p=f[0].pageY-l.top-c):(d=r.pageX-l.left-u,p=r.pageY-l.top-c),{x:d/(a.clientWidth/(a.width||a.clientWidth)*o),y:p/(a.clientHeight/(a.height||a.clientHeight)*o)}}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(0);(function(){i._registry={},i.register=function(r){if(i.isPlugin(r)||s.warn("Plugin.register:",i.toString(r),"does not implement all required fields."),r.name in i._registry){var a=i._registry[r.name],o=i.versionParse(r.version).number,l=i.versionParse(a.version).number;o>l?(s.warn("Plugin.register:",i.toString(a),"was upgraded to",i.toString(r)),i._registry[r.name]=r):o<l?s.warn("Plugin.register:",i.toString(a),"can not be downgraded to",i.toString(r)):r!==a&&s.warn("Plugin.register:",i.toString(r),"is already registered to different plugin object")}else i._registry[r.name]=r;return r},i.resolve=function(r){return i._registry[i.dependencyParse(r).name]},i.toString=function(r){return typeof r=="string"?r:(r.name||"anonymous")+"@"+(r.version||r.range||"0.0.0")},i.isPlugin=function(r){return r&&r.name&&r.version&&r.install},i.isUsed=function(r,a){return r.used.indexOf(a)>-1},i.isFor=function(r,a){var o=r.for&&i.dependencyParse(r.for);return!r.for||a.name===o.name&&i.versionSatisfies(a.version,o.range)},i.use=function(r,a){if(r.uses=(r.uses||[]).concat(a||[]),r.uses.length===0){s.warn("Plugin.use:",i.toString(r),"does not specify any dependencies to install.");return}for(var o=i.dependencies(r),l=s.topologicalSort(o),h=[],u=0;u<l.length;u+=1)if(l[u]!==r.name){var c=i.resolve(l[u]);if(!c){h.push("\u274C "+l[u]);continue}i.isUsed(r,c.name)||(i.isFor(c,r)||(s.warn("Plugin.use:",i.toString(c),"is for",c.for,"but installed on",i.toString(r)+"."),c._warned=!0),c.install?c.install(r):(s.warn("Plugin.use:",i.toString(c),"does not specify an install function."),c._warned=!0),c._warned?(h.push("\u{1F536} "+i.toString(c)),delete c._warned):h.push("\u2705 "+i.toString(c)),r.used.push(c.name))}h.length>0&&s.info(h.join("  "))},i.dependencies=function(r,a){var o=i.dependencyParse(r),l=o.name;if(a=a||{},!(l in a)){r=i.resolve(r)||r,a[l]=s.map(r.uses||[],function(u){i.isPlugin(u)&&i.register(u);var c=i.dependencyParse(u),f=i.resolve(u);return f&&!i.versionSatisfies(f.version,c.range)?(s.warn("Plugin.dependencies:",i.toString(f),"does not satisfy",i.toString(c),"used by",i.toString(o)+"."),f._warned=!0,r._warned=!0):f||(s.warn("Plugin.dependencies:",i.toString(u),"used by",i.toString(o),"could not be resolved."),r._warned=!0),c.name});for(var h=0;h<a[l].length;h+=1)i.dependencies(a[l][h],a);return a}},i.dependencyParse=function(r){if(s.isString(r)){var a=/^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/;return a.test(r)||s.warn("Plugin.dependencyParse:",r,"is not a valid dependency string."),{name:r.split("@")[0],range:r.split("@")[1]||"*"}}return{name:r.name,range:r.range||r.version}},i.versionParse=function(r){var a=/^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;a.test(r)||s.warn("Plugin.versionParse:",r,"is not a valid version or range.");var o=a.exec(r),l=Number(o[4]),h=Number(o[5]),u=Number(o[6]);return{isRange:!!(o[1]||o[2]),version:o[3],range:r,operator:o[1]||o[2]||"",major:l,minor:h,patch:u,parts:[l,h,u],prerelease:o[7],number:l*1e8+h*1e4+u}},i.versionSatisfies=function(r,a){a=a||"*";var o=i.versionParse(a),l=i.versionParse(r);if(o.isRange){if(o.operator==="*"||r==="*")return!0;if(o.operator===">")return l.number>o.number;if(o.operator===">=")return l.number>=o.number;if(o.operator==="~")return l.major===o.major&&l.minor===o.minor&&l.patch>=o.patch;if(o.operator==="^")return o.major>0?l.major===o.major&&l.number>=o.number:o.minor>0?l.minor===o.minor&&l.patch>=o.patch:l.patch===o.patch}return r===a||r==="*"}})()}),(function(t,e){var n={};t.exports=n,(function(){n.create=function(i){return{vertex:i,normalImpulse:0,tangentImpulse:0}}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(7),r=n(18),a=n(13),o=n(19),l=n(5),h=n(6),u=n(10),c=n(0),f=n(4);(function(){i._deltaMax=1e3/60,i.create=function(d){d=d||{};var p={positionIterations:6,velocityIterations:4,constraintIterations:2,enableSleeping:!1,events:[],plugin:{},gravity:{x:0,y:1,scale:.001},timing:{timestamp:0,timeScale:1,lastDelta:0,lastElapsed:0,lastUpdatesPerFrame:0}},_=c.extend(p,d);return _.world=d.world||h.create({label:"World"}),_.pairs=d.pairs||o.create(),_.detector=d.detector||a.create(),_.detector.pairs=_.pairs,_.grid={buckets:[]},_.world.gravity=_.gravity,_.broadphase=_.grid,_.metrics={},_},i.update=function(d,p){var _=c.now(),g=d.world,m=d.detector,v=d.pairs,x=d.timing,b=x.timestamp,S;p>i._deltaMax&&c.warnOnce("Matter.Engine.update: delta argument is recommended to be less than or equal to",i._deltaMax.toFixed(3),"ms."),p=typeof p<"u"?p:c._baseDelta,p*=x.timeScale,x.timestamp+=p,x.lastDelta=p;var M={timestamp:x.timestamp,delta:p};l.trigger(d,"beforeUpdate",M);var y=h.allBodies(g),w=h.allConstraints(g);for(g.isModified&&(a.setBodies(m,y),h.setModified(g,!1,!1,!0)),d.enableSleeping&&s.update(y,p),i._bodiesApplyGravity(y,d.gravity),p>0&&i._bodiesUpdate(y,p),l.trigger(d,"beforeSolve",M),u.preSolveAll(y),S=0;S<d.constraintIterations;S++)u.solveAll(w,p);u.postSolveAll(y);var A=a.collisions(m);o.update(v,A,b),d.enableSleeping&&s.afterCollisions(v.list),v.collisionStart.length>0&&l.trigger(d,"collisionStart",{pairs:v.collisionStart,timestamp:x.timestamp,delta:p});var T=c.clamp(20/d.positionIterations,0,1);for(r.preSolvePosition(v.list),S=0;S<d.positionIterations;S++)r.solvePosition(v.list,p,T);for(r.postSolvePosition(y),u.preSolveAll(y),S=0;S<d.constraintIterations;S++)u.solveAll(w,p);for(u.postSolveAll(y),r.preSolveVelocity(v.list),S=0;S<d.velocityIterations;S++)r.solveVelocity(v.list,p);return i._bodiesUpdateVelocities(y),v.collisionActive.length>0&&l.trigger(d,"collisionActive",{pairs:v.collisionActive,timestamp:x.timestamp,delta:p}),v.collisionEnd.length>0&&l.trigger(d,"collisionEnd",{pairs:v.collisionEnd,timestamp:x.timestamp,delta:p}),i._bodiesClearForces(y),l.trigger(d,"afterUpdate",M),d.timing.lastElapsed=c.now()-_,d},i.merge=function(d,p){if(c.extend(d,p),p.world){d.world=p.world,i.clear(d);for(var _=h.allBodies(d.world),g=0;g<_.length;g++){var m=_[g];s.set(m,!1),m.id=c.nextId()}}},i.clear=function(d){o.clear(d.pairs),a.clear(d.detector)},i._bodiesClearForces=function(d){for(var p=d.length,_=0;_<p;_++){var g=d[_];g.force.x=0,g.force.y=0,g.torque=0}},i._bodiesApplyGravity=function(d,p){var _=typeof p.scale<"u"?p.scale:.001,g=d.length;if(!(p.x===0&&p.y===0||_===0))for(var m=0;m<g;m++){var v=d[m];v.isStatic||v.isSleeping||(v.force.y+=v.mass*p.y*_,v.force.x+=v.mass*p.x*_)}},i._bodiesUpdate=function(d,p){for(var _=d.length,g=0;g<_;g++){var m=d[g];m.isStatic||m.isSleeping||f.update(m,p)}},i._bodiesUpdateVelocities=function(d){for(var p=d.length,_=0;_<p;_++)f.updateVelocities(d[_])}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(3),r=n(0),a=n(1);(function(){i._restingThresh=2,i._restingThreshTangent=Math.sqrt(6),i._positionDampen=.9,i._positionWarming=.8,i._frictionNormalMultiplier=5,i._frictionMaxStatic=Number.MAX_VALUE,i.preSolvePosition=function(o){var l,h,u,c=o.length;for(l=0;l<c;l++)h=o[l],h.isActive&&(u=h.contactCount,h.collision.parentA.totalContacts+=u,h.collision.parentB.totalContacts+=u)},i.solvePosition=function(o,l,h){var u,c,f,d,p,_,g,m,v=i._positionDampen*(h||1),x=r.clamp(l/r._baseDelta,0,1),b=o.length;for(u=0;u<b;u++)c=o[u],!(!c.isActive||c.isSensor)&&(f=c.collision,d=f.parentA,p=f.parentB,_=f.normal,c.separation=f.depth+_.x*(p.positionImpulse.x-d.positionImpulse.x)+_.y*(p.positionImpulse.y-d.positionImpulse.y));for(u=0;u<b;u++)c=o[u],!(!c.isActive||c.isSensor)&&(f=c.collision,d=f.parentA,p=f.parentB,_=f.normal,m=c.separation-c.slop*x,(d.isStatic||p.isStatic)&&(m*=2),d.isStatic||d.isSleeping||(g=v/d.totalContacts,d.positionImpulse.x+=_.x*m*g,d.positionImpulse.y+=_.y*m*g),p.isStatic||p.isSleeping||(g=v/p.totalContacts,p.positionImpulse.x-=_.x*m*g,p.positionImpulse.y-=_.y*m*g))},i.postSolvePosition=function(o){for(var l=i._positionWarming,h=o.length,u=s.translate,c=a.update,f=0;f<h;f++){var d=o[f],p=d.positionImpulse,_=p.x,g=p.y,m=d.velocity;if(d.totalContacts=0,_!==0||g!==0){for(var v=0;v<d.parts.length;v++){var x=d.parts[v];u(x.vertices,p),c(x.bounds,x.vertices,m),x.position.x+=_,x.position.y+=g}d.positionPrev.x+=_,d.positionPrev.y+=g,_*m.x+g*m.y<0?(p.x=0,p.y=0):(p.x*=l,p.y*=l)}}},i.preSolveVelocity=function(o){var l=o.length,h,u;for(h=0;h<l;h++){var c=o[h];if(!(!c.isActive||c.isSensor)){var f=c.contacts,d=c.contactCount,p=c.collision,_=p.parentA,g=p.parentB,m=p.normal,v=p.tangent;for(u=0;u<d;u++){var x=f[u],b=x.vertex,S=x.normalImpulse,M=x.tangentImpulse;if(S!==0||M!==0){var y=m.x*S+v.x*M,w=m.y*S+v.y*M;_.isStatic||_.isSleeping||(_.positionPrev.x+=y*_.inverseMass,_.positionPrev.y+=w*_.inverseMass,_.anglePrev+=_.inverseInertia*((b.x-_.position.x)*w-(b.y-_.position.y)*y)),g.isStatic||g.isSleeping||(g.positionPrev.x-=y*g.inverseMass,g.positionPrev.y-=w*g.inverseMass,g.anglePrev-=g.inverseInertia*((b.x-g.position.x)*w-(b.y-g.position.y)*y))}}}}},i.solveVelocity=function(o,l){var h=l/r._baseDelta,u=h*h,c=u*h,f=-i._restingThresh*h,d=i._restingThreshTangent,p=i._frictionNormalMultiplier*h,_=i._frictionMaxStatic,g=o.length,m,v,x,b;for(x=0;x<g;x++){var S=o[x];if(!(!S.isActive||S.isSensor)){var M=S.collision,y=M.parentA,w=M.parentB,A=M.normal.x,T=M.normal.y,E=M.tangent.x,I=M.tangent.y,P=S.inverseMass,N=S.friction*S.frictionStatic*p,k=S.contacts,F=S.contactCount,D=1/F,$=y.position.x-y.positionPrev.x,H=y.position.y-y.positionPrev.y,Z=y.angle-y.anglePrev,se=w.position.x-w.positionPrev.x,_e=w.position.y-w.positionPrev.y,De=w.angle-w.anglePrev;for(b=0;b<F;b++){var V=k[b],ae=V.vertex,me=ae.x-y.position.x,Ue=ae.y-y.position.y,ce=ae.x-w.position.x,Ce=ae.y-w.position.y,ot=$-Ue*Z,ze=H+me*Z,it=se-Ce*De,yt=_e+ce*De,ee=ot-it,he=ze-yt,re=A*ee+T*he,be=E*ee+I*he,de=S.separation+re,Ye=Math.min(de,1);Ye=de<0?0:Ye;var Ne=Ye*N;be<-Ne||be>Ne?(v=be>0?be:-be,m=S.friction*(be>0?1:-1)*c,m<-v?m=-v:m>v&&(m=v)):(m=be,v=_);var st=me*T-Ue*A,ut=ce*T-Ce*A,bt=D/(P+y.inverseInertia*st*st+w.inverseInertia*ut*ut),O=(1+S.restitution)*re*bt;if(m*=bt,re<f)V.normalImpulse=0;else{var $t=V.normalImpulse;V.normalImpulse+=O,V.normalImpulse>0&&(V.normalImpulse=0),O=V.normalImpulse-$t}if(be<-d||be>d)V.tangentImpulse=0;else{var lt=V.tangentImpulse;V.tangentImpulse+=m,V.tangentImpulse<-v&&(V.tangentImpulse=-v),V.tangentImpulse>v&&(V.tangentImpulse=v),m=V.tangentImpulse-lt}var Tt=A*O+E*m,oe=T*O+I*m;y.isStatic||y.isSleeping||(y.positionPrev.x+=Tt*y.inverseMass,y.positionPrev.y+=oe*y.inverseMass,y.anglePrev+=(me*oe-Ue*Tt)*y.inverseInertia),w.isStatic||w.isSleeping||(w.positionPrev.x-=Tt*w.inverseMass,w.positionPrev.y-=oe*w.inverseMass,w.anglePrev-=(ce*oe-Ce*Tt)*w.inverseInertia)}}}}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(9),r=n(0);(function(){i.create=function(a){return r.extend({table:{},list:[],collisionStart:[],collisionActive:[],collisionEnd:[]},a)},i.update=function(a,o,l){var h=s.update,u=s.create,c=s.setActive,f=a.table,d=a.list,p=d.length,_=p,g=a.collisionStart,m=a.collisionEnd,v=a.collisionActive,x=o.length,b=0,S=0,M=0,y,w,A;for(A=0;A<x;A++)y=o[A],w=y.pair,w?(w.isActive&&(v[M++]=w),h(w,y,l)):(w=u(y,l),f[w.id]=w,g[b++]=w,d[_++]=w);for(_=0,p=d.length,A=0;A<p;A++)w=d[A],w.timeUpdated>=l?d[_++]=w:(c(w,!1,l),w.collision.bodyA.sleepCounter>0&&w.collision.bodyB.sleepCounter>0?d[_++]=w:(m[S++]=w,delete f[w.id]));d.length!==_&&(d.length=_),g.length!==b&&(g.length=b),m.length!==S&&(m.length=S),v.length!==M&&(v.length=M)},i.clear=function(a){return a.table={},a.list.length=0,a.collisionStart.length=0,a.collisionActive.length=0,a.collisionEnd.length=0,a}})()}),(function(t,e,n){var i=t.exports=n(21);i.Axes=n(11),i.Bodies=n(12),i.Body=n(4),i.Bounds=n(1),i.Collision=n(8),i.Common=n(0),i.Composite=n(6),i.Composites=n(22),i.Constraint=n(10),i.Contact=n(16),i.Detector=n(13),i.Engine=n(17),i.Events=n(5),i.Grid=n(23),i.Mouse=n(14),i.MouseConstraint=n(24),i.Pair=n(9),i.Pairs=n(19),i.Plugin=n(15),i.Query=n(25),i.Render=n(26),i.Resolver=n(18),i.Runner=n(27),i.SAT=n(28),i.Sleeping=n(7),i.Svg=n(29),i.Vector=n(2),i.Vertices=n(3),i.World=n(30),i.Engine.run=i.Runner.run,i.Common.deprecated(i.Engine,"run","Engine.run \u27A4 use Matter.Runner.run(engine) instead")}),(function(t,e,n){var i={};t.exports=i;var s=n(15),r=n(0);(function(){i.name="matter-js",i.version="0.20.0",i.uses=[],i.used=[],i.use=function(){s.use(i,Array.prototype.slice.call(arguments))},i.before=function(a,o){return a=a.replace(/^Matter./,""),r.chainPathBefore(i,a,o)},i.after=function(a,o){return a=a.replace(/^Matter./,""),r.chainPathAfter(i,a,o)}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(6),r=n(10),a=n(0),o=n(4),l=n(12),h=a.deprecated;(function(){i.stack=function(u,c,f,d,p,_,g){for(var m=s.create({label:"Stack"}),v=u,x=c,b,S=0,M=0;M<d;M++){for(var y=0,w=0;w<f;w++){var A=g(v,x,w,M,b,S);if(A){var T=A.bounds.max.y-A.bounds.min.y,E=A.bounds.max.x-A.bounds.min.x;T>y&&(y=T),o.translate(A,{x:E*.5,y:T*.5}),v=A.bounds.max.x+p,s.addBody(m,A),b=A,S+=1}else v+=p}x+=y+_,v=u}return m},i.chain=function(u,c,f,d,p,_){for(var g=u.bodies,m=1;m<g.length;m++){var v=g[m-1],x=g[m],b=v.bounds.max.y-v.bounds.min.y,S=v.bounds.max.x-v.bounds.min.x,M=x.bounds.max.y-x.bounds.min.y,y=x.bounds.max.x-x.bounds.min.x,w={bodyA:v,pointA:{x:S*c,y:b*f},bodyB:x,pointB:{x:y*d,y:M*p}},A=a.extend(w,_);s.addConstraint(u,r.create(A))}return u.label+=" Chain",u},i.mesh=function(u,c,f,d,p){var _=u.bodies,g,m,v,x,b;for(g=0;g<f;g++){for(m=1;m<c;m++)v=_[m-1+g*c],x=_[m+g*c],s.addConstraint(u,r.create(a.extend({bodyA:v,bodyB:x},p)));if(g>0)for(m=0;m<c;m++)v=_[m+(g-1)*c],x=_[m+g*c],s.addConstraint(u,r.create(a.extend({bodyA:v,bodyB:x},p))),d&&m>0&&(b=_[m-1+(g-1)*c],s.addConstraint(u,r.create(a.extend({bodyA:b,bodyB:x},p)))),d&&m<c-1&&(b=_[m+1+(g-1)*c],s.addConstraint(u,r.create(a.extend({bodyA:b,bodyB:x},p))))}return u.label+=" Mesh",u},i.pyramid=function(u,c,f,d,p,_,g){return i.stack(u,c,f,d,p,_,function(m,v,x,b,S,M){var y=Math.min(d,Math.ceil(f/2)),w=S?S.bounds.max.x-S.bounds.min.x:0;if(!(b>y)){b=y-b;var A=b,T=f-1-b;if(!(x<A||x>T)){M===1&&o.translate(S,{x:(x+(f%2===1?1:-1))*w,y:0});var E=S?x*w:0;return g(u+E+x*p,v,x,b,S,M)}}})},i.newtonsCradle=function(u,c,f,d,p){for(var _=s.create({label:"Newtons Cradle"}),g=0;g<f;g++){var m=1.9,v=l.circle(u+g*(d*m),c+p,d,{inertia:1/0,restitution:1,friction:0,frictionAir:1e-4,slop:1}),x=r.create({pointA:{x:u+g*(d*m),y:c},bodyB:v});s.addBody(_,v),s.addConstraint(_,x)}return _},h(i,"newtonsCradle","Composites.newtonsCradle \u27A4 moved to newtonsCradle example"),i.car=function(u,c,f,d,p){var _=o.nextGroup(!0),g=20,m=-f*.5+g,v=f*.5-g,x=0,b=s.create({label:"Car"}),S=l.rectangle(u,c,f,d,{collisionFilter:{group:_},chamfer:{radius:d*.5},density:2e-4}),M=l.circle(u+m,c+x,p,{collisionFilter:{group:_},friction:.8}),y=l.circle(u+v,c+x,p,{collisionFilter:{group:_},friction:.8}),w=r.create({bodyB:S,pointB:{x:m,y:x},bodyA:M,stiffness:1,length:0}),A=r.create({bodyB:S,pointB:{x:v,y:x},bodyA:y,stiffness:1,length:0});return s.addBody(b,S),s.addBody(b,M),s.addBody(b,y),s.addConstraint(b,w),s.addConstraint(b,A),b},h(i,"car","Composites.car \u27A4 moved to car example"),i.softBody=function(u,c,f,d,p,_,g,m,v,x){v=a.extend({inertia:1/0},v),x=a.extend({stiffness:.2,render:{type:"line",anchors:!1}},x);var b=i.stack(u,c,f,d,p,_,function(S,M){return l.circle(S,M,m,v)});return i.mesh(b,f,d,g,x),b.label="Soft Body",b},h(i,"softBody","Composites.softBody \u27A4 moved to softBody and cloth examples")})()}),(function(t,e,n){var i={};t.exports=i;var s=n(9),r=n(0),a=r.deprecated;(function(){i.create=function(o){var l={buckets:{},pairs:{},pairsList:[],bucketWidth:48,bucketHeight:48};return r.extend(l,o)},i.update=function(o,l,h,u){var c,f,d,p=h.world,_=o.buckets,g,m,v=!1;for(c=0;c<l.length;c++){var x=l[c];if(!(x.isSleeping&&!u)&&!(p.bounds&&(x.bounds.max.x<p.bounds.min.x||x.bounds.min.x>p.bounds.max.x||x.bounds.max.y<p.bounds.min.y||x.bounds.min.y>p.bounds.max.y))){var b=i._getRegion(o,x);if(!x.region||b.id!==x.region.id||u){(!x.region||u)&&(x.region=b);var S=i._regionUnion(b,x.region);for(f=S.startCol;f<=S.endCol;f++)for(d=S.startRow;d<=S.endRow;d++){m=i._getBucketId(f,d),g=_[m];var M=f>=b.startCol&&f<=b.endCol&&d>=b.startRow&&d<=b.endRow,y=f>=x.region.startCol&&f<=x.region.endCol&&d>=x.region.startRow&&d<=x.region.endRow;!M&&y&&y&&g&&i._bucketRemoveBody(o,g,x),(x.region===b||M&&!y||u)&&(g||(g=i._createBucket(_,m)),i._bucketAddBody(o,g,x))}x.region=b,v=!0}}}v&&(o.pairsList=i._createActivePairsList(o))},a(i,"update","Grid.update \u27A4 replaced by Matter.Detector"),i.clear=function(o){o.buckets={},o.pairs={},o.pairsList=[]},a(i,"clear","Grid.clear \u27A4 replaced by Matter.Detector"),i._regionUnion=function(o,l){var h=Math.min(o.startCol,l.startCol),u=Math.max(o.endCol,l.endCol),c=Math.min(o.startRow,l.startRow),f=Math.max(o.endRow,l.endRow);return i._createRegion(h,u,c,f)},i._getRegion=function(o,l){var h=l.bounds,u=Math.floor(h.min.x/o.bucketWidth),c=Math.floor(h.max.x/o.bucketWidth),f=Math.floor(h.min.y/o.bucketHeight),d=Math.floor(h.max.y/o.bucketHeight);return i._createRegion(u,c,f,d)},i._createRegion=function(o,l,h,u){return{id:o+","+l+","+h+","+u,startCol:o,endCol:l,startRow:h,endRow:u}},i._getBucketId=function(o,l){return"C"+o+"R"+l},i._createBucket=function(o,l){var h=o[l]=[];return h},i._bucketAddBody=function(o,l,h){var u=o.pairs,c=s.id,f=l.length,d;for(d=0;d<f;d++){var p=l[d];if(!(h.id===p.id||h.isStatic&&p.isStatic)){var _=c(h,p),g=u[_];g?g[2]+=1:u[_]=[h,p,1]}}l.push(h)},i._bucketRemoveBody=function(o,l,h){var u=o.pairs,c=s.id,f;l.splice(r.indexOf(l,h),1);var d=l.length;for(f=0;f<d;f++){var p=u[c(h,l[f])];p&&(p[2]-=1)}},i._createActivePairsList=function(o){var l,h=o.pairs,u=r.keys(h),c=u.length,f=[],d;for(d=0;d<c;d++)l=h[u[d]],l[2]>0?f.push(l):delete h[u[d]];return f}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(3),r=n(7),a=n(14),o=n(5),l=n(13),h=n(10),u=n(6),c=n(0),f=n(1);(function(){i.create=function(d,p){var _=(d?d.mouse:null)||(p?p.mouse:null);_||(d&&d.render&&d.render.canvas?_=a.create(d.render.canvas):p&&p.element?_=a.create(p.element):(_=a.create(),c.warn("MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected")));var g=h.create({label:"Mouse Constraint",pointA:_.position,pointB:{x:0,y:0},length:.01,stiffness:.1,angularStiffness:1,render:{strokeStyle:"#90EE90",lineWidth:3}}),m={type:"mouseConstraint",mouse:_,element:null,body:null,constraint:g,collisionFilter:{category:1,mask:4294967295,group:0}},v=c.extend(m,p);return o.on(d,"beforeUpdate",function(){var x=u.allBodies(d.world);i.update(v,x),i._triggerEvents(v)}),v},i.update=function(d,p){var _=d.mouse,g=d.constraint,m=d.body;if(_.button===0){if(g.bodyB)r.set(g.bodyB,!1),g.pointA=_.position;else for(var v=0;v<p.length;v++)if(m=p[v],f.contains(m.bounds,_.position)&&l.canCollide(m.collisionFilter,d.collisionFilter))for(var x=m.parts.length>1?1:0;x<m.parts.length;x++){var b=m.parts[x];if(s.contains(b.vertices,_.position)){g.pointA=_.position,g.bodyB=d.body=m,g.pointB={x:_.position.x-m.position.x,y:_.position.y-m.position.y},g.angleB=m.angle,r.set(m,!1),o.trigger(d,"startdrag",{mouse:_,body:m});break}}}else g.bodyB=d.body=null,g.pointB=null,m&&o.trigger(d,"enddrag",{mouse:_,body:m})},i._triggerEvents=function(d){var p=d.mouse,_=p.sourceEvents;_.mousemove&&o.trigger(d,"mousemove",{mouse:p}),_.mousedown&&o.trigger(d,"mousedown",{mouse:p}),_.mouseup&&o.trigger(d,"mouseup",{mouse:p}),a.clearSourceEvents(p)}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(2),r=n(8),a=n(1),o=n(12),l=n(3);(function(){i.collides=function(h,u){for(var c=[],f=u.length,d=h.bounds,p=r.collides,_=a.overlaps,g=0;g<f;g++){var m=u[g],v=m.parts.length,x=v===1?0:1;if(_(m.bounds,d))for(var b=x;b<v;b++){var S=m.parts[b];if(_(S.bounds,d)){var M=p(S,h);if(M){c.push(M);break}}}}return c},i.ray=function(h,u,c,f){f=f||1e-100;for(var d=s.angle(u,c),p=s.magnitude(s.sub(u,c)),_=(c.x+u.x)*.5,g=(c.y+u.y)*.5,m=o.rectangle(_,g,p,f,{angle:d}),v=i.collides(m,h),x=0;x<v.length;x+=1){var b=v[x];b.body=b.bodyB=b.bodyA}return v},i.region=function(h,u,c){for(var f=[],d=0;d<h.length;d++){var p=h[d],_=a.overlaps(p.bounds,u);(_&&!c||!_&&c)&&f.push(p)}return f},i.point=function(h,u){for(var c=[],f=0;f<h.length;f++){var d=h[f];if(a.contains(d.bounds,u))for(var p=d.parts.length===1?0:1;p<d.parts.length;p++){var _=d.parts[p];if(a.contains(_.bounds,u)&&l.contains(_.vertices,u)){c.push(d);break}}}return c}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(4),r=n(0),a=n(6),o=n(1),l=n(5),h=n(2),u=n(14);(function(){var c,f;typeof window<"u"&&(c=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.msRequestAnimationFrame||function(x){window.setTimeout(function(){x(r.now())},1e3/60)},f=window.cancelAnimationFrame||window.mozCancelAnimationFrame||window.webkitCancelAnimationFrame||window.msCancelAnimationFrame),i._goodFps=30,i._goodDelta=1e3/60,i.create=function(x){var b={engine:null,element:null,canvas:null,mouse:null,frameRequestId:null,timing:{historySize:60,delta:0,deltaHistory:[],lastTime:0,lastTimestamp:0,lastElapsed:0,timestampElapsed:0,timestampElapsedHistory:[],engineDeltaHistory:[],engineElapsedHistory:[],engineUpdatesHistory:[],elapsedHistory:[]},options:{width:800,height:600,pixelRatio:1,background:"#14151f",wireframeBackground:"#14151f",wireframeStrokeStyle:"#bbb",hasBounds:!!x.bounds,enabled:!0,wireframes:!0,showSleeping:!0,showDebug:!1,showStats:!1,showPerformance:!1,showBounds:!1,showVelocity:!1,showCollisions:!1,showSeparations:!1,showAxes:!1,showPositions:!1,showAngleIndicator:!1,showIds:!1,showVertexNumbers:!1,showConvexHulls:!1,showInternalEdges:!1,showMousePosition:!1}},S=r.extend(b,x);return S.canvas&&(S.canvas.width=S.options.width||S.canvas.width,S.canvas.height=S.options.height||S.canvas.height),S.mouse=x.mouse,S.engine=x.engine,S.canvas=S.canvas||_(S.options.width,S.options.height),S.context=S.canvas.getContext("2d"),S.textures={},S.bounds=S.bounds||{min:{x:0,y:0},max:{x:S.canvas.width,y:S.canvas.height}},S.controller=i,S.options.showBroadphase=!1,S.options.pixelRatio!==1&&i.setPixelRatio(S,S.options.pixelRatio),r.isElement(S.element)&&S.element.appendChild(S.canvas),S},i.run=function(x){(function b(S){x.frameRequestId=c(b),d(x,S),i.world(x,S),x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0),(x.options.showStats||x.options.showDebug)&&i.stats(x,x.context,S),(x.options.showPerformance||x.options.showDebug)&&i.performance(x,x.context,S),x.context.setTransform(1,0,0,1,0,0)})()},i.stop=function(x){f(x.frameRequestId)},i.setPixelRatio=function(x,b){var S=x.options,M=x.canvas;b==="auto"&&(b=g(M)),S.pixelRatio=b,M.setAttribute("data-pixel-ratio",b),M.width=S.width*b,M.height=S.height*b,M.style.width=S.width+"px",M.style.height=S.height+"px"},i.setSize=function(x,b,S){x.options.width=b,x.options.height=S,x.bounds.max.x=x.bounds.min.x+b,x.bounds.max.y=x.bounds.min.y+S,x.options.pixelRatio!==1?i.setPixelRatio(x,x.options.pixelRatio):(x.canvas.width=b,x.canvas.height=S)},i.lookAt=function(x,b,S,M){M=typeof M<"u"?M:!0,b=r.isArray(b)?b:[b],S=S||{x:0,y:0};for(var y={min:{x:1/0,y:1/0},max:{x:-1/0,y:-1/0}},w=0;w<b.length;w+=1){var A=b[w],T=A.bounds?A.bounds.min:A.min||A.position||A,E=A.bounds?A.bounds.max:A.max||A.position||A;T&&E&&(T.x<y.min.x&&(y.min.x=T.x),E.x>y.max.x&&(y.max.x=E.x),T.y<y.min.y&&(y.min.y=T.y),E.y>y.max.y&&(y.max.y=E.y))}var I=y.max.x-y.min.x+2*S.x,P=y.max.y-y.min.y+2*S.y,N=x.canvas.height,k=x.canvas.width,F=k/N,D=I/P,$=1,H=1;D>F?H=D/F:$=F/D,x.options.hasBounds=!0,x.bounds.min.x=y.min.x,x.bounds.max.x=y.min.x+I*$,x.bounds.min.y=y.min.y,x.bounds.max.y=y.min.y+P*H,M&&(x.bounds.min.x+=I*.5-I*$*.5,x.bounds.max.x+=I*.5-I*$*.5,x.bounds.min.y+=P*.5-P*H*.5,x.bounds.max.y+=P*.5-P*H*.5),x.bounds.min.x-=S.x,x.bounds.max.x-=S.x,x.bounds.min.y-=S.y,x.bounds.max.y-=S.y,x.mouse&&(u.setScale(x.mouse,{x:(x.bounds.max.x-x.bounds.min.x)/x.canvas.width,y:(x.bounds.max.y-x.bounds.min.y)/x.canvas.height}),u.setOffset(x.mouse,x.bounds.min))},i.startViewTransform=function(x){var b=x.bounds.max.x-x.bounds.min.x,S=x.bounds.max.y-x.bounds.min.y,M=b/x.options.width,y=S/x.options.height;x.context.setTransform(x.options.pixelRatio/M,0,0,x.options.pixelRatio/y,0,0),x.context.translate(-x.bounds.min.x,-x.bounds.min.y)},i.endViewTransform=function(x){x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0)},i.world=function(x,b){var S=r.now(),M=x.engine,y=M.world,w=x.canvas,A=x.context,T=x.options,E=x.timing,I=a.allBodies(y),P=a.allConstraints(y),N=T.wireframes?T.wireframeBackground:T.background,k=[],F=[],D,$={timestamp:M.timing.timestamp};if(l.trigger(x,"beforeRender",$),x.currentBackground!==N&&v(x,N),A.globalCompositeOperation="source-in",A.fillStyle="transparent",A.fillRect(0,0,w.width,w.height),A.globalCompositeOperation="source-over",T.hasBounds){for(D=0;D<I.length;D++){var H=I[D];o.overlaps(H.bounds,x.bounds)&&k.push(H)}for(D=0;D<P.length;D++){var Z=P[D],se=Z.bodyA,_e=Z.bodyB,De=Z.pointA,V=Z.pointB;se&&(De=h.add(se.position,Z.pointA)),_e&&(V=h.add(_e.position,Z.pointB)),!(!De||!V)&&(o.contains(x.bounds,De)||o.contains(x.bounds,V))&&F.push(Z)}i.startViewTransform(x),x.mouse&&(u.setScale(x.mouse,{x:(x.bounds.max.x-x.bounds.min.x)/x.options.width,y:(x.bounds.max.y-x.bounds.min.y)/x.options.height}),u.setOffset(x.mouse,x.bounds.min))}else F=P,k=I,x.options.pixelRatio!==1&&x.context.setTransform(x.options.pixelRatio,0,0,x.options.pixelRatio,0,0);!T.wireframes||M.enableSleeping&&T.showSleeping?i.bodies(x,k,A):(T.showConvexHulls&&i.bodyConvexHulls(x,k,A),i.bodyWireframes(x,k,A)),T.showBounds&&i.bodyBounds(x,k,A),(T.showAxes||T.showAngleIndicator)&&i.bodyAxes(x,k,A),T.showPositions&&i.bodyPositions(x,k,A),T.showVelocity&&i.bodyVelocity(x,k,A),T.showIds&&i.bodyIds(x,k,A),T.showSeparations&&i.separations(x,M.pairs.list,A),T.showCollisions&&i.collisions(x,M.pairs.list,A),T.showVertexNumbers&&i.vertexNumbers(x,k,A),T.showMousePosition&&i.mousePosition(x,x.mouse,A),i.constraints(F,A),T.hasBounds&&i.endViewTransform(x),l.trigger(x,"afterRender",$),E.lastElapsed=r.now()-S},i.stats=function(x,b,S){for(var M=x.engine,y=M.world,w=a.allBodies(y),A=0,T=55,E=44,I=0,P=0,N=0;N<w.length;N+=1)A+=w[N].parts.length;var k={Part:A,Body:w.length,Cons:a.allConstraints(y).length,Comp:a.allComposites(y).length,Pair:M.pairs.list.length};b.fillStyle="#0e0f19",b.fillRect(I,P,T*5.5,E),b.font="12px Arial",b.textBaseline="top",b.textAlign="right";for(var F in k){var D=k[F];b.fillStyle="#aaa",b.fillText(F,I+T,P+8),b.fillStyle="#eee",b.fillText(D,I+T,P+26),I+=T}},i.performance=function(x,b){var S=x.engine,M=x.timing,y=M.deltaHistory,w=M.elapsedHistory,A=M.timestampElapsedHistory,T=M.engineDeltaHistory,E=M.engineUpdatesHistory,I=M.engineElapsedHistory,P=S.timing.lastUpdatesPerFrame,N=S.timing.lastDelta,k=p(y),F=p(w),D=p(T),$=p(E),H=p(I),Z=p(A),se=Z/k||0,_e=Math.round(k/N),De=1e3/k||0,V=4,ae=12,me=60,Ue=34,ce=10,Ce=69;b.fillStyle="#0e0f19",b.fillRect(0,50,ae*5+me*6+22,Ue),i.status(b,ce,Ce,me,V,y.length,Math.round(De)+" fps",De/i._goodFps,function(ot){return y[ot]/k-1}),i.status(b,ce+ae+me,Ce,me,V,T.length,N.toFixed(2)+" dt",i._goodDelta/N,function(ot){return T[ot]/D-1}),i.status(b,ce+(ae+me)*2,Ce,me,V,E.length,P+" upf",Math.pow(r.clamp($/_e||1,0,1),4),function(ot){return E[ot]/$-1}),i.status(b,ce+(ae+me)*3,Ce,me,V,I.length,H.toFixed(2)+" ut",1-P*H/i._goodFps,function(ot){return I[ot]/H-1}),i.status(b,ce+(ae+me)*4,Ce,me,V,w.length,F.toFixed(2)+" rt",1-F/i._goodFps,function(ot){return w[ot]/F-1}),i.status(b,ce+(ae+me)*5,Ce,me,V,A.length,se.toFixed(2)+" x",se*se*se,function(ot){return(A[ot]/y[ot]/se||0)-1})},i.status=function(x,b,S,M,y,w,A,T,E){x.strokeStyle="#888",x.fillStyle="#444",x.lineWidth=1,x.fillRect(b,S+7,M,1),x.beginPath(),x.moveTo(b,S+7-y*r.clamp(.4*E(0),-2,2));for(var I=0;I<M;I+=1)x.lineTo(b+I,S+7-(I<w?y*r.clamp(.4*E(I),-2,2):0));x.stroke(),x.fillStyle="hsl("+r.clamp(25+95*T,0,120)+",100%,60%)",x.fillRect(b,S-7,4,4),x.font="12px Arial",x.textBaseline="middle",x.textAlign="right",x.fillStyle="#eee",x.fillText(A,b+M,S-5)},i.constraints=function(x,b){for(var S=b,M=0;M<x.length;M++){var y=x[M];if(!(!y.render.visible||!y.pointA||!y.pointB)){var w=y.bodyA,A=y.bodyB,T,E;if(w?T=h.add(w.position,y.pointA):T=y.pointA,y.render.type==="pin")S.beginPath(),S.arc(T.x,T.y,3,0,2*Math.PI),S.closePath();else{if(A?E=h.add(A.position,y.pointB):E=y.pointB,S.beginPath(),S.moveTo(T.x,T.y),y.render.type==="spring")for(var I=h.sub(E,T),P=h.perp(h.normalise(I)),N=Math.ceil(r.clamp(y.length/5,12,20)),k,F=1;F<N;F+=1)k=F%2===0?1:-1,S.lineTo(T.x+I.x*(F/N)+P.x*k*4,T.y+I.y*(F/N)+P.y*k*4);S.lineTo(E.x,E.y)}y.render.lineWidth&&(S.lineWidth=y.render.lineWidth,S.strokeStyle=y.render.strokeStyle,S.stroke()),y.render.anchors&&(S.fillStyle=y.render.strokeStyle,S.beginPath(),S.arc(T.x,T.y,3,0,2*Math.PI),S.arc(E.x,E.y,3,0,2*Math.PI),S.closePath(),S.fill())}}},i.bodies=function(x,b,S){var M=S,y=x.engine,w=x.options,A=w.showInternalEdges||!w.wireframes,T,E,I,P;for(I=0;I<b.length;I++)if(T=b[I],!!T.render.visible){for(P=T.parts.length>1?1:0;P<T.parts.length;P++)if(E=T.parts[P],!!E.render.visible){if(w.showSleeping&&T.isSleeping?M.globalAlpha=.5*E.render.opacity:E.render.opacity!==1&&(M.globalAlpha=E.render.opacity),E.render.sprite&&E.render.sprite.texture&&!w.wireframes){var N=E.render.sprite,k=m(x,N.texture);M.translate(E.position.x,E.position.y),M.rotate(E.angle),M.drawImage(k,k.width*-N.xOffset*N.xScale,k.height*-N.yOffset*N.yScale,k.width*N.xScale,k.height*N.yScale),M.rotate(-E.angle),M.translate(-E.position.x,-E.position.y)}else{if(E.circleRadius)M.beginPath(),M.arc(E.position.x,E.position.y,E.circleRadius,0,2*Math.PI);else{M.beginPath(),M.moveTo(E.vertices[0].x,E.vertices[0].y);for(var F=1;F<E.vertices.length;F++)!E.vertices[F-1].isInternal||A?M.lineTo(E.vertices[F].x,E.vertices[F].y):M.moveTo(E.vertices[F].x,E.vertices[F].y),E.vertices[F].isInternal&&!A&&M.moveTo(E.vertices[(F+1)%E.vertices.length].x,E.vertices[(F+1)%E.vertices.length].y);M.lineTo(E.vertices[0].x,E.vertices[0].y),M.closePath()}w.wireframes?(M.lineWidth=1,M.strokeStyle=x.options.wireframeStrokeStyle,M.stroke()):(M.fillStyle=E.render.fillStyle,E.render.lineWidth&&(M.lineWidth=E.render.lineWidth,M.strokeStyle=E.render.strokeStyle,M.stroke()),M.fill())}M.globalAlpha=1}}},i.bodyWireframes=function(x,b,S){var M=S,y=x.options.showInternalEdges,w,A,T,E,I;for(M.beginPath(),T=0;T<b.length;T++)if(w=b[T],!!w.render.visible)for(I=w.parts.length>1?1:0;I<w.parts.length;I++){for(A=w.parts[I],M.moveTo(A.vertices[0].x,A.vertices[0].y),E=1;E<A.vertices.length;E++)!A.vertices[E-1].isInternal||y?M.lineTo(A.vertices[E].x,A.vertices[E].y):M.moveTo(A.vertices[E].x,A.vertices[E].y),A.vertices[E].isInternal&&!y&&M.moveTo(A.vertices[(E+1)%A.vertices.length].x,A.vertices[(E+1)%A.vertices.length].y);M.lineTo(A.vertices[0].x,A.vertices[0].y)}M.lineWidth=1,M.strokeStyle=x.options.wireframeStrokeStyle,M.stroke()},i.bodyConvexHulls=function(x,b,S){var M=S,y,w,A,T,E;for(M.beginPath(),A=0;A<b.length;A++)if(y=b[A],!(!y.render.visible||y.parts.length===1)){for(M.moveTo(y.vertices[0].x,y.vertices[0].y),T=1;T<y.vertices.length;T++)M.lineTo(y.vertices[T].x,y.vertices[T].y);M.lineTo(y.vertices[0].x,y.vertices[0].y)}M.lineWidth=1,M.strokeStyle="rgba(255,255,255,0.2)",M.stroke()},i.vertexNumbers=function(x,b,S){var M=S,y,w,A;for(y=0;y<b.length;y++){var T=b[y].parts;for(A=T.length>1?1:0;A<T.length;A++){var E=T[A];for(w=0;w<E.vertices.length;w++)M.fillStyle="rgba(255,255,255,0.2)",M.fillText(y+"_"+w,E.position.x+(E.vertices[w].x-E.position.x)*.8,E.position.y+(E.vertices[w].y-E.position.y)*.8)}}},i.mousePosition=function(x,b,S){var M=S;M.fillStyle="rgba(255,255,255,0.8)",M.fillText(b.position.x+"  "+b.position.y,b.position.x+5,b.position.y-5)},i.bodyBounds=function(x,b,S){var M=S,y=x.engine,w=x.options;M.beginPath();for(var A=0;A<b.length;A++){var T=b[A];if(T.render.visible)for(var E=b[A].parts,I=E.length>1?1:0;I<E.length;I++){var P=E[I];M.rect(P.bounds.min.x,P.bounds.min.y,P.bounds.max.x-P.bounds.min.x,P.bounds.max.y-P.bounds.min.y)}}w.wireframes?M.strokeStyle="rgba(255,255,255,0.08)":M.strokeStyle="rgba(0,0,0,0.1)",M.lineWidth=1,M.stroke()},i.bodyAxes=function(x,b,S){var M=S,y=x.engine,w=x.options,A,T,E,I;for(M.beginPath(),T=0;T<b.length;T++){var P=b[T],N=P.parts;if(P.render.visible)if(w.showAxes)for(E=N.length>1?1:0;E<N.length;E++)for(A=N[E],I=0;I<A.axes.length;I++){var k=A.axes[I];M.moveTo(A.position.x,A.position.y),M.lineTo(A.position.x+k.x*20,A.position.y+k.y*20)}else for(E=N.length>1?1:0;E<N.length;E++)for(A=N[E],I=0;I<A.axes.length;I++)M.moveTo(A.position.x,A.position.y),M.lineTo((A.vertices[0].x+A.vertices[A.vertices.length-1].x)/2,(A.vertices[0].y+A.vertices[A.vertices.length-1].y)/2)}w.wireframes?(M.strokeStyle="indianred",M.lineWidth=1):(M.strokeStyle="rgba(255, 255, 255, 0.4)",M.globalCompositeOperation="overlay",M.lineWidth=2),M.stroke(),M.globalCompositeOperation="source-over"},i.bodyPositions=function(x,b,S){var M=S,y=x.engine,w=x.options,A,T,E,I;for(M.beginPath(),E=0;E<b.length;E++)if(A=b[E],!!A.render.visible)for(I=0;I<A.parts.length;I++)T=A.parts[I],M.arc(T.position.x,T.position.y,3,0,2*Math.PI,!1),M.closePath();for(w.wireframes?M.fillStyle="indianred":M.fillStyle="rgba(0,0,0,0.5)",M.fill(),M.beginPath(),E=0;E<b.length;E++)A=b[E],A.render.visible&&(M.arc(A.positionPrev.x,A.positionPrev.y,2,0,2*Math.PI,!1),M.closePath());M.fillStyle="rgba(255,165,0,0.8)",M.fill()},i.bodyVelocity=function(x,b,S){var M=S;M.beginPath();for(var y=0;y<b.length;y++){var w=b[y];if(w.render.visible){var A=s.getVelocity(w);M.moveTo(w.position.x,w.position.y),M.lineTo(w.position.x+A.x,w.position.y+A.y)}}M.lineWidth=3,M.strokeStyle="cornflowerblue",M.stroke()},i.bodyIds=function(x,b,S){var M=S,y,w;for(y=0;y<b.length;y++)if(b[y].render.visible){var A=b[y].parts;for(w=A.length>1?1:0;w<A.length;w++){var T=A[w];M.font="12px Arial",M.fillStyle="rgba(255,255,255,0.5)",M.fillText(T.id,T.position.x+10,T.position.y-10)}}},i.collisions=function(x,b,S){var M=S,y=x.options,w,A,T,E,I,P,N;for(M.beginPath(),P=0;P<b.length;P++)if(w=b[P],!!w.isActive)for(A=w.collision,N=0;N<w.contactCount;N++){var k=w.contacts[N],F=k.vertex;M.rect(F.x-1.5,F.y-1.5,3.5,3.5)}for(y.wireframes?M.fillStyle="rgba(255,255,255,0.7)":M.fillStyle="orange",M.fill(),M.beginPath(),P=0;P<b.length;P++)if(w=b[P],!!w.isActive&&(A=w.collision,w.contactCount>0)){var D=w.contacts[0].vertex.x,$=w.contacts[0].vertex.y;w.contactCount===2&&(D=(w.contacts[0].vertex.x+w.contacts[1].vertex.x)/2,$=(w.contacts[0].vertex.y+w.contacts[1].vertex.y)/2),A.bodyB===A.supports[0].body||A.bodyA.isStatic===!0?M.moveTo(D-A.normal.x*8,$-A.normal.y*8):M.moveTo(D+A.normal.x*8,$+A.normal.y*8),M.lineTo(D,$)}y.wireframes?M.strokeStyle="rgba(255,165,0,0.7)":M.strokeStyle="orange",M.lineWidth=1,M.stroke()},i.separations=function(x,b,S){var M=S,y=x.options,w,A,T,E,I,P,N;for(M.beginPath(),P=0;P<b.length;P++)if(w=b[P],!!w.isActive){A=w.collision,E=A.bodyA,I=A.bodyB;var k=1;!I.isStatic&&!E.isStatic&&(k=.5),I.isStatic&&(k=0),M.moveTo(I.position.x,I.position.y),M.lineTo(I.position.x-A.penetration.x*k,I.position.y-A.penetration.y*k),k=1,!I.isStatic&&!E.isStatic&&(k=.5),E.isStatic&&(k=0),M.moveTo(E.position.x,E.position.y),M.lineTo(E.position.x+A.penetration.x*k,E.position.y+A.penetration.y*k)}y.wireframes?M.strokeStyle="rgba(255,165,0,0.5)":M.strokeStyle="orange",M.stroke()},i.inspector=function(x,b){var S=x.engine,M=x.selected,y=x.render,w=y.options,A;if(w.hasBounds){var T=y.bounds.max.x-y.bounds.min.x,E=y.bounds.max.y-y.bounds.min.y,I=T/y.options.width,P=E/y.options.height;b.scale(1/I,1/P),b.translate(-y.bounds.min.x,-y.bounds.min.y)}for(var N=0;N<M.length;N++){var k=M[N].data;switch(b.translate(.5,.5),b.lineWidth=1,b.strokeStyle="rgba(255,165,0,0.9)",b.setLineDash([1,2]),k.type){case"body":A=k.bounds,b.beginPath(),b.rect(Math.floor(A.min.x-3),Math.floor(A.min.y-3),Math.floor(A.max.x-A.min.x+6),Math.floor(A.max.y-A.min.y+6)),b.closePath(),b.stroke();break;case"constraint":var F=k.pointA;k.bodyA&&(F=k.pointB),b.beginPath(),b.arc(F.x,F.y,10,0,2*Math.PI),b.closePath(),b.stroke();break}b.setLineDash([]),b.translate(-.5,-.5)}x.selectStart!==null&&(b.translate(.5,.5),b.lineWidth=1,b.strokeStyle="rgba(255,165,0,0.6)",b.fillStyle="rgba(255,165,0,0.1)",A=x.selectBounds,b.beginPath(),b.rect(Math.floor(A.min.x),Math.floor(A.min.y),Math.floor(A.max.x-A.min.x),Math.floor(A.max.y-A.min.y)),b.closePath(),b.stroke(),b.fill(),b.translate(-.5,-.5)),w.hasBounds&&b.setTransform(1,0,0,1,0,0)};var d=function(x,b){var S=x.engine,M=x.timing,y=M.historySize,w=S.timing.timestamp;M.delta=b-M.lastTime||i._goodDelta,M.lastTime=b,M.timestampElapsed=w-M.lastTimestamp||0,M.lastTimestamp=w,M.deltaHistory.unshift(M.delta),M.deltaHistory.length=Math.min(M.deltaHistory.length,y),M.engineDeltaHistory.unshift(S.timing.lastDelta),M.engineDeltaHistory.length=Math.min(M.engineDeltaHistory.length,y),M.timestampElapsedHistory.unshift(M.timestampElapsed),M.timestampElapsedHistory.length=Math.min(M.timestampElapsedHistory.length,y),M.engineUpdatesHistory.unshift(S.timing.lastUpdatesPerFrame),M.engineUpdatesHistory.length=Math.min(M.engineUpdatesHistory.length,y),M.engineElapsedHistory.unshift(S.timing.lastElapsed),M.engineElapsedHistory.length=Math.min(M.engineElapsedHistory.length,y),M.elapsedHistory.unshift(M.lastElapsed),M.elapsedHistory.length=Math.min(M.elapsedHistory.length,y)},p=function(x){for(var b=0,S=0;S<x.length;S+=1)b+=x[S];return b/x.length||0},_=function(x,b){var S=document.createElement("canvas");return S.width=x,S.height=b,S.oncontextmenu=function(){return!1},S.onselectstart=function(){return!1},S},g=function(x){var b=x.getContext("2d"),S=window.devicePixelRatio||1,M=b.webkitBackingStorePixelRatio||b.mozBackingStorePixelRatio||b.msBackingStorePixelRatio||b.oBackingStorePixelRatio||b.backingStorePixelRatio||1;return S/M},m=function(x,b){var S=x.textures[b];return S||(S=x.textures[b]=new Image,S.src=b,S)},v=function(x,b){var S=b;/(jpg|gif|png)$/.test(b)&&(S="url("+b+")"),x.canvas.style.background=S,x.canvas.style.backgroundSize="contain",x.currentBackground=b}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(5),r=n(17),a=n(0);(function(){i._maxFrameDelta=1e3/15,i._frameDeltaFallback=1e3/60,i._timeBufferMargin=1.5,i._elapsedNextEstimate=1,i._smoothingLowerBound=.1,i._smoothingUpperBound=.9,i.create=function(l){var h={delta:16.666666666666668,frameDelta:null,frameDeltaSmoothing:!0,frameDeltaSnapping:!0,frameDeltaHistory:[],frameDeltaHistorySize:100,frameRequestId:null,timeBuffer:0,timeLastTick:null,maxUpdates:null,maxFrameTime:33.333333333333336,lastUpdatesDeferred:0,enabled:!0},u=a.extend(h,l);return u.fps=0,u},i.run=function(l,h){return l.timeBuffer=i._frameDeltaFallback,(function u(c){l.frameRequestId=i._onNextFrame(l,u),c&&l.enabled&&i.tick(l,h,c)})(),l},i.tick=function(l,h,u){var c=a.now(),f=l.delta,d=0,p=u-l.timeLastTick;if((!p||!l.timeLastTick||p>Math.max(i._maxFrameDelta,l.maxFrameTime))&&(p=l.frameDelta||i._frameDeltaFallback),l.frameDeltaSmoothing){l.frameDeltaHistory.push(p),l.frameDeltaHistory=l.frameDeltaHistory.slice(-l.frameDeltaHistorySize);var _=l.frameDeltaHistory.slice(0).sort(),g=l.frameDeltaHistory.slice(_.length*i._smoothingLowerBound,_.length*i._smoothingUpperBound),m=o(g);p=m||p}l.frameDeltaSnapping&&(p=1e3/Math.round(1e3/p)),l.frameDelta=p,l.timeLastTick=u,l.timeBuffer+=l.frameDelta,l.timeBuffer=a.clamp(l.timeBuffer,0,l.frameDelta+f*i._timeBufferMargin),l.lastUpdatesDeferred=0;var v=l.maxUpdates||Math.ceil(l.maxFrameTime/f),x={timestamp:h.timing.timestamp};s.trigger(l,"beforeTick",x),s.trigger(l,"tick",x);for(var b=a.now();f>0&&l.timeBuffer>=f*i._timeBufferMargin;){s.trigger(l,"beforeUpdate",x),r.update(h,f),s.trigger(l,"afterUpdate",x),l.timeBuffer-=f,d+=1;var S=a.now()-c,M=a.now()-b,y=S+i._elapsedNextEstimate*M/d;if(d>=v||y>l.maxFrameTime){l.lastUpdatesDeferred=Math.round(Math.max(0,l.timeBuffer/f-i._timeBufferMargin));break}}h.timing.lastUpdatesPerFrame=d,s.trigger(l,"afterTick",x),l.frameDeltaHistory.length>=100&&(l.lastUpdatesDeferred&&Math.round(l.frameDelta/f)>v?a.warnOnce("Matter.Runner: runner reached runner.maxUpdates, see docs."):l.lastUpdatesDeferred&&a.warnOnce("Matter.Runner: runner reached runner.maxFrameTime, see docs."),typeof l.isFixed<"u"&&a.warnOnce("Matter.Runner: runner.isFixed is now redundant, see docs."),(l.deltaMin||l.deltaMax)&&a.warnOnce("Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs."),l.fps!==0&&a.warnOnce("Matter.Runner: runner.fps was replaced by runner.delta, see docs."))},i.stop=function(l){i._cancelNextFrame(l)},i._onNextFrame=function(l,h){if(typeof window<"u"&&window.requestAnimationFrame)l.frameRequestId=window.requestAnimationFrame(h);else throw new Error("Matter.Runner: missing required global window.requestAnimationFrame.");return l.frameRequestId},i._cancelNextFrame=function(l){if(typeof window<"u"&&window.cancelAnimationFrame)window.cancelAnimationFrame(l.frameRequestId);else throw new Error("Matter.Runner: missing required global window.cancelAnimationFrame.")};var o=function(l){for(var h=0,u=l.length,c=0;c<u;c+=1)h+=l[c];return h/u||0}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(8),r=n(0),a=r.deprecated;(function(){i.collides=function(o,l){return s.collides(o,l)},a(i,"collides","SAT.collides \u27A4 replaced by Collision.collides")})()}),(function(t,e,n){var i={};t.exports=i;var s=n(1),r=n(0);(function(){i.pathToVertices=function(a,o){typeof window<"u"&&!("SVGPathSeg"in window)&&r.warn("Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.");var l,h,u,c,f,d,p,_,g,m,v=[],x,b,S=0,M=0,y=0;o=o||15;var w=function(T,E,I){var P=I%2===1&&I>1;if(!g||T!=g.x||E!=g.y){g&&P?(x=g.x,b=g.y):(x=0,b=0);var N={x:x+T,y:b+E};(P||!g)&&(g=N),v.push(N),M=x+T,y=b+E}},A=function(T){var E=T.pathSegTypeAsLetter.toUpperCase();if(E!=="Z"){switch(E){case"M":case"L":case"T":case"C":case"S":case"Q":M=T.x,y=T.y;break;case"H":M=T.x;break;case"V":y=T.y;break}w(M,y,T.pathSegType)}};for(i._svgPathToAbsolute(a),u=a.getTotalLength(),d=[],l=0;l<a.pathSegList.numberOfItems;l+=1)d.push(a.pathSegList.getItem(l));for(p=d.concat();S<u;){if(m=a.getPathSegAtLength(S),f=d[m],f!=_){for(;p.length&&p[0]!=f;)A(p.shift());_=f}switch(f.pathSegTypeAsLetter.toUpperCase()){case"C":case"T":case"S":case"Q":case"A":c=a.getPointAtLength(S),w(c.x,c.y,0);break}S+=o}for(l=0,h=p.length;l<h;++l)A(p[l]);return v},i._svgPathToAbsolute=function(a){for(var o,l,h,u,c,f,d=a.pathSegList,p=0,_=0,g=d.numberOfItems,m=0;m<g;++m){var v=d.getItem(m),x=v.pathSegTypeAsLetter;if(/[MLHVCSQTA]/.test(x))"x"in v&&(p=v.x),"y"in v&&(_=v.y);else switch("x1"in v&&(h=p+v.x1),"x2"in v&&(c=p+v.x2),"y1"in v&&(u=_+v.y1),"y2"in v&&(f=_+v.y2),"x"in v&&(p+=v.x),"y"in v&&(_+=v.y),x){case"m":d.replaceItem(a.createSVGPathSegMovetoAbs(p,_),m);break;case"l":d.replaceItem(a.createSVGPathSegLinetoAbs(p,_),m);break;case"h":d.replaceItem(a.createSVGPathSegLinetoHorizontalAbs(p),m);break;case"v":d.replaceItem(a.createSVGPathSegLinetoVerticalAbs(_),m);break;case"c":d.replaceItem(a.createSVGPathSegCurvetoCubicAbs(p,_,h,u,c,f),m);break;case"s":d.replaceItem(a.createSVGPathSegCurvetoCubicSmoothAbs(p,_,c,f),m);break;case"q":d.replaceItem(a.createSVGPathSegCurvetoQuadraticAbs(p,_,h,u),m);break;case"t":d.replaceItem(a.createSVGPathSegCurvetoQuadraticSmoothAbs(p,_),m);break;case"a":d.replaceItem(a.createSVGPathSegArcAbs(p,_,v.r1,v.r2,v.angle,v.largeArcFlag,v.sweepFlag),m);break;case"z":case"Z":p=o,_=l;break}(x=="M"||x=="m")&&(o=p,l=_)}}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(6),r=n(0);(function(){i.create=s.create,i.add=s.add,i.remove=s.remove,i.clear=s.clear,i.addComposite=s.addComposite,i.addBody=s.addBody,i.addConstraint=s.addConstraint})()})])})});var ft,An,X,At,Jt,ar,Mt,or,pn,ns,Mf,un,Gt,vn,Un,lr,mh=Lt(()=>{ft=t=>`rgba(255,255,255,${t})`,An=t=>`rgba(20,14,44,${t})`,X=(t,e)=>Array.from({length:t},(n,i)=>e(i)),At=(t,e,n,i)=>{t.beginPath(),t.arc(e,n,i,0,7),t.fill()},Jt=(t,e)=>{t.beginPath(),e.forEach(([n,i])=>t.lineTo(n,i)),t.closePath(),t.fill()},ar=(t,e,n,i)=>Jt(t,X(10,s=>{let r=-Math.PI/2+s*Math.PI/5,a=s%2?i*.43:i;return[e+Math.cos(r)*a,n+Math.sin(r)*a]})),Mt=(t,e,n,i)=>{t.strokeStyle=i,t.lineWidth=n,t.lineJoin=t.lineCap="round",t.beginPath(),e.forEach(([s,r])=>t.lineTo(s,r)),t.stroke()},or=(t,e)=>{let n=t.createLinearGradient(0,0,480,0);e.forEach((i,s)=>n.addColorStop(s/(e.length-1),i)),t.fillStyle=n,t.fillRect(0,0,480,184)},pn=(t,e)=>{t.fillStyle=e,t.fillRect(0,0,480,184)},ns=(t,e,n,i,s)=>{t.save(),t.translate(e,n),t.rotate(i),s(),t.restore()},Mf=(t,e,n,i,s,r)=>X(6,a=>ns(t,e,n,a*Math.PI/3,()=>{Mt(t,[[0,0],[0,-i]],s,r),Mt(t,[[-i*.28,-i*.82],[0,-i*.55],[i*.28,-i*.82]],s,r)})),un=(t,e,n)=>{for(let i of[t-1024,t,t+1024])i>-e&&i<1024+e&&n(i)},Gt=(t,e,n)=>{let i=t.createLinearGradient(0,0,0,1024);i.addColorStop(0,e),i.addColorStop(.5,n),i.addColorStop(1,e),t.fillStyle=i,t.fillRect(0,0,512,1024)},vn=(t,e,n,i,s,r=1)=>un(n,i,a=>{let o=t.createRadialGradient(e,a,0,e,a,i);o.addColorStop(0,s),o.addColorStop(1,s.length===7?s+"00":"transparent"),t.globalAlpha=r,t.fillStyle=o,t.fillRect(e-i,a-i,i*2,i*2),t.globalAlpha=1}),Un=(t,e,n,i,s)=>un(n,i+2,r=>{t.fillStyle=s,At(t,e,r,i)}),lr=(t,e,n,i="#fff")=>X(n,()=>{t.globalAlpha=.35+e()*.6,Un(t,e()*512,e()*1024,.7+e()*1.8,i),t.globalAlpha=1})});var Ym,Zm,Jm,gh,Sf,Km,jm,Qm,e0,t0,wf=Lt(()=>{mh();Ym=["#ff5a9b","#ffd34d","#4ad8ff","#7dff9a","#ffffff"],Zm=(t,e,n,i)=>["0110110","1111111","1111111","0111110","0011100","0001000"].forEach((s,r)=>[...s].forEach((a,o)=>a==="1"&&t.fillRect(e+o*i,n+r*i,i+.5,i+.5))),Jm=(t,e,n,i)=>ns(t,e,n,0,()=>{t.beginPath();for(let s of[1,-1])t.moveTo(0,-i*.12),t.quadraticCurveTo(s*i*.35,-i*.5,s*i,-i*.38),t.quadraticCurveTo(s*i*.78,0,s*i*.68,i*.22),t.quadraticCurveTo(s*i*.5,0,s*i*.34,i*.2),t.quadraticCurveTo(s*i*.15,i*.05,0,i*.42),t.closePath();t.fill(),Jt(t,[[-i*.13,-i*.05],[-i*.13,-i*.36],[0,-i*.2],[i*.13,-i*.36],[i*.13,-i*.05]])}),gh=(t,e,n,i,s,r)=>{t.fillStyle=i,t.beginPath(),t.moveTo(0,184),X(97,a=>{let o=a*5,l=Math.abs(Math.sin(a/96*Math.PI*s+r));t.lineTo(o,e-n*l**.6*(.75+.25*Math.cos(a/96*Math.PI*4+r)))}),t.lineTo(480,184),t.fill()},Sf=(t,e,n)=>n.forEach((i,s)=>{t.fillStyle=i;for(let r=-184-e*n.length;r<664;r+=e*n.length)Jt(t,[[r+s*e,184],[r+(s+1)*e+.5,184],[r+(s+1)*e+184+.5,0],[r+s*e+184,0]])}),Km={cookie:"#f1c98b",picnic:"#ffffff",pizza:"#e9a34f",donut:"#ffc4df",sushi:"#2f5d43",swirl:"#ffffff",mummy:"#fff6df",pumpkin:"#6fae3d",slime:"#b9ff5a",ghostfire:"#c79bff",glitch:"#8ff5ff",holo:"#e6fbff",basketball:"#ffb066",soccer:"#ffffff",baseball:"#ffffff",football:"#d99a6a",champion:"#fff0a8",candycane:"#ffffff",ice:"#eafcff",diamond:"#f2ffff"},jm=["swirl","ghostfire","holo","champion","diamond"],Qm={cookie:(t,e)=>{pn(t,"#d99a50"),t.fillStyle="rgba(120,70,25,.25)",X(60,()=>At(t,e()*480,e()*184,2+e()*4)),X(17,n=>{let i=18+n%9*56+(n>8?28:0),s=n>8?130+e()*24:40+e()*24;t.fillStyle="#4a2614",At(t,i,s,15+e()*6),t.fillStyle="#7a4527",At(t,i-4,s-5,5)})},sprinkles:(t,e)=>X(62,n=>ns(t,n%16*31+10+e()*14,Math.floor(n/16)*46+24+e()*10,e()*6,()=>Mt(t,[[-9,0],[9,0]],9,Ym[n%5]))),picnic:t=>{pn(t,"#fff"),t.fillStyle="rgba(230,50,60,.55)",X(6,e=>t.fillRect(e*80,0,40,184)),X(3,e=>t.fillRect(0,e*80-10,480,40))},pizza:(t,e)=>{pn(t,"#ffcf4d"),t.fillStyle="#e8542e",X(26,()=>At(t,e()*480,e()*184,5+e()*9)),t.fillStyle="#c98539",t.fillRect(0,0,480,20),X(9,n=>{let i=30+n*53,s=n%2?134:70;t.fillStyle="#a82a22",At(t,i,s,26),t.fillStyle="#cf3f33",At(t,i,s,22),t.fillStyle="#ff8a6b",At(t,i-7,s-6,4)}),t.fillStyle="#4c9a3a",X(9,n=>ns(t,56+n*53,n%2?72:138,n,()=>t.fillRect(-10,-4,20,8)))},donut:(t,e)=>{pn(t,"#dfa35e"),t.fillStyle="#ff7db8",t.beginPath(),t.moveTo(0,0),X(97,n=>t.lineTo(n*5,112+Math.sin(n/96*Math.PI*14)*20)),t.lineTo(480,0),t.fill(),X(34,n=>ns(t,10+n%17*28+e()*8,(n>16?68:24)+e()*18,e()*6,()=>Mt(t,[[-7,0],[7,0]],7,Ym[n%4+1])))},sushi:t=>{pn(t,"#173527"),t.fillStyle="#21493a",X(24,e=>t.fillRect(e*20,0,3,184)),X(5,e=>{let n=48+e*96;t.fillStyle="#fff",At(t,n,92,41),t.fillStyle="#e6ece4",X(10,i=>At(t,n+Math.cos(i*.628)*31,92+Math.sin(i*.628)*31,4)),t.fillStyle=["#ff7a5a","#7cc64c","#ffcf4d"][e%3],At(t,n,92,19)})},swirl:t=>{Sf(t,20,["#ff5a9b","#ffffff","#ffb02e","#ffffff","#3cc8ff","#ffffff"]),t.fillStyle=ft(.3),t.fillRect(0,22,480,26)},cobweb:t=>X(4,e=>{let n=e*130+45,i=e%2?184:0,s=e%2?-1:1;X(7,r=>Mt(t,[[n,i],[n+Math.cos(r/6*Math.PI)*130,i+s*Math.sin(r/6*Math.PI)*130]],3,ft(.65))),X(4,r=>Mt(t,X(7,a=>[n+Math.cos(a/6*Math.PI)*(28+r*30),i+s*Math.sin(a/6*Math.PI)*(28+r*30)]),3,ft(.65)))}),bones:t=>{t.fillStyle=ft(.88),X(14,e=>ns(t,38+e%7*68,e>6?136:48,e*.9,()=>{t.fillRect(-20,-5,40,10);for(let[n,i]of[[-21,-7],[-21,7],[21,-7],[21,7]])At(t,n,i,8)}))},bats:t=>{t.fillStyle=An(.78),X(10,e=>Jm(t,48+e%5*96+(e>4?0:20),e>4?136:50,37))},pumpkin:t=>{pn(t,"#ff8a1f"),X(9,e=>{let n=e*60,i=t.createLinearGradient(n,0,n+60,0);i.addColorStop(0,"#c95608"),i.addColorStop(.45,"#ffa23f"),i.addColorStop(1,"#c95608"),t.fillStyle=i,t.fillRect(n,0,60,184)}),t.fillStyle="#4d8f2f",X(8,e=>Jt(t,[[e*60,0],[e*60+60,0],[e*60+30,46]]))},mummy:(t,e)=>{pn(t,"#5c4a35"),X(9,n=>{let i=n*23-8,s=(e()-.5)*26;t.fillStyle=n%2?"#f3e6c6":"#e2d0a8",Jt(t,[[0,i],[480,i+s],[480,i+s+21],[0,i+21]]),Mt(t,[[0,i+20],[480,i+s+20]],2,"rgba(90,70,40,.45)")})},slime:(t,e)=>{pn(t,"#2f1b4f"),t.fillStyle="#7ee02a",t.beginPath(),t.moveTo(0,0),X(13,n=>{let i=n*40,s=60+n*53%90;t.lineTo(i,46),t.bezierCurveTo(i+4,46,i+4,s+30,i+17,s+30),t.bezierCurveTo(i+30,s+30,i+28,46,i+40,46)}),t.lineTo(480,0),t.fill(),t.fillStyle=ft(.55),X(12,n=>{t.beginPath(),t.ellipse(n*40+12,24+e()*12,4,10,.3,0,7),t.fill()}),t.fillStyle="#b6ff5e",X(16,()=>At(t,e()*480,150+e()*30,3+e()*5))},ghostfire:t=>{pn(t,"#1a0b38"),gh(t,175,160,"#5a1fb0",8,0),gh(t,184,125,"#a03cf0",10,.8),gh(t,188,90,"#3fe0b0",8,1.7),gh(t,190,50,"#d8ffe9",12,.3)},pixels:(t,e)=>X(24,n=>X(10,i=>{let s=e();t.fillStyle=s>.66?ft(.5):s>.4?ft(.18):An(s*.55),t.fillRect(n*20,i*20,20,20)})),arrows:t=>X(10,e=>Mt(t,[[e*50+6,32],[e*50+34,92],[e*50+6,152]],15,e%2?ft(.8):An(.4))),puzzle:t=>{let e=(s,r,a)=>{t.fillStyle=a,t.fillRect(s*30+1,r*30+3,28,28),t.fillStyle=ft(.4),t.fillRect(s*30+1,r*30+3,28,6)};pn(t,"#191934");let n=[[[0,0],[1,0],[2,0],[1,1]],[[0,0],[0,1],[1,1],[2,1]],[[0,0],[1,0],[0,1],[1,1]],[[1,0],[2,0],[0,1],[1,1]]],i=["#ab5bf0","#4a78f5","#ffc02e","#58c948","#ff5a5f","#1cbcc9"];X(15,s=>n[s%4].forEach(([r,a])=>e(s%5*3.2+r+.2,Math.floor(s/5)*2+a,i[s%6])))},buttons:t=>{pn(t,"#26263a"),X(4,e=>{let n=e*120+60;e%2?(t.fillStyle="#d9d9ea",t.beginPath(),t.roundRect(n-14,46,28,92,6),t.fill(),t.beginPath(),t.roundRect(n-46,78,92,28,6),t.fill()):[["#58c948",0,34],["#ff5a5f",34,0],["#2b9ff2",-34,0],["#ffc02e",0,-34]].forEach(([i,s,r])=>{t.fillStyle=i,At(t,n+s,92+r,17),t.fillStyle=ft(.4),At(t,n+s-4,87+r,5)})})},pixelhearts:t=>X(10,e=>{let n=10+e%5*96,i=e>4?104:16;t.fillStyle=An(.5),Zm(t,n+5,i+5,10),t.fillStyle=e%3===1?"#fff":"#ff3d5e",Zm(t,n,i,10)}),glitch:(t,e)=>{pn(t,"#11111d"),X(70,()=>{t.fillStyle=["#00f0ff","#ff2d8a","#fff200","#ffffff"][Math.floor(e()*4)],t.globalAlpha=.35+e()*.65,t.fillRect(e()*480-40,Math.floor(e()*23)*8,20+e()*110,e()>.7?16:6)}),t.globalAlpha=1},holo:t=>{or(t,["#8ff5ff","#c9a6ff","#ffb3e6","#fff3b0","#a8ffd0","#8ff5ff"]),t.globalAlpha=.5,Sf(t,24,["#ffffff","transparent","transparent","transparent","transparent"]),t.globalAlpha=1,X(6,e=>{let n=40+e*80,i=e%2?126:58;Mt(t,[[n,i-26],[n+23,i-13],[n+23,i+13],[n,i+26],[n-23,i+13],[n-23,i-13],[n,i-26]],5,"rgba(70,60,160,.6)")})},basketball:(t,e)=>{pn(t,"#f0792b"),t.fillStyle="rgba(120,45,5,.3)",X(260,()=>At(t,e()*480,e()*184,1.8));let n="#2a1710";Mt(t,[[0,92],[480,92]],7,n),X(3,i=>{let s=i*160+80;Mt(t,[[s,0],[s,184]],7,n);for(let r of[-1,1])Mt(t,X(21,a=>[s+r*(76-40*Math.sin(a/20*Math.PI)),a/20*184]),7,n)})},soccer:t=>{pn(t,"#f6f6fa"),X(12,e=>{let n=e%6*80+(e>5?60:20),i=e>5?140:46,s=X(5,r=>[n+Math.cos(-Math.PI/2+r*1.2566)*24,i+Math.sin(-Math.PI/2+r*1.2566)*24]);t.fillStyle="#22222e",Jt(t,s),s.forEach(([r,a])=>Mt(t,[[r,a],[n+(r-n)*1.75,i+(a-i)*1.75]],3,"#8a8a9c"))})},racing:t=>{t.fillStyle=ft(.92),t.fillRect(0,54,480,28),t.fillRect(0,102,480,28),t.fillStyle="#16161f",X(24,e=>{t.fillRect(e*20,e%2?0:14,20,14),t.fillRect(e*20,e%2?156:170,20,14)})},baseball:t=>{pn(t,"#fbf7ee"),X(2,e=>{let n=e*240+120;for(let i of[-1,1]){let s=r=>[n+i*(30+54*((r/14-.5)*2)**2),r/14*184];Mt(t,X(15,s),4,"#d8303a"),X(14,r=>{let[a,o]=s(r+.5);Mt(t,[[a-i*11,o-6],[a,o],[a+i*11,o-6]],4,"#d8303a")})}})},football:(t,e)=>{pn(t,"#8a4a26"),t.fillStyle="rgba(40,15,5,.3)",X(260,()=>At(t,e()*480,e()*184,1.8)),t.fillStyle="#fff",X(2,n=>{let i=n*240;t.fillRect(i+14,0,20,184),t.fillRect(i+206,0,20,184),t.fillRect(i+70,88,100,8),X(6,s=>t.fillRect(i+76+s*16,70,7,44))})},lacrosse:t=>{pn(t,"#1f3f8f"),X(20,e=>{Mt(t,[[e*40-180,0],[e*40+4,184]],5,ft(.75)),Mt(t,[[e*40+4,0],[e*40-180,184]],5,ft(.75))}),X(3,e=>{let n=e*160+80;t.fillStyle="#ffd34d",At(t,n,92,27),t.fillStyle="#fff2b5",At(t,n-8,83,8)})},champion:t=>{or(t,["#e09a00","#ffe36b","#fff9d6","#ffcb2e","#e09a00"]),X(4,e=>{let n=60+e*120;t.fillStyle="#a86400",t.fillRect(n-5,108,10,30),t.fillRect(n-21,136,42,11),t.beginPath(),t.moveTo(n-29,42),t.lineTo(n+29,42),t.quadraticCurveTo(n+27,108,n,114),t.quadraticCurveTo(n-27,108,n-29,42),t.fill();for(let i of[-1,1])t.strokeStyle="#a86400",t.lineWidth=6,t.beginPath(),t.arc(n+i*29,63,13,0,7),t.stroke();t.fillStyle="#fff6c4",ar(t,n,70,15)})},flakes:t=>X(11,e=>Mf(t,40+e%6*80+(e>5?40:0),e>5?136:48,33,5,ft(.88))),candycane:t=>Sf(t,26,["#e8303f","#ffffff","#ffffff","#ff8a92"]),sweater:t=>{let e=(n,i,s)=>X(40,r=>{i(r)&&(t.fillStyle=s,Jt(t,[[r*12,n],[r*12+6,n+5],[r*12+12,n],[r*12+12,n+8],[r*12+6,n+14],[r*12,n+8]]))});X(16,n=>{let i=n*12;e(i,()=>!0,n%5===0?ft(.85):An(.13)),n>5&&n<10&&e(i,s=>Math.abs(s%8-4)===9-n,ft(.9)),n>10&&n<15&&e(i,s=>(s+n)%4===0,ft(.7))})},icicles:t=>{t.fillStyle="rgba(220,248,255,.92)",t.fillRect(0,0,480,24),X(17,e=>{let n=e*29-4,i=60+e*47%105;t.fillStyle="rgba(220,248,255,.92)",Jt(t,[[n,20],[n+29,20],[n+14,i]]),t.fillStyle="rgba(120,195,240,.6)",Jt(t,[[n+17,20],[n+29,20],[n+14,i]])})},plaid:t=>{X(4,e=>{let n=e*120;t.fillStyle=An(.32),t.fillRect(n,0,52,184),t.fillStyle=ft(.75),t.fillRect(n+82,0,7,184),t.fillStyle="#ffd34d",t.fillRect(n+23,0,6,184)}),X(2,e=>{let n=e*100;t.fillStyle=An(.32),t.fillRect(0,n+10,480,44),t.fillStyle=ft(.75),t.fillRect(0,n+76,480,7),t.fillStyle="#ffd34d",t.fillRect(0,n+29,480,6)})},ice:(t,e)=>{let n=t.createLinearGradient(0,0,0,184);n.addColorStop(0,"#c9f4ff"),n.addColorStop(1,"#4fa8e0"),t.fillStyle=n,t.fillRect(0,0,480,184),X(7,i=>{let s=35+i*68,r=92,a=e()*6;X(4,o=>{let l=s,h=r,u=a+o*1.6,c=[[l,h]];X(4,()=>{l+=Math.cos(u)*22,h+=Math.sin(u)*22,u+=(e()-.5)*1.3,c.push([l,h])}),Mt(t,c,4,"#fff"),Mt(t,c.map(([f,d])=>[f+3,d+3]),2,"rgba(20,80,150,.5)")})})},diamond:t=>{let e=["#e9feff","#9fe9ff","#5cc4f5","#c8f6ff","#7ad6ff","#ffffff"];X(8,n=>X(3,i=>{let s=n*60,r=i*62,a=[s+30,r+31],o=[[s,r],[s+60,r],[s+60,r+62],[s,r+62]];X(4,l=>{t.fillStyle=e[(n*3+i*2+l*5)%6],Jt(t,[o[l],o[(l+1)%4],a])})})),t.fillStyle="#fff",X(6,n=>{let i=40+n*80,s=n%2?130:50;Jt(t,[[i,s-24],[i+5,s-5],[i+24,s],[i+5,s+5],[i,s+24],[i-5,s+5],[i-24,s],[i-5,s-5]])})}},e0={"bg-chocolate":.05,"bg-storm":.22,"bg-cyber":.3,"bg-champions":.12,"bg-crystal":.035},t0={"bg-candyland":(t,e)=>{Gt(t,"#5a1f5e","#8a2f6e"),X(17,n=>{let i=e()*512,s=n*60+e()*20,r=22+e()*26,a=["#ff7db8","#ffc02e","#4ad8ff","#8cf07a"][n%4];t.globalAlpha=.5,un(s,150,o=>{t.fillStyle="rgba(255,255,255,.6)",t.fillRect(i-3,o,6,r*2.6),t.fillStyle=a,At(t,i,o,r),t.strokeStyle="rgba(255,255,255,.8)",t.lineWidth=5,t.beginPath(),X(40,l=>t.lineTo(i+Math.cos(l*.4)*l*r/42,o+Math.sin(l*.4)*l*r/42)),t.stroke()}),t.globalAlpha=1})},"bg-soda":(t,e)=>{Gt(t,"#5e1a12","#a3451c"),X(120,()=>{let n=e()*512,i=e()*1024,s=3+e()**2*26;t.globalAlpha=.4,Un(t,n,i,s,"#ffb870"),t.globalAlpha=.85,Un(t,n-s*.3,i-s*.3,s*.25,"#ffe9cf"),t.globalAlpha=1})},"bg-chocolate":t=>{Gt(t,"#2a120a","#3a1a0e"),X(11,e=>{let n=["#5e2f1a","#7d4426","#48210f","#9c5c36"][e%4],i=r=>e*50+Math.sin(r/1024*6.283*2+e*1.3)*24,s=X(65,r=>[i(r*16),r*16]);Mt(t,s,30,n),Mt(t,s.map(([r,a])=>[r-8,a]),5,"rgba(255,215,175,.35)")})},"bg-haunted":(t,e)=>{Gt(t,"#12101f","#2b2145"),vn(t,370,300,230,"#c9b8ff",.4),Un(t,370,300,62,"#efe6ff");let n=(i,s,r,a,o)=>{let l=i+Math.cos(r)*a,h=s+Math.sin(r)*a;for(let u of[-1024,0,1024])Mt(t,[[i,s+u],[l,h+u]],o,"#07060d");o>2&&(n(l,h,r-.35-e()*.35,a*.74,o*.66),n(l,h,r+.3+e()*.35,a*.74,o*.66))};X(8,i=>n(i%2?517:-5,i*128+90,i%2?Math.PI+.35:-.35,84,16)),X(12,()=>vn(t,e()*512,e()*1024,130,"#8f7fc4",.16))},"bg-batcave":(t,e)=>{Gt(t,"#170a24","#4a1c48"),X(8,()=>vn(t,e()*512,e()*1024,140,"#ff7a3a",.25)),X(30,n=>{let i=e()*512,s=n*34+e()*20,r=16+e()*30;un(s,r,a=>{t.fillStyle="rgba(8,4,14,.9)",Jm(t,i,a,r)})})},"bg-storm":(t,e)=>{Gt(t,"#0c1024","#252f57"),X(34,()=>vn(t,e()*512,e()*1024,70+e()*80,"#5a6aa8",.22)),X(150,()=>{let n=e()*512,i=e()*1024;un(i,40,s=>Mt(t,[[n,s],[n-7,s+30]],2,"rgba(170,200,255,.35)"))}),X(4,n=>{let i=80+n*118,s=n*256+20,r=[[i,s]];X(8,()=>{i+=(e()-.5)*70,s+=27,r.push([i,s])}),vn(t,i,s-100,170,"#9fc4ff",.5);for(let a of[-1024,0,1024]){let o=r.map(([l,h])=>[l,h+a]);Mt(t,o,10,"rgba(160,200,255,.45)"),Mt(t,o,4,"#fff")}})},"bg-pixelsky":(t,e)=>{X(32,n=>{let i=1-Math.abs(n/16-1);t.fillStyle=`rgb(${24+30*i},${44+66*i},${110+70*i})`,t.fillRect(0,n*32,512,33)}),X(14,n=>{let i=Math.floor(e()*14)*32,s=n*73;t.fillStyle="rgba(255,255,255,.3)",un(Math.round(s/16)*16,70,r=>{t.fillRect(i,r,128,32),t.fillRect(i+32,r-16,64,16)})}),X(50,()=>{let n=Math.floor(e()*64)*8,i=Math.floor(e()*128)*8;t.fillStyle="rgba(255,255,255,.6)",t.fillRect(n,i,5,5)})},"bg-circuitcity":(t,e)=>{Gt(t,"#031a1c","#06302f"),X(46,n=>{let i=Math.floor(e()*16)*32,s=Math.floor(e()*32)*32,r=[[i,s]];X(3,o=>{o%2?i+=(e()>.5?1:-1)*64:s+=32+Math.floor(e()*3)*32,r.push([i,s])});let a=n%4?"rgba(45,190,160,.55)":"rgba(140,255,215,.9)";for(let o of[-1024,0,1024])Mt(t,r.map(([l,h])=>[l,h+o]),4,a);Un(t,i,s,8,a),n%4||vn(t,i,s,40,"#7dffd0",.6)})},"bg-cyber":(t,e)=>{Gt(t,"#010a06","#03180e"),t.font="bold 22px monospace",X(22,n=>{let i=n*24,s=10+Math.floor(e()*16),r=e()*1024;X(2,a=>X(s,o=>{let l=(r+a*512+o*24)%1024,h="01<>+=#*%&$?/[]{}"[Math.floor(e()*17)];t.globalAlpha=.12+.75*(o/s),t.fillStyle=o===s-1?"#e6ffe9":"#2fe06a",un(l,24,u=>t.fillText(h,i,u))}))}),t.globalAlpha=1},"bg-stadium":(t,e)=>{Gt(t,"#0b1730","#1c3a5e"),X(4,n=>{let i=n*256+60,s=n%2?420:92;vn(t,s,i,220,"#dfefff",.42),X(8,r=>{Un(t,s-45+r%4*30,i+(r>3?14:-14),10,"#fff")})}),X(260,()=>{t.globalAlpha=.4,Un(t,e()*512,e()*1024,2.6,["#ff8a8e","#8fc7ff","#ffe08a","#ffffff"][Math.floor(e()*4)]),t.globalAlpha=1})},"bg-court":(t,e)=>{t.fillStyle="#8a5a30",t.fillRect(0,0,512,1024),X(13,n=>X(4,i=>{t.fillStyle=`rgba(${e()>.5?"255,205,140":"50,22,5"},${.05+e()*.13})`,t.fillRect(n*40,i*256+n%2*128-(i===3&&n%2?1024:0),38,254)})),X(13,n=>Mt(t,[[n*40-1,0],[n*40-1,1024]],2,"rgba(50,22,5,.5)")),t.strokeStyle="rgba(255,255,255,.75)",t.lineWidth=9,t.beginPath(),t.arc(256,512,150,0,7),t.stroke(),Mt(t,[[0,512],[512,512]],9,"rgba(255,255,255,.75)"),t.beginPath(),t.arc(256,0,210,0,Math.PI),t.stroke(),t.beginPath(),t.arc(256,1024,210,Math.PI,0),t.stroke(),t.fillStyle="rgba(20,8,0,.38)",t.fillRect(0,0,512,1024)},"bg-champions":(t,e)=>{Gt(t,"#241503","#5a3a08"),X(9,()=>vn(t,e()*512,e()*1024,150,"#ffc53d",.35)),X(110,n=>{let i=e()*512,s=e()*1024,r=e()*6;un(s,20,a=>ns(t,i,a,r,()=>{t.fillStyle=["#ffd34d","#fff3b8","#ffb300","#ffffff"][n%4],t.globalAlpha=.85,t.fillRect(-9,-4,18,8),t.globalAlpha=1}))}),X(12,n=>{let i=e()*512,s=n*85;un(s,30,r=>{t.fillStyle="#ffe88a",ar(t,i,r,17)})})},"bg-snowfall":(t,e)=>{Gt(t,"#13294a","#3a6494"),X(190,()=>{t.globalAlpha=.4+e()*.5,Un(t,e()*512,e()*1024,1.5+e()**2*7,"#fff"),t.globalAlpha=1}),X(9,n=>{let i=e()*512,s=n*113+40;un(s,40,r=>Mf(t,i,r,24,3,"rgba(255,255,255,.55)"))})},"bg-icecave":(t,e)=>{Gt(t,"#082a4a","#11608c"),X(70,()=>{let n=e()*512,i=e()*1024,s=50+e()*80,r=e()*6,a=X(3,l=>[Math.cos(r+l*2.1)*s,Math.sin(r+l*2.1)*s*.8]),o=`rgba(${e()>.5?"170,235,255":"5,30,70"},${.08+e()*.17})`;un(i,s,l=>{t.fillStyle=o,Jt(t,a.map(([h,u])=>[n+h,l+u]))})}),X(18,()=>{let n=e()*512,i=e()*1024;vn(t,n,i,24,"#dffaff",.7)})},"bg-crystal":(t,e)=>{Gt(t,"#0a0a35","#2b1a6e"),X(12,()=>vn(t,e()*512,e()*1024,150,["#5ce0ff","#b06cff","#ff7ad9"][Math.floor(e()*3)],.35)),X(30,n=>{let i=e()*512,s=n*34+e()*20,r=20+e()*38,a=(e()-.5)*1.6,o=[["#c9f8ff","#5cc9f5","#2b7fd0"],["#ecd9ff","#b07cf5","#6a3cc0"],["#ffdcf5","#ff8ad9","#c04a9c"]][n%3];un(s,r*1.4,l=>ns(t,i,l,a,()=>{t.fillStyle=o[1],Jt(t,[[0,-r*1.3],[r*.42,-r*.4],[r*.3,r],[0,r*1.25],[-r*.3,r],[-r*.42,-r*.4]]),t.fillStyle=o[0],Jt(t,[[0,-r*1.3],[-r*.42,-r*.4],[-r*.3,r],[-r*.08,0]]),t.fillStyle=o[2],Jt(t,[[r*.42,-r*.4],[r*.3,r],[0,r*1.25],[r*.12,0]])}))}),lr(t,e,80)}}});function mi(t,e){let n=document.createElement("canvas"),i=n.getContext("2d");return n.width=480,n.height=184,i.fillStyle=e,i.fillRect(0,0,480,184),Jb[t]?.(i,zn(t.length*77+5)),n}var n0,i0,Jb,ua=Lt(()=>{cs();mh();wf();n0={...Km,melon:"#ff8a9a",lava:"#ff9a3d",dragon:"#fff0a8",galaxy:"#c9a6ff",moon:"#e9e9f2",rainbow:"#ffffff"},i0=new Set(["rainbow","dragon","galaxy",...jm]),Jb={...Qm,stripes:t=>{t.fillStyle=ft(.5),X(7,e=>Jt(t,[[e*80-10,0],[e*80+30,0],[e*80-20,184],[e*80-60,184]]))},dots:t=>{t.fillStyle=ft(.6),X(8,e=>(e%2?[92]:[46,138]).forEach(n=>At(t,30+e*60,n,20)))},checks:t=>{t.fillStyle=ft(.45),X(10,e=>X(4,n=>(e+n)%2&&t.fillRect(e*48,n*46,48,46)))},zigzag:t=>X(3,e=>Mt(t,X(13,n=>[n*40,34+e*58+(n%2?-17:17)]),15,[ft(.85),An(.45),ft(.85)][e])),confetti:(t,e)=>X(80,()=>{t.save(),t.translate(e()*480,e()*184),t.rotate(e()*6),t.fillStyle=["#fff","#ffd34d","#ff5a9b","#1cbcc9","#7c65f3"][Math.floor(e()*5)],t.fillRect(-9,-5,18,10),t.restore()}),disco:(t,e)=>X(16,n=>X(6,i=>{let s=e();t.fillStyle=s>.8?"#fff":s>.5?ft(.55):s>.25?ft(.2):An(.35),t.fillRect(n*30+2,i*31+2,26,27)})),rainbow:t=>{or(t,["#ff5a5f","#ff9d2e","#ffe14d","#58c948","#1cbcc9","#4a78f5","#ab5bf0","#ff5a9b","#ff5a5f"]),t.fillStyle=ft(.95),X(6,e=>ar(t,40+e*80,e%2?130:55,21))},bricks:t=>{t.fillStyle=ft(.35),X(4,e=>X(7,n=>{t.beginPath(),t.roundRect(n*80-(e%2?40:0)+4,e*46+4,72,38,6),t.fill()}))},leaves:(t,e)=>X(22,n=>{t.save(),t.translate(n%8*62+20+e()*16,Math.floor(n/8)*64+30),t.rotate(e()*6),t.fillStyle=n%2?ft(.6):An(.3),t.beginPath(),t.moveTo(-26,0),t.quadraticCurveTo(0,-24,26,0),t.quadraticCurveTo(0,24,-26,0),t.fill(),t.restore()}),waves:t=>X(4,e=>Mt(t,X(61,n=>[n*8,24+e*46+Math.sin(n/60*Math.PI*8)*13]),14,e%2?An(.28):ft(.7))),tiger:t=>{t.fillStyle=An(.82),X(9,e=>{let n=e*56+10;Jt(t,[[n,0],[n+26,0],[n+14,62],[n+20,100]]),Jt(t,[[n+28,184],[n+54,184],[n+36,120],[n+40,84]])})},melon:t=>{t.fillStyle="#ff5468",t.fillRect(0,0,480,184),t.fillStyle="#eaffd0",t.fillRect(0,126,480,16),t.fillStyle="#36a852",t.fillRect(0,140,480,44),t.fillStyle="#1f7d3c",X(8,e=>t.fillRect(e*60+18,140,22,44)),t.fillStyle="#2a1424",X(16,e=>{t.beginPath(),t.ellipse(18+e*30,e%2?88:42,6,11,0,0,7),t.fill()})},lava:(t,e)=>{t.fillStyle="#ff7a1a",t.fillRect(0,0,480,184),t.fillStyle="#ffd34d",X(14,()=>At(t,e()*480,e()*184,8+e()*18)),t.fillStyle="#2b1220",X(8,n=>X(3,i=>{let s=n*62+i%2*30+14,r=i*64+28;Jt(t,X(7,a=>{let o=a/7*6.283,l=22+e()*11;return[s+Math.cos(o)*l,r+Math.sin(o)*l]}))}))},dragon:t=>{or(t,["#ffc21f","#fff0a0","#ffb300","#ffe680","#ffc21f"]);for(let e=5;e>=0;e--)X(13,n=>{let i=n*40+e%2*20-20,s=e*36;t.fillStyle="rgba(255,214,64,.55)",t.beginPath(),t.arc(i+10,s,23,0,Math.PI),t.fill(),t.strokeStyle="#b56a00",t.lineWidth=4,t.stroke()})},stars:t=>{t.fillStyle=ft(.85),X(7,e=>ar(t,35+e*69,e%2?128:58,28))},grid:t=>{X(13,e=>Mt(t,[[e*40,0],[e*40,184]],5,ft(.5))),X(5,e=>Mt(t,[[0,e*46],[480,e*46]],5,ft(.5)))},bubbles:(t,e)=>X(30,()=>{let n=e()*480,i=e()*184,s=8+e()*24;t.fillStyle=ft(.22),At(t,n,i,s),t.strokeStyle=ft(.75),t.lineWidth=4,t.stroke(),t.fillStyle=ft(.9),At(t,n-s*.35,i-s*.35,s*.18)}),circuit:t=>{t.fillStyle=An(.55),t.fillRect(0,0,480,184),X(8,e=>{let n=e*60+24,i=[40,92,142][e%3];Mt(t,[[n,e%2?0:184],[n,i],[n+38,i+(e%2?26:-26)]],6,"#7dffd0"),t.fillStyle="#7dffd0",At(t,n+38,i+(e%2?26:-26),11)})},moon:(t,e)=>{t.fillStyle="#cfcfdc",t.fillRect(0,0,480,184),X(18,n=>{let i=n*97%480,s=20+e()*145,r=10+e()*22;t.fillStyle="#a3a3b8",At(t,i,s,r),t.fillStyle="#b8b8ca",At(t,i+3,s+4,r*.78)})},comet:(t,e)=>{t.fillStyle=An(.6),t.fillRect(0,0,480,184),t.fillStyle=ft(.8),X(40,()=>At(t,e()*480,e()*184,1+e()*2.5)),X(4,n=>{let i=105+n*118,s=n%2?128:58,r=t.createLinearGradient(i-100,0,i,0);r.addColorStop(0,"rgba(90,220,255,0)"),r.addColorStop(1,"#8ff0ff"),t.fillStyle=r,Jt(t,[[i-100,s+14],[i,s-17],[i,s+17]]),t.fillStyle="#fff",At(t,i,s,18)})},galaxy:(t,e)=>{or(t,["#1a0f4a","#6a2bc4","#e04fc0","#3a3fd0","#1a0f4a"]),X(10,()=>{let n=60+e()*360,i=e()*184,s=t.createRadialGradient(n,i,0,n,i,60);s.addColorStop(0,"rgba(255,170,240,.5)"),s.addColorStop(1,"rgba(255,170,240,0)"),t.fillStyle=s,t.fillRect(0,0,480,184)}),t.fillStyle="#fff",X(90,()=>At(t,e()*480,e()*184,1+e()*3)),X(4,n=>ar(t,70+n*115,n%2?130:50,17))}}});function ko(t){let e=document.createElement("canvas"),n=e.getContext("2d");return e.width=512,e.height=1024,n.fillStyle="#000",n.fillRect(0,0,512,1024),Kb[t]?.(n,zn(t.length*31+7)),e}function jb(t,e){let n=document.createElement("canvas"),i=n.getContext("2d"),s=fa[t],r=zn(t.length*13+3),a=s.colors||e;return n.width=480,n.height=300,i.fillStyle="#15151d",i.fillRect(0,0,480,300),X(24,o=>{let l=o*2.4,h=24+Math.sqrt(o/24)*200,u=(s.shape==="box"?26:46)*(.7+r()*.6);i.save(),i.translate(240+Math.cos(l)*h,150+Math.sin(l)*h*.58),s.shape!=="flame"&&i.rotate(s.shape==="heart"?(r()-.5)*.8:r()*6),i.fillStyle=a[o%a.length],i.beginPath(),da[s.shape].forEach(([c,f])=>i.lineTo(c*u,-f*u)),i.fill(),i.restore()}),n}function xh(t,e,n){if(t.kind==="fx")return jb(t.id,n);if(t.kind!=="bg")return mi(t.id,e);let i=document.createElement("canvas"),s=i.getContext("2d");return i.width=480,i.height=300,s.drawImage(ko(t.id),0,350,512,320,0,0,480,300),i}var yh,Kb,fa,da,Uo=Lt(()=>{cs();ua();mh();wf();yh={"bg-fireworks":.03,"bg-aurora":.02,"bg-warp":.55,...e0},Kb={...t0,"bg-sunset":(t,e)=>{Gt(t,"#4a2468","#c2543f"),vn(t,256,512,300,"#ffb54d",.75),X(15,()=>{let n=e()*512,i=e()*1024,s=60+e()*100;un(i,40,r=>{t.fillStyle="rgba(255,205,190,.17)";for(let[a,o]of[[-.5,.6],[0,1],[.55,.7]])t.beginPath(),t.ellipse(n+a*s,r,s*.55*o,20*o,0,0,7),t.fill()})})},"bg-lights":(t,e)=>{Gt(t,"#1c0b36","#3a1159"),X(46,()=>{let n=["#ff5a9b","#ffc02e","#1cbcc9","#7c65f3","#58c948"][Math.floor(e()*5)],i=e()*512,s=e()*1024,r=14+e()*40;t.globalAlpha=.22+e()*.2,Un(t,i,s,r,n),t.globalAlpha=1})},"bg-fireworks":(t,e)=>{Gt(t,"#060a24","#141a4a"),lr(t,e,60),X(9,n=>{let i=60+e()*390,s=(n+.5)*(1024/9),r=55+e()*60,a=["#ff5a5f","#ffd34d","#4ad8ff","#ff7ac8","#7dff9a"][n%5];vn(t,i,s,r*1.3,a,.28),X(18,o=>{let l=o/18*6.283;un(s,r+5,h=>{t.strokeStyle=a,t.lineWidth=3,t.lineCap="round",t.beginPath(),t.moveTo(i+Math.cos(l)*r*.35,h+Math.sin(l)*r*.35),t.lineTo(i+Math.cos(l)*r*.85,h+Math.sin(l)*r*.85),t.stroke()}),Un(t,i+Math.cos(l)*r,s+Math.sin(l)*r,3.4,"#fff")})})},"bg-forest":(t,e)=>{Gt(t,"#0a2a22","#164a34");for(let[n,i]of[[34,"rgba(38,110,72,.5)"],[30,"rgba(12,48,36,.75)"]])X(n,()=>{let s=e()*512,r=e()*1024,a=e()*6.28,o=36+e()*40;un(r,o,l=>{t.save(),t.translate(s,l),t.rotate(a),t.fillStyle=i,t.beginPath(),t.moveTo(-o,0),t.quadraticCurveTo(0,-o*.75,o,0),t.quadraticCurveTo(0,o*.75,-o,0),t.fill(),t.restore()})});X(26,()=>{let n=e()*512,i=e()*1024;vn(t,n,i,20,"#e8ff8a",.75),Un(t,n,i,2.4,"#fbffd8")})},"bg-ocean":(t,e)=>{Gt(t,"#052a55","#0e6f9c"),X(6,n=>{t.fillStyle="rgba(160,235,255,.07)",t.beginPath(),t.moveTo(n*100-10,0),t.lineTo(n*100+36,0),t.lineTo(n*100+36,1024),t.lineTo(n*100-10,1024),t.fill()}),X(56,()=>{let n=e()*512,i=e()*1024,s=3+e()*17;un(i,s+3,r=>{t.strokeStyle="rgba(200,245,255,.5)",t.lineWidth=2,t.beginPath(),t.arc(n,r,s,0,7),t.stroke()}),Un(t,n-s*.35,i-s*.35,s*.17,"rgba(255,255,255,.75)")})},"bg-aurora":(t,e)=>{Gt(t,"#04101f","#08283a"),lr(t,e,110),t.globalCompositeOperation="lighter",[["#2dffa6",150,0],["#27c7ff",300,2],["#a45cff",420,4]].forEach(([n,i,s])=>X(205,r=>{let a=r*5,o=55+Math.sin(r/205*6.283*2+s)*26,l=i+Math.sin(r/205*6.283+s)*62,h=t.createLinearGradient(l-o,0,l+o,0);h.addColorStop(0,"transparent"),h.addColorStop(.5,n),h.addColorStop(1,"transparent"),t.globalAlpha=.62,t.fillStyle=h,t.fillRect(l-o,a,o*2,5)})),t.globalAlpha=1,t.globalCompositeOperation="source-over"},"bg-night":(t,e)=>{Gt(t,"#0a1036","#1d2a68"),lr(t,e,190),X(5,n=>{let i=60+e()*400,s=n*205+80;vn(t,i,s,34,"#cfe0ff",.8),Un(t,i,s,4,"#fff")})},"bg-nebula":(t,e)=>{Gt(t,"#0d0524","#1c0a3c"),t.globalCompositeOperation="lighter",X(24,()=>vn(t,e()*512,e()*1024,110+e()*130,["#7a1fa8","#b0286f","#2440b8","#0f7b86"][Math.floor(e()*4)],.42)),t.globalCompositeOperation="source-over",lr(t,e,170)},"bg-warp":(t,e)=>{Gt(t,"#040726","#1a1460"),X(95,()=>{let n=e()*512,i=e()*1024,s=50+e()*210,r=["#7fd4ff","#ffffff","#b48cff"][Math.floor(e()*3)];un(i,s,a=>{let o=t.createLinearGradient(0,a-s,0,a);o.addColorStop(0,"transparent"),o.addColorStop(1,r),t.globalAlpha=.85,t.fillStyle=o,t.fillRect(n,a-s,2+s/38,s),t.globalAlpha=1})})}};fa={"fx-confetti":{shape:"box"},"fx-hearts":{shape:"heart",colors:["#ff5a9b","#ff5a5f","#ffb3cf"],grav:3,up:3.5,size:.3,life:1.5},"fx-rockets":{shape:"star",colors:["#ffd34d","#4ad8ff","#ff7ac8","#ffffff"],speed:13,grav:7,up:5,size:.24,life:1.5,more:2},"fx-petals":{shape:"petal",colors:["#ffc3dc","#ff9cc4","#ffffff"],speed:5,grav:2.4,up:3,size:.26,life:2},"fx-flames":{shape:"flame",colors:["#ffd34d","#ff8a3d","#ff5a2f","#fff0b0"],speed:4.5,grav:-9,up:1.5,size:.34,life:1,more:2},"fx-snow":{shape:"ball",colors:["#ffffff","#d6f0ff"],speed:6,grav:3.2,up:3.5,size:.17,life:2},"fx-stardust":{shape:"star",colors:["#ffd34d","#fff3b8","#ffb300"],speed:7,grav:-1.5,up:1,size:.22,life:1.9,more:2},"fx-gumballs":{shape:"ball",colors:["#ff5a9b","#ffd34d","#4ad8ff","#7dff9a"],speed:8,grav:15,up:6,size:.24,life:1.5},"fx-popcorn":{shape:"puff",colors:["#fff8e0","#ffe9a0","#ffffff"],speed:7,grav:13,up:8,size:.36,life:1.5,more:2},"fx-bats":{shape:"bat",colors:["#8a5cf0","#5a3aa8","#c0a5ff"],speed:8,grav:-4,up:2,size:.42,life:1.6},"fx-ghostfire":{shape:"flame",colors:["#b05cff","#3fe0b0","#d8ffe9","#7a2fe0"],speed:4.5,grav:-9,up:1.5,size:.36,life:1.1,more:2},"fx-pixels":{shape:"box",colors:["#2fe06a","#b6ff5e","#00f0ff"],speed:8,grav:9,up:4,size:.22,life:1.3},"fx-bolts":{shape:"bolt",colors:["#ffe94d","#ffffff","#7fd4ff"],speed:12,grav:2,up:2,size:.4,life:.9,more:2},"fx-streamers":{shape:"strip",colors:["#ff5a5f","#ffc02e","#58c948","#2b9ff2"],speed:8,grav:5,up:6,size:.34,life:1.9},"fx-crowns":{shape:"crown",colors:["#ffd34d","#ffb300","#fff3b8"],speed:7,grav:9,up:7,size:.38,life:1.6,more:1.6},"fx-icechips":{shape:"gem",colors:["#c9f8ff","#5cc9f5","#ffffff"],speed:9,grav:14,up:5,size:.27,life:1.3},"fx-snowflakes":{shape:"flake",colors:["#ffffff","#bfeaff","#8fd4ff"],speed:6,grav:2,up:3,size:.38,life:2.2,more:2}},da={star:X(10,t=>{let e=Math.PI/2+t*Math.PI/5,n=t%2?.26:.6;return[Math.cos(e)*n,Math.sin(e)*n]}),heart:X(28,t=>{let e=t/28*6.283;return[Math.sin(e)**3*.56,(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e))*.036]}),petal:X(18,t=>{let e=t/18*6.283;return[Math.cos(e)*.55,Math.sin(e)*.3*(1+.35*Math.cos(e))]}),flame:X(22,t=>{let e=t/22*6.283;return[Math.sin(e)*.36*(1-.45*Math.cos(e)),Math.cos(e)*.6]}),puff:X(30,t=>{let e=t/30*6.283,n=.42+.13*Math.abs(Math.sin(e*2.5));return[Math.cos(e)*n,Math.sin(e)*n]}),bat:[[0,.12],[.1,.3],[.14,.12],[.4,.32],[.8,.26],[.62,-.12],[.44,0],[.3,-.18],[.14,-.06],[0,-.32],[-.14,-.06],[-.3,-.18],[-.44,0],[-.62,-.12],[-.8,.26],[-.4,.32],[-.14,.12],[-.1,.3]],bolt:[[.12,.62],[-.3,-.06],[-.03,-.06],[-.14,-.62],[.32,.12],[.05,.12]],strip:[[-.7,-.09],[.7,-.09],[.7,.09],[-.7,.09]],crown:[[-.5,-.36],[.5,-.36],[.6,.36],[.25,0],[0,.46],[-.25,0],[-.6,.36]],gem:[[0,.6],[.34,.1],[0,-.6],[-.34,.1]],flake:X(24,t=>{let e=t/24*6.283,n=[.62,.3,.16,.3][t%4];return[Math.cos(e)*n,Math.sin(e)*n]}),ball:X(16,t=>[Math.cos(t/16*6.283)*.5,Math.sin(t/16*6.283)*.5]),box:[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]}});var ei,jt,Tf,ws,Fo,Do,vh,_h=Lt(()=>{vf();$m();ei=Vd(bf(),1);cs();Uo();ua();jt=["#ff5a5f","#ff8a3d","#ffc02e","#b9d936","#58c948","#22c493","#1cbcc9","#2b9ff2","#4a78f5","#7c65f3","#ab5bf0","#e254cf","#ff5a9b"],Tf=2.3,ws=40,Fo=(t,e,n)=>t+(e-t)*n,Do=(t,e)=>1-Math.exp(-t*e),vh=class{constructor(e){this.r=new fh({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=Qs,this.scene=new $a,this.cam=new In(34,1,.5,260),this.scene.background=new Qe("#000"),this.blocks=[],this.loose=[],this.skin="plain",this.shake=0,this.camY=3,this.camX=0,this.zoom=1,this.time=0,this.bits=[],this.geo(),this.backdrop(),this.lights(),this.ground(),this.crane(),this.confettiPool(),this.flagMesh(),this.resize()}geo(){this.g={body:new rr(3,1.15,Tf,4,.17),trim:new rr(3.12,.16,Tf+.12,2,.07)},this.mats=jt.map(e=>({body:new ui({color:e,roughness:.5}),trim:new ui({color:new Qe(e).lerp(new Qe("#fff"),.5),roughness:.5})})),this.wrapMats={},this.moving=[]}look(e){let n=e%jt.length;if(this.skin==="plain")return this.mats[n];let i=n0[this.skin],s=this.skin+(i?"":n);if(this.wrapMats[s])return this.wrapMats[s];let r=new ys(mi(this.skin,jt[n]));return r.colorSpace=yn,r.anisotropy=4,r.wrapS=Ks,i0.has(this.skin)&&this.moving.push(r),this.wrapMats[s]={body:new ui({map:r,roughness:.45}),trim:i?new ui({color:i,roughness:.5}):this.mats[n].trim}}backdrop(){this.bgU={map:{value:null},off:{value:0},wide:{value:1}},this.bgT={};let e=new jn({depthTest:!1,depthWrite:!1,uniforms:this.bgU,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform sampler2D map;uniform float off,wide;varying vec2 v;void main(){gl_FragColor=texture2D(map,vec2((v.x-.5)*wide+.5,v.y+off));
#include <colorspace_fragment>
}`});this.bgMesh=new Kt(new Qi(2,2),e),this.bgMesh.frustumCulled=!1,this.bgMesh.renderOrder=-10,this.bgMesh.visible=!1,this.scene.add(this.bgMesh)}setBg(e){if(this.bg=e,this.bgMesh.visible=e!=="bg-black",!!this.bgMesh.visible){if(!this.bgT[e]){let n=new ys(ko(e));n.colorSpace=yn,n.wrapS=Yr,n.wrapT=Ks,this.bgT[e]=n}this.bgU.map.value=this.bgT[e]}}setFx(e){let n=this.fx=fa[e];this.bitGeo||={};let i=n.shape;this.bitMesh.geometry=this.bitGeo[i]||=i==="box"?new Kn(1,1,.3):i==="ball"?new fo(.5,1):new uo(new ta(da[i].map(([s,r])=>new ue(s,r))),{depth:.12,bevelEnabled:!1})}cheer(e,n,i,s={}){let{shape:r,more:a=1,...o}=this.fx;this.burst(e,n,Math.round(i*a),{...s,...o})}lights(){this.hemi=new go("#ffffff","#b9a6d8",1.9),this.scene.add(this.hemi);let e=this.sun=new vo("#fff3dc",2.8);e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.bias=-8e-4,e.shadow.normalBias=.03,Object.assign(e.shadow.camera,{left:-11,right:11,top:13,bottom:-13,near:1,far:50}),this.scene.add(e,e.target)}ground(){let e=new Kt(new rr(6,.45,4.4,3,.12),new ui({color:"#4a4a58",roughness:.8}));e.position.y=-.225,e.receiveShadow=!0,this.slab=e,this.scene.add(e);let n=document.createElement("canvas"),i=n.getContext("2d"),s=(n.width=n.height=128,i.createRadialGradient(64,64,0,64,64,64));s.addColorStop(0,"rgba(255,255,255,.9)"),s.addColorStop(.35,"rgba(255,255,255,.32)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,128,128);let r=new ys(n),a=(o,l,h,u)=>{let c=new Kt(new Qi(o,l),new Ki({map:r,transparent:!0,depthWrite:!1,blending:_o}));return c.position.set(0,h,u),c.visible=!1,this.scene.add(c),c};this.halo=a(17,17,4.4,-5),this.pool=a(13,9,-.02,0),this.pool.rotation.x=-Math.PI/2}crane(){this.rope=new Kt(new no(.05,.05,1,8),new ui({color:"#a9a9b8"})),this.hook=new Kt(new rr(.75,.32,.75,2,.1),new ui({color:"#ffc02e",roughness:.4})),this.hook.castShadow=!0,this.scene.add(this.rope,this.hook)}confettiPool(){this.bitMesh=new Qr(new Kn(1,1,.3),new Ki({color:"#fff"}),260),this.bitMesh.frustumCulled=!1,this.bitMesh.count=0;for(let e=0;e<260;e++)this.bitMesh.setColorAt(e,new Qe("#fff"));this.scene.add(this.bitMesh),this.tmp=new xn,this.setFx("fx-confetti")}burst(e,n,i,{colors:s=jt,speed:r=6,size:a=.17,up:o=3,life:l=1.1,grav:h=12,wide:u=1.4}={}){for(let c=0;c<i&&this.bits.length<260;c++){let f=Math.random()*6.28,d=r*(.35+Math.random()*.65);this.bits.push({x:e+(Math.random()-.5)*u*2,y:n,z:1.2*Math.random()+.4,vx:Math.cos(f)*d,vy:Math.abs(Math.sin(f))*d*.7+o,vz:Math.random()*3,r:f,vr:(Math.random()-.5)*14,life:l,max:l,s:a*(.6+Math.random()*.8),g:h,c:new Qe(s[Math.floor(Math.random()*s.length)])})}}dust(e,n,i=10){this.burst(e,n,i,{colors:["#ffffff","#f5e8d2","#e8ddf2"],speed:4.5,size:.24,up:.3,life:.55,grav:2})}flagMesh(){this.flagC=document.createElement("canvas"),this.flagC.width=512,this.flagC.height=96,this.flagT=new ys(this.flagC),this.flagT.colorSpace=yn,this.flag=new Jn;let e=new Kt(new Qi(4.6,.86),new Ki({map:this.flagT,transparent:!0,fog:!1}));e.position.set(-3.6,.5,-1.6),this.flag.add(e);let n=new Qr(new Kn(.5,.08,.05),new Ki({color:"#fff",fog:!1}),22),i=new xn;for(let s=0;s<22;s++)i.position.set(-9.5+s*.9,0,-1.6),i.updateMatrix(),n.setMatrixAt(s,i.matrix);this.flag.add(n),this.scene.add(this.flag),this.flag.visible=!1}setFlag(e){if(this.flag.visible=e>=3,!this.flag.visible)return;this.flag.position.y=e*1.15;let n=this.flagC.getContext("2d");n.clearRect(0,0,512,96),n.fillStyle="#ffd34d",n.beginPath(),n.roundRect(4,8,504,80,24),n.fill(),n.fillStyle="#1d1636",n.font='46px "Lilita One", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(`Your record: ${e}`,256,50),this.flagT.needsUpdate=!0}makeBlock(e,n){let i=new Jn,s=new Jn,r=this.look(e),a=n/3,o=n/3.1,l=new Kt(this.g.body,r.body),h=new Kt(this.g.trim,r.trim);return l.scale.set(a,1,o),h.scale.set(a,1,o),h.position.y=1.15/2-.06,l.castShadow=l.receiveShadow=h.receiveShadow=!0,s.add(l,h),s.position.y=1.15/2,i.add(s),this.scene.add(i),{g:i,inner:s,w:n,id:e,sq:0,sqV:0}}homeTower(e){this.blocks=e.map((n,i)=>Object.assign(this.makeBlock(i,n),{wait:.25+i*.2,fall:13,fv:0})),this.mirror=this.blocks.map((n,i)=>{let s=n.inner.clone();s.traverse(a=>{a.isMesh&&(a.material=a.material.clone(),a.material.transparent=!0,a.material.opacity=.34*Math.max(0,1-i/3.2),a.castShadow=a.receiveShadow=!1)});let r=new Jn;return r.scale.y=-1,r.add(s),this.scene.add(r),r})}homeStep(e){let n=this.time*.05%1;this.halo.material.color.setHSL(n,.85,.42),this.pool.material.color.setHSL(n,.85,.3);let i=this.cam.position;if(this.halo.position.set(-i.x*.16,4.2,-i.z*.16),this.halo.lookAt(i),this.halo.scale.setScalar(1+Math.sin(this.time*1.3)*.05),this.mote=(this.mote||0)-e,this.mote<0&&!this.calm){this.mote=.13;let r=Math.random()*6.28,a=2.4+Math.random()*3.6;this.bits.push({x:Math.cos(r)*a,y:-.4+Math.random()*4,z:Math.sin(r)*a,vx:0,vy:1+Math.random(),vz:0,r,vr:1.5,life:3.4,max:3.4,s:.07+Math.random()*.1,g:-.15,c:new Qe(jt[Math.floor(Math.random()*jt.length)])})}let s=Math.floor(this.time%3.6/.07);this.blocks.forEach((r,a)=>{if(r.fall>0){if((r.wait-=e)<=0&&(r.fv+=62*e,r.fall-=r.fv*e,r.fall<=0||this.calm)){r.fall=0;for(let o=0;o<=a;o++)this.blocks[o].sqV-=6/(1+(a-o));this.dust(r.shift||0,a*1.15,7)}}else s!==this.beat&&s===a&&this.blocks.every(o=>!o.fall)&&(r.sqV+=3.4)}),this.beat=s}setSkin(e){this.skin=e}reset(){for(let e of[...this.blocks,...this.loose])this.scene.remove(e.g);this.held&&this.scene.remove(this.held.g);for(let e of this.mirror||[])this.scene.remove(e);this.mirror=null,this.bits=[],this.blocks=[],this.loose=[],this.held=null,this.heldRef=null,this.world=null,this.fallen=null,this.zoom=1}rebuild(e){this.reset(),this.blocks=e.floors.map(n=>this.makeBlock(n.id,n.w))}placed(e,n){let i=this.held;if(this.held=null,this.heldRef=null,!i)return;this.blocks.push(i);let s=n.perfect?.5:.8;for(let r=0;r<5;r++){let a=this.blocks[this.blocks.length-1-r];a&&(a.sqV-=s*7/(1+r*.9))}this.dust(e.topX(),(e.n-1)*1.15+.05,n.perfect?6:12),this.shake=Math.max(this.shake,n.perfect?.05:.12)}physics(){let e=ei.default.Engine.create();e.gravity.y=1.5,e.positionIterations=8,this.world=e;let n=ei.default.Bodies.rectangle(0,.5*40*10,9e3,400,{isStatic:!0,friction:.9});ei.default.Composite.add(e.world,n),this.statics=[]}body(e,n,i,s,r){let a=ei.default.Bodies.rectangle(n*ws,-(i+1.15/2)*ws,e.w*ws,1.15*ws*.98,{isStatic:r,chamfer:{radius:5},friction:.45,restitution:.22,density:.001});return ei.default.Body.setAngle(a,-s),ei.default.Composite.add(this.world.world,a),a}setStatics(e,n){this.statics.length&&ei.default.Composite.remove(this.world.world,this.statics),this.statics=[];for(let i=Math.max(0,n-24);i<n;i++)this.statics.push(this.body(this.blocks[i],e.floorX(i),i*1.15,-e.slope(i),!0))}loosen(e,n,i,s,r){e.body=n,e.z=0,e.vz=(Math.random()-.35)*2.2,e.ry=0,e.vry=(Math.random()-.5)*2,this.loose.push(e),ei.default.Body.setVelocity(n,{x:i*ws/60,y:-s*ws/60}),ei.default.Body.setAngularVelocity(n,r/60)}missed(e,n){let i=this.held;this.held=null,this.heldRef=null,i&&(this.world||this.physics(),this.setStatics(e,e.n),this.loosen(i,this.body(i,n.x,n.y+.08,0,!1),n.dir*2.2,.5,n.dir*2.6),this.shake=.18,this.dust(n.x-n.dir,n.y,8))}collapse(e,n){this.world||this.physics(),this.held&&(this.scene.remove(this.held.g),this.held=null);let i=n.joint;this.setStatics(e,i),this.blocks.splice(i).forEach((r,a)=>{let o=a*1.15;this.loosen(r,this.body(r,e.floorX(i+a),(i+a)*1.15,-e.slope(i+a),!1),n.dir*Math.min(7,.9+o*.3),-o*.02,n.dir*.35)}),this.fallen={t:0,top:e.n*1.15,base:i*1.15},this.shake=.35}resize(){let e=innerWidth,n=innerHeight;this.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),this.r.setSize(e,n,!1),this.cam.aspect=e/n,this.cam.updateProjectionMatrix();let i=Math.tan(this.cam.fov*Math.PI/360);this.dist=Math.max(5.1/(i*this.cam.aspect),7.6/i)}update(e,n,{slow:i=1,home:s=!1,end:r=!1}={}){if(this.time+=n,!this.calm)for(let m of this.moving)m.offset.x=this.time*.12%1;let a=this.blocks.length;if(this.slab.visible=!s,this.halo.visible=this.pool.visible=s,s&&this.homeStep(n),!e.over&&e.block.state!=="gone"&&e.block.state!=="wait"){this.heldRef!==e.block&&(this.held&&this.scene.remove(this.held.g),this.held=this.makeBlock(e.block.id,e.block.w),this.heldRef=e.block,this.held.pop=0);let m=this.held,v=e.block.state==="swing";m.pop=Math.min(1,m.pop+n*7),m.g.scale.setScalar(.4+.6*m.pop*(2-m.pop)),m.g.position.set(e.block.x,e.block.y,0),m.g.rotation.z=v?-Math.cos(e.phase)*.07:m.g.rotation.z*.85,v&&(this.hookX=e.block.x,this.hookY=e.block.y+1.15+.2)}this.hookY2=Fo(this.hookY2??this.hookY,this.hookY+(this.held&&this.heldRef.state==="swing"?0:1.2),Do(12,n)),this.heldRef?.state==="swing"&&(this.hookY2=this.hookY),this.hook.position.set(this.hookX||0,this.hookY2||0,0),this.rope.position.set((this.hookX||0)*.86,(this.hookY2||0)+10,0),this.rope.scale.y=20,this.rope.rotation.z=Math.atan2((this.hookX||0)*.28,20),this.hook.visible=this.rope.visible=!e.over&&!s;for(let m=0;m<a;m++){let v=this.blocks[m],x=m*1.15;if(v.sqV+=(-260*v.sq-15*v.sqV)*n,v.sq=Math.max(-.3,Math.min(.3,v.sq+v.sqV*n)),v.g.visible=Math.abs(x-this.camY)<26*this.zoom,!v.g.visible)continue;v.shift=Fo(v.shift??e.floorX(m),e.floorX(m),Do(30,n)),v.g.position.set(v.shift,x+(v.fall||0),0),v.g.rotation.z=-e.slope(m),v.inner.scale.set(1-v.sq*.35,1+v.sq,1-v.sq*.35),v.fall&&v.wait>0&&(v.g.visible=!1);let b=this.mirror?.[m];b&&(b.visible=v.g.visible,b.position.set(v.shift,-x-(v.fall||0),0))}if(this.world&&this.loose.length){for(this.acc=Math.min(.05,(this.acc||0)+n*i);this.acc>=1/60;){ei.default.Engine.update(this.world,1e3/60),this.acc-=1/60;for(let m of this.loose){let v=m.body.speed;m.last-v>5&&this.onBump&&(this.onBump(Math.min(1,(m.last-v)/18)),m.last-v>9&&this.dust(m.g.position.x,m.g.position.y,4)),m.last=v}}for(let m of this.loose){let v=m.body.position,x=Math.min(1,m.body.speed/3)*n*i;m.z=Math.max(-3,Math.min(3.2,m.z+m.vz*x)),m.ry+=m.vry*x,m.inner.position.y=0,m.g.position.set(v.x/ws,-v.y/ws,m.z),m.g.rotation.set(0,m.ry,-m.body.angle),m.g.scale.setScalar(1)}this.fallen||(this.loose=this.loose.filter(m=>m.g.position.y>this.camY-24?!0:(this.scene.remove(m.g),ei.default.Composite.remove(this.world.world,m.body),!1)))}this.bgU.off.value=(this.camY*.012+(this.calm?0:this.time*(yh[this.bg]||0)))%1,this.bgU.wide.value=this.cam.aspect*1024/512,this.bits=this.bits.filter(m=>(m.life-=n)>0),this.bits.forEach((m,v)=>{m.vy-=m.g*n,m.x+=m.vx*n,m.y+=m.vy*n,m.z+=m.vz*n,m.vx*=1-1.6*n,m.r+=m.vr*n;let x=Math.min(1,m.life/m.max*2)*m.s;this.tmp.position.set(m.x,m.y,m.z),this.fx.shape==="flame"?this.tmp.rotation.set(0,m.r,0):this.fx.shape==="heart"?this.tmp.rotation.set(0,m.r*.5,Math.sin(m.r)*.4):this.tmp.rotation.set(m.r,m.r*.7,m.r),this.tmp.scale.setScalar(x),this.tmp.updateMatrix(),this.bitMesh.setMatrixAt(v,this.tmp.matrix),this.bitMesh.setColorAt(v,m.c)}),this.bitMesh.count=this.bits.length,this.bitMesh.instanceMatrix.needsUpdate=!0,this.bitMesh.instanceColor&&(this.bitMesh.instanceColor.needsUpdate=!0);let o=Math.max(3.4,e.n*1.15+.3),l=e.n?e.topX()*.35:0,h=1,u=5;if(s){let m=this.cam.aspect>.5;o=m?1.2:3,h=m?1.3:1.12,l=0}if(this.fallen){this.fallen.t+=n;let m=this.loose.map(v=>v.g.position.y).sort((v,x)=>v-x);o=Math.max(4.5,m[Math.floor(m.length*.6)]??4.5),r&&(o=Math.max(o-5.5,-2.6)),l=0,h=1.3,u=this.fallen.t<.5?1.5:4}this.camY=Fo(this.camY,o,Do(u,n)),this.camX=Fo(this.camX,l,Do(3,n)),this.zoom=Fo(this.zoom,h,Do(3,n)),this.shake=Math.max(0,this.shake-n*.9*(.3+this.shake));let c=this.dist*this.zoom,f=s?.3+Math.sin(this.time*.4)*.5:.3+Math.sin(this.time*.25)*.03,d=.13,p=this.calm?0:this.shake,_=(Math.random()-.5)*p*2,g=(Math.random()-.5)*p*2;this.cam.position.set(this.camX+Math.sin(f)*c+_,this.camY+Math.sin(d)*c+g,Math.cos(f)*c),this.cam.lookAt(this.camX+_,this.camY+g,0),this.sun.position.set(this.camX-7,this.camY+17,13),this.sun.target.position.set(this.camX,this.camY-1,0),this.r.render(this.scene,this.cam)}screen(e,n){let i=new z(e,n,Tf/2).project(this.cam);return[(i.x+1)/2*innerWidth,(1-i.y)/2*innerHeight]}}});function tM(t,e){let n=e*Ef(t);for(let i of t){if(n<Af[i.kind])return i;n-=Af[i.kind]}return t.at(-1)}function nM(t){let e=t*100;for(let[n,i]of Object.entries(On)){if(e<i.pct)return n;e-=i.pct}return"common"}function l0(t,e,n=Math.random){let i=hr.find(l=>l.id===e);if(!i||!Ts(t))return null;t.bucks-=Oo;let s=nM(n());if(s==="bonus")return t.bucks+=s0,{pack:i,rarity:s,item:null,dupe:!1,back:s0};let r=tM(a0(i,s),n()),a=t.owned.includes(r.id),o=a?On[s].back:0;return a?t.bucks+=o:t.owned.push(r.id),{pack:i,rarity:s,item:r,dupe:a,back:o}}var On,Oo,s0,r0,Ts,Oe,Vt,En,Af,pa,hr,As,a0,Ef,bh,cr,iM,sM,rM,aM,o0,c0,Cf,Ii,h0,Bo=Lt(()=>{On={common:{name:"Common",pct:50,color:"#b7b5c8",back:10},uncommon:{name:"Uncommon",pct:25,color:"#58c948",back:20},rare:{name:"Rare",pct:15,color:"#2b9ff2",back:30},legendary:{name:"Legendary",pct:5,color:"#ffd34d",back:50},bonus:{name:"Bonus",pct:5,color:"#ff5a9b"}},Oo=100,s0=200,r0=100,Ts=t=>t.bucks>=Oo,Oe=(t,e,n)=>({kind:"wrap",id:t,name:e,rarity:n}),Vt=(t,e,n)=>({kind:"bg",id:"bg-"+t,name:e,rarity:n}),En=(t,e,n)=>({kind:"fx",id:"fx-"+t,name:e,rarity:n}),Af={wrap:1,bg:.5,fx:.5},pa={wrap:{name:"Wraps",one:"wrap",slot:"skin",first:{kind:"wrap",id:"plain",name:"Plain"}},bg:{name:"Backgrounds",one:"background",slot:"bg",first:{kind:"bg",id:"bg-black",name:"Black"}},fx:{name:"Effects",one:"effect",slot:"fx",first:{kind:"fx",id:"fx-confetti",name:"Confetti"}}},hr=[{id:"party",name:"Party pack",a:"#ff5a9b",b:"#ff8a3d",items:[Oe("stripes","Stripes","common"),Oe("dots","Dots","common"),Oe("checks","Checks","common"),Oe("zigzag","Zigzag","uncommon"),Oe("confetti","Confetti","uncommon"),Oe("disco","Disco","rare"),Oe("rainbow","Rainbow","legendary"),Vt("sunset","Sunset","uncommon"),Vt("lights","Party lights","rare"),Vt("fireworks","Firework night","legendary"),En("hearts","Hearts","common"),En("rockets","Star pop","rare")]},{id:"wild",name:"Wild pack",a:"#58c948",b:"#1c9c7c",items:[Oe("bricks","Bricks","common"),Oe("leaves","Leaves","common"),Oe("waves","Waves","common"),Oe("tiger","Tiger","uncommon"),Oe("melon","Watermelon","uncommon"),Oe("lava","Lava","rare"),Oe("dragon","Gold dragon","legendary"),Vt("forest","Firefly forest","uncommon"),Vt("ocean","Deep ocean","rare"),Vt("aurora","Northern lights","legendary"),En("petals","Petals","common"),En("flames","Flames","rare")]},{id:"cosmic",name:"Cosmic pack",a:"#4a78f5",b:"#ab5bf0",items:[Oe("stars","Stars","common"),Oe("grid","Grid","common"),Oe("bubbles","Bubbles","common"),Oe("circuit","Circuit","uncommon"),Oe("moon","Moon","uncommon"),Oe("comet","Comet","rare"),Oe("galaxy","Galaxy","legendary"),Vt("night","Starry night","uncommon"),Vt("nebula","Nebula","rare"),Vt("warp","Warp speed","legendary"),En("snow","Snow","common"),En("stardust","Stardust","rare")]},{id:"snack",name:"Snack pack",a:"#ffb02e",b:"#e8542e",items:[Oe("cookie","Cookie","common"),Oe("sprinkles","Sprinkles","common"),Oe("picnic","Picnic","common"),Oe("pizza","Pizza","uncommon"),Oe("donut","Donut","uncommon"),Oe("sushi","Sushi","rare"),Oe("swirl","Candy swirl","legendary"),Vt("candyland","Candy land","uncommon"),Vt("soda","Soda fizz","rare"),Vt("chocolate","Chocolate falls","legendary"),En("gumballs","Gumballs","common"),En("popcorn","Popcorn","rare")]},{id:"spooky",name:"Spooky pack",a:"#8a3fe0",b:"#2f1b4f",items:[Oe("cobweb","Cobwebs","common"),Oe("bones","Bones","common"),Oe("bats","Bats","common"),Oe("pumpkin","Pumpkin","uncommon"),Oe("mummy","Mummy","uncommon"),Oe("slime","Slime","rare"),Oe("ghostfire","Ghost fire","legendary"),Vt("haunted","Haunted woods","uncommon"),Vt("batcave","Bat cave","rare"),Vt("storm","Lightning storm","legendary"),En("bats","Bats","common"),En("ghostfire","Ghost fire","rare")]},{id:"gamer",name:"Gamer pack",a:"#16c47f",b:"#1b2a6b",items:[Oe("pixels","Pixels","common"),Oe("arrows","Arrows","common"),Oe("puzzle","Puzzle blocks","common"),Oe("buttons","Buttons","uncommon"),Oe("pixelhearts","Pixel hearts","uncommon"),Oe("glitch","Glitch","rare"),Oe("holo","Hologram","legendary"),Vt("pixelsky","Pixel sky","uncommon"),Vt("circuitcity","Circuit city","rare"),Vt("cyber","Cyber rain","legendary"),En("pixels","Pixels","common"),En("bolts","Bolts","rare")]},{id:"sports",name:"Sports pack",a:"#ff5a5f",b:"#a3222f",items:[Oe("basketball","Basketball","common"),Oe("soccer","Soccer","common"),Oe("racing","Racing stripes","common"),Oe("baseball","Baseball","uncommon"),Oe("football","Football","uncommon"),Oe("lacrosse","Lacrosse","rare"),Oe("champion","Champion","legendary"),Vt("stadium","Stadium","uncommon"),Vt("court","Home court","rare"),Vt("champions","Champions","legendary"),En("streamers","Streamers","common"),En("crowns","Crowns","rare")]},{id:"frozen",name:"Frozen pack",a:"#5cc9f5",b:"#2b6fd0",items:[Oe("flakes","Snowflakes","common"),Oe("candycane","Candy cane","common"),Oe("sweater","Sweater","common"),Oe("icicles","Icicles","uncommon"),Oe("plaid","Winter plaid","uncommon"),Oe("ice","Cracked ice","rare"),Oe("diamond","Diamond","legendary"),Vt("snowfall","Snowfall","uncommon"),Vt("icecave","Ice cave","rare"),Vt("crystal","Crystal storm","legendary"),En("icechips","Ice chips","common"),En("snowflakes","Snowflakes","rare")]}],As=hr.flatMap(t=>t.items),a0=(t,e)=>t.items.filter(n=>n.rarity===e),Ef=t=>t.reduce((e,n)=>e+Af[n.kind],0);bh=(t,e)=>["common","uncommon","rare","legendary"].reduce((n,i)=>{let s=a0(t,i);return n+On[i].pct*Ef(s.filter(r=>r.kind===e))/Ef(s)},0);cr=1,iM=10,sM=5,rM=5,aM=25,o0=(t,e,n=0)=>Math.floor((n+t.floors)/cr)-Math.floor(n/cr)+t.glues*rM+(t.floors>=sM?iM:0)+(e?aM:0);c0=25,Cf=t=>[Math.ceil(t/2),t,t*2],Ii=(t,e)=>Cf(e).filter(n=>t>=n).length,h0=(t,e,n)=>Math.min(20,Math.floor(t/e*10))+(n?10:0)});async function Sh(){let t=4*Cs,e=Math.round(oM*Es),n=new OfflineAudioContext(2,e+Math.round(t*Es),Es),i=zn(42),s=n.createBiquadFilter(),r=n.createGain();s.type="lowpass",s.frequency.value=5200,s.Q.value=.3;let a=n.createDynamicsCompressor();a.threshold.value=-24,a.ratio.value=3,a.attack.value=.01,a.release.value=.25,s.connect(a),a.connect(r),r.connect(n.destination);let o=n.createConvolver(),l=n.createGain(),h=n.createBuffer(2,Es*1.8,Es);for(let T=0;T<2;T++){let E=h.getChannelData(T),I=0;for(let P=0;P<E.length;P++)I+=(i()*2-1-I)*.35,E[P]=I*(1-P/E.length)**3.2}o.buffer=h,l.gain.value=.3,o.connect(l),l.connect(s);let u=n.createBuffer(1,Es*2,Es),c=u.getChannelData(0);for(let T=0;T<c.length;T++)c[T]=i()*2-1;let f=(T,E=0)=>{let I=n.createGain(),P=n.createStereoPanner(),N=n.createGain();return P.pan.value=E,N.gain.value=T,I.connect(P),P.connect(s),P.connect(N),N.connect(o),I},d=f(.55,-.12),p=f(.9,.22),_=f(.05),g=f(.25,.05),m=(T,E,I,P,N)=>{T.gain.setValueAtTime(1e-4,E),T.gain.exponentialRampToValueAtTime(I,E+P),T.gain.exponentialRampToValueAtTime(1e-4,E+N)},v=(T,E,I,P)=>{let N=Rf(T),k=n.createOscillator(),F=n.createOscillator(),D=n.createGain(),$=n.createGain();k.frequency.value=N,F.frequency.value=N,k.detune.value=(i()-.5)*7,D.gain.setValueAtTime(N*1.3,E),D.gain.exponentialRampToValueAtTime(N*.12,E+.5),F.connect(D),D.connect(k.frequency),$.gain.setValueAtTime(1e-4,E),$.gain.exponentialRampToValueAtTime(I,E+.012),$.gain.exponentialRampToValueAtTime(I*.16,E+P),$.gain.exponentialRampToValueAtTime(1e-4,E+P+.5),k.connect($),$.connect(d);for(let H of[k,F])H.start(E),H.stop(E+P+.55)},x=(T,E,I)=>{for(let[P,N,k]of[[1,I,1.7],[2,I*.28,.9],[4,I*.09,.35]]){let F=n.createOscillator(),D=n.createGain();F.frequency.value=Rf(T)*P,m(D,E,N,.008,k),F.connect(D),D.connect(p),F.start(E),F.stop(E+k+.05)}},b=(T,E,I,P)=>{let N=n.createOscillator(),k=n.createBiquadFilter(),F=n.createGain();N.type="triangle",N.frequency.value=Rf(T),k.type="lowpass",k.frequency.value=420,m(F,E,I,.02,P),N.connect(k),k.connect(F),F.connect(_),N.start(E),N.stop(E+P+.05)},S=(T,E,I,P,N)=>{let k=n.createBufferSource(),F=n.createBiquadFilter(),D=n.createGain();k.buffer=u,F.type=P,F.frequency.value=N,m(D,T,E,.006,I),k.connect(F),F.connect(D),D.connect(g),k.start(T,i()),k.stop(T+I+.02)},M=(T,E)=>{let I=n.createOscillator(),P=n.createGain();I.frequency.setValueAtTime(105,T),I.frequency.exponentialRampToValueAtTime(44,T+.13),m(P,T,E,.006,.26),I.connect(P),P.connect(g),I.start(T),I.stop(T+.3)};for(let T=0;T<u0;T++){let E=T*4*Cs+.01,I=F=>E+uM(F)*Cs+i()*.012,P=lM[T%8],N=T>=8,k=(F,D,$,H)=>Mh[F][1].forEach((Z,se)=>v(Z,I(D)+se*.017,$*(.9+i()*.2),H*Cs));P.length===1?(k(P[0],0,.15,3.4),k(P[0],2.5,.1,2.2),b(Mh[P[0]][0],I(0),.13,1.9*Cs),b(Mh[P[0]][0]+(P[0]==="C"?12:7),I(2.5),.09,1.3*Cs)):P.forEach((F,D)=>{k(F,D*2,.14,2.6),b(Mh[F][0],I(D*2),.12,1.7*Cs)});for(let[F,D]of(N?hM:cM)[T%8])x(D,I(F),N?.12:.15);M(I(0),.13),M(I(2.5),.07),S(I(1),.05,.2,"bandpass",1900),S(I(3),.055,.22,"bandpass",1900);for(let F=0;F<4;F+=.5)S(I(F),F%1?.011:.018,.06,"highpass",4200)}let y=await n.startRendering(),w=new AudioBuffer({length:e,numberOfChannels:2,sampleRate:Es}),A=0;for(let T=0;T<2;T++){let E=y.getChannelData(T),I=w.getChannelData(T);for(let P=0;P<e;P++)I[P]=E[P]+(e+P<E.length?E[e+P]:0),A=Math.max(A,Math.abs(I[P]))}for(let T=0;T<2;T++){let E=w.getChannelData(T);for(let I=0;I<e;I++)E[I]*=.7/A}return w}var Cs,u0,Es,Rf,oM,Mh,lM,cM,hM,uM,Pf=Lt(()=>{cs();Cs=60/76,u0=16,Es=32e3,Rf=t=>440*2**((t-69)/12),oM=u0*4*Cs,Mh={F:[41,[57,60,64,67]],Em:[40,[55,59,62,64]],Dm:[38,[53,57,60,64]],C:[36,[52,55,59,62]],A:[45,[55,59,61,64]],G:[43,[53,57,60,62]]},lM=[["F"],["Em"],["Dm"],["C"],["F"],["Em","A"],["Dm","G"],["C"]],cM=[[[0,76],[1.5,74],[2,72],[3,67]],[[.5,71],[1.5,74],[2,71]],[[0,72],[1.5,69],[2,72],[3,76]],[[0,74],[2,67]],[[0,81],[1,79],[1.5,76],[2.5,72]],[[0,74],[1.5,76],[2.5,73]],[[0,77],[1,76],[2,74],[3,69]],[[0,71],[1,67],[2,64]]],hM=[[],[[2,79],[2.5,76]],[],[[1.5,79],[2,83],[3,79]],[[0,84],[1.5,79]],[],[[0,81],[1.5,77],[2,74]],[[0,76],[2,72]]],uM=t=>t%1===.5?Math.floor(t)+.6:t});function f0(t){t!==wh&&(wh=t,Lf())}function Lf(){Ps&&Ps.gain.setTargetAtTime(zo?wh*.62:0,Dt.currentTime,wh?.5:.22)}async function dM(){Ps=Dt.createGain(),Ps.gain.value=0,Ps.connect(Dt.destination);try{let t=await fM;if(!t)return;ga=Dt.createBufferSource(),ga.buffer=t,ga.loop=!0,ga.connect(Ps),ga.start(),Lf()}catch{}}function p0(t){Dt&&(t?Dt.suspend():Dt.resume())}function Nf(t){zo=t,ur&&(ur.gain.value=t?.55:0),Lf()}function $n(){try{if(!Dt){Dt=new(window.AudioContext||window.webkitAudioContext);let t=Dt.createDynamicsCompressor();ur=Dt.createGain(),ur.gain.value=zo?.55:0,ur.connect(t),t.connect(Dt.destination),If=Dt.createBuffer(1,Dt.sampleRate,Dt.sampleRate);let e=If.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;dM()}Dt.state==="suspended"&&Dt.resume()}catch{}}function nn(t,e,{type:n="sine",vol:i=.3,to:s=t,at:r=0}={}){if(!Dt||!zo)return;let a=Dt.currentTime+r,o=Dt.createOscillator(),l=Dt.createGain();o.type=n,o.frequency.setValueAtTime(t,a),o.frequency.exponentialRampToValueAtTime(Math.max(20,s),a+e),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(i,a+.008),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l),l.connect(ur),o.start(a),o.stop(a+e+.02)}function ma(t,{f:e=800,to:n=e,q:i=.8,vol:s=.3,type:r="lowpass",at:a=0}={}){if(!Dt||!zo)return;let o=Dt.currentTime+a,l=Dt.createBufferSource(),h=Dt.createBiquadFilter(),u=Dt.createGain();l.buffer=If,l.loop=!0,h.type=r,h.Q.value=i,h.frequency.setValueAtTime(e,o),h.frequency.exponentialRampToValueAtTime(n,o+t),u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(s,o+Math.min(.02,t/4)),u.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(h),h.connect(u),u.connect(ur),l.start(o,Math.random()*.5),l.stop(o+t+.02)}function sn(t){try{window.ReactNativeWebView?window.ReactNativeWebView.postMessage(JSON.stringify({type:"haptic",kind:t})):navigator.vibrate?.({light:10,medium:22,heavy:[40,30,90]}[t])}catch{}}var fM,ga,Ps,wh,d0,Dt,ur,zo,If,pM,Rs,We,Wo=Lt(()=>{Pf();fM=Sh().catch(()=>null),ga=null,Ps=null,wh=0;d0=()=>ga&&Ps?Ps.gain.value:0;Dt=null,ur=null,zo=!0,If=null;pM=[0,2,4,7,9],Rs=t=>392*2**((pM[t%5]+12*Math.floor(t/5))/12),We={drop:()=>nn(520,.12,{type:"triangle",vol:.1,to:260}),land:(t=.5)=>{nn(150,.16,{vol:.5,to:58}),ma(.09,{f:900,to:200,vol:.2+.2*t})},perfect:t=>{let e=Math.min(t-1,14);nn(Rs(e),.5,{type:"triangle",vol:.26}),nn(Rs(e)*2,.35,{vol:.1,at:.03}),nn(Rs(e+2),.5,{type:"triangle",vol:.14,at:.07})},glue:()=>[0,2,4,5,7].forEach((t,e)=>nn(Rs(t+3),.4,{type:"triangle",vol:.2,at:e*.06})),miss:()=>{nn(300,.4,{type:"sawtooth",vol:.12,to:90}),nn(150,.12,{vol:.3,to:70})},creak:t=>{let e=90+Math.random()*50;nn(e,.22,{type:"sawtooth",vol:.05+.05*t,to:e*1.35})},wind:()=>ma(1.6,{f:300,to:900,q:3,vol:.22,type:"bandpass"}),crash:()=>{ma(1.5,{f:1200,to:90,vol:.55}),nn(85,.9,{vol:.5,to:28}),["0","1","2","3"].forEach((t,e)=>nn(500+Math.random()*400,.5,{type:"triangle",vol:.07,to:160,at:e*.09}))},bump:t=>{nn(110+Math.random()*60,.12,{vol:Math.min(.4,t),to:50}),ma(.07,{f:700,to:200,vol:Math.min(.25,t)})},record:()=>[0,2,4,5,7,9,10].forEach((t,e)=>nn(Rs(t+2),.55,{type:"triangle",vol:.2,at:e*.075})),slice:t=>{ma(t+.05,{f:1500,to:8500,q:2.2,vol:.5,type:"bandpass"}),nn(1400,t,{vol:.05,to:3800})},pop:()=>{nn(170,.28,{vol:.6,to:42}),ma(.4,{f:5e3,to:500,vol:.32}),[0,2,4,7,9].forEach((t,e)=>nn(Rs(t+1),.7,{type:"triangle",vol:.17,at:.05+e*.055}))},tick:t=>nn(900+t*500,.035,{type:"square",vol:.05+t*.05}),win:t=>[[0,2,4],[0,2,4,5],[0,2,4,5,7,9],[0,2,4,5,7,9,10,12,14]][t].forEach((e,n)=>{nn(Rs(e+1),.6,{type:"triangle",vol:.22,at:n*.08}),t>2&&nn(Rs(e+1)*2,.5,{vol:.09,at:n*.08+.04})}),tap:()=>nn(620,.06,{type:"triangle",vol:.12})}});function Ff(t){return`<span class="pack" style="--a:${t.a};--b:${t.b}"><span class="top"></span><span class="bod"><b class="big">${t.name.replace(" ","<br>")}</b><canvas width="120" height="120" data-emblem="${t.items.find(e=>e.kind==="wrap"&&e.rarity==="legendary").id}" data-c="${t.a}"></canvas></span></span>`}function Df(t){t.querySelectorAll("[data-emblem]").forEach(e=>{let n=e.getContext("2d");n.beginPath(),n.roundRect(0,0,120,120,28),n.clip(),n.drawImage(mi(e.dataset.emblem,e.dataset.c),148,0,184,184,0,0,120,120),n.fillStyle="rgba(29,22,54,.28)",n.fillRect(0,100,120,20),n.fillStyle="rgba(255,255,255,.55)",n.beginPath(),n.roundRect(14,9,92,10,5),n.fill()})}function gM(){let t=Wt("wheel"),e=t.getContext("2d"),n=300;t.width=t.height=n*2,e.translate(n,n);for(let i of g0){let s=i.at*dr-Math.PI/2,r=s+i.size*dr,a=On[i.k];e.fillStyle=a.color,e.beginPath(),e.moveTo(0,0),e.arc(0,0,n-14,s,r),e.fill(),e.strokeStyle="#fff",e.lineWidth=5,e.stroke(),e.save(),e.rotate((s+r)/2),e.fillStyle="#1d1636",e.textAlign="right",e.textBaseline="middle";let o=i.size<.1;e.font=`${o?27:31}px "Lilita One",sans-serif`,e.fillText(`${a.name} ${a.pct}%`,n-34,0),e.restore()}e.strokeStyle="#fff",e.lineWidth=14,e.beginPath(),e.arc(0,0,n-10,0,dr),e.stroke(),e.fillStyle="#1d1636";for(let i=0;i<20;i++)e.beginPath(),e.arc(Math.cos(i/20*dr-Math.PI/2)*(n-10),Math.sin(i/20*dr-Math.PI/2)*(n-10),5,0,dr),e.fill()}function Uf(t,e,{x:n=innerWidth/2,y:i=innerHeight*.42,aim:s=null,speed:r=770,life:a=1.5,size:o=15}={}){let l=Wt("sparks"),h=l.getContext("2d");if((l.width!==innerWidth||l.height!==innerHeight)&&(l.width=innerWidth,l.height=innerHeight),Go)return;let u=pr.length;for(let d=0;d<e;d++){let p=s===null?Math.random()*dr:s+(Math.random()-.5)*1.5,_=r*(.2+Math.random()*.8);pr.push({x:n,y:i,vx:Math.cos(p)*_,vy:Math.sin(p)*_-160,r:p,l:a*(.6+Math.random()*.4),s:o*(.4+Math.random()*.6),c:t[d%t.length]})}if(u)return;let c=performance.now(),f=d=>{let p=Math.min(.04,(d-c)/1e3);c=d,h.clearRect(0,0,l.width,l.height),pr=pr.filter(_=>(_.l-=p)>0);for(let _ of pr)_.vy+=760*p,_.vx*=1-p,_.x+=_.vx*p,_.y+=_.vy*p,_.r+=8*p,h.save(),h.translate(_.x,_.y),h.rotate(_.r),h.globalAlpha=Math.min(1,_.l*2),h.fillStyle=_.c,h.fillRect(-_.s/2,-_.s/3,_.s,_.s*.66),h.restore();pr.length&&requestAnimationFrame(f)};requestAnimationFrame(f)}function Of(t){for(let e of["rip","spin","won"])Wt(e).hidden=e!==t;Wt("open").dataset.step=t}function y0(t,e){Is++,Li=t,kf=!1,pr=[],Wt("open").hidden=!1,Wt("open").style.setProperty("--glow","#fff"),e(-t.back),Of("rip"),Wt("ripPack").innerHTML=`<em id="beam"></em>${Ff(t.pack)}<em id="seam"></em><em id="blade"></em>`,Df(Wt("ripPack")),Wt("ripPack").className="",Wt("ripTip").textContent="Tap to cut it open!",Li.show=e}function Bf(){if(kf)return;kf=!0;let t=Wt("ripPack"),e=Is,n=s=>()=>{e===Is&&s()};Wt("ripTip").textContent="";let i=t.querySelector(".bod").getBoundingClientRect();if(t.className="cut",sn("light"),Go){We.pop(),setTimeout(n(m0),150);return}setTimeout(n(()=>{We.slice((fr.to-fr.from)/1e3);let s=performance.now(),r=a=>{if(e!==Is)return;let o=(a-s)/(fr.to-fr.from);o>=1||(Uf(["#fff","#ffe28a",Li.pack.a],4,{x:i.left+i.width*Math.max(0,o),y:i.top,aim:-2.5,speed:520,life:.5,size:8}),requestAnimationFrame(r))};requestAnimationFrame(r)}),fr.from),setTimeout(n(()=>{We.pop(),sn("heavy"),Uf([Li.pack.a,Li.pack.b,"#fff","#ffe28a"],110,{y:i.top,aim:-Math.PI/2,speed:1e3,life:1.7})}),fr.pop),setTimeout(n(m0),fr.done)}function m0(){gM(),Wt("wheel").style.transform="rotate(0)",Wt("spinGo").disabled=!1,Of("spin")}function x0(){let t=Wt("spinGo"),e=Is;if(t.disabled)return;t.disabled=!0;let n=g0.find(h=>h.k===Li.rarity),i=1-(n.at+n.size*(.06+Math.random()*.88)),s=(Go?1:6)+i,r=Go?900:5200,a=performance.now(),o=0,l=h=>{if(e!==Is)return;let u=Math.min(1,Math.max(0,(h-a)/r)),c=s*(1-(1-u)**3.4);Wt("wheel").style.transform=`rotate(${c*360}deg)`;let f=Math.floor(c*20);f!==o&&(o=f,We.tick(u),Wt("pin").animate?.([{transform:"rotate(-14deg)"},{transform:"none"}],90)),u<1?requestAnimationFrame(l):setTimeout(()=>e===Is&&yM(),Go?100:550)};requestAnimationFrame(l)}function yM(){let{rarity:t,item:e,dupe:n,back:i}=Li,s=On[t];Wt("open").style.setProperty("--glow",s.color),Of("won"),Wt("wonRar").textContent=s.name,Wt("wonName").textContent=e?e.name:`+${i} bucks`,Wt("wonArt").replaceChildren(...e&&e.kind!=="wrap"?[Object.assign(xh(e,"#000",jt),{className:"pic"})]:e?[2,1,0].map(a=>{let o=mi(e.id,jt[[0,7,4][a]]);return o.style.width=200-a*26+"px",o}):[Object.assign(document.createElement("span"),{className:"coin huge big",textContent:"B"})]),Wt("wonSub").textContent=e?n?`You already have it, so you get ${i} bucks back.`:`New ${pa[e.kind].one} from the ${Li.pack.name}!`:"That's enough for two more packs!",Wt("wear").hidden=!e,Wt("wear").textContent=e?.kind==="wrap"?"Put it on":"Use it",Li.show(0);let r={common:0,uncommon:1,rare:2,bonus:2,legendary:3}[t];We.win(r),sn(r>1?"heavy":"medium"),Uf(t==="legendary"?["#ffd34d","#fff","#ffb300"]:[s.color,"#fff"],30+r*60)}function zf(){Is++,Wt("open").hidden=!0}var Wt,dr,mM,g0,Go,fr,Li,kf,pr,Is,Vo,v0=Lt(()=>{Bo();ua();Uo();_h();Wo();Wt=t=>document.getElementById(t),dr=Math.PI*2,mM=["common","legendary","uncommon","bonus","rare"],g0=(()=>{let t=0;return mM.map(e=>{let n={k:e,at:t,size:On[e].pct/100};return t+=n.size,n})})(),Go=matchMedia("(prefers-reduced-motion:reduce)").matches,fr={from:130,to:500,pop:590,done:1350},Li=null,kf=!1,pr=[],Is=0;Vo=()=>Li});function _0(t){let e=Gf();if(!t||typeof t!="object")return e;for(let s of["best","bestStreak","mostPerfects","total","games","bucks"])Number.isFinite(t[s])&&t[s]>=0&&(e[s]=Math.floor(t[s]));Array.isArray(t.last)&&(e.last=t.last.filter(Number.isFinite).slice(-10)),t.daily&&typeof t.daily.date=="string"&&Number.isFinite(t.daily.best)&&(e.daily={date:t.daily.date,best:t.daily.best}),t.packs>0&&(e.bucks+=Math.floor(t.packs)*100);let n=Array.isArray(t.owned)?t.owned:[["stripes",8],["dots",15],["bricks",25],["stars",40]].filter(([,s])=>e.best>=s).map(([s])=>s);e.owned=[...new Set(n)].filter(s=>As.some(r=>r.id===s));for(let s of["bg","fx"])e.owned.includes(t[s])&&t[s].startsWith(s+"-")&&(e[s]=t[s]);if(typeof t.skin=="string"&&(e.skin=e.owned.includes(t.skin)&&As.find(s=>s.id===t.skin).kind==="wrap"?t.skin:"plain"),typeof t.sound=="boolean"&&(e.sound=t.sound),e.premium=t.premium===!0,t.arcade&&typeof t.arcade=="object")for(let[s,r]of Object.entries(t.arcade))r&&r.best>=0&&r.plays>=0&&(e.arcade[s]={best:Math.floor(r.best),plays:Math.floor(r.plays)});if(Number.isInteger(t.grade)&&t.grade>=1&&t.grade<=8&&(e.grade=t.grade),t.learn&&typeof t.learn=="object")for(let[s,r]of Object.entries(t.learn))Array.isArray(r)&&r.length===2&&r.every(a=>Number.isInteger(a)&&a>=0)&&(e.learn[s]=r);let i=t.pending;return i&&typeof i=="object"&&(i.id?typeof i.id=="string"&&i.score>=0:i.run&&["floors","bestStreak","perfects"].every(s=>i.run[s]>=0))&&(e.pending=i),e}function M0(){return _0(b0.saved)}function gn(t){b0.save(t).then(e=>{ya=e},()=>{ya=!1})}function Ho(){window.MGRounds&&MGRounds.end()}function Vf(t,e,n,i=mr()){let s={best:e.floors>t.best&&e.floors>0,streak:e.bestStreak>t.bestStreak&&e.bestStreak>1,daily:!1},r=t.best;t.best=Math.max(t.best,e.floors),t.bestStreak=Math.max(t.bestStreak,e.bestStreak),t.mostPerfects=Math.max(t.mostPerfects,e.perfects);let a=o0({glues:0,...e},s.best,t.total);return t.total+=e.floors,t.games++,t.last=[...t.last,e.floors].slice(-10),n&&(t.daily.date!==i&&(t.daily={date:i,best:0}),s.daily=e.floors>t.daily.best,t.daily.best=Math.max(t.daily.best,e.floors)),t.bucks+=a,{...s,before:r,bucks:a}}var Wf,mr,Gf,ya,b0,Xo=Lt(()=>{Bo();Wf="one-more-floor:v2",mr=(t=new Date)=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`,Gf=()=>({best:0,bestStreak:0,mostPerfects:0,total:0,games:0,last:[],daily:{date:"",best:0},skin:"plain",bg:"bg-black",fx:"fx-confetti",bucks:r0,owned:[],sound:!0,arcade:{},premium:!1,grade:0,learn:{},pending:null});ya=!0,b0=globalThis.OMF_SITE});function w0(t,e){let n=zn(e),i={r:n,score:0,over:!1,why:"",t:0,ev:[],pick:s=>s[Math.floor(n()*s.length)]};return t.make(i),i}function T0(t,e,n){e.t+=xa,t.step(e,xa,n),n.tap=n.up=n.click=!1,n.swipe=null}function A0(t,e){e.over=!1,e.why="",e.ev.length=0,t.revive(e)}var Fn,Ni,xa,dt,S0,je,Ee,Nt,Ah,qo=Lt(()=>{cs();Fn=400,Ni=700,xa=1/60,dt=(t,e,n)=>Math.max(e,Math.min(n,t)),S0=(t,e)=>(t%e+e)%e,je=(t,e)=>Array.from({length:t},(n,i)=>e(i)),Ee=(t,e,n=200,i=300,s={})=>t.ev.push({k:e,x:n,y:i,...s}),Nt=(t,e,n,i)=>{t.over||(t.over=!0,t.why=i,Ee(t,"dead",e,n))},Ah=()=>({x:200,y:600,down:!1,tap:!1,up:!1,click:!1,swipe:null})});var xM,Rh,E0,vM,ki,C0,Eh,$o,Ch,R0,P0,is,Yo,I0=Lt(()=>{qo();xM=50,Rh=(t,e)=>{let n=t.w/2+75,i=Math.ceil((Fn+2*n)/t.gap)*t.gap;return je(Math.round(i/t.gap),s=>S0(t.off+t.v*e+s*t.gap,i)-n)},E0=(t,e,n,i=15)=>t.v!==0&&Rh(t,n).some(s=>Math.abs(s-e)<t.w/2+i),vM=(t,e)=>[.3,.7,1.1].some(n=>Rh(t,e+n).some(i=>i>-165&&i<565)),ki={revive(t){for(;t.n>0&&t.lanes[t.n].v;)t.n--;t.py=t.n,t.px=25+t.c*50,t.cam=Math.max(0,t.n-1)},id:"hop",name:"Road Hop",tip:"Tap to hop. Swipe left or right to move over.",unit:"rows",good:40,make(t){t.lanes=[],t.c=4,t.n=1,t.px=225,t.py=1,t.cam=0,t.wait=0,t.roads=0,ki.grow(t)},grow(t){for(;t.lanes.length<t.n+16;){let e=t.lanes.length,n=e>3&&t.roads<4&&t.r()<.72;t.roads=n?t.roads+1:0;let i=48+t.r()*42;t.lanes.push(n&&e>12&&t.r()<.17?{train:!0,v:t.r()<.5?-640:640,w:330,gap:2500+t.r()*900,off:t.r()*3e3,i:Math.floor(t.r()*8)}:n?{v:(t.r()<.5?-1:1)*(60+t.r()*60+Math.min(e,110)*.9),w:i,gap:i+115+t.r()*110,off:t.r()*600,i:Math.floor(t.r()*8)}:{v:0,coin:e>3&&t.r()<.5?Math.floor(t.r()*8):-1})}},step(t,e,n){let i=n.swipe||(n.click?"u":null),s=t.n;i==="u"&&t.n++,i==="d"&&t.n>0&&t.n--,i==="l"&&(t.c=Math.max(0,t.c-1)),i==="r"&&(t.c=Math.min(7,t.c+1)),i&&Ee(t,"tap"),ki.grow(t);let r=25+t.c*50,a=Math.min(1,e*22),o=t.lanes[t.n];t.px+=(r-t.px)*a,t.py+=(t.n-t.py)*a,o.coin===t.c&&(o.coin=-1,t.bonus=(t.bonus||0)+3,Ee(t,"big",r,ki.y(t,t.n),{text:"+3"})),t.top=Math.max(t.top||1,t.n),t.score=t.top-1+(t.bonus||0),t.n>s&&t.n===t.top&&(t.n-1)%10===0&&Ee(t,"point",r,ki.y(t,t.n),{text:`${t.n-1} rows`}),t.t>3&&(t.cam+=e*Math.min(1.1,.35+t.n*.006)),t.cam+=Math.max(0,t.n-3-t.cam)*Math.min(1,e*7),E0(o,t.px,t.t)?Nt(t,t.px,ki.y(t,t.n),o.train?"The train got you! Stop when the red light flashes.":"A block hit you. Wait for a gap, then go."):t.n<t.cam-2.4&&Nt(t,t.px,680,"Too slow! The road caught up with you.")},y:(t,e)=>560-(e-t.cam)*xM,draw(t,e){for(let i=Math.max(0,Math.floor(t.cam)-3);i<t.cam+12&&i<t.lanes.length;i++){let s=t.lanes[i],r=ki.y(t,i);if(e.r(0,r-25,Fn,50,s.v?"#2b2b38":i%2?"#3a9650":"#43a45a"),s.v||(e.r(0,r+20,Fn,5,"rgba(0,0,0,.14)"),je(7,a=>{let o=(a*61+i*37)%392+4,l=r-15+(a*17+i*11)%28;a%3?e.l([[o-3,l-5],[o,l],[o+3,l-5]],2,"#7fd672"):(e.o(o,l,3.6,["#fff","#ffd34d","#ff9ad6"][(a+i)%3]),e.o(o,l,1.4,"#d98a12"))})),s.train){je(14,o=>e.r(o*30+4,r-20,9,40,"#5b4632")),e.r(0,r-13,Fn,4,"#9a9aae"),e.r(0,r+9,Fn,4,"#9a9aae");let a=vM(s,t.t)&&Math.floor(t.t*8)%2;Rh(s,t.t).forEach(o=>{e.b(o,r,s.w,40,s.i),je(6,l=>e.r(o-140+l*50,r-10,28,14,"rgba(255,255,255,.8)",4))}),e.o(18,r,9,a?"#ff2d3d":"#4a2a30"),e.o(382,r,9,a?"#ff2d3d":"#4a2a30")}else s.v?(t.lanes[i+1]?.v&&!t.lanes[i+1].train&&je(8,a=>e.r(a*52+6,r-27,26,3,"rgba(255,255,255,.35)")),Rh(s,t.t).forEach(a=>e.car(a,r,s.w,s.i,Math.sign(s.v)))):s.coin>=0&&e.coin(25+s.coin*50,r)}let n=Math.abs(t.py-t.n);e.o(t.px,ki.y(t,t.py)+12,17,"rgba(0,0,0,.35)",.45),t.over||e.b(t.px,ki.y(t,t.py)-4-Math.min(n,.5)*26,34,34,2,0,1)},bot(t,e,n){if((t.wait-=n)>0)return;t.wait=.2;let i=new Map,s=(o,l,h)=>{for(let u=0;u<=.2;u+=.05)if(E0(t.lanes[o],25+l*50,h+u,21))return!1;return!0},r=(o,l,h)=>{if(h>11)return o;let u=`${o},${l},${h}`;if(i.has(u))return i.get(u);let c=-99;for(let[f,d]of[[1,0],[0,0],[0,1],[0,-1],[-1,0]]){let p=o+f,_=l+d;p<0||_<0||_>7||!t.lanes[p]||!s(p,_,t.t+h*.2)||(c=Math.max(c,r(p,_,h+1)-(d||f<0?.02:0)))}return i.set(u,c),c},a=null;for(let[o,l,h]of[["u",1,0],[null,0,0],["r",0,1],["l",0,-1],["d",-1,0]]){let u=t.n+l,c=t.c+h;if(u<0||c<0||c>7||!s(u,c,t.t))continue;let f=r(u,c,1)-(o&&o!=="u"?.1:0);(!a||f>a.v)&&(a={v:f,mv:o})}a?.mv==="u"?e.click=!0:a?.mv&&(e.swipe=a.mv)}},C0={revive(t){t.y=330,t.vy=0,t.trail=[],t.gates=t.gates.filter(e=>e.x>290),t.free=t.t+1.2},id:"squeeze",name:"Sky Squeeze",tip:"Hold to fly up. Let go to drop.",unit:"gates",good:18,make(t){t.y=330,t.vy=0,t.gates=[],t.next=0,t.trail=[],t.c=[]},step(t,e,n){let i=Math.min(270,150+t.score*3);if(t.vy=dt(t.vy+(n.down?-950:950)*e,-330,360),(t.t<.9||t.t<(t.free||0))&&!n.down&&(t.vy=0),t.y+=t.vy*e,t.next-=i*e,t.next<=0){t.next=235;let s=Math.max(118,205-t.score*2.4),r=t.gates.at(-1)?.y??340,a=dt(r+(t.r()-.5)*330,80+s/2,690-s/2),o=t.gates.length+(t.passed||0);t.gates.push({x:450,y:a,y0:a,mv:o>12&&t.r()<.45?28+t.r()*26:0,ph:t.r()*6,gap:s,i:o}),o&&t.r()<.5&&t.c.push({x:332,y:dt((r+a)/2+(t.r()-.5)*70,100,660)})}for(let s of t.c)s.x-=i*e,Math.hypot(s.x-110,s.y-t.y)<34&&(s.x=-99,t.score+=2,Ee(t,"big",130,s.y,{text:"+2"}));t.c=t.c.filter(s=>s.x>-40);for(let s of t.gates)s.x-=i*e,s.mv&&(s.y=dt(s.y0+Math.sin(t.t*1.5+s.ph)*s.mv,70+s.gap/2,695-s.gap/2)),!s.done&&s.x<75&&(s.done=!0,t.score++,Ee(t,"point",110,t.y,t.score%10?{}:{text:`${t.score}!`})),Math.abs(s.x-110)<41&&Math.abs(t.y-s.y)>s.gap/2-14&&Nt(t,110,t.y,"You bumped a gate. Use short holds for small moves.");t.gates[0]?.x<-60&&(t.gates.shift(),t.passed=(t.passed||0)+1),(t.y>Ni-14||t.y<56)&&Nt(t,110,dt(t.y,60,690),t.y<100?"Too high! Let go sooner.":"You fell. Hold to fly up."),t.trail.push(t.y),t.trail.length>16&&t.trail.shift()},draw(t,e){if(je(5,n=>{let i=460-(n*113+t.t*(14+n*5))%540,s=90+n*139%520,r=.7+n%3*.3;[[-24,5,18],[0,-6,26],[25,5,19]].forEach(([a,o,l])=>e.o(i+a*r,s+o*r,l*r,"rgba(255,255,255,.1)"))}),t.c.forEach(n=>e.coin(n.x,n.y,13)),t.gates.forEach(n=>{let i=n.y-n.gap/2,s=n.y+n.gap/2;e.b(n.x,i/2-20,54,i+40,n.i),e.b(n.x,(s+Ni+40)/2,54,Ni+40-s,n.i),e.b(n.x,i-13,64,26,n.i),e.b(n.x,s+13,64,26,n.i)}),t.trail.forEach((n,i)=>e.o(110-(16-i)*6,n,2+i*.5,`rgba(255,255,255,${i/45})`)),!t.over){if(t.vy<0){let n=20+Math.sin(t.t*50)*6;e.p([[96,t.y-9],[96-n,t.y+4],[96,t.y+11]],"#ff8a3d"),e.p([[96,t.y-4],[96-n*.55,t.y+3],[96,t.y+7]],"#ffe94d")}e.b(110,t.y,32,32,2,t.vy/900,1)}},bot(t,e){let n=t.gates.find(i=>i.x>62);e.down=t.y+t.vy*.13>(n?n.y:330)}},Eh=[5,0,2,9],$o=t=>t.four?4:3,Ch=(t,e)=>200+(e-($o(t)-1)/2)*68,R0={revive(t){t.bars=[],t.next=.6},id:"gate",colors:!0,name:"Color Gate",tip:"Tap to change color, or tap a color at the bottom. Match each bar.",unit:"bars",good:25,make(t){t.me=0,t.bars=[],t.next=.3,t.last=0},step(t,e,n){let i=190+Math.min(330,t.score*6);if(t.score>=20&&!t.four&&(t.four=!0,Ee(t,"big",200,330,{text:"New shape!"})),n.tap){let s=n.y>638?je($o(t),r=>r).find(r=>Math.abs(Ch(t,r)-n.x)<34):void 0;t.me=s??(t.me+1)%$o(t),t.flip=.15,Ee(t,"tap")}if(t.flip=Math.max(0,(t.flip||0)-e),t.next-=e,t.next<=0){t.next=Math.max(t.four?.6:.52,1.25-t.score*.014);let s=$o(t),r=t.r()<.28?t.last:(t.last+1+Math.floor(t.r()*(s-1)))%s;t.last=r,t.bars.push({y:40,i:r,gold:t.r()<.07})}for(let s of t.bars)s.y+=i*e,!s.done&&s.y>552&&(s.done=!0,s.gold?(t.score+=3,Ee(t,"big",200,560,{text:"Gold! +3"})):s.i===t.me?(t.score++,Ee(t,"point",200,570,{n:t.score})):Nt(t,200,570,"Wrong color. Tap until your shape matches the bar."));t.bars[0]?.y>760&&t.bars.shift()},draw(t,e){if(t.bars.forEach(n=>{if(!(n.done&&!t.over)){if(n.gold){e.r(4,n.y-20,392,40,"#ffd34d",10),je(5,i=>e.coin(40+i*80,n.y,13));return}e.b(200,n.y,392,40,Eh[n.i]),je(5,i=>e.sym(n.i,40+i*80,n.y,11))}}),!t.over){e.glow(200,600,95,e.C[Eh[t.me]],.5);let n=62+(t.flip||0)*90;e.b(200,600,n,n,Eh[t.me],0,1),e.sym(t.me,200,600,19)}je($o(t),n=>{n===t.me&&e.o(Ch(t,n),670,27,"#fff"),e.o(Ch(t,n),670,23,e.C[Eh[n]]),e.sym(n,Ch(t,n),670,10)})},bot(t,e){let n=t.bars.find(i=>!i.done);e.y=500,e.down=!e.down&&!!n&&!n.gold&&n.i!==t.me}},P0={revive(t){t.items=[],t.miss=0,t.next=.7,t.was=null},id:"slice",name:"Block Slice",tip:"Swipe through the blocks. Never touch a bomb!",unit:"points",good:40,make(t){t.items=[],t.bits=[],t.next=.4,t.miss=0,t.cut=[],t.combo=0},step(t,e,n){if((t.slow=Math.max(0,(t.slow||0)-e))>0&&(e*=.45),t.next-=e,t.next<=0){let r=1+Math.floor(t.r()*Math.min(4,1.6+t.t/22));je(r,()=>{let a=60+t.r()*280;t.items.push({x:a,y:740,vx:(200-a)*(.2+t.r()*.5),vy:-(780+t.r()*170),a:0,va:(t.r()-.5)*5,i:Math.floor(t.r()*8),bomb:t.t>5&&t.r()<Math.min(.25,.1+t.t/500),kind:t.t>3&&t.r()<.12?t.r()<.6?"gold":"ice":""})}),t.next=Math.max(.75,1.5-t.t/90)}let i=t.was,s=n.down&&i&&Math.hypot(n.x-i.x,n.y-i.y)>2.5;n.down||(t.combo=0);for(let r of t.items){if(r.vy+=900*e,r.x+=r.vx*e,r.y+=r.vy*e,r.a+=r.va*e,s){let a=n.x-i.x,o=n.y-i.y,l=dt(((r.x-i.x)*a+(r.y-i.y)*o)/(a*a+o*o),0,1);if(Math.hypot(i.x+a*l-r.x,i.y+o*l-r.y)<(r.bomb?23:33))if(r.gone=!0,r.bomb)Nt(t,r.x,r.y,"That was a bomb!");else{t.combo++,t.score+=t.combo>2?2:1,r.kind==="gold"?(t.score+=4,Ee(t,"big",r.x,r.y,{text:"Gold! +5"})):r.kind==="ice"?(t.slow=3.5,Ee(t,"big",r.x,r.y,{text:"Slow motion!"})):Ee(t,"point",r.x,r.y,t.combo>2?{text:`Combo x${t.combo}`,n:t.combo}:{n:t.combo});let h=Math.atan2(o,a);for(let u of[-1,1])t.bits.push({x:r.x,y:r.y,vx:r.vx-Math.sin(h)*u*130,vy:r.vy*.4+Math.cos(h)*u*130,a:r.a,va:u*5,i:r.i,m:u})}}!r.gone&&r.y>760&&r.vy>0&&(r.gone=!0,r.bomb||(t.miss++,Ee(t,"bad",dt(r.x,40,360),680,{text:"Missed"}),t.miss>=3&&Nt(t,200,600,"You missed 3 blocks.")))}t.items=t.items.filter(r=>!r.gone);for(let r of t.bits)r.vy+=900*e,r.x+=r.vx*e,r.y+=r.vy*e,r.a+=r.va*e;t.bits=t.bits.filter(r=>r.y<780),t.was=n.down?{x:n.x,y:n.y}:null,n.down?t.cut.push([n.x,n.y]):t.cut.length=0,t.cut.length>9&&t.cut.shift()},draw(t,e){t.items.forEach(n=>{n.bomb?(e.l([[n.x+14,n.y-20],[n.x+24,n.y-34]],5,"#8a7a5a"),e.o(n.x+25,n.y-36,6+Math.sin(t.t*40)*2,"#ffe94d"),e.o(n.x,n.y,26,"#ff5a5f"),e.o(n.x,n.y,22,"#14141c"),e.l([[n.x-9,n.y-9],[n.x+9,n.y+9]],6,"#ff5a5f"),e.l([[n.x+9,n.y-9],[n.x-9,n.y+9]],6,"#ff5a5f")):n.kind==="gold"?e.coin(n.x,n.y,27):(e.b(n.x,n.y,52,52,n.kind==="ice"?7:n.i,n.a,n.kind?1:0),n.kind&&e.sym(3,n.x,n.y,13))}),t.slow>0&&e.r(0,0,400,700,"rgba(140,215,255,.13)"),t.bits.forEach(n=>e.b(n.x,n.y,50,24,n.i,n.a)),t.cut.length>1&&(e.l(t.cut,9,"rgba(255,255,255,.4)"),e.l(t.cut,4,"#fff")),e.lives(3-t.miss,3)},bot(t,e){if(t.goal){e.down=!0,e.x=t.goal.x,e.y-=26,e.y<t.goal.y-45&&(t.goal=null,e.down=!1);return}e.down=!1;let n=t.items.find(i=>!i.bomb&&i.y<600&&!t.items.some(s=>s.bomb&&Math.abs(s.x-i.x)<62&&Math.abs(s.y-i.y)<150));n&&(e.x=n.x,e.y=n.y+45,t.goal=n)}},is={l:[-1,0],r:[1,0],u:[0,-1],d:[0,1]},Yo={revive(t){t.b=[[6,12],[5,12],[4,12]],t.d="r",t.turns=[],t.clock=.8,t.snip=null,Yo.food(t)},id:"train",name:"Block Train",tip:"Swipe to turn. Pick up blocks and grow your train.",unit:"blocks",good:20,C:16,R:23,Q:25,Y:85,make(t){t.b=[[6,12],[5,12],[4,12]],t.d="r",t.turns=[],t.clock=.4,Yo.food(t)},food(t){let e=[];for(let n=0;n<16;n++)for(let i=0;i<23;i++)t.b.some(s=>s[0]===n&&s[1]===i)||e.push([n,i]);if(t.f=t.pick(e),t.gold=t.r()<.15,t.b.length>11&&!t.snip&&t.r()<.22){let n=t.pick(e);(n[0]!==t.f[0]||n[1]!==t.f[1])&&(t.snip=n)}},step(t,e,n){if(n.swipe){let l=t.turns.at(-1)||t.d;t.turns.length<2&&is[n.swipe][0]+is[l][0]!==0|is[n.swipe][1]+is[l][1]!==0&&n.swipe!==l&&(t.turns.push(n.swipe),Ee(t,"tap"))}if((t.clock-=e)>0)return;t.clock=Math.max(.085,.17-t.b.length*.0018),t.d=t.turns.shift()||t.d;let[i,s]=[t.b[0][0]+is[t.d][0],t.b[0][1]+is[t.d][1]],r=i*25+12,a=85+s*25+12,o=i===t.f[0]&&s===t.f[1];if(i<0||s<0||i>15||s>22)return Nt(t,dt(r,10,390),dt(a,90,690),"You hit the wall.");if(t.b.slice(0,o?void 0:-1).some(l=>l[0]===i&&l[1]===s))return Nt(t,r,a,"You hit your own train.");if(t.b.unshift([i,s]),t.snip&&i===t.snip[0]&&s===t.snip[1]&&(t.snip=null,t.b.length=Math.max(3,t.b.length-6),t.score+=2,Ee(t,"big",r,a,{text:"Shorter! +2"})),o){t.fast=t.t-(t.ate??-9)<2.6?(t.fast||0)+1:0,t.ate=t.t;let l=(t.gold?3:1)+(t.fast>1?1:0);if(t.score+=l,Ee(t,t.gold?"big":"point",r,a,t.gold||l>1?{text:t.fast>1?`Quick! +${l}`:`+${l}`,n:t.fast+3}:{n:1+t.score%8}),t.b.length>360)return Nt(t,r,a,"You filled the whole board!");Yo.food(t)}else t.b.pop()},draw(t,e){e.r(0,85,400,575,"rgba(70,170,90,.22)");for(let i=0;i<16;i++)for(let s=0;s<23;s++)(i+s)%2&&e.r(i*25,85+s*25,25,25,"rgba(255,255,255,.045)");e.f(0,85,400,575,"rgba(255,255,255,.4)");let n=1+Math.sin(t.t*6)*.08;t.snip&&(e.b(t.snip[0]*25+12.5,97.5+t.snip[1]*25,25*n,25*n,7,0,1),e.sym(3,t.snip[0]*25+12.5,97.5+t.snip[1]*25,6)),t.gold?e.coin(t.f[0]*25+12,85+t.f[1]*25+12):e.b(t.f[0]*25+12.5,97.5+t.f[1]*25,20*n,20*n,0),[...t.b].reverse().forEach((i,s)=>{let r=t.b.length-1-s;if(e.b(i[0]*25+12.5,97.5+i[1]*25,r?23:27,r?23:27,r?1+r%7:2,0,r?0:1),!r){let[a,o]=is[t.d];e.o(i[0]*25+12.5-a*5,97.5+i[1]*25-o*5,5,"#2a1f4a"),e.o(i[0]*25+12.5+a*11,97.5+i[1]*25+o*11,4,"#fff6c2")}})},bot(t,e){if(t.clock>.02||t.turns.length)return;let n=(o,l)=>o+l*16,i=new Set(t.b.slice(0,-1).map(o=>n(...o))),s=(o,l)=>o>=0&&l>=0&&o<16&&l<23&&!i.has(n(o,l)),r=(o,l)=>{let h=new Set([n(o,l)]),u=[[o,l,0]],c=999;for(;u.length;){let[f,d,p]=u.shift();f===t.f[0]&&d===t.f[1]&&(c=Math.min(c,p));for(let[_,g]of Object.values(is))s(f+_,d+g)&&!h.has(n(f+_,d+g))&&(h.add(n(f+_,d+g)),u.push([f+_,d+g,p+1]))}return[h.size,c]},a=null;for(let[o,[l,h]]of Object.entries(is)){let u=t.b[0][0]+l,c=t.b[0][1]+h;if(!s(u,c))continue;let[f,d]=r(u,c),p=(f>t.b.length?1e3:f)-d;(!a||p>a.v)&&(a={k:o,v:p})}a&&a.k!==t.d&&(e.swipe=a.k)}}});var Hf,bM,Ph,gr,Xf,MM,L0,N0,Ls,Zo,Ui,Jo,k0=Lt(()=>{qo();Hf=1750,bM=640,Ph={revive(t){let e=t.b.find(n=>n.x+n.w>t.d+330)||t.b.at(-1);e.box=e.spring=0,t.d=Math.max(t.d,e.x-60),t.y=e.y-17,t.vy=0,t.on=!0,t.jumps=0},id:"roofs",name:"Roof Runner",tip:"Tap to jump. Tap again in the air to jump higher.",unit:"points",good:150,make(t){t.d=0,t.y=480,t.vy=0,t.jumps=0,t.on=!0,t.b=[{x:-40,w:760,y:497,n:0}],t.c=[],t.coins=0},v:t=>230+Math.min(230,t.d/60),step(t,e,n){let i=Ph.v(t),s=t.y;for(t.d+=i*e,t.score=Math.floor(t.d/50)+t.coins*5,t.vy+=Hf*e,n.tap&&t.jumps<2&&(t.vy=-bM*(t.jumps?.85:1),t.jumps++,t.on=!1,Ee(t,"tap")),t.y+=t.vy*e;t.b.at(-1).x<t.d+900;){let l=t.b.at(-1),h=i*(.95+t.r()*.9),u=l.x+l.w+i*(.26+t.r()*.3);t.b.push({x:u,w:h,y:dt(l.y+(t.r()-.5)*170,390,590),n:l.n+1,box:t.d>1200&&h>330&&t.r()<.5?u+h*(.5+t.r()*.15):0});let c=t.b.at(-1);if(!c.box&&c.n>3&&t.r()<.3&&(c.spring=u+h*.35),t.r()<.6){let f=Math.min(l.y,c.y)-(c.spring?250:105),d=c.spring?c.spring+i*.45:(l.x+l.w+u)/2;je(3,p=>t.c.push({x:d+(p-1)*42,y:f+Math.abs(p-1)*14}))}}for(let l of t.c)Math.hypot(l.x-t.d-90,l.y-t.y)<34&&(l.x=-999,t.coins++,Ee(t,"point",100,l.y,{text:"+5",n:2+t.coins%9}));t.c=t.c.filter(l=>l.x>t.d-60),t.b[0].x+t.b[0].w<t.d-100&&t.b.shift();let r=t.d+90,a=null;for(let l of t.b)r+13<l.x||r-13>l.x+l.w||(t.vy>=0&&s+17<=l.y+6&&t.y+17>=l.y?a=l:t.y+17>l.y+16&&Nt(t,90,t.y,"You hit a wall. Jump a little earlier."),l.box&&Math.abs(l.box-r)<27&&t.y+17>l.y-30&&Nt(t,90,t.y,"You tripped on a crate. Jump over it."));a?(!t.on&&!t.over&&Ee(t,"hit",90,a.y),t.y=a.y-17,t.vy=0,t.on=!0,t.jumps=0,a.spring&&Math.abs(a.spring-r)<24&&(t.vy=-1e3,t.on=!1,t.jumps=1,Ee(t,"big",90,a.y,{text:"Boing!"}))):t.on&&(t.on=!1,t.jumps=Math.max(1,t.jumps));let o=Math.floor(t.d/5e3);o&&o!==t.mark&&(t.mark=o,Ee(t,"big",150,t.y-40,{text:`${o*100} meters!`})),t.y>Ni+20&&Nt(t,90,690,"You fell between the roofs.")},draw(t,e){e.glow(305,170,120,"#fff0b0",.35),e.o(305,170,42,"#ffeeb0"),e.o(292,160,8,"rgba(200,170,90,.35)"),e.o(316,182,6,"rgba(200,170,90,.35)"),je(7,n=>{let i=((n*120-t.d*.1)%840+840)%840-120;e.r(i,250+n*83%120,88,600,"rgba(255,255,255,.045)",4)}),je(9,n=>{let i=((n*90-t.d*.25)%810+810)%810-90;e.r(i,330+n*67%130,62,500,"rgba(255,255,255,.07)",4)}),t.b.forEach(n=>{let i=n.x-t.d;if(i>420)return;e.r(i+6,n.y+20,n.w-12,400,"#2d2850"),e.r(i+6,n.y+20,7,400,"rgba(255,255,255,.08)");for(let r=0;r<n.w-40;r+=44)for(let a=44;a<300;a+=46)e.r(i+22+r,n.y+a,18,24,(r*7+a*3+n.n*5)%4<1.4?"#ffd34d":"#3d3d50",3);let s=Math.max(1,Math.round(n.w/60));if(je(s,r=>{let a=n.w/s,o=i+a*(r+.5);o>-60&&o<460&&e.b(o,n.y+12,a-1,24,n.n)}),n.spring){let r=n.spring-t.d;e.l([[r-12,n.y-2],[r+12,n.y-7],[r-12,n.y-12]],4,"#c9c6d8"),e.r(r-19,n.y-21,38,8,"#ff5a9b",4)}n.box&&e.b(n.box-t.d,n.y-16,32,32,n.n+4)}),t.c.forEach(n=>e.coin(n.x-t.d,n.y,12)),t.over||e.b(90,t.y,34,34,2,t.on?0:dt(t.vy/1500,-.35,.35),1)},bot(t,e){if(e.down){e.down=!1;return}let n=Ph.v(t),i=t.d+90,s=t.b.find(r=>i>r.x-13&&i<r.x+r.w+13);if(t.on&&s)(s.x+s.w-i<n*.05||s.box>i&&s.box-i<n*.14+26)&&(e.down=!0);else if(t.jumps<2&&t.vy>60){let r=t.b.find(o=>o.x+o.w>i+8),a=r&&(-t.vy+Math.sqrt(t.vy**2+2*Hf*Math.max(0,r.y-17-t.y)))/Hf;(!r||t.y+17>r.y-12&&i+13<r.x||r.x>i+n*a+8)&&t.y>(r?r.y:500)-75&&(e.down=!0)}}},gr=[[108,260,5],[292,260,0],[108,444,2],[292,444,3]],Xf=t=>t.seq[t.back?t.seq.length-1-t.at:t.at],MM=(t,e)=>gr.findIndex(([n,i])=>Math.abs(t-n)<90&&Math.abs(e-i)<90),L0={revive(t){t.at=0,t.show=!0,t.clock=1,t.glow=0},id:"copy",colors:!0,name:"Copy Cat",tip:"Watch the blocks light up, then copy them.",unit:"rounds",good:7,make(t){t.seq=[0,1,2,3].sort(()=>t.r()-.5).slice(0,2),t.at=0,t.clock=.8,t.show=!0,t.lit=-1,t.glow=0},step(t,e,n){t.glow=Math.max(0,t.glow-e*(t.show?2.6:4)),t.clock-=e;let i=Math.max(.27,.6-t.seq.length*.025),s=a=>{t.lit=a,t.glow=1,Ee(t,"note",gr[a][0],gr[a][1],{n:a})};if(t.show){if(t.clock>0)return;t.at<t.seq.length?(s(t.seq[t.at++]),t.clock=i):(t.show=!1,t.at=0,t.clock=6);return}if(t.clock<0)return Nt(t,200,350,"Time ran out.");if(!n.tap)return;let r=MM(n.x,n.y);if(!(r<0)){if(r!==Xf(t))return Nt(t,gr[r][0],gr[r][1],t.score?`You copied ${t.seq.length-1} in a row before this one.`:"Watch them all light up first, then copy.");s(r),t.clock=6,++t.at===t.seq.length&&(t.score+=t.back?2:1,Ee(t,t.back?"big":"point",200,350,{text:t.back?"Backwards! +2":["Nice!","Great!","Wow!"][t.score%3],n:t.score}),t.n=(t.n||0)+1,t.back=t.n>=4&&t.n%3===1,t.seq.push(Math.floor(t.r()*4)),t.show=!0,t.at=0,t.clock=1)}},draw(t,e){e.t(t.back?t.show?"Watch: backwards round!":"Now go backwards!":t.show?"Watch":"Your turn",200,138,t.back?27:34,t.back?"#ff7ac8":t.show?"#c9c6d8":"#ffd34d"),gr.forEach(([n,i,s],r)=>{let a=t.lit===r?t.glow:0;a>0&&e.glow(n,i,170,e.C[s],a*.8),e.g.globalAlpha=.62+.38*a,e.b(n,i,168+a*10,168+a*10,s,0,a>.15),e.g.globalAlpha=1,e.sym(r,n,i,30+a*8)}),je(Math.min(16,t.seq.length),n=>e.o(200+(n-(Math.min(16,t.seq.length)-1)/2)*20,568,6,!t.show&&n<t.at?"#ffd34d":"#4a4a5a")),t.show||e.r(60,600,280*dt(t.clock/6,0,1),10,t.clock<2?"#ff5a5f":"#fff",5)},bot(t,e,n){if(e.down=!1,t.show){t.b=.3;return}if((t.b-=n)>0)return;t.b=.25;let i=gr[t.score>11?(Xf(t)+1)%4:Xf(t)];e.x=i[0],e.y=i[1],e.down=!0}},N0={revive(t){t.b=[],t.shield=1,t.next=.8},id:"storm",name:"Block Storm",tip:"Drag to dodge the falling blocks. Grab coins for 5 points.",unit:"points",good:60,make(t){t.x=200,t.b=[],t.next=.5,t.time=0,t.coins=0,t.cn=3,t.c=[],t.p=[],t.pn=9,t.shield=0},step(t,e,n){if(t.x+=dt(dt(n.x,18,382)-t.x,-620*e,620*e),t.score=Math.floor(t.t)+t.coins*5,t.next-=e,t.cn-=e,t.next<=0){t.next=Math.max(.24,.85-t.t*.008);let i=34+t.r()*46;t.b.push({x:t.r()<.28?dt(t.x+(t.r()-.5)*40,20,380):20+t.r()*360,y:20,w:i,v:150+t.r()*110+Math.min(230,t.t*3),i:Math.floor(t.r()*8),a:0,va:(t.r()-.5)*3})}t.cn<=0&&(t.cn=3.2,t.c.push({x:40+t.r()*320,y:30}));for(let i of t.b)i.y+=i.v*e,i.a+=i.va*e,Math.abs(i.x-t.x)<i.w*.46+14&&Math.abs(i.y-620)<i.w*.46+14&&(t.shield?(t.shield=0,i.y=999,Ee(t,"bad",t.x,600,{text:"Shield gone!"})):Nt(t,t.x,620,"A block got you. Look up, not at yourself!"));(t.pn-=e)<=0&&(t.pn=13,t.p.push({x:50+t.r()*300,y:30,k:t.r()<.5?"shield":"blast"}));for(let i of t.p)i.y+=170*e,Math.abs(i.x-t.x)<36&&Math.abs(i.y-620)<36&&(i.y=999,i.k==="shield"?(t.shield=1,Ee(t,"big",t.x,590,{text:"Shield!"})):(t.b.forEach(s=>Ee(t,"point",s.x,s.y,{quiet:!0})),t.coins+=Math.floor(t.b.length/3),t.b=[],Ee(t,"big",t.x,560,{text:"Blast!"})));t.p=t.p.filter(i=>i.y<740);for(let i of t.c)i.y+=200*e,Math.abs(i.x-t.x)<34&&Math.abs(i.y-620)<34&&(i.y=999,t.coins++,Ee(t,"big",t.x,600,{text:"+5"}));t.b=t.b.filter(i=>i.y<760),t.c=t.c.filter(i=>i.y<740)},draw(t,e){e.r(0,640,Fn,60,"rgba(255,255,255,.13)"),e.r(0,640,Fn,5,"rgba(255,255,255,.35)"),t.b.forEach(n=>{let i=Math.min(150,n.v*.28);e.p([[n.x-n.w*.4,n.y],[n.x+n.w*.4,n.y],[n.x+n.w*.22,n.y-i],[n.x-n.w*.22,n.y-i]],"rgba(255,255,255,.07)")}),t.c.forEach(n=>e.coin(n.x,n.y)),t.b.forEach(n=>e.b(n.x,n.y,n.w,n.w,n.i,n.a)),t.p.forEach(n=>{e.o(n.x,n.y,19,n.k==="shield"?"#4ad8ff":"#ff5a9b"),n.k==="shield"?e.f(n.x-7,n.y-8,14,16,"#1d1636",5):je(4,i=>e.l([[n.x+Math.cos(i*.785)*11,n.y+Math.sin(i*.785)*11],[n.x-Math.cos(i*.785)*11,n.y-Math.sin(i*.785)*11]],3,"#fff"))}),t.over||(e.b(t.x,621,34,34,2,0,1),t.shield&&e.ring(t.x,621,29,4,"#4ad8ff"))},bot(t,e){let n=null;for(let i=20;i<=380;i+=12){let s=Math.abs(i-t.x)*.12+Math.abs(i-200)*.02;for(let r of t.b)for(let a=0;a<1.3;a+=.06){let o=r.y+r.v*a;if(Math.abs(o-620)>r.w*.46+18)continue;let l=t.x+dt(i-t.x,-620*a,620*a),h=Math.abs(r.x-l)-r.w*.46-14;h<7&&(s+=(9-h)*10/(.1+a))}for(let r of t.c)r.y>350&&Math.abs(r.x-i)<14&&(s-=14);(!n||s<n.v)&&(n={x:i,v:s})}e.x=n.x,e.down=!0}},Ls=88,Zo=t=>68+t*Ls,Ui={revive(t){t.g.map((e,n)=>[e,n]).filter(([e])=>e).sort((e,n)=>e[0]-n[0]).slice(0,7).forEach(([,e])=>{t.g[e]=0}),t.aim=!1,t.an=1},id:"double",colors:!0,name:"Double Up",tip:"Swipe to slide the blocks. Two of the same join together.",unit:"points",good:2500,make(t){t.g=Array(16).fill(0),t.mv=[],t.an=1,t.ham=1,t.aim=!1,Ui.add(t),Ui.add(t)},add(t){let e=t.g.flatMap((n,i)=>n?[]:[i]);if(e.length){let n=t.pick(e);t.g[n]=t.r()<.9?1:2,t.new=n}},slide(t,e){let n=Array(16).fill(0),i=[],s=0,r=!1,a=0;for(let o=0;o<4;o++){let l=je(4,c=>e==="l"?o*4+c:e==="r"?o*4+3-c:e==="u"?c*4+o:(3-c)*4+o),h=0,u=0;for(let c of l){if(!t[c])continue;let f;u===t[c]?(f=l[h-1],n[f]++,s+=2**n[f],a=Math.max(a,n[f]),u=0,i.push([c,f,t[c],1])):(f=l[h++],n[f]=u=t[c],i.push([c,f,t[c],0])),f!==c&&(r=!0)}}return{o:n,mv:i,pts:s,moved:r,top:a}},step(t,e,n){if(t.an=Math.min(1,t.an+e/.11),n.click&&t.ham){let r=Math.floor((n.x-24)/Ls),a=Math.floor((n.y-206)/Ls),o=a*4+r;n.y>580&&n.y<660?(t.aim=!t.aim,Ee(t,"tap")):t.aim&&r>=0&&r<4&&a>=0&&a<4&&t.g[o]&&(t.g[o]=0,t.ham--,t.aim=!1,t.an=1,t.g.some(Boolean)||Ui.add(t),Ee(t,"big",Zo(r),250+a*Ls,{text:"Smash!"}))}if(!n.swipe)return;let i=Ui.slide(t.g,n.swipe);if(!i.moved)return;t.g=i.o,t.mv=i.mv,t.an=0,t.score+=i.pts;let s=i.mv.find(r=>r[3]&&t.g[r[1]]===i.top);i.pts?Ee(t,i.top>(t.top||5)?"big":"point",s?Zo(s[1]%4):200,s?250+Math.floor(s[1]/4)*Ls:350,i.top>(t.top||5)?{text:`${2**i.top}!`}:{n:i.top,quiet:!0}):Ee(t,"tap"),i.top>(t.top||5)&&(t.ham=Math.min(3,t.ham+1)),t.top=Math.max(t.top||5,i.top),Ui.add(t),["l","r","u","d"].every(r=>!Ui.slide(t.g,r).moved)&&(t.ham?(t.aim=!0,Ee(t,"wave",200,180,{text:"Stuck! Smash a block"})):Nt(t,200,380,`The board is full. Your biggest block was ${2**Math.max(...t.g)}.`))},draw(t,e){e.r(110,588,180,62,t.aim?"#ffd34d":"#2b2b38",18);let n=t.aim?"#1d1636":t.ham?"#fff":"#77778a";e.l([[140,634],[158,612]],7,n),e.l([[147,603],[168,621]],13,n),e.t(t.aim?"Pick one":`Hammer: ${t.ham}`,230,626,20,n),e.r(20,202,360,360,t.aim?"#5a4a1e":"#2b2b38",20),je(16,r=>e.r(Zo(r%4)-40,250+Math.floor(r/4)*Ls-40-4,80,80,"#3a3a4a",12));let i=(r,a,o,l=1)=>{e.b(r,a-4,80*l,80*l,o-1),e.t(String(2**o),r,a+8,(o>9?25:o>6?31:38)*l,"#fff",1)},s=r=>[Zo(r%4),250+Math.floor(r/4)*Ls];if(t.an<.99){t.mv.forEach(([r,a,o])=>{let l=s(r),h=s(a);i(l[0]+(h[0]-l[0])*t.an,l[1]+(h[1]-l[1])*t.an,o)});return}t.g.forEach((r,a)=>r&&i(...s(a),r))},bot(t,e,n){if((t.w=(t.w||0)-n)>0)return;t.w=.15;let i=r=>{let a=r.filter(l=>!l).length*12,o=[15,14,13,12,8,9,10,11,7,6,5,4,0,1,2,3];return r.forEach((l,h)=>{a+=2**l*o[h]*.05}),a},s=null;for(let r of["l","u","r","d"]){let a=Ui.slide(t.g,r);if(!a.moved)continue;let o=i(a.o)+a.pts*.5,l=-999;for(let h of["l","u","r","d"]){let u=Ui.slide(a.o,h);u.moved&&(l=Math.max(l,i(u.o)+u.pts*.5))}o+=l,(!s||o>s.v)&&(s={d:r,v:o})}if(s)e.swipe=s.d;else{let r=t.g.indexOf(Math.min(...t.g));e.x=Zo(r%4),e.y=250+Math.floor(r/4)*Ls,e.click=!0}}},Jo={revive(t){t.balls=[{x:t.x,y:610,vx:.4,vy:-1}],t.drops=[],t.ready=.8},id:"smash",name:"Brick Smash",tip:"Drag to move the paddle. Keep the ball up.",unit:"bricks",good:60,make(t){t.x=200,t.lv=0,t.drops=[],t.wide=0,Jo.level(t)},level(t){t.lv++;let e=Math.min(8,3+t.lv);t.br=[],je(e,n=>je(8,i=>{t.lv>1&&t.r()<.13||t.br.push({x:25+i*50,y:115+n*28,i:n,hp:t.lv>2&&t.r()<.12*(t.lv-2)?2:1,bomb:t.r()<.07})})),t.balls=[{x:t.x,y:610,vx:.4,vy:-1}],t.ready=.7},sp:t=>Math.min(560,330+t.lv*22+t.score*.5),step(t,e,n){let i=t.wide>0?72:48;if(t.wide-=e,t.fire=(t.fire||0)-e,t.x+=dt(dt(n.x,i,Fn-i)-t.x,-1100*e,1100*e),(t.ready-=e)>0){t.balls[0].x=t.x;return}for(let s of t.balls){let r=Math.hypot(s.vx,s.vy)||1,a=Jo.sp(t);Math.abs(s.vy/r)<.28&&(s.vy=Math.sign(s.vy||1)*.3*r);let o=Math.hypot(s.vx,s.vy);if(s.vx/=o,s.vy/=o,s.x+=s.vx*a*e,s.y+=s.vy*a*e,s.x<9&&(s.x=9,s.vx=Math.abs(s.vx)),s.x>391&&(s.x=391,s.vx=-Math.abs(s.vx)),s.y<79&&(s.y=79,s.vy=Math.abs(s.vy)),s.vy>0&&s.y>625&&s.y<652&&Math.abs(s.x-t.x)<i+9){let l=dt((s.x-t.x)/i,-1,1)*1.05;s.vx=Math.sin(l),s.vy=-Math.cos(l),s.y=625,Ee(t,"hit",s.x,640,{quiet:!0})}for(let l of t.br){let h=s.x-l.x,u=s.y-l.y,c=32-Math.abs(h),f=21-Math.abs(u);if(!(c<=0||f<=0)){t.fire>0?l.hp=1:c<f?s.vx=Math.sign(h)*Math.abs(s.vx):s.vy=Math.sign(u)*Math.abs(s.vy),--l.hp>0?Ee(t,"hit",l.x,l.y):(t.score++,Ee(t,"point",l.x,l.y,{n:1+t.score%10}),l.bomb&&(t.br.filter(p=>p!==l&&p.hp>0&&Math.abs(p.x-l.x)<75&&Math.abs(p.y-l.y)<42).forEach(p=>{p.hp=0,t.score++,Ee(t,"point",p.x,p.y,{quiet:!0})}),Ee(t,"big",l.x,l.y,{text:"Boom!"})),t.r()<.13&&t.drops.push({x:l.x,y:l.y,k:t.pick(["wide","balls","fire"])}));break}}t.br=t.br.filter(l=>l.hp>0)}t.balls=t.balls.filter(s=>s.y<720);for(let s of t.drops)s.y+=150*e,Math.abs(s.y-636)<18&&Math.abs(s.x-t.x)<i+16&&(s.y=999,s.k==="wide"?t.wide=12:s.k==="fire"?t.fire=6:t.balls.push(...[-.6,.6].map(r=>({x:t.x,y:610,vx:r,vy:-1}))),Ee(t,"big",t.x,600,{text:{wide:"Wide paddle!",fire:"Fire ball!",balls:"More balls!"}[s.k]}));if(t.drops=t.drops.filter(s=>s.y<720),!t.balls.length)return Nt(t,t.x,680,"The ball got past you.");t.br.length||(t.score+=10,Ee(t,"big",200,300,{text:`Level ${t.lv} clear! +10`}),Jo.level(t))},draw(t,e){t.br.forEach(i=>{e.b(i.x,i.y,47,25,i.i),i.bomb&&(e.o(i.x,i.y,9,"#14141c"),e.o(i.x,i.y,4,"#ff5a5f")),i.hp>1&&e.f(i.x-22,i.y-11,44,22,"#fff",6)}),t.drops.forEach(i=>{e.o(i.x,i.y,15,i.k==="fire"?"#ff8a3d":"#fff"),i.k==="fire"?e.o(i.x,i.y,7,"#ffe94d"):i.k==="wide"?e.l([[i.x-8,i.y],[i.x+8,i.y]],7,"#1d1636"):e.t("+2",i.x,i.y+6,17,"#1d1636")});let n=t.wide>0?72:48;e.b(t.x,642,n*2,20,5,0,1),t.balls.forEach(i=>{t.fire>0||je(5,s=>e.o(i.x-i.vx*s*1.6,i.y-i.vy*s*1.6,8-s*1.3,`rgba(255,255,255,${.22-s*.04})`)),t.fire>0&&(e.o(i.x-i.vx*12,i.y-i.vy*12,8,"rgba(255,90,47,.6)"),e.o(i.x,i.y,12,"#ff8a3d")),e.o(i.x,i.y,9,t.fire>0?"#ffe94d":"#fff")})},bot(t,e){let n=[...t.balls].filter(s=>s.vy>0).sort((s,r)=>r.y-s.y)[0]||t.balls[0],i=t.br[Math.floor(t.t)%t.br.length];e.x=n?n.x+(i?dt((n.x-i.x)/10,-26,26):0):200,e.down=!0}}});var Bn,wM,qf,rn,yr,xr,$f,fn,Yf,vr,TM,Fi,Di,ks,ss,_r,Oi,Ns,Ko,AM,br,U0=Lt(()=>{Bn=Vd(bf(),1);qo();wM=t=>t.split("/").flatMap((e,n)=>[...e].flatMap((i,s)=>i==="#"?[[s,n]]:[])),qf=["#","##","#/#","###","#/#/#","####","#/#/#/#","##/##","##/##","###/###/###","###/###","##/##/##","#./##",".#/##","##/#.","##/.#","#../###","..#/###","###/#..","###/..#","#./#./##",".#/.#/##","##/#./#.","##/.#/.#",".##/##.","##./.##",".#./###","###/.#.","#../#../###","###/#../#.."].map(t=>{let e=wM(t);return{c:e,w:1+Math.max(...e.map(n=>n[0])),h:1+Math.max(...e.map(n=>n[1]))}}),rn=44,yr=24,xr=100,$f=565,fn={revive(t){for(let e=24;e<64;e++)t.g[e]=-1;t.swap=Math.max(1,t.swap),t.drag=-1,fn.deal(t)},id:"fit",name:"Block Fit",tip:"Drag blocks onto the board. Fill a row or column to clear it.",unit:"points",good:900,make(t){t.g=Array(64).fill(-1),t.drag=-1,t.clr=[],t.combo=0,t.cool=0,t.swap=1,fn.deal(t)},can:(t,e,n,i)=>e.c.every(([s,r])=>n+s>=0&&n+s<8&&i+r>=0&&i+r<8&&t[n+s+(i+r)*8]<0),spots(t,e){let n=[];for(let i=0;i<=8-e.h;i++)for(let s=0;s<=8-e.w;s++)fn.can(t,e,s,i)&&n.push([s,i]);return n},lines(t){let e=new Set,n=0;return je(8,i=>{je(8,s=>t[i*8+s]).every(s=>s>=0)&&(n++,je(8,s=>e.add(i*8+s))),je(8,s=>t[s*8+i]).every(s=>s>=0)&&(n++,je(8,s=>e.add(s*8+i)))}),{n,o:e}},deal(t){if(t.tray=je(3,()=>({...t.pick(qf),i:Math.floor(t.r()*13)})),!t.tray.some(e=>fn.spots(t.g,e).length)){let e=qf.filter(n=>fn.spots(t.g,n).length);e.length&&(t.tray[0]={...t.pick(e),i:Math.floor(t.r()*13)})}},cell:t=>{let e=t.tray[t.drag];return[Math.round((t.dx-e.w*rn/2-yr)/rn),Math.round((t.dy-85-e.h*rn/2-xr)/rn)]},step(t,e,n){if(t.clr.forEach(c=>{c.t-=e*3.2}),t.clr=t.clr.filter(c=>c.t>0),n.tap&&n.y>642&&t.swap)return t.swap--,t.drag=-1,fn.deal(t),Ee(t,"big",200,$f,{text:"New blocks!"});if(n.tap&&n.y>490&&n.y<=642){let c=dt(Math.floor((n.x-5)/130),0,2);t.tray[c]&&(t.drag=c,Ee(t,"tap"))}if(t.drag>=0&&(t.dx=n.x,t.dy=n.y),t.drag<0||!n.up)return;let i=t.tray[t.drag],[s,r]=fn.cell(t),a=t.drag;if(t.drag=-1,!fn.can(t.g,i,s,r))return Ee(t,"tap");i.c.forEach(([c,f])=>{t.g[s+c+(r+f)*8]=i.i}),t.tray[a]=null,t.score+=i.c.length;let{n:o,o:l}=fn.lines(t.g),h=yr+(s+i.w/2)*rn,u=xr+(r+i.h/2)*rn;if(o){l.forEach(d=>{t.clr.push({i:d,c:t.g[d],t:1}),t.g[d]=-1}),t.combo++,t.cool=0;let c=10*o*o+(t.combo-1)*10;t.score+=c;let f=t.g.every(d=>d<0);f&&(t.score+=100),o>1&&(t.swap=Math.min(3,t.swap+1)),Ee(t,o>1||f?"big":"point",h,u,{text:f?"All clear! +100":`+${c}`,n:t.combo*2})}else Ee(t,"hit",h,u),++t.cool>2&&(t.combo=0);t.tray.every(c=>!c)&&fn.deal(t),t.tray.some(c=>c&&fn.spots(t.g,c).length)||(t.swap?Ee(t,"wave",200,480,{text:"Stuck! Tap New blocks"}):Nt(t,200,280,"None of your blocks fit. Leave room for big ones!"))},draw(t,e){if(e.r(yr-6,xr-6,8*rn+12,8*rn+12,"#2b2b38",14),je(64,n=>{let i=yr+n%8*rn+22,s=xr+Math.floor(n/8)*rn+22;e.r(i-20,s-20,40,40,"#3a3a4a",7),t.g[n]>=0&&e.b(i,s,42,42,t.g[n])}),t.clr.forEach(n=>e.b(yr+n.i%8*rn+22,xr+Math.floor(n.i/8)*rn+22,42*n.t,42*n.t,n.c,0,1)),e.r(105,648,190,46,t.swap?"#ffd34d":"#2b2b38",15),e.t(`New blocks: ${t.swap}`,200,678,21,t.swap?"#1d1636":"#8a8a9c"),t.tray.forEach((n,i)=>{if(!n||i===t.drag)return;let s=23,r=fn.spots(t.g,n).length;e.g.globalAlpha=r?1:.35,n.c.forEach(([a,o])=>e.b(70+i*130+(a-(n.w-1)/2)*s,$f+(o-(n.h-1)/2)*s,s-1,s-1,n.i)),e.g.globalAlpha=1}),t.drag>=0){let n=t.tray[t.drag],[i,s]=fn.cell(t);fn.can(t.g,n,i,s)&&n.c.forEach(([r,a])=>e.r(yr+(i+r)*rn+2,xr+(s+a)*rn+2,40,40,"rgba(255,255,255,.45)",7)),n.c.forEach(([r,a])=>e.b(t.dx+(r-(n.w-1)/2)*rn,t.dy-85+(a-(n.h-1)/2)*rn,42,42,n.i,0,1))}},bot(t,e,n){if((t.w=(t.w||.1)-n)>0)return;if(t.w=.08,t.plan){if(t.plan.n++===0){e.x=t.plan.x,e.y=t.plan.y;return}e.down=!1,t.plan=null;return}let i=null;if(t.tray.forEach((s,r)=>{if(s)for(let[a,o]of fn.spots(t.g,s)){let l=[...t.g];s.c.forEach(([f,d])=>{l[a+f+(o+d)*8]=1});let{n:h,o:u}=fn.lines(l);u.forEach(f=>{l[f]=-1});let c=h*40;l.forEach((f,d)=>{if(f<0){c+=1;let p=[d%8?l[d-1]:1,d%8<7?l[d+1]:1,d>7?l[d-8]:1,d<56?l[d+8]:1].filter(_=>_>=0).length;c-=[0,0,1,5,9][p]}}),fn.spots(l,qf[9]).length&&(c+=12),(!i||c>i.v)&&(i={v:c,k:r,x:a,y:o,p:s})}}),!i){t.swap&&(e.x=200,e.y=670,e.down=!0,t.plan={n:1});return}e.x=70+i.k*130,e.y=$f,e.down=!0,t.plan={n:0,x:yr+i.x*rn+i.p.w*rn/2,y:xr+i.y*rn+i.p.h*rn/2+85}}},Yf={revive(t){t.bl=[],t.shield=1,t.safe=2,t.en.forEach(e=>{e.boss||(e.dive=0,e.ty=Math.min(e.ty,220),e.y=Math.min(e.y,220))})},id:"stars",name:"Star Blaster",tip:"Drag to fly. You shoot by yourself. Dodge the red shots.",unit:"points",good:150,make(t){t.x=200,t.sh=[],t.en=[],t.bl=[],t.dr=[],t.wave=0,t.gun=1,t.shield=1,t.fire=0,t.gap=.6,t.safe=0},next(t){let e=++t.wave;if(e%5===0){let s=18+e*5;t.en.push({x:200,y:60,w:104,hp:s,max:s,i:t.wave%13,boss:!0,c:1.2,tx:200,ty:170}),Ee(t,"big",200,300,{text:"Big boss!"});return}let n=Math.min(6,3+Math.floor(e/2)),i=Math.min(4,1+Math.floor((e+1)/3));je(i,s=>je(n,r=>t.en.push({x:200+(r-(n-1)/2)*56,y:20-s*50,ox:200+(r-(n-1)/2)*56,w:38,hp:1+Math.floor((e+(s===0))/3),i:s*3+e,ty:230-s*50,c:1+t.r()*5,diver:e>2&&t.r()<.22?3+t.r()*6:0}))),e>1&&Ee(t,"wave",200,330,{text:`Wave ${e}`})},step(t,e,n){t.x+=dt(dt(n.x,20,380)-t.x,-720*e,720*e),t.safe-=e,!t.en.length&&(t.gap-=e)<0&&(Yf.next(t),t.gap=.9),(t.fire-=e)<0&&(t.fire=.2,je(t.gun,r=>t.sh.push({x:t.x+(r-(t.gun-1)/2)*13,y:590,vx:(r-(t.gun-1)/2)*26})),Ee(t,"shoot"));for(let r of t.sh)r.y-=640*e,r.x+=r.vx*e;for(let r of t.bl)r.x+=r.vx*e,r.y+=r.vy*e;let i=170+Math.min(150,t.wave*9),s=(r,a)=>{t.safe>0||(t.shield>0?(t.shield--,t.safe=1.4,t.gun=Math.max(1,t.gun-1),Ee(t,"bad",t.x,600,{text:"Shield gone!"})):Nt(t,r,a,`You reached wave ${t.wave}. Grab shields when they drop.`))};for(let r of t.en){if(r.hit=Math.max(0,(r.hit||0)-e),r.boss?(r.x+=dt(r.tx-r.x,-110*e,110*e),r.y+=dt(r.ty-r.y,-90*e,90*e),Math.abs(r.x-r.tx)<3&&(r.tx=70+t.r()*260,r.ty=130+t.r()*110)):r.dive?(r.dive+=e,r.dive>.6&&(r.y+=330*e),r.hit=r.dive<.6?.05:r.hit,r.y>740&&(r.y=-30,r.dive=0,r.diver=6+t.r()*5)):(r.diver&&(r.diver-=e)<=0&&(r.dive=.001),r.y+=dt(r.ty-r.y,-150*e,150*e),r.ty+=e*(4+t.wave*.5),r.x=r.ox+Math.sin(t.t*1.1)*38),(r.c-=e)<0&&r.y>60&&!r.dive){r.c=r.boss?1.4:3.2+t.r()*5;let a=Math.atan2(620-r.y,t.x-r.x);(r.boss?[-.42,-.14,.14,.42]:[0]).forEach(o=>t.bl.push({x:r.x,y:r.y+r.w/2,vx:Math.cos(a+o)*i,vy:Math.sin(a+o)*i}))}for(let a of t.sh)if(!a.gone&&Math.abs(a.x-r.x)<r.w/2+4&&Math.abs(a.y-r.y)<r.w/2+6&&(a.gone=!0,r.hp--,r.hit=.08,r.hp<=0&&!r.gone)){r.gone=!0;let o=r.boss?25:2;t.score+=o,Ee(t,r.boss?"big":"point",r.x,r.y,r.boss?{text:"+25"}:{n:1+t.score%8}),(r.boss||t.r()<.09)&&t.dr.push({x:r.x,y:r.y,k:t.r()<.18?"bomb":t.shield<1||t.r()<.35?"shield":"gun"});break}Math.abs(r.x-t.x)<r.w/2+14&&Math.abs(r.y-610)<r.w/2+14&&s(t.x,610),r.y>660&&!r.dive&&Nt(t,r.x,660,"A block got past you.")}for(let r of t.bl)Math.hypot(r.x-t.x,r.y-612)<20&&(r.y=999,s(t.x,612));for(let r of t.dr)r.y+=140*e,Math.hypot(r.x-t.x,r.y-610)<36&&(r.y=999,r.k==="bomb"?(t.bl=[],t.en.forEach(a=>{a.hp-=4,a.hit=.15,a.hp<=0&&!a.boss?(a.gone=!0,t.score+=2,Ee(t,"point",a.x,a.y,{quiet:!0})):a.hp=Math.max(1,a.hp)})):r.k==="gun"?t.gun=Math.min(5,t.gun+1):t.shield=Math.min(2,t.shield+1),Ee(t,"big",t.x,590,{text:{gun:"More shots!",shield:"Shield!",bomb:"Kaboom!"}[r.k]}));t.en=t.en.filter(r=>!r.gone),t.sh=t.sh.filter(r=>!r.gone&&r.y>40),t.bl=t.bl.filter(r=>r.y<720&&r.x>-20&&r.x<420),t.dr=t.dr.filter(r=>r.y<720)},draw(t,e){if(e.glow(330,210,190,"#ff7ac8",.16),e.o(330,210,74,"rgba(255,122,200,.2)"),e.o(312,194,54,"rgba(255,160,220,.13)"),e.g.save(),e.g.translate(330,210),e.g.rotate(-.35),e.g.scale(1,.22),e.ring(0,0,112,9,"rgba(255,211,77,.25)"),e.g.restore(),je(30,n=>e.o(n*97%400,(n*61+t.t*(30+n%4*26))%720,1+n%3*.6,"rgba(255,255,255,.5)")),t.sh.forEach(n=>{e.r(n.x-5,n.y-11,10,24,"rgba(255,233,77,.25)",5),e.r(n.x-2.5,n.y-9,5,18,"#fff3a0",2)}),t.en.forEach(n=>{e.b(n.x,n.y,n.w,n.w,n.i,0,n.hit>0),n.boss&&(e.r(n.x-50,n.y-70,100,8,"#3a3a46",4),e.r(n.x-50,n.y-70,100*n.hp/n.max,8,"#ff5a5f",4))}),t.bl.forEach(n=>{e.o(n.x,n.y,8,"#ff5a5f"),e.o(n.x,n.y,4,"#fff")}),t.dr.forEach(n=>{if(e.o(n.x,n.y,17,{gun:"#ffd34d",shield:"#4ad8ff",bomb:"#ff5a9b"}[n.k]),n.k==="bomb")return e.sym(3,n.x,n.y,8);n.k==="gun"?[-6,0,6].forEach(i=>e.r(n.x+i-1.5,n.y-8,3,16,"#1d1636")):e.f(n.x-7,n.y-8,14,16,"#1d1636",5)}),!t.over&&!(t.safe>0&&Math.floor(t.t*14)%2)){let n=18+Math.sin(t.t*40)*6;e.p([[t.x-9,626],[t.x,628+n],[t.x+9,626]],"#ff8a3d"),e.p([[t.x-5,626],[t.x,626+n*.6],[t.x+5,626]],"#ffe94d"),e.p([[t.x-8,598],[t.x-26,628],[t.x+26,628],[t.x+8,598]],"#c9c6e2"),e.b(t.x-21,618,13,20,5),e.b(t.x+21,618,13,20,5),e.b(t.x,608,20,38,7,0,1),e.o(t.x,603,5,"#bff3ff"),t.shield&&e.ring(t.x,610,31,t.shield*2.5,"#4ad8ff")}},bot(t,e){let n=null;for(let i=24;i<=376;i+=11){let s=Math.abs(i-t.x)*.06;for(let a of t.bl)for(let o=0;o<1;o+=.05){let l=a.y+a.vy*o;if(Math.abs(l-612)>27)continue;let h=t.x+dt(i-t.x,-720*o,720*o),u=Math.hypot(a.x+a.vx*o-h,l-612);u<27&&(s+=(30-u)*9/(.2+o))}for(let a of t.en)if(a.dive&&a.y<690)for(let o=0;o<1.1;o+=.05){if(Math.abs(a.y+330*o-610)>42)continue;let l=Math.abs(a.x-t.x-dt(i-t.x,-720*o,720*o));l<42&&(s+=(45-l)*8/(.2+o))}let r=t.en.reduce((a,o)=>Math.min(a,Math.abs(o.x-i)-(o.y-200)*.05),200);s+=Math.max(0,r)*.16;for(let a of t.dr)a.y>250&&(s+=Math.min(60,Math.abs(a.x-i))*.3);(!n||s<n.v)&&(n={x:i,v:s})}e.x=n.x,e.down=!0}},vr=[{name:"Zap",cost:50,range:100,rate:.55,dmg:1,i:2},{name:"Frost",cost:60,range:90,rate:.9,dmg:.5,slow:1.6,i:7},{name:"Boom",cost:90,range:115,rate:1.5,dmg:2,blast:52,i:0},{name:"Laser",cost:130,range:185,rate:1.7,dmg:6,i:10}],TM=[[[-1,1],[6,1],[6,3],[1,3],[1,6],[6,6],[6,8],[2,8],[2,11]],[[-1,0],[1,0],[1,4],[4,4],[4,1],[6,1],[6,7],[2,7],[2,9],[5,9],[5,11]],[[3,-1],[3,2],[6,2],[6,5],[1,5],[1,8],[4,8],[4,11]]],Fi=t=>25+t*50,Di=t=>105+t*50,ks={revive(t){t.lives=3,t.en.forEach(e=>{e.d=Math.min(e.d,t.len*.25)})},id:"guard",colors:!0,name:"Tower Guard",tip:"Tap a square to build a tower. Tap a tower to upgrade it.",unit:"waves",good:9,make(t){t.path=t.pick(TM),t.r()<.5&&(t.path=t.path.map(([n,i])=>[7-n,i])),t.road=new Set,t.seg=[];let e=0;t.path.slice(1).forEach(([n,i],s)=>{let[r,a]=t.path[s],o=Math.abs(n-r)+Math.abs(i-a);t.seg.push({a:r,b:a,dx:Math.sign(n-r),dy:Math.sign(i-a),at:e,len:o*50}),je(o+1,l=>t.road.add(`${r+Math.sign(n-r)*l},${a+Math.sign(i-a)*l}`)),e+=o*50}),t.len=e,t.tw=[],t.en=[],t.sh=[],t.coins=170,t.lives=5,t.kind=0,t.wave=0,t.left=0,t.clock=7},pos(t,e){let n=t.seg.findLast(i=>e>=i.at)||t.seg[0];return[Fi(n.a)+n.dx*(e-n.at),Di(n.b)+n.dy*(e-n.at)]},up:t=>Math.round(vr[t.k].cost*(.8+t.lv*.6)),step(t,e,n){n.tap&&n.y<80&&n.y>38&&n.x>295&&(t.fast=!t.fast,Ee(t,"tap"),n.tap=!1),ks.run(t,e,n),t.fast&&!t.over&&ks.run(t,e,{...n,tap:!1})},run(t,e,n){if(n.tap)if(n.y>632)t.kind=dt(Math.floor(n.x/100),0,3),Ee(t,"tap");else{let i=Math.floor(n.x/50),s=Math.floor((n.y-80)/50),r=t.tw.find(a=>a.c===i&&a.r===s);if(r){let a=ks.up(r);r.lv<4&&t.coins>=a?(t.coins-=a,r.lv++,Ee(t,"point",Fi(i),Di(s),{text:`Level ${r.lv}`,n:r.lv*2})):Ee(t,"no",Fi(i),Di(s),{text:r.lv>3?"Top level":`Needs ${a}`})}else if(s>=0&&s<11&&i>=0&&i<8&&!t.road.has(`${i},${s}`)){let a=vr[t.kind];t.coins>=a.cost?(t.coins-=a.cost,t.tw.push({c:i,r:s,k:t.kind,lv:1,cd:0,a:0}),Ee(t,"hit",Fi(i),Di(s))):Ee(t,"no",Fi(i),Di(s),{text:`Needs ${a.cost}`})}}if(t.left){if((t.clock-=e)<0){t.left--,t.clock=Math.max(.3,.8-t.wave*.025);let i=t.wave,s=t.left===0&&i%4===0,r=i>2&&t.r()<.25,a=2.6*1.23**i*(s?7:r?.6:1);t.en.push({d:0,hp:a,max:a,v:s?45:r?115:74,w:s?42:r?22:29,i:i+t.left%3,slow:0,pay:s?40:6})}}else t.en.length||(t.ran&&(t.ran=!1,t.score=t.wave,t.coins+=20+t.wave*3,t.clock=3.5,Ee(t,"big",200,340,{text:`Wave ${t.wave} done!`})),(t.clock-=e)<0&&(t.wave++,t.left=6+t.wave,t.clock=0,t.ran=!0));for(let i of t.en)i.slow-=e,i.d+=i.v*(i.slow>0?.5:1)*e,[i.x,i.y]=ks.pos(t,i.d),i.d>=t.len&&(i.hp=-1,i.pay=0,t.lives--,Ee(t,"bad",i.x,640,{text:"-1 life"}),t.lives<=0&&Nt(t,i.x,640,`You held off ${t.score} wave${t.score===1?"":"s"}. Try more towers near the corners.`));for(let i of t.tw){let s=vr[i.k],r=Fi(i.c),a=Di(i.r),o=s.range+i.lv*8;if((i.cd-=e)>0)continue;let l=t.en.filter(u=>u.hp>0&&Math.hypot(u.x-r,u.y-a)<o).sort((u,c)=>(s.slow?(u.slow>0)-(c.slow>0):0)||c.d-u.d)[0];if(!l)continue;i.cd=s.rate*(1-i.lv*.06),i.a=Math.atan2(l.y-a,l.x-r);let h=s.dmg*1.75**(i.lv-1);(s.blast?t.en.filter(u=>Math.hypot(u.x-l.x,u.y-l.y)<s.blast):[l]).forEach(u=>{u.hp-=h,s.slow&&(u.slow=s.slow)}),t.sh.push({x:r,y:a,u:l.x,v:l.y,t:1,k:i.k})}for(let i of t.en)i.hp<=0&&i.pay&&(t.coins+=i.pay,Ee(t,"point",i.x,i.y,{n:1+t.coins%7,quiet:!0}));t.en=t.en.filter(i=>i.hp>0),t.sh.forEach(i=>{i.t-=e*6}),t.sh=t.sh.filter(i=>i.t>0)},draw(t,e){e.r(312,45,80,30,t.fast?"#ffd34d":"#2b2b38",10),e.t(t.fast?"Fast":"Go fast",352,66,17,t.fast?"#1d1636":"#fff"),e.r(0,80,400,550,"#3a8a4c"),je(88,n=>{let i=n%8,s=Math.floor(n/8);if((i+s)%2&&e.r(i*50,80+s*50,50,50,"rgba(255,255,255,.06)"),n%5===2){let r=i*50+14+n*7%20,a=96+s*50+n*5%18;e.l([[r-3,a-5],[r,a],[r+3,a-5]],2,"rgba(150,235,140,.55)")}}),t.road.forEach(n=>{let[i,s]=n.split(",").map(Number);s>=0&&s<11&&e.r(i*50,80+s*50,50,50,"#a07a4c")}),t.road.forEach(n=>{let[i,s]=n.split(",").map(Number),r=i*50,a=80+s*50;s<0||s>10||(t.road.has(`${i-1},${s}`)||e.r(r,a,4,50,"#6f5232"),t.road.has(`${i+1},${s}`)||e.r(r+46,a,4,50,"#6f5232"),t.road.has(`${i},${s-1}`)||e.r(r,a,50,4,"#6f5232"),t.road.has(`${i},${s+1}`)||e.r(r,a+46,50,4,"#6f5232"),e.o(r+15+i*7%20,a+14+s*11%22,2.4,"rgba(60,40,20,.35)"))}),t.en.forEach(n=>{n.x!==void 0&&(e.b(n.x,n.y,n.w,n.w,n.i),n.slow>0&&e.f(n.x-n.w/2,n.y-n.w/2,n.w,n.w,"#bfeaff",6),e.r(n.x-15,n.y-n.w/2-9,30,5,"#1a1a22",2),e.r(n.x-15,n.y-n.w/2-9,30*dt(n.hp/n.max,0,1),5,"#7dff9a",2))}),t.tw.forEach(n=>{let i=Fi(n.c),s=Di(n.r);e.r(i-23,s-21,46,46,"rgba(10,20,14,.35)",12),e.b(i,s,40,40,vr[n.k].i),e.o(i,s,12,"rgba(20,14,44,.55)"),e.l([[i,s],[i+Math.cos(n.a)*23,s+Math.sin(n.a)*23]],11,"#1d1636"),e.l([[i,s],[i+Math.cos(n.a)*21,s+Math.sin(n.a)*21]],5,"#8a86a8"),je(n.lv,r=>e.o(i-(n.lv-1)*4.5+r*9,s+14,3,"#fff"))}),t.sh.forEach(n=>{e.g.globalAlpha=n.t,e.l([[n.x,n.y],[n.u,n.v]],n.k===2?6:3,["#ffe94d","#bfeaff","#ff8a3d","#e9a0ff"][n.k]),n.k===2&&e.o(n.u,n.v,52*(1-n.t*.5),"rgba(255,138,61,.45)"),e.g.globalAlpha=1}),e.r(0,630,400,70,"#17171f"),vr.forEach((n,i)=>{let s=i*100+3,r=t.coins>=n.cost;e.r(s,638,94,58,i===t.kind?"#ffd34d":"#2b2b38",13),e.b(s+18,667,25,25,n.i),e.t(n.name,s+62,663,18,i===t.kind?"#1d1636":"#fff"),e.t(String(n.cost),s+62,685,17,i===t.kind?"#1d1636":r?"#ffd34d":"#ff9a9e")}),e.coin(22,102,11),e.t(String(t.coins),38,110,23,"#fff",1,"left"),e.lives(t.lives,5,102),!t.left&&!t.en.length&&e.t(`Wave ${t.wave+1} in ${Math.ceil(Math.max(0,t.clock))}`,200,612,23,"#fff",1)},bot(t,e,n){if(e.down){e.down=!1;return}if((t.w=(t.w||0)-n)>0)return;t.w=.3;let i=[0,0,1,3,2][t.tw.length%5],s=t.tw.length>6&&[...t.tw].filter(a=>a.lv<4).sort((a,o)=>a.lv-o.lv||a.k-o.k)[0];if(s&&t.coins>=ks.up(s)){e.x=Fi(s.c),e.y=Di(s.r),e.down=!0;return}if(t.tw.length>16||t.coins<vr[i].cost)return;if(t.kind!==i){e.x=i*100+50,e.y=670,e.down=!0;return}let r=null;for(let a=0;a<8;a++)for(let o=0;o<11;o++){if(t.road.has(`${a},${o}`)||t.tw.some(h=>h.c===a&&h.r===o))continue;let l=0;for(let h=0;h<t.len;h+=25){let u=ks.pos(t,h);Math.hypot(u[0]-Fi(a),u[1]-Di(o))<vr[i].range&&l++}(!r||l>r.n)&&(r={n:l,c:a,r:o})}r&&(e.x=Fi(r.c),e.y=Di(r.r),e.down=!0)}},ss={revive(t){t.shots=3,t.aim=null},id:"golf",name:"Block Golf",tip:"Pull back and let go to putt. Every hole gives you 2 more shots.",unit:"holes",good:7,make(t){t.shots=4,t.no=0,ss.hole(t)},hole(t){t.no++,t.used=0,t.b={x:200,y:610,vx:0,vy:0},t.h={x:60+t.r()*280,y:135+t.r()*40};let e=Math.min(4,1+Math.floor(t.no/2));t.w=je(e,i=>{let s=110+t.r()*Math.min(150,50+t.no*9);return{x:t.r()<.5?20+s/2:380-s/2,y:250+(i+.5)*(290/e)+(t.r()-.5)*20,w:s,h:24,i:i*3+t.no,move:t.no>3&&t.r()<.4?40+t.r()*50:0,ph:t.r()*6}}),t.w.forEach(i=>{i.x0=i.move?dt(i.x,25+i.w/2+i.move,375-i.w/2-i.move):i.x,i.x=i.x0});let n=(i,s,r)=>Math.hypot(i-t.h.x,s-t.h.y)>r&&Math.hypot(i-200,s-610)>r;t.sand=[],t.bump=[],t.no>1&&je(1+(t.no>5),()=>{let i=70+t.r()*260,s=180+t.r()*370;n(i,s,75)&&t.sand.push({x:i,y:s,q:26+t.r()*14})}),t.no>2&&e<4&&je(e,i=>{let s=60+t.r()*280,r=250+i*(290/e);t.r()<.6&&n(s,r,62)&&t.bump.push({x:s,y:r,q:13})})},roll(t,e,n,i){for(let s=0;s<4;s++){let r=i/4,a=Math.exp((t.sand.some(h=>Math.hypot(e.x-h.x,e.y-h.y)<h.q)?-5:-1.15)*r);e.x+=e.vx*r,e.y+=e.vy*r,e.vx*=a,e.vy*=a;let o=!1;e.x<29&&(e.x=29,e.vx=Math.abs(e.vx)*.85,o=!0),e.x>371&&(e.x=371,e.vx=-Math.abs(e.vx)*.85,o=!0),e.y<99&&(e.y=99,e.vy=Math.abs(e.vy)*.85,o=!0),e.y>651&&(e.y=651,e.vy=-Math.abs(e.vy)*.85,o=!0);for(let h of t.w){let u=h.x0+(h.move?Math.sin(n*1.3+h.ph)*h.move:0),c=dt(e.x,u-h.w/2,u+h.w/2),f=dt(e.y,h.y-12,h.y+12),d=e.x-c,p=e.y-f,_=Math.hypot(d,p);if(_>=9)continue;if(_<.01){e.y=h.y+(e.y<h.y?-21.1:21.1),e.vy=-e.vy*.8;continue}let g=d/_,m=p/_,v=e.vx*g+e.vy*m;e.x=c+g*9,e.y=f+m*9,v<0&&(e.vx-=1.8*v*g,e.vy-=1.8*v*m,o=o||v<-40)}for(let h of t.bump){let u=e.x-h.x,c=e.y-h.y,f=Math.hypot(u,c)||1;if(f<h.q+9){let d=u/f,p=c/f,_=e.vx*d+e.vy*p;if(e.x=h.x+d*(h.q+9.1),e.y=h.y+p*(h.q+9.1),_<0){e.vx-=2*_*d,e.vy-=2*_*p;let g=Math.hypot(e.vx,e.vy),m=Math.min(800,g+60)/(g||1);e.vx*=m,e.vy*=m,o=!0}}}let l=Math.hypot(e.vx,e.vy);if(Math.hypot(e.x-t.h.x,e.y-t.h.y)<16&&l<460)return"in";o&&(e.hits=(e.hits||0)+1)}return Math.hypot(e.vx,e.vy)<14?(e.vx=e.vy=0,"stop"):""},step(t,e,n){if(t.w.forEach(a=>{a.x=a.x0+(a.move?Math.sin(t.t*1.3+a.ph)*a.move:0)}),t.sink){(t.sink-=e)<=0&&(t.sink=0,ss.hole(t));return}if(t.b.vx||t.b.vy){let a=t.b.hits||0,o=ss.roll(t,t.b,t.t,e);if((t.b.hits||0)>a&&Ee(t,"hit",t.b.x,t.b.y,{quiet:!0}),o==="in"){t.score++;let l=t.used===1;t.shots+=l?3:2,t.sink=.9,t.b.x=t.h.x,t.b.y=t.h.y,t.b.vx=t.b.vy=0,Ee(t,"big",t.h.x,t.h.y+40,{text:l?"Hole in one! +3":"In! +2 shots"})}else o==="stop"&&!t.shots&&Nt(t,t.b.x,t.b.y,"No shots left. Try bouncing off the walls.");return}let i=ss.roll(t,t.b,t.t,1e-4);if(t.b.vx=t.b.vy=0,n.tap&&n.y>60&&(t.aim={x:n.x,y:n.y,u:n.x,v:n.y}),!t.aim)return;if(n.down){t.aim.u=n.x,t.aim.v=n.y;return}let[s,r]=ss.pow(t);t.aim=null,!(Math.hypot(s,r)<60)&&(t.b.vx=s,t.b.vy=r,t.shots--,t.used++,Ee(t,"hit",t.b.x,t.b.y))},pow(t){let e=t.aim.x-t.aim.u,n=t.aim.y-t.aim.v,i=Math.hypot(e,n)||1,s=Math.min(150,i)*6.2;return[e/i*s,n/i*s]},draw(t,e){if(e.r(8,78,384,594,"#6b4a2c",18),e.r(20,90,360,570,"#43a85b",10),je(6,n=>e.r(20,90+n*95,360,47,"rgba(255,255,255,.045)")),t.sand.forEach(n=>{e.o(n.x,n.y,n.q,"#e8cf8f"),je(6,i=>e.o(n.x+Math.cos(i*2)*n.q*.55,n.y+Math.sin(i*2)*n.q*.55,1.6,"#b99a55"))}),t.bump.forEach(n=>{e.o(n.x,n.y,n.q,"#fff"),e.o(n.x,n.y,n.q-4,"#ff5a9b")}),e.o(t.h.x,t.h.y+1.5,18,"rgba(255,255,255,.35)"),e.o(t.h.x,t.h.y,16,"#14141c"),e.l([[t.h.x,t.h.y],[t.h.x,t.h.y-42]],3,"#fff"),e.p([[t.h.x+1,t.h.y-43],[t.h.x+25,t.h.y-34],[t.h.x+1,t.h.y-25]],"#ff5a5f"),t.w.forEach(n=>e.b(n.x,n.y,n.w,n.h,n.i)),t.sink||e.o(t.b.x+3,t.b.y+5,9,"rgba(0,0,0,.28)"),(!t.sink||t.sink>.6)&&e.o(t.b.x,t.b.y,t.sink?9*dt((t.sink-.6)/.3,0,1):9,"#fff"),t.aim){let[n,i]=ss.pow(t),s=Math.hypot(n,i);s>60&&(je(9,r=>e.o(t.b.x+n/s*(r+1)*s*.02,t.b.y+i/s*(r+1)*s*.02,4.4-r*.3,"#fff")),e.r(130,676,140,10,"#3a3a46",5),e.r(130,676,140*s/930,10,s>700?"#ff5a5f":"#ffd34d",5))}e.t(`${t.shots} shot${t.shots===1?"":"s"}`,384,66,21,t.shots<2?"#ff9a9e":"#fff",0,"right")},bot(t,e,n){if(e.down){t.go&&(t.w2-=n)<0?(e.down=!1,t.go=null):t.go&&(e.x=200-t.go[0],e.y=400-t.go[1]);return}if(t.sink||t.b.vx||t.b.vy||t.aim)return;let i=null;for(let r=0;r<6.28;r+=.07)for(let a of[55,80,105,130,150]){let o={x:t.b.x,y:t.b.y,vx:Math.cos(r)*a*6.2,vy:Math.sin(r)*a*6.2},l=t.t+.12,h="",u=0;for(;!h&&u++<260;)l+=n,h=ss.roll(t,o,l,n);let c=h==="in"?-1e3+u*.1:Math.hypot(o.x-t.h.x,o.y-t.h.y);(!i||c<i.v)&&(i={v:c,a:r,p:a})}let s=(t.r()-.5)*.05;t.go=[Math.cos(i.a+s)*i.p,Math.sin(i.a+s)*i.p],t.w2=.09,e.x=200,e.y=400,e.down=!0}},_r=[28,38,50,64,80,96,114,134,156,180],Oi=190,Ns=672,Ko=t=>t<0?40:_r[t],AM=t=>(t.n=(t.n||0)+1)>6&&t.r()<.09?-1:Math.floor(t.r()*Math.min(5,3+t.big/3)),br={revive(t){t.all.filter(e=>e.bounds.min.y<Oi+190).forEach(e=>{e.gone=!0,Bn.default.Composite.remove(t.wd,e)}),t.all=t.all.filter(e=>!e.gone),t.high=0},id:"drop",colors:!0,name:"Drop and Join",tip:"Drag and let go to drop. Two the same join into a bigger one.",unit:"points",good:900,make(t){t.e=Bn.default.Engine.create(),t.e.gravity.y=1.5;let e={isStatic:!0,friction:.4};t.wd=t.e.world,Bn.default.Composite.add(t.wd,[Bn.default.Bodies.rectangle(200,Ns+30,460,60,e),Bn.default.Bodies.rectangle(-5,350,60,1e3,e),Bn.default.Bodies.rectangle(405,350,60,1e3,e)]),t.all=[],t.x=200,t.now=0,t.nx=Math.floor(t.r()*3),t.cd=.3,t.high=0,t.big=0},add(t,e,n,i){let s=Bn.default.Bodies.rectangle(n,i,Ko(e),Ko(e),{chamfer:{radius:Ko(e)*.22},friction:.25,restitution:.12,density:.001,slop:.02});return s.k=e,s.age=0,t.all.push(s),Bn.default.Composite.add(t.wd,s),s},step(t,e,n){t.cd-=e;let i=Ko(t.now)/2;(n.down||n.up)&&(t.x=n.x),t.x=dt(t.x,27+i,373-i),n.up&&t.cd<=0&&n.y>60&&(br.add(t,t.now,t.x,130).angle=0,Ee(t,"tap"),t.now=t.nx,t.nx=AM(t),t.cd=.45),Bn.default.Engine.update(t.e,1e3/60);let s=t.e.pairs.list.filter(a=>a.isActive).map(a=>[a.bodyA.parent,a.bodyB.parent]).filter(([a,o])=>a!==o&&a.k!==void 0&&o.k!==void 0&&(a.k===o.k||a.k<0||o.k<0));for(let[a,o]of s){if(a.gone||o.gone)continue;a.gone=o.gone=!0,Bn.default.Composite.remove(t.wd,a),Bn.default.Composite.remove(t.wd,o);let l=(a.position.x+o.position.x)/2,h=(a.position.y+o.position.y)/2,u=a.k<0||o.k<0,c=Math.max(a.k,o.k)+1,f=(c+1)*(c+2)/2;if(t.score+=f,c<_r.length){let d=_r[c]/2,p=br.add(t,c,dt(l,26+d,374-d),Math.min(h,Ns-d));p.age=.5,p.pop=1,Bn.default.Body.setAngle(p,a.angle),Bn.default.Body.setVelocity(p,{x:0,y:-1.5})}c>t.big&&(t.big=c),Ee(t,c>5||u?"big":"point",l,h,u?{text:"Wild!"}:c>5?{text:`+${f}`,n:c}:{n:c})}t.all=t.all.filter(a=>!a.gone);let r=!1;for(let a of t.all)a.age+=e,a.pop=Math.max(0,(a.pop||0)-e*5),a.age>1.1&&a.bounds.min.y<Oi&&(r=!0);t.high=r?t.high+e:0,t.high>1.6&&Nt(t,200,Oi,"The pile went over the line. Keep big ones at the bottom.")},draw(t,e){e.r(25,Oi-60,350,Ns-Oi+60,"rgba(10,4,24,.4)",8),e.r(17,Oi-60,8,Ns-Oi+68,"rgba(255,255,255,.75)",4),e.r(375,Oi-60,8,Ns-Oi+68,"rgba(255,255,255,.75)",4),e.r(17,Ns,366,8,"rgba(255,255,255,.75)",4),je(18,n=>e.r(30+n*19.6,Oi-1,11,3,t.high>0&&Math.floor(t.t*8)%2?"#ff5a5f":"rgba(255,255,255,.55)")),t.all.forEach(n=>{let i=Ko(n.k)*(1+n.pop*.12);if(n.k<0)return br.wild(t,e,n.position.x,n.position.y,n.angle);e.b(n.position.x,n.position.y,i,i,n.k*2%13,n.angle,n.pop>.4),e.t(String(n.k+1),n.position.x,n.position.y+i*.16,i*.44,"#fff",1)}),t.over||(e.r(t.x-1,130,2,Ns-130,"rgba(255,255,255,.2)"),e.g.globalAlpha=t.cd>0?.4:1,t.now<0?br.wild(t,e,t.x,130,0):(e.b(t.x,130,_r[t.now],_r[t.now],t.now*2%13),e.t(String(t.now+1),t.x,130+_r[t.now]*.16,_r[t.now]*.44,"#fff",1)),e.g.globalAlpha=1),e.t("Next",336,64,17,"#c9c6d8",0,"right"),t.nx<0?br.wild(t,e,362,58,0):(e.b(362,58,30,30,t.nx*2%13),e.t(String(t.nx+1),362,64,17,"#fff",1))},wild(t,e,n,i,s){e.b(n,i,38,38,Math.floor(t.t*7),s,1),e.sym(3,n,i,9)},bot(t,e){if(e.down){e.down=!1;return}if(t.cd>0)return;let n=s=>t.all.filter(r=>r.bounds.max.x>s-8&&r.bounds.min.x<s+8).sort((r,a)=>r.bounds.min.y-a.bounds.min.y)[0],i=null;for(let s=45;s<=355;s+=10){let r=n(s),a=(r?r.bounds.min.y:Ns)+(t.now<0?r?r.k*70:0:r?.k===t.now?260:r?-Math.abs(r.k-t.now)*14:0)-s*.12;(!i||a>i.v)&&(i={v:a,x:s})}e.x=i.x,e.y=300,e.down=!0}}});var Ih,va,Mr,Zf,F0=Lt(()=>{I0();k0();U0();Ih=[ki,P0,Ph,Ui,R0,Jo,C0,N0,Yo,L0],va=[fn,Yf,ks,ss,br],Mr=[...Ih,...va],Zf=t=>va.some(e=>e.id===t)});function RM(t){let e=(i,s,r,a,o)=>{t.beginPath(),t.roundRect(i,s,r,a,Math.min(o,Math.abs(r)/2,Math.abs(a)/2))},n={g:t,at(i,s,r,a,o=1){t.save(),t.translate(i,s),t.rotate(r),t.scale(o,o),a(),t.restore()},alpha(i,s){t.save(),t.globalAlpha*=i,s(),t.restore()},sky(...i){let s=t.createLinearGradient(0,0,0,kh);i.forEach((r,a)=>s.addColorStop(a/(i.length-1),r)),t.fillStyle=s,t.fillRect(0,0,Ma,kh)},glow(i,s,r,a,o=1){n.alpha(o,()=>{let l=t.createRadialGradient(i,s,0,i,s,r);l.addColorStop(0,a),l.addColorStop(1,a+"00"),t.fillStyle=l,t.fillRect(i-r,s-r,r*2,r*2)})},rays(i,s,r,a=.14,o=14,l=0){n.alpha(a,()=>{t.fillStyle=r,on(o,h=>{let u=l+h/o*D0,c=D0/o/4;t.beginPath(),t.moveTo(i,s),t.lineTo(i+Math.cos(u-c)*700,s+Math.sin(u-c)*700),t.lineTo(i+Math.cos(u+c)*700,s+Math.sin(u+c)*700),t.fill()})})},rect(i,s,r,a,o,l=0){t.fillStyle=o,e(i,s,r,a,l),t.fill()},dot(i,s,r,a,o=1){t.fillStyle=a,t.beginPath(),t.ellipse(i,s,r,r*o,0,0,7),t.fill()},poly(i,s){t.fillStyle=s,t.beginPath(),i.forEach(([r,a])=>t.lineTo(r,a)),t.closePath(),t.fill()},line(i,s,r){t.strokeStyle=r,t.lineWidth=s,t.lineCap=t.lineJoin="round",t.beginPath(),i.forEach(([a,o])=>t.lineTo(a,o)),t.stroke()},curve(i,s,r){t.strokeStyle=r,t.lineWidth=s,t.lineCap="round",t.beginPath(),t.moveTo(i[0],i[1]),t.bezierCurveTo(...i.slice(2)),t.stroke()},box(i,s,r,a,o,l=0,{d:h=Math.min(r,a)*.16,ink:u=7,art:c}={}){n.at(i,s,l,()=>{let f=Math.min(r,a)*.22;n.rect(-r/2-u,-a/2-u,r+u*2,a+h+u*2,Ot,f+u),n.rect(-r/2,-a/2+h,r,a,Nh(o,-.36),f);let d=t.createLinearGradient(0,-a/2,0,a/2);d.addColorStop(0,Nh(o,.34)),d.addColorStop(.5,o),d.addColorStop(1,Nh(o,-.08)),t.fillStyle=d,e(-r/2,-a/2,r,a,f),t.fill(),t.save(),t.clip(),c?.(),t.restore(),n.rect(-r/2+r*.1,-a/2+a*.08,r*.8,a*.13,"rgba(255,255,255,.5)",a*.07)})},text(i,s,r,a,o="#fff",l=.2){t.font=`${a}px "Lilita One",Nunito,sans-serif`,t.textAlign="center",t.lineJoin="round",l&&(t.strokeStyle=Ot,t.lineWidth=a*l,t.strokeText(i,s,r+a*.05)),t.fillStyle=o,t.fillText(i,s,r)},num(i,s,r,a,o,l=0){n.box(i,s,r,r,a,l),n.at(i,s,l,()=>n.text(String(o),0,r*(String(o).length>2?.17:.2),r*(String(o).length>2?.44:.58)))},coin(i,s,r){n.dot(i,s+r*.12,r*1.22,Ot),n.dot(i,s+r*.14,r,"#d98a12"),n.dot(i,s,r,"#ffd34d"),n.dot(i,s,r*.74,"#ffe88f"),n.text("B",i,s+r*.38,r*1.1,"#b56a00",0)},spark(i,s,r,a="#fff"){n.poly(on(8,o=>{let l=o%2?r*.26:r,h=o*Math.PI/4;return[i+Math.sin(h)*l,s-Math.cos(h)*l]}),a)},bits(i,s,r,a,o=11){let l=zn(i);on(s,h=>n.at(r[0]+l()*r[2],r[1]+l()*r[3],l()*6,()=>n.rect(-o/2,-o/3,o*(.6+l()*.7),o*.66,a[h%a.length],2)))},cloud(i,s,r,a="#fff"){n.at(i,s,0,()=>{n.dot(-34,6,26,a),n.dot(0,-8,36,a),n.dot(36,6,27,a),n.rect(-58,6,120,26,a,13)},r)},sym(i,s,r,a,o="#fff"){i===0?n.dot(s,r,a,o):i===1?n.poly([[s,r-a*1.1],[s+a*1.1,r+a*.85],[s-a*1.1,r+a*.85]],o):i===2?n.rect(s-a*.9,r-a*.9,a*1.8,a*1.8,o,a*.15):n.poly([[s,r-a*1.2],[s+a*1.2,r],[s,r+a*1.2],[s-a*1.2,r]],o)},hero(i,s,r,a=0){n.box(i,s,r,r,Cn,a)}};return n}function W0(t,e){t.width=Ma,t.height=kh;let n=t.getContext("2d"),i=RM(n);n.save(),z0[e.id](i),n.restore();let s=n.createLinearGradient(0,280,0,kh);s.addColorStop(0,"rgba(20,14,44,0)"),s.addColorStop(.55,"rgba(20,14,44,.62)"),s.addColorStop(1,"rgba(20,14,44,.85)"),n.fillStyle=s,n.fillRect(0,280,Ma,120);let r=74;return n.font=`${r}px "Lilita One",Nunito,sans-serif`,r=Math.min(r,r*(Ma-44)/n.measureText(e.name).width),i.text(e.name,Ma/2,376,r,"#fff",.24),t}var Ma,kh,B0,Ot,an,rs,Cn,as,Sr,Lh,CM,_a,ba,Us,on,D0,Nh,PM,O0,z0,oA,Jf=Lt(()=>{cs();Ma=480,kh=400,B0={hop:["#123a2a","#0a1f1c"],slice:["#3b1466","#12082b"],roofs:["#3a1c5e","#0f0c28"],double:["#14305e","#0a1230"],gate:["#2a1259","#0c0a26"],smash:["#0f3a5c","#081428"],squeeze:["#125a8c","#0a2342"],storm:["#2b2f58","#0d0f22"],train:["#14452f","#081f1a"],copy:["#451650","#150a26"],fit:["#1b2f74","#0a1030"],stars:["#1a1250","#05040f"],guard:["#1d4a34","#0b1f18"],golf:["#1c5f7c","#0a2a38"],drop:["#5a1f4c","#180a22"]},Ot="#1d1636",an="#ff5a5f",rs="#ff8a3d",Cn="#ffc02e",as="#58c948",Sr="#22c493",Lh="#1cbcc9",CM="#4a78f5",_a="#2b9ff2",ba="#ab5bf0",Us="#ff5a9b",on=(t,e)=>Array.from({length:t},(n,i)=>e(i)),D0=Math.PI*2,Nh=(t,e)=>{let n=e>0?255:0,i=Math.abs(e);return`rgb(${[1,3,5].map(s=>Math.round(parseInt(t.slice(s,s+2),16)*(1-i)+n*i))})`};PM=(t,e,n=50,i=300)=>{let s=zn(e);on(n,()=>t.alpha(.4+s()*.6,()=>t.dot(s()*Ma,s()*i,1+s()*2.2,"#fff")))},O0=(t,e,n,i,s,r=1)=>t.at(e,n,0,()=>{t.g.scale(s,1),t.poly([[80,-26],[250,-62],[250,62],[80,26]],"rgba(255,240,170,.3)"),[[-52,-44],[52,-44],[-52,50],[52,50]].forEach(([a,o])=>t.rect(a-20,o-11,40,22,Ot,8)),t.box(0,0,170,82,i),t.rect(-46,-30,78,60,Ot,14),t.rect(14,-24,24,48,"#bfeaff",8),t.rect(-62,-24,15,48,"#bfeaff",6),t.rect(-38,-23,44,46,Nh(i,.12),8),[-26,26].forEach(a=>t.dot(79,a,9,"#fff6c2"))},r),z0={hop(t){t.sky("#6fd26a","#3f9e4c"),t.at(240,180,-.13,()=>{t.rect(-320,-92,640,212,"#34343f"),t.rect(-320,-102,640,12,"#e9e4d2"),t.rect(-320,118,640,12,"#e9e4d2"),on(9,e=>t.rect(-310+e*76,8,44,8,"#fff",4)),on(26,e=>t.dot(-300+e*97%600,e%2?-160+e*31%46:154+e*29%50,5,e%3?"#8be27f":"#ffe94d")),O0(t,178,-42,_a,-1,.92),O0(t,-168,62,an,1,.92)}),t.dot(250,236,50,"rgba(0,0,0,.4)",.4),t.curve([96,330,110,150,170,90,232,118],9,"rgba(255,255,255,.75)"),t.glow(262,140,130,"#fff3a8",.75),t.hero(262,140,96,.18),t.coin(404,60,26),t.spark(340,78,17),t.spark(190,72,13)},slice(t){t.sky("#7b2ff0","#ff4d8d"),t.rays(240,170,"#fff",.13),t.glow(240,170,230,"#ffd0f2",.6);let e=n=>t.at(240+n*20,172+n*18,-.62,()=>{t.g.beginPath(),t.g.rect(-190,n<0?-190:0,380,190),t.g.clip(),t.box(0,0,176,176,Cn),t.rect(-86,n<0?-20:0,172,20,"#fff2b8")});e(-1),e(1),t.bits(4,34,[90,50,310,240],[Cn,"#fff",rs,"#ffe88f"],15),t.at(240,172,-.62,()=>{t.poly([[-270,0],[0,-11],[270,0],[0,11]],"#fff"),t.glow(0,0,200,"#ffffff",.35)}),t.box(76,92,62,62,Lh,-.4),t.box(412,258,66,66,as,.5),t.at(402,78,.3,()=>{t.line([[0,-34],[14,-54]],9,Ot),t.spark(18,-60,19,Cn),t.dot(0,0,41,Ot),t.dot(0,0,34,"#34343f"),t.dot(-11,-12,9,"rgba(255,255,255,.6)")})},roofs(t){t.sky("#4b2a9c","#ff6f8f","#ffc46b"),t.dot(330,176,92,"#ffe9a0"),t.glow(330,176,190,"#fff0b0",.55),t.alpha(.55,()=>on(9,n=>t.rect(n*58-14,170+n*53%74,48,260,"#6a3a8f",4)));let e=(n,i,s,r)=>{t.rect(n-7,i-7,s+14,330,Ot,8),t.rect(n,i+26,s,300,"#3b2f66"),t.rect(n,i,s,32,r,5),t.rect(n+6,i+4,s-12,7,"rgba(255,255,255,.5)",4),on(12,a=>{let o=n+20+a%4*44;o+24<n+s&&t.rect(o,i+50+Math.floor(a/4)*52,24,32,a*7%5<3?"#ffd34d":"#56488a",4)})};e(-20,226,180,as),e(326,206,190,Us),on(4,n=>t.alpha(.16+n*.13,()=>t.box(116+n*26,168-n*20+n*n*1.5,58,58,Cn,n*.1,{ink:0}))),t.hero(244,104,88,.28),t.coin(338,72,23),t.coin(396,104,23),t.coin(436,154,21)},double(t){t.sky("#23b5d3","#2451c9"),t.rays(240,160,"#fff",.15),t.glow(240,160,210,"#ffffff",.55),t.num(96,236,104,as,64,-.22),t.num(384,236,104,as,64,.22),t.line([[166,214],[190,200]],11,"#fff"),t.line([[314,214],[290,200]],11,"#fff"),t.num(240,138,164,an,128,-.05),t.num(66,84,60,Cn,4,-.3),t.num(416,78,66,ba,16,.25),t.spark(152,58,20),t.spark(336,48,16),t.bits(8,20,[100,30,280,60],["#fff",Cn,Us])},gate(t){t.sky("#1a1145","#5b1f9e"),t.glow(240,220,280,"#ff4dd8",.4),[[60,.56,Sr,0],[118,.78,an,1],[190,1.06,Cn,2]].forEach(([e,n,i,s])=>{t.glow(240,e,210*n,i,.5),t.at(240,e,0,()=>{t.box(0,0,420,56,i),on(5,r=>t.sym(s,-160+r*80,2,15))},n)}),on(3,e=>t.alpha(.18+e*.12,()=>t.rect(202-e*3,330-e*16,76+e*6,30,"#ffe94d",12))),t.glow(240,278,110,"#ffe94d",.8),t.box(240,274,92,92,Cn),t.sym(2,240,276,24),t.box(76,292,58,58,an,-.2),t.sym(1,76,292,13),t.box(404,292,58,58,Sr,.2),t.sym(0,404,294,14)},smash(t){t.sky("#0d2a6b","#1378c8"),t.glow(270,130,230,"#ffb347",.75),on(3,e=>on(6,n=>{e===2&&n>1&&n<5||e===1&&n===3||t.box(44+n*80,34+e*44,72,34,[an,rs,Cn][e],0,{ink:4})})),[[212,164,as,-.5],[350,168,an,.6],[298,86,rs,.3],[392,214,Cn,.9],[170,218,Us,-.9]].forEach(([e,n,i,s])=>t.box(e,n,46,26,i,s,{ink:4})),t.poly([[262,140],[110,330],[196,330]],"rgba(255,138,61,.55)"),t.poly([[270,146],[140,318],[184,322]],"rgba(255,233,77,.8)"),t.glow(274,138,90,"#ffffff",.9),t.dot(274,138,36,Ot),t.dot(274,138,29,"#ffe94d"),t.dot(265,128,11,"#fff"),t.bits(3,26,[180,60,220,190],[Cn,rs,"#fff",an],10),t.box(156,300,176,30,Lh)},squeeze(t){t.sky("#39a8ff","#bfeaff"),t.dot(80,74,42,"#fff3a8"),t.glow(80,74,120,"#fff8c8",.8),t.cloud(150,96,.9),t.cloud(330,250,1.1,"rgba(255,255,255,.85)"),t.cloud(60,276,.8);let e=(n,i,s,r)=>{t.box(n,s?i-170:i+170,84,300,r,0,{d:0}),t.box(n,s?i-16:i+16,110,38,r,0,{d:6})};e(372,98,!0,as),e(372,262,!1,as),on(5,n=>t.dot(48+n*30,208-n*4,7+n*3,`rgba(255,255,255,${.35+n*.13})`)),t.poly([[162,168],[92,182],[162,206]],rs),t.poly([[164,176],[122,184],[164,196]],"#ffe94d"),t.hero(210,180,92,-.16),t.at(200,196,-.5,()=>{t.poly([[-34,8],[34,-8],[34,12],[-20,34]],Ot),t.poly([[-26,10],[28,-2],[28,8],[-16,27]],"#fff")}),t.coin(300,180,22)},storm(t){t.sky("#232752","#6b4fa8"),t.poly([[92,0],[44,116],[84,116],[40,230],[142,92],[98,92],[146,0]],"#ffe94d"),t.glow(92,110,170,"#fff3a8",.5),t.cloud(110,18,1.4,"#3a3f74"),t.cloud(360,10,1.7,"#444a86"),t.alpha(.5,()=>on(16,e=>t.line([[e*71%480,e*47%250],[e*71%480-10,e*47%250+34]],4,"#bfd4ff"))),[[338,116,122,an,.4],[188,96,86,ba,-.35],[432,236,74,Lh,.8]].forEach(([e,n,i,s,r])=>{t.poly([[e-i*.5,n],[e+i*.5,n],[e+i*.3,n-i*1.7],[e-i*.3,n-i*1.7]],"rgba(255,255,255,.16)"),t.box(e,n,i,i,s,r)}),t.rect(0,316,480,90,Ot),t.rect(0,322,480,90,"#4b4192"),t.glow(222,268,110,"#4ad8ff",.85),t.hero(222,268,68),t.g.strokeStyle="#8be9ff",t.g.lineWidth=9,t.g.beginPath(),t.g.arc(222,270,66,0,7),t.g.stroke(),t.alpha(.2,()=>t.dot(222,270,64,"#8be9ff")),t.line([[180,246],[192,226],[210,216]],7,"#fff")},train(t){t.sky("#7ee0ff","#c8f5d2"),t.cloud(90,60,.8),t.cloud(420,84,.7),t.dot(90,330,210,"#5cc05a",.7),t.dot(410,350,250,"#46a84d",.72);let e=s=>[470-s*400,236+Math.sin(s*5.2+.5)*42];on(20,s=>{let[r,a]=e(s/18-.05);t.rect(r-6,a+34,13,42,"#7a4f2e",4)}),[44,66].forEach(s=>t.line(on(40,r=>{let a=e(r/36-.06);return[a[0],a[1]+s]}),7,"#5d5676")),[[.05,ba],[.24,_a],[.43,Sr],[.62,Us]].forEach(([s,r])=>{let[a,o]=e(s);t.dot(a-18,o+42,13,Ot),t.dot(a+18,o+42,13,Ot),t.box(a,o,64,62,r,.05)});let[n,i]=e(.86);[150,112,78].forEach((s,r)=>t.dot(n-22+(2-r)*24+r*4,i-s,31-r*7,"rgba(255,255,255,.92)")),[-34,0,34].forEach(s=>{t.dot(n+s,i+48,18,Ot),t.dot(n+s,i+48,8,"#c9c6d8")}),t.rect(n-41,i-72,32,46,Ot,6),t.rect(n-35,i-66,20,42,an,4),t.box(n,i,104,74,Cn),t.box(n+30,i-46,58,48,an),t.rect(n+14,i-52,30,24,"#bfeaff",6),t.dot(n-50,i-2,13,"#fff6c2"),t.poly([[n-58,i+40],[n-82,i+64],[n-44,i+64]],an)},copy(t){t.sky("#3a1070","#c2379a"),t.rays(326,118,"#ffe94d",.3,16),t.glow(326,118,210,"#fff3a8",.9),[[166,112,Sr,0,0],[326,112,Cn,3,1],[166,260,an,1,0],[326,260,_a,2,0]].forEach(([n,i,s,r,a])=>{t.box(n,i,a?142:128,a?134:118,a?"#ffe04d":s),t.sym(r,n+3,i+4,30,"rgba(29,22,54,.4)"),t.sym(r,n,i,30)});let e=(n,i,s,r)=>t.at(n,i,-.12,()=>{t.line([[12,0],[12,-52],[40,-44]],17,Ot),t.dot(0,2,23,Ot,.8),t.line([[12,0],[12,-52],[40,-44]],8,r),t.dot(0,2,16,r,.8)},s);e(422,90,1,"#fff"),e(56,116,.9,"#ffe94d"),e(436,236,.8,"#8be9ff"),t.spark(244,36,18),t.spark(62,236,16)},fit(t){t.sky("#3f6bff","#7a35e0"),t.rays(240,150,"#fff",.1),t.rect(68,126,344,260,Ot,22),t.rect(78,136,324,250,"#2c2a5c",14);let e=(n,i)=>[105+n*54,166+i*54];on(24,n=>{let[i,s]=e(n%6,Math.floor(n/6));t.rect(i-23,s-23,46,46,"#3f3c78",9)}),[[0,1,Sr],[0,2,Sr],[1,2,Sr],[4,1,an],[5,1,an],[5,2,an],[4,2,Cn],[0,0,Us],[5,0,ba]].forEach(([n,i,s])=>t.box(...e(n,i),44,40,s,0,{ink:3,d:6})),[[2,1],[3,1],[2,2],[3,2]].forEach(([n,i])=>{let s=e(n,i);t.rect(s[0]-23,s[1]-23,46,46,"rgba(255,255,255,.45)",9)}),t.glow(242,104,150,"#fff3a8",.75),t.at(240,92,-.12,()=>{[[-1,-1],[0,-1],[-1,0],[0,0]].forEach(([n,i])=>t.box(n*62+31,i*62+31,60,56,rs,0,{ink:6,d:9}))}),t.line([[150,44],[150,104]],7,"rgba(255,255,255,.7)"),t.line([[334,40],[334,100]],7,"rgba(255,255,255,.7)"),t.spark(400,78,22),t.spark(78,74,17)},stars(t){t.sky("#0b0830","#3c1a86"),PM(t,5,70),t.dot(404,292,96,"#ff7ac8"),t.dot(382,270,74,"#ff9ad6"),t.at(404,292,-.35,()=>{t.g.strokeStyle="#ffd34d",t.g.lineWidth=13,t.g.beginPath(),t.g.ellipse(0,0,146,32,0,-.35,3.5),t.g.stroke()}),t.glow(336,92,130,"#ff5a5f",.75),t.box(336,88,104,104,an,.12),t.box(74,70,46,46,as,-.2),[[252,142],[286,112]].forEach(([e,n])=>t.spark(e,n,24,"#ffe94d")),t.at(176,232,.62,()=>{[[-30,0],[30,0]].forEach(([e])=>{t.rect(e-6,-168,12,62,"#ffe94d",6),t.rect(e-2,-164,4,54,"#fff",2)}),t.poly([[-20,50],[0,118],[20,50]],rs),t.poly([[-10,50],[0,88],[10,50]],"#ffe94d"),t.box(-50,26,46,40,_a),t.box(50,26,46,40,_a),t.box(0,6,62,92,"#e9e9f5"),t.box(0,-56,40,40,an),t.rect(-15,-20,30,34,Ot,12),t.rect(-10,-15,20,24,"#8be9ff",9)})},guard(t){t.sky("#8fe3ff","#d8f7c8"),t.cloud(90,56,.8),t.dot(240,420,420,"#57b858",.62),t.curve([-20,214,210,180,380,250,180,420],74,"#7a5a34"),t.curve([-20,212,210,178,380,248,180,418],60,"#c79a5e"),[[36,196,ba,50],[112,192,Us,50],[190,206,an,56]].forEach(([e,n,i,s])=>{t.dot(e,n+30,s*.55,"rgba(0,0,0,.25)",.35),t.box(e,n,s,s,i,.06),t.rect(e-28,n-s/2-24,56,11,Ot,5),t.rect(e-25,n-s/2-21,30,5,"#7dff9a",2)}),t.dot(366,296,84,"rgba(0,0,0,.25)",.3),t.box(366,236,112,118,"#a9aec6",0,{art:()=>on(9,e=>t.rect(-60+e%3*42+Math.floor(e/3)%2*20,-40+Math.floor(e/3)*34,34,25,"rgba(29,22,54,.13)",5))}),[-46,0,46].forEach(e=>t.box(366+e,166,32,34,"#c4c8dc",0,{d:4,ink:6})),t.at(352,122,.12,()=>{t.box(-48,0,100,42,"#4b4a68"),t.box(12,0,62,64,_a),t.glow(-122,0,74,"#ffb347",.95),t.spark(-116,0,42,"#ffe94d"),t.spark(-116,0,22,"#fff")}),t.line([[420,112],[420,40]],7,Ot),t.poly([[422,38],[470,54],[422,72]],an)},golf(t){t.sky("#4fc3ff","#d4f5ff"),t.cloud(120,70,1),t.cloud(400,50,.8),t.dot(420,330,260,"#3f9f4e",.6),t.dot(130,372,340,"#5cc45a",.58),t.alpha(.25,()=>on(4,e=>t.dot(130,392+e*26,330-e*40,e%2?"#5cc45a":"#8be27f",.5))),t.box(412,226,116,46,rs,-.08),t.box(436,176,70,44,Us,.06),t.dot(292,246,46,Ot,.36),t.line([[292,244],[292,66]],13,Ot),t.line([[292,244],[292,68]],6,"#fff"),t.poly([[296,58],[398,92],[296,130]],Ot),t.poly([[300,68],[382,93],[300,119]],an),t.curve([-10,330,50,330,70,310,100,288],16,"rgba(255,255,255,.6)"),t.dot(140,312,50,"rgba(0,0,0,.28)",.3),t.dot(136,266,54,Ot),t.dot(136,266,47,"#fff"),t.dot(144,276,36,"#eeeef7"),[[118,246],[142,240],[106,268],[130,266],[156,260],[120,290],[146,288],[168,280]].forEach(([e,n])=>t.dot(e,n,4.5,"#cfcde0")),t.spark(210,210,17)},drop(t){t.sky("#ff8a5c","#d93a8c"),t.rays(240,80,"#fff",.14),t.rect(52,118,376,290,Ot,24),t.rect(62,100,356,300,"rgba(60,20,70,.82)",16),t.rect(52,100,14,290,"#fff",7),t.rect(414,100,14,290,"#fff",7),t.num(150,254,128,CM,7,-.08),t.num(300,246,104,ba,6,.12),t.num(378,272,62,as,3,-.1),t.num(92,156,50,Cn,2,.3),t.num(372,200,50,Lh,4,.35),t.glow(246,100,140,"#fff3a8",.9),t.line([[186,10],[186,60]],7,"rgba(255,255,255,.75)"),t.line([[306,10],[306,60]],7,"rgba(255,255,255,.75)"),t.num(246,92,90,rs,5,.1),t.num(218,190,50,Us,1,-.3),t.spark(338,104,20),t.spark(148,118,17)}},oA=Object.keys(z0)});function G0(t){let e=!1,n=null,i=["#000000","#000000"],s=null,r="plain",a=new Map,o={},l=null,h="",u="fx-confetti",c=[],f=[],d=(g,m,v,x,b)=>{s.beginPath(),s.roundRect(g,m,v,x,Math.min(b,v/2,x/2))};function p(g,m,v){let x=`${g}|${m}|${v}|${e}`,b=a.get(x);if(b)return b;a.size>500&&a.clear(),b=document.createElement("canvas"),b.width=m*2,b.height=v*2;let S=b.getContext("2d"),M=o[g]||=mi(r,t[g]),y=m/v,w=Math.min(184,480/y),A=w*y,T=Math.min(m,v)*.4;S.beginPath(),S.roundRect(0,0,m*2,v*2,T),S.clip(),e&&r!=="plain"&&(S.fillStyle=t[g],S.fillRect(0,0,m*2,v*2),S.globalAlpha=.3),S.drawImage(M,(480-A)/2,(184-w)/2,A,w,0,0,m*2,v*2),S.globalAlpha=1;let E=Math.min(m,v),I=S.createLinearGradient(0,0,0,v*2);return I.addColorStop(0,"rgba(255,255,255,.38)"),I.addColorStop(.5,"rgba(255,255,255,0)"),S.fillStyle=I,S.fillRect(0,0,m*2,v*2),S.fillStyle="rgba(20,14,44,.3)",S.fillRect(0,v*2-E*.24,m*2,E*.24),S.fillStyle="rgba(255,255,255,.5)",S.beginPath(),S.roundRect(E*.3,E*.14,m*2-E*.6,E*.16,E),S.fill(),a.set(x,b),b}let _={C:t,get g(){return s},use(g,m){s=g,e=!!m.colors,i=B0[m.id]},dress(g){g.skin!==r&&(r=g.skin,a.clear(),o={}),g.bg!==h&&(h=g.bg,l=ko(h)),u=g.fx},b(g,m,v,x,b,S=0,M=0){if(v<1||x<1)return;let y=p((b%t.length+t.length)%t.length,Math.round(v),Math.round(x));s.save(),s.translate(g,m+Math.min(6,1.5+Math.min(v,x)*.08)),S&&s.rotate(S),s.fillStyle="rgba(6,4,20,.34)",d(-v/2,-x/2,v,x,Math.min(v,x)*.2),s.fill(),s.restore(),s.save(),s.translate(g,m),S&&s.rotate(S),s.drawImage(y,-v/2,-x/2,v,x),M&&(d(-v/2,-x/2,v,x,Math.min(v,x)*.2),s.strokeStyle="#fff",s.lineWidth=Math.max(2,Math.min(v,x)*.08),s.stroke()),s.restore()},r(g,m,v,x,b,S=0){s.fillStyle=b,S?(d(g,m,Math.max(0,v),x,S),s.fill()):s.fillRect(g,m,v,x)},f(g,m,v,x,b,S=0){s.strokeStyle=b,s.lineWidth=2.5,d(g,m,v,x,S),s.stroke()},o(g,m,v,x,b=1){s.fillStyle=x,s.beginPath(),s.ellipse(g,m,Math.max(0,v),Math.max(0,v*b),0,0,7),s.fill()},ring(g,m,v,x,b){s.strokeStyle=b,s.lineWidth=x,s.beginPath(),s.arc(g,m,v,0,7),s.stroke()},l(g,m,v){s.strokeStyle=v,s.lineWidth=m,s.lineCap=s.lineJoin="round",s.beginPath(),g.forEach(([x,b])=>s.lineTo(x,b)),s.stroke()},p(g,m){s.fillStyle=m,s.beginPath(),g.forEach(([v,x])=>s.lineTo(v,x)),s.closePath(),s.fill()},t(g,m,v,x,b,S=0,M="center"){s.font=`${x}px "Lilita One",Nunito,sans-serif`,s.textAlign=M,S&&(s.strokeStyle="rgba(20,14,44,.6)",s.lineWidth=x*.16,s.lineJoin="round",s.strokeText(g,m,v)),s.fillStyle=b,s.fillText(g,m,v)},sym(g,m,v,x){let b="rgba(20,14,44,.55)",S=(M,y)=>{g===0?_.o(m,v,M,y):g===1?_.p([[m,v-M*1.15],[m+M*1.1,v+M*.8],[m-M*1.1,v+M*.8]],y):g===2?_.r(m-M*.88,v-M*.88,M*1.76,M*1.76,y):_.p([[m,v-M*1.2],[m+M*1.2,v],[m,v+M*1.2],[m-M*1.2,v]],y)};S(x*1.28,b),S(x,"#fff")},coin(g,m,v=12){_.r(g-v,m-v,v*2,v*2,"#d99a1c",v*.55),_.r(g-v,m-v,v*2,v*1.75,"#ffd34d",v*.55),_.t("B",g,m+v*.45,v*1.4,"#1d1636")},glow(g,m,v,x,b=1){let S=s.createRadialGradient(g,m,0,g,m,v);S.addColorStop(0,x),S.addColorStop(1,x+"00"),s.save(),s.globalAlpha*=b,s.fillStyle=S,s.fillRect(g-v,m-v,v*2,v*2),s.restore()},car(g,m,v,x,b){_.p([[g+b*v*.4,m-9],[g+b*(v/2+34),m-19],[g+b*(v/2+34),m+19],[g+b*v*.4,m+9]],"rgba(255,240,170,.13)");for(let S of[-.3,.3])for(let M of[-17,17])_.r(g+S*v-7,m+M-4,14,8,"#0c0a18",3);_.b(g,m,v,34,x),_.r(g-v*.27,m-12,v*.54,24,"rgba(18,14,40,.72)",6),_.r(g-v*.13,m-10,v*.26,20,"rgba(255,255,255,.3)",4);for(let S of[-10,10])_.o(g+b*(v/2-3),m+S,3.4,"#fff6c2"),_.o(g-b*(v/2-3),m+S,2.6,"#ff2d3d")},lives(g,m,v=72){for(let x=0;x<m;x++)_.r(382-x*21,v-8,14,14,x<g?"#ff5a5f":"#4a4a58",4)},back(g,m,v){if(!l||h==="bg-black"){if(!n||n.width!==g||n.height!==m||n.sky!==i){n=document.createElement("canvas"),n.width=g,n.height=m,n.sky=i;let y=n.getContext("2d",{alpha:!1}),w=y.createLinearGradient(0,0,0,m);w.addColorStop(0,i[0]),w.addColorStop(1,i[1]),y.fillStyle=w,y.fillRect(0,0,g,m),y.fillStyle="rgba(255,255,255,.035)";for(let A=0;A<9;A++){let T=(.12+A%4*.05)*Math.min(g,m);y.save(),y.translate((A*.29+.08)%1*g,A*.37%1*m),y.rotate(A),y.beginPath(),y.roundRect(-T/2,-T/2,T,T,T*.22),y.fill(),y.restore()}}s.drawImage(n,0,0);return}s.fillStyle="#000",s.fillRect(0,0,g,m);let x=Math.max(g/512,m/1024),b=512*x,S=1024*x,M=(v*(yh[h]||0)%1+1)%1*S;for(let y of[M-S,M])s.drawImage(l,(g-b)/2,y,b,S+1);s.fillStyle="rgba(0,0,0,.3)",s.fillRect(0,0,g,m)},clear(){c=[],f=[]},burst(g,m,v,x=1){let b=fa[u]||fa["fx-confetti"],S=b.colors||t;for(let M=0;M<Math.min(70,v*Math.sqrt(b.more||1));M++){let y=Math.random()*6.28,w=(.3+Math.random()*.7)*(b.speed||7)*24*x;c.push({x:g,y:m,vx:Math.cos(y)*w,vy:Math.sin(y)*w-(b.up||4)*18,g:(b.grav??9)*40,a:Math.random()*6,va:b.shape==="flame"?0:(Math.random()-.5)*9,t:1,life:(b.life||1.3)*.6,s:(b.size||.2)*44,c:S[M%S.length],o:da[b.shape]||da.box})}c.length>260&&c.splice(0,c.length-260)},word(g,m,v,x="#ffd34d",b=27){f.push({t:g,x:Math.max(70,Math.min(330,m)),y:v,c:x,size:b,a:1}),f.length>6&&f.shift()},after(g){for(let m of c)m.t-=g/m.life,m.vy+=m.g*g,m.x+=m.vx*g,m.y+=m.vy*g,m.a+=m.va*g,!(m.t<=0)&&(s.save(),s.translate(m.x,m.y),s.rotate(m.a),s.globalAlpha=Math.min(1,m.t*2),s.fillStyle=m.c,s.beginPath(),m.o.forEach(([v,x])=>s.lineTo(v*m.s,-x*m.s)),s.fill(),s.restore());c=c.filter(m=>m.t>0);for(let m of f)m.a-=g*1.1,m.y-=g*42,s.globalAlpha=Math.max(0,Math.min(1,m.a*2)),_.t(m.t,m.x,m.y,m.size,m.c,1);s.globalAlpha=1,f=f.filter(m=>m.a>0)}};return _}var V0=Lt(()=>{ua();Jf();Uo()});function H0(){}function X0(t,e){Kf=t,Sa?.onChange(e),wr("premNo").addEventListener("click",()=>{wr("prem").hidden=!0}),wr("premYes").addEventListener("click",()=>{jf&&(Kf.premium=!0,gn(Kf),wr("prem").hidden=!0,e())})}var jf,wr,Kf,Sa,Qf,ed=Lt(()=>{Xo();jf=!1,wr=t=>document.getElementById(t),Sa=globalThis.MarshellisMoney??null,Qf=()=>!0});function td(t,e){let n={1:[],3:[],5:[],7:[]},i;for(let s of t.split(`
`).map(r=>r.trim()).filter(Boolean)){let r=/^# level ([1357])$/.exec(s);if(r){i=Number(r[1]);continue}if(!i)throw new Error(`question bank: "${s}" is not under a level`);n[i].push(...e(s))}return n}function Y0(t){let e=t.split("|").map(n=>n.trim());if(e.length!==6||e.some(n=>!n)||new Set(e.slice(1,5)).size!==4)throw new Error(`question bank: malformed line "${t}"`);return[{prompt:e[0],answer:e[1],distractors:e.slice(2,5),how:e[5]}]}function _n(t,e,n){let i=new Set,s=0;for(;i.size<3&&s++<50;){let a=at(t,1,n)*(t()<.5?-1:1);e+a!==e&&e+a>=0&&i.add(e+a)}let r=1;for(;i.size<3;)i.add(e+n+r++);return[...i].map(String)}function DM(t,e){let n=[...e].filter(s=>"aeiou".includes(s));return[[...e].filter(s=>!"aeiou".includes(s)),n].filter(s=>s.length).map(s=>Z0(t,s).join("").toUpperCase()).join(" + ")}function q0(t,e,n){let{prompt:i,answer:s,distractors:r,how:a}=Fs(n,t[J0(e)]);return{prompt:i,answer:s,distractors:r,how:a}}var IM,LM,NM,kM,UM,FM,nd,pA,mA,at,Fs,Z0,J0,OM,K0,BM,zM,WM,id,GM,VM,$0,j0,Q0=Lt(()=>{IM=`
# level 1
Which animal gives us milk?|cow|snake|eagle|shark|Cows make milk to feed their calves, and farmers collect some for us.
What do most plants need to grow?|sunlight and water|only candy|only sand|only ice|Plants use sunlight and water to make their own food.
Which one is a liquid?|water|rock|wood|brick|A liquid can be poured and takes the shape of its cup.
What do we use our ears for?|hearing|smelling|tasting|seeing|Ears pick up sounds.
What do we use our nose for?|smelling|hearing|seeing|tasting colors|The nose picks up smells in the air.
Which season is usually the coldest?|winter|summer|spring|fall|In winter the days are short and there is less warm sunlight.
Which animal can fly?|robin|dog|fish|horse|A robin is a bird with wings made for flying.
Where does a fish live?|in water|in a tree|in the clouds|under a bed|Fish breathe with gills, which work in water.
What do bees make?|honey|milk|wool|bread|Bees make honey from the nectar of flowers.
What does the Sun give us?|light and heat|snow and ice|rain and mud|only wind|The Sun is a hot, bright star.
When can you see the most stars?|at night|at noon|at breakfast time|in the afternoon|At night the sky is dark enough to see them.
Which part of a plant is usually under the ground?|roots|flower|leaves|petals|Roots hold the plant and drink water from the soil.
What do caterpillars turn into?|butterflies or moths|birds|frogs|spiders|A caterpillar changes inside a chrysalis or cocoon.
How many legs does an insect have?|six|four|eight|two|Every insect has six legs. Spiders have eight, so they are not insects.
Which of these is alive?|a tree|a rock|a cup|a chair|A tree grows, needs water and makes seeds.
What falls from clouds when it is warm outside?|rain|sand|leaves|stones|Tiny drops in a cloud join up until they are heavy enough to fall.
What does ice turn into when it gets warm?|water|rock|sand|wood|Heat melts ice into liquid water.
Which animal has a long trunk?|elephant|lion|zebra|monkey|An elephant uses its trunk to grab, drink and smell.
What do we call a baby dog?|puppy|kitten|calf|chick|A young dog is a puppy.
What do we call a baby cat?|kitten|puppy|lamb|foal|A young cat is a kitten.
Which one hatches from an egg?|chick|puppy|kitten|calf|A hen lays eggs, and chicks hatch from them.
What covers a bird's body?|feathers|fur|scales|a shell|Feathers keep birds warm and help them fly.
What covers most of a fish's body?|scales|feathers|fur|leaves|Scales protect a fish's skin.
What helps you see?|eyes|ears|elbows|knees|Eyes take in light.
What do you use to taste food?|tongue|fingers|ears|toes|Your tongue has thousands of taste buds.
Which one is soft?|a pillow|a brick|a rock|a nail|Soft things squash when you press them.
Which one is the heaviest?|a car|a feather|a leaf|a pencil|A car is made of a lot of metal.
What color are most healthy leaves in summer?|green|blue|purple|black|Leaves are green because of the part that catches sunlight.
What do you need to see your shadow?|light|water|wind|sound|Your body blocks the light, and the dark shape is your shadow.
Which animal hops and carries its baby in a pouch?|kangaroo|cow|duck|snake|A baby kangaroo, a joey, grows in its mother's pouch.
Which animal lives in a shell it carries on its back?|snail|rabbit|mouse|bird|A snail can pull its soft body into its shell.
What do we breathe?|air|water|sand|juice|Air goes into our lungs when we breathe in.
Which one can a magnet pick up?|an iron nail|a wooden stick|a paper cup|a rubber band|Magnets pull on iron and steel.
What do squirrels like to eat?|nuts|rocks|ice cubes|paper|Squirrels eat nuts and bury some for winter.
What does a seed grow into?|a plant|an animal|a rock|a cloud|A seed has a tiny plant inside, waiting for water.
What do we call water falling as white flakes?|snow|fog|dew|steam|When a cloud is very cold, water freezes into snowflakes.
Which animal makes a web?|spider|ant|bee|worm|Many spiders spin webs of silk to catch food.
What should you do before you eat?|wash your hands|go to sleep|run a race|put on a hat|Washing removes germs that can make you sick.
What part of your body helps you think?|brain|foot|elbow|hair|Your brain is inside your head and controls your body.
How many senses do we usually learn about?|five|two|ten|one|Sight, hearing, smell, taste and touch.
Which one gives off its own light?|the Sun|a rock|a book|a spoon|The Sun is so hot that it glows.
Which one moves with wheels?|a bicycle|a boat|a sled|a kite|Wheels roll, which makes moving easier.
What do you wear to stay warm in the snow?|a coat|a swimsuit|sandals|sunglasses|A coat keeps your body's heat in.
Which animal sleeps through much of the winter?|bear|dog|chicken|goldfish|Many bears rest in dens in winter when food is hard to find.
Which one sinks in water?|a stone|a cork|a dry leaf|a beach ball|A stone is heavy for its size, so it sinks.
Which one floats on water?|a rubber duck|a key|a rock|a coin|A rubber duck is full of air, so it floats.
What do we call the time when the Sun comes up?|sunrise|midnight|sunset|bedtime|Sunrise is the start of the day.
Which animal says "ribbit"?|frog|sheep|duck|pig|Frogs call to find each other.
What do cows eat?|grass|meat|fish|sand|Cows are plant eaters.
Where do birds often lay their eggs?|in a nest|in a river|in a cloud|in a shoe|A nest keeps eggs safe and warm.
Which of these do your teeth help you do?|chew food|hear music|see colors|smell flowers|Teeth break food into small pieces.
What do we call a doctor for animals?|a vet|a pilot|a baker|a farmer|Vet is short for veterinarian.
What moves the leaves on a windy day?|moving air|the Moon|sound|shadows|Wind is air that is moving.
Which of these grows on a tree?|an apple|a carrot|a potato|a stone|Carrots and potatoes grow under the ground. Apples grow on trees.
What shape does the full Moon look like?|a circle|a square|a triangle|a star|The Moon is a ball, so it looks round.
Which animal has black and white stripes?|zebra|elephant|lion|bear|Every zebra has its own pattern of stripes.
Which one is hot?|a campfire|an ice cube|snow|a frozen lake|Fire gives off heat, so stay back from it.
What do your lungs help you do?|breathe|chew|hear|jump|Lungs fill with air each time you breathe in.
Which food comes from a chicken?|eggs|apples|milk|honey|Hens lay eggs.
What do ducks have that helps them swim?|webbed feet|hooves|long tails|horns|Webbed feet push water like paddles.
What do we call it when day turns to night and the Sun goes down?|sunset|sunrise|noon|morning|The Sun seems to go down as Earth turns.
Which one is made from a tree?|paper|glass|a metal spoon|a plastic bag|Paper is made from wood.
Which one is the biggest?|a whale|a dog|a mouse|a cat|The blue whale is the biggest animal of all.
What happens to a puddle on a hot, sunny day?|it dries up|it turns to stone|it gets deeper|it turns green|The Sun warms the water and it goes into the air.
# level 3
What do we call frozen water?|ice|steam|fog|dew|Water freezes into solid ice at 32\xB0F (0\xB0C).
Which planet do we live on?|Earth|Mars|Venus|Jupiter|Earth is the third planet from the Sun.
What is a baby frog called?|tadpole|calf|cub|foal|A tadpole lives in water and grows legs as it becomes a frog.
Which is a mammal?|dolphin|trout|lizard|parrot|Dolphins breathe air and feed milk to their young, like all mammals.
What force pulls things down to the ground?|gravity|magnetism|friction|electricity|Earth's gravity pulls everything toward its center.
What do we call water when it is a gas?|water vapor|ice|snow|slush|When water is heated enough it becomes an invisible gas, water vapor.
What does Earth go around?|the Sun|the Moon|Mars|the North Star|One trip around the Sun takes about a year.
What goes around Earth?|the Moon|the Sun|Mars|Jupiter|The Moon circles Earth about once a month.
What causes day and night?|Earth spinning|the Moon moving|clouds|the Sun switching off|Earth turns once a day, so your side faces the Sun and then faces away.
Which part of a plant makes most of its food?|leaves|roots|stem|seeds|Leaves catch sunlight to make food.
What do bees carry from flower to flower?|pollen|sand|seeds|leaves|Moving pollen helps plants make seeds.
Which material is the best to keep you warm?|wool|metal|glass|paper|Wool traps air, and trapped air keeps heat in.
What do we call an animal that hunts other animals?|a predator|prey|a plant|a herbivore|A predator hunts. The animal it hunts is its prey.
Which of these is a reptile?|snake|frog|salmon|bat|Reptiles such as snakes have dry scales and most lay eggs on land.
Which of these is an amphibian?|frog|snake|eagle|shark|Amphibians start life in water and later live on land too.
How many legs does a spider have?|eight|six|four|ten|Spiders have eight legs. Insects have six.
What part of your body pumps blood?|heart|stomach|brain|lungs|Your heart is a muscle that squeezes blood around your body.
What holds your body up and gives it shape?|skeleton|skin|blood|hair|Your skeleton is made of more than 200 bones.
Which tool do you use to measure temperature?|thermometer|ruler|scale|clock|A thermometer shows how hot or cold something is.
What tool makes tiny things look bigger?|microscope|telescope|compass|ruler|A microscope is for tiny things. A telescope is for things far away.
What tool helps you see things far away in space?|telescope|microscope|thermometer|magnet|Telescopes gather light from far away.
What do we call melted rock that comes out of a volcano?|lava|sand|coal|clay|Under the ground it is called magma. Once it is out, it is lava.
What is a scientist who studies fossils of dinosaurs called?|paleontologist|astronaut|chef|dentist|Paleontologists learn about ancient life from fossils.
What are fossils?|remains or traces of ancient living things|new kinds of plastic|pieces of the Moon|broken glass|Bones, shells and footprints can turn to stone over a very long time.
What does a magnet attract?|iron|wood|plastic|paper|Iron and steel are magnetic.
What do two north ends of magnets do?|push apart|pull together|melt|light up|Same ends push apart. Opposite ends pull together.
What slows down a sled on rough ground?|friction|gravity|light|sound|Friction happens when two surfaces rub together.
What do we call the path a planet takes around the Sun?|orbit|tunnel|bridge|season|Gravity keeps planets in their orbits.
Which state of matter keeps its own shape?|solid|liquid|gas|steam|A solid like a block keeps its shape. Liquids and gases do not.
What happens to most things when they are heated?|they get a little bigger|they get heavier|they turn blue|they disappear|Heat makes the tiny parts move more and spread out.
What is making sound always caused by?|something vibrating|something cold|something bright|something wet|A drum or a guitar string shakes the air, and we hear it.
Which of these travels the fastest?|light|sound|a car|a jet plane|That is why you see lightning before you hear thunder.
Where do cactus plants usually grow?|deserts|oceans|the Arctic|rain clouds|A cactus stores water, so it can live where it hardly rains.
Which animal is best suited to the cold Arctic?|polar bear|camel|parrot|lizard|Thick fur and a layer of fat keep polar bears warm.
What do we call animals that sleep most of the winter?|hibernating animals|flying animals|sea animals|desert animals|Hibernating saves energy when there is little food.
What do we call it when birds fly to warmer places for winter?|migration|hibernation|melting|digging|Birds migrate to find food and warmth.
What do fish use to breathe?|gills|lungs|noses|fins|Gills take oxygen out of the water.
Which of these is a source of energy we can use again and again?|wind|coal|oil|gasoline|Wind keeps blowing. Coal and oil get used up.
What can you do with an old can to help the planet?|recycle it|bury it|burn it|throw it in a river|Recycled metal can be made into new things.
Which is the largest planet in our solar system?|Jupiter|Earth|Mars|Mercury|Jupiter is so big that more than 1,000 Earths would fit inside.
Which planet is known for its bright, wide rings?|Saturn|Mars|Venus|Mercury|Saturn's rings are made of ice and rock.
Which planet is called the Red Planet?|Mars|Venus|Neptune|Saturn|Rusty iron in the soil makes Mars look red.
What is the closest star to Earth?|the Sun|the North Star|the Moon|Venus|The Sun is a star. It looks big because it is close.
What do we call a scientist's careful guess that can be tested?|hypothesis|poem|recipe|riddle|You test a hypothesis with an experiment.
Which season comes after spring?|summer|winter|fall|spring again|The order is spring, summer, fall, winter.
What do we call the layer of air around Earth?|atmosphere|ocean|crust|equator|The atmosphere gives us air and helps keep us warm.
What are clouds made of?|tiny drops of water or ice|cotton|smoke|dust from the Moon|When enough drops join up, they fall as rain or snow.
Which of these is a simple machine?|lever|television|battery|lamp|A seesaw is a lever: a bar that turns on a point.
Which simple machine is a ramp?|inclined plane|pulley|screwdriver|wheel|A ramp makes it easier to move something up.
What does a battery store?|energy|water|sound|air|A battery stores chemical energy and gives electricity.
Which one lets electricity flow through it easily?|copper wire|rubber|wood|plastic|Metals such as copper conduct electricity.
What part of a plant carries water up from the roots?|stem|petal|seed|pollen|The stem has thin tubes that carry water, like straws.
What part of a plant usually makes the seeds?|flower|root|leaf|bark|Flowers are where many plants make seeds.
Which of these foods has the most protein?|beans|an apple|lettuce|candy|Beans, meat, eggs and nuts give your body protein to build muscle.
Why do we need sleep?|it lets the body and brain rest and grow|it makes the Sun set|it makes us invisible|it stops our heart|Your brain sorts what you learned while you sleep.
What do we call a place where an animal naturally lives?|habitat|recipe|museum|orbit|A habitat gives an animal food, water and shelter.
A rabbit eats grass and a fox eats the rabbit. What is this called?|a food chain|a water cycle|a life cycle|a seesaw|A food chain shows how energy passes from one living thing to the next.
What is soil partly made of?|tiny bits of rock and dead plants|only plastic|melted ice|pure gold|Rocks break into small bits and mix with rotted plants.
What is the first stage in a butterfly's life?|egg|caterpillar|chrysalis|adult|The order is egg, caterpillar, chrysalis, butterfly.
Which of these can bend light to make a rainbow?|drops of water|a brick|a wooden door|a sock|Raindrops split sunlight into its colors.
What makes a shadow longer in the evening?|the Sun is low in the sky|the Sun is hotter|it is windy|the ground is wet|Low light hits you from the side and makes a long shadow.
Where is most of Earth's water?|in the oceans|in rivers|in clouds|in lakes|Oceans cover about 70% of Earth.
Which animal is an insect?|ant|spider|worm|snail|An ant has six legs and three body parts.
Which of these animals has a backbone?|cat|worm|jellyfish|ant|Animals with backbones are called vertebrates.
# level 5
What gas do plants take in from the air to make food?|carbon dioxide|helium|neon|hydrogen|Plants combine carbon dioxide and water, using sunlight, to make sugar.
What gas do we need to breathe in to live?|oxygen|carbon dioxide|helium|neon|Your cells use oxygen to release energy from food.
What is the center of an atom called?|nucleus|orbit|cell|crust|The nucleus holds the protons and neutrons.
Which layer of Earth do we live on?|crust|outer core|mantle|inner core|The crust is the thin, solid outer layer.
What do we call animals that eat only plants?|herbivores|carnivores|omnivores|predators|"Herb" means plant. Carnivores eat meat and omnivores eat both.
What do we call animals that eat both plants and animals?|omnivores|herbivores|carnivores|producers|"Omni" means all. Bears and most people are omnivores.
Which organ pumps blood around the body?|heart|lungs|stomach|kidney|The heart beats about 100,000 times a day.
What do lungs do?|bring in oxygen and let out carbon dioxide|digest food|pump blood|filter urine|Tiny air sacs in the lungs swap the two gases with your blood.
What is the process of a liquid turning into a gas?|evaporation|condensation|freezing|melting|A puddle drying in the sun is evaporation.
What is the process of a gas turning into a liquid?|condensation|evaporation|melting|freezing|Drops on a cold glass come from water vapor condensing.
At what temperature does pure water freeze?|0\xB0C (32\xB0F)|100\xB0C (212\xB0F)|50\xB0C (122\xB0F)|20\xB0C (68\xB0F)|Water freezes and ice melts at 0\xB0C.
At what temperature does water boil at sea level?|100\xB0C (212\xB0F)|0\xB0C (32\xB0F)|37\xB0C (99\xB0F)|50\xB0C (122\xB0F)|At 100\xB0C bubbles of water vapor form all through the water.
What is a push or a pull called?|a force|a mass|a volume|a season|Forces start things, stop them or change their direction.
What causes Earth's seasons?|Earth's tilt|the distance to the Moon|sunspots|ocean waves|The half of Earth tilted toward the Sun gets more direct light, so it has summer.
About how long does Earth take to go around the Sun?|one year|one day|one month|ten years|It takes about 365 and a quarter days.
About how long does Earth take to spin around once?|24 hours|one week|one month|one year|One spin is one day.
What causes ocean tides, mostly?|the Moon's gravity|wind|fish swimming|volcanoes|The Moon pulls on the oceans and makes them bulge.
Which planet is closest to the Sun?|Mercury|Venus|Earth|Mars|The order starts Mercury, Venus, Earth, Mars.
Which kind of rock forms when magma or lava cools?|igneous|sedimentary|metamorphic|fossil|"Igneous" comes from the Latin word for fire.
Which kind of rock forms from layers of sand, mud and shells pressed together?|sedimentary|igneous|metamorphic|volcanic|Layers of sediment pile up and harden over a very long time.
Which kind of rock is changed by heat and pressure?|metamorphic|sedimentary|igneous|sandy|"Meta" and "morph" mean change and form. Marble is one.
What instrument records earthquakes?|seismograph|barometer|thermometer|telescope|It draws the shaking of the ground.
What does a barometer measure?|air pressure|temperature|wind speed|rainfall|Falling air pressure often means stormy weather.
What do we call the wearing away and moving of soil and rock by water or wind?|erosion|digestion|migration|reflection|Over a very long time, erosion carved the Grand Canyon.
Which part of a plant cell captures sunlight?|chloroplast|nucleus|cell wall|vacuole|Chloroplasts hold green chlorophyll.
What is the basic unit of all living things?|cell|atom|organ|bone|Every living thing is made of one or more cells.
What do plants give off during photosynthesis that animals need?|oxygen|nitrogen|carbon dioxide|helium|Plants release oxygen as they make sugar.
What are living things that make their own food called?|producers|consumers|decomposers|predators|Plants are producers. Animals are consumers.
What do decomposers such as mushrooms do?|break down dead things|hunt animals|make sunlight|pollinate flowers|They return nutrients to the soil.
What happens if you mix salt into water and it seems to disappear?|it dissolves|it burns|it freezes|it turns into sugar|The salt spreads out in bits too small to see. The water tastes salty.
Which of these is a chemical change?|wood burning|ice melting|paper being cut|water boiling|Burning makes new substances, ash and smoke, and cannot be undone.
Which of these is a physical change?|ice melting|iron rusting|toast burning|milk going sour|Melted ice is still water. Nothing new was made.
Which material is an electrical insulator?|rubber|copper|silver|iron|Insulators do not let electricity flow easily, so wires are covered in them.
What must an electric circuit be for a bulb to light?|closed|open|wet|frozen|Electricity needs a complete loop.
How does the Sun's heat reach Earth?|radiation|conduction|convection|friction|Radiation can travel through empty space.
A spoon gets hot in soup. How does the heat travel along the spoon?|conduction|radiation|convection|evaporation|In conduction heat passes through things that touch.
What do we call how much matter is in an object?|mass|length|speed|color|Mass is measured in grams or kilograms.
What do we call how much space an object takes up?|volume|mass|speed|weight|Volume is measured in liters or cubic units.
What happens to your weight on the Moon?|it is less than on Earth|it is more than on Earth|it is the same|it becomes zero|The Moon's gravity is about one sixth of Earth's.
What is sound?|vibrations traveling through matter|a kind of light|a kind of heat|tiny rocks|Sound needs something to travel through, such as air or water.
Why is there no sound in empty space?|there is nothing to carry it|it is too bright|it is too dark|the Moon blocks it|Sound needs air, water or something solid to vibrate.
What do we call light bouncing off a mirror?|reflection|refraction|absorption|erosion|A smooth surface sends light back in a clear pattern.
What do we call light bending as it goes from air into water?|refraction|reflection|erosion|friction|That is why a straw looks broken in a glass of water.
Which body system breaks down food?|digestive system|nervous system|skeletal system|respiratory system|It includes the stomach and intestines.
Which body system includes the brain and nerves?|nervous system|digestive system|circulatory system|muscular system|Nerves carry messages between the brain and the body.
What do white blood cells do?|fight germs|carry oxygen|digest food|build bones|They find and destroy germs. Red blood cells carry oxygen.
What do vaccines help your body do?|get ready to fight a disease|grow taller overnight|digest food faster|sleep less|They train your body to know a germ before you meet it.
What is the water cycle?|water moving between land, sea and air|fish swimming in circles|a kind of bicycle|a wave at the beach|Water evaporates, condenses into clouds and falls again.
What is the largest organ of the human body?|skin|heart|brain|liver|Skin covers and protects all of you.
What are fossil fuels made from?|remains of ancient living things|fresh lava|sunlight and sand|melted snow|Coal, oil and gas formed from living things buried millions of years ago.
Which is a renewable source of energy?|solar power|coal|oil|natural gas|Sunlight keeps coming. The others run out.
What galaxy is our solar system in?|the Milky Way|Andromeda|the Big Dipper|Orion|The Milky Way has more than 100 billion stars.
Why does the Moon seem to shine?|it reflects sunlight|it burns gas|it is full of lamps|it is a star|The Moon makes no light of its own.
What do we call features passed from parents to their young?|inherited traits|habits|hobbies|seasons|Eye color is inherited. Riding a bike is learned.
What do we call a body feature or behavior that helps an animal survive?|an adaptation|a fossil|an orbit|a circuit|A duck's webbed feet are an adaptation for swimming.
A species with no living members left is what?|extinct|endangered|migrating|hibernating|Dinosaurs such as Triceratops are extinct.
What makes up most of the human body?|water|bone|iron|salt|About 60% of an adult's body is water.
In a fair test, how many things should you change at a time?|one|two|as many as you can|none|If you change only one, you know what caused the result.
What do we call a scientist who studies weather?|meteorologist|geologist|biologist|botanist|The name does not mean they study meteors.
What do we call a scientist who studies rocks and the Earth?|geologist|meteorologist|zoologist|chemist|"Geo" means Earth.
Which of these is a good conductor of heat?|metal pan|wooden spoon|wool sock|foam cup|Metals let heat pass quickly.
What does a food web show?|how living things feed on each other|how spiders spin|how to cook|how plants are watered|It is many food chains joined together.
Which part of the eye lets light in?|pupil|eyelash|eyelid|eyebrow|The pupil is the dark hole in the middle. It gets bigger in the dark.
What do your kidneys do?|filter waste from the blood|pump blood|store memories|chew food|The waste leaves your body as urine.
# level 7
What is the chemical formula for water?|H2O|CO2|O2|NaCl|Two hydrogen atoms and one oxygen atom.
What is the chemical formula for table salt?|NaCl|H2O|CO2|O2|Salt is sodium (Na) and chlorine (Cl).
What part of an animal cell holds most of its DNA?|nucleus|cell membrane|vacuole|ribosome|The nucleus keeps the cell's instructions.
What is the process plants use to make food from light?|photosynthesis|respiration|evaporation|digestion|"Photo" means light and "synthesis" means putting together.
Which is a unit of force?|newton|volt|kelvin|meter|One newton is about the weight of a small apple.
What is the most common gas in Earth's atmosphere?|nitrogen|oxygen|argon|carbon dioxide|Air is about 78% nitrogen and 21% oxygen.
Which part of a cell releases energy from food?|mitochondria|nucleus|cell wall|chloroplast|Mitochondria break down sugar using oxygen.
Which structure do plant cells have that animal cells do not?|cell wall|nucleus|cell membrane|mitochondria|The stiff cell wall helps a plant stand up.
What charge does an electron have?|negative|positive|neutral|it changes every second|Protons are positive, neutrons neutral, electrons negative.
What charge does a proton have?|positive|negative|neutral|no fixed charge|The number of protons tells you which element it is.
What does the atomic number of an element tell you?|its number of protons|its number of neutrons|its color|its melting point|Carbon has 6 protons, so its atomic number is 6.
Which of these is a noble gas?|helium|oxygen|hydrogen|chlorine|Noble gases hardly react with anything.
Which pH shows a strong acid?|1|7|9|13|Below 7 is acid, 7 is neutral, above 7 is a base.
Which pH is neutral?|7|1|14|3|Pure water has a pH of about 7.
What is speed?|distance divided by time|time divided by distance|mass times volume|force divided by mass|60 miles in 2 hours is 30 miles per hour.
What is density?|mass divided by volume|volume divided by mass|mass times speed|weight times height|An object denser than water sinks in it.
Newton's first law says an object at rest will do what?|stay at rest unless a force acts on it|start moving by itself|slowly get lighter|always fall|This is called inertia.
If you double the force on the same object, what happens to its acceleration?|it doubles|it halves|it stays the same|it becomes zero|Force = mass \xD7 acceleration.
For every action force there is what?|an equal and opposite reaction force|a smaller force|a delay|no other force|A rocket pushes gas down, and the gas pushes the rocket up.
What kind of energy does a moving object have?|kinetic energy|nuclear energy|chemical energy|no energy|The faster it moves, the more kinetic energy it has.
What kind of energy does a book on a high shelf have because of its height?|potential energy|kinetic energy|sound energy|light energy|It turns into kinetic energy if the book falls.
The law of conservation of energy says energy cannot be what?|created or destroyed|stored|moved|measured|It only changes from one form to another.
What do we call the bending of a wave as it enters a new material?|refraction|reflection|conduction|erosion|It bends because its speed changes.
What does the frequency of a sound wave set?|its pitch|its loudness|its color|its temperature|More vibrations per second make a higher note.
What does the amplitude of a sound wave set?|how loud it is|how high the note is|how fast it travels|its color|Bigger vibrations sound louder.
Which kind of wave can travel through empty space?|light|sound|ocean waves|earthquake waves|Light needs no material to carry it.
In a series circuit, what happens if one bulb is removed?|all the bulbs go out|the others get brighter|nothing changes|only one stays lit|There is only one path, and it is now broken.
What is electric current measured in?|amperes|volts|ohms|watts|Amperes, or amps, count the flow of charge.
What theory says Earth's outer shell is made of moving pieces?|plate tectonics|the Big Bang|cell theory|relativity|The plates move a few centimeters a year.
Where do most earthquakes happen?|along plate boundaries|in the middle of plates|at the equator only|only under ice|Plates stick, then slip, and the ground shakes.
What kind of plate movement builds mountains such as the Himalayas?|plates colliding|plates moving apart|plates standing still|plates melting away|The crust crumples and is pushed up.
Which layer of Earth is liquid metal?|outer core|crust|inner core|upper mantle|Its movement makes Earth's magnetic field.
What do we call the movement of water vapor out of a plant's leaves?|transpiration|respiration|condensation|germination|It also helps pull water up from the roots.
What is the main cause of the greenhouse effect?|gases that trap heat|holes in the ground|the Moon's gravity|ocean tides|Gases such as carbon dioxide and water vapor hold in some of Earth's heat.
What do we call a group of the same species living in one area?|a population|an ecosystem|an organ|a biome|Many populations together form a community.
What do we call living things and their non-living surroundings together?|an ecosystem|a population|a species|a tissue|A pond with its fish, plants, water and light is an ecosystem.
What relationship helps both living things?|mutualism|parasitism|predation|competition|A bee gets nectar and the flower gets pollinated.
What relationship helps one living thing and harms the other?|parasitism|mutualism|commensalism|cooperation|A tick feeds on a dog and harms it.
What is natural selection?|living things with helpful traits survive and reproduce more|animals choosing what to eat|people breeding dogs|plants moving to the light|Over many generations helpful traits become more common.
What does DNA carry?|instructions for building living things|oxygen|food|electricity|Genes are sections of DNA.
How many chromosomes do most human body cells have?|46|23|12|100|There are 23 pairs, one of each pair from each parent.
What kind of cell division makes identical body cells?|mitosis|meiosis|fertilization|photosynthesis|Meiosis makes egg and sperm cells, with half the chromosomes.
What do we call a trait that shows even with only one copy of its gene?|dominant|recessive|extinct|neutral|A recessive trait shows only when both copies match.
What is the job of red blood cells?|carry oxygen|fight germs|clot blood|digest fat|Their hemoglobin holds the oxygen.
Which organ makes bile, which helps digest fat?|liver|lung|heart|bladder|The gallbladder stores the bile until it is needed.
What do nerves use to carry messages quickly?|electrical signals|blood|air bubbles|light|Chemicals pass the message on between nerve cells.
Which type of blood vessel carries blood away from the heart?|artery|vein|nerve|lymph vessel|Arteries go away from the heart. Veins return to it.
What is a mixture that looks the same all the way through?|a solution|a compound|an element|a layer|Salt water is a solution.
What do we call a substance made of only one kind of atom?|an element|a compound|a mixture|a solution|Gold and oxygen are elements.
What do we call two or more elements chemically joined?|a compound|a mixture|an element|an isotope|Water is a compound of hydrogen and oxygen.
In a chemical reaction in a closed container, the total mass does what?|stays the same|goes up|goes down|disappears|Atoms are rearranged, not made or lost.
What does a catalyst do?|speeds up a reaction without being used up|stops every reaction|adds mass|cools the room|Enzymes in your body are catalysts.
What is absolute zero?|the lowest possible temperature|the freezing point of water|zero gravity|an empty container|It is \u2212273.15\xB0C, or 0 kelvin.
Which kind of star is our Sun?|a medium-sized yellow star|a black hole|a red giant|a neutron star|It is about halfway through its life.
What makes the Sun shine?|nuclear fusion|burning coal|electric current|reflected light|Hydrogen nuclei join to make helium and release energy.
What is a light-year?|the distance light travels in a year|a year with more sunlight|the time light takes to reach us|the age of a star|It is a distance, about 6 trillion miles.
When does a solar eclipse happen?|when the Moon passes between the Sun and Earth|when Earth passes between the Sun and Moon|when the Sun goes behind Mars|every full moon|The Moon's shadow falls on part of Earth.
When does a lunar eclipse happen?|when Earth's shadow falls on the Moon|when the Moon blocks the Sun|when clouds hide the Moon|every new moon|Earth is between the Sun and the Moon.
Why do we always see the same side of the Moon?|it spins once for each orbit|it does not spin|it is flat|Earth does not spin|Its spin and its orbit take the same time.
In an experiment, what is the independent variable?|the one you change on purpose|the one you measure|the one kept the same|the final result|The dependent variable is the one you measure.
What is a control group for?|comparing with no treatment|making the test longer|proving you are right|adding more variables|Without it you cannot tell what the treatment did.
Which kind of light carries the most energy?|X-rays|radio waves|visible light|microwaves|Shorter waves carry more energy.
What happens to most gases when you heat them in a sealed, rigid container?|the pressure goes up|the pressure goes down|the mass goes up|nothing changes|Hotter particles hit the walls harder and more often.
What do we call a change from solid straight to gas?|sublimation|condensation|melting|freezing|Dry ice does this.
`,LM=`
# level 1
Which word means the opposite of \u201Cup\u201D?|down|over|near|big|Up and down point opposite ways.
Which word means the opposite of \u201Cbig\u201D?|small|tall|loud|fast|A mouse is small. An elephant is big.
Which word means the opposite of \u201Chot\u201D?|cold|warm|wet|soft|Fire is hot. Ice is cold.
Which word means the opposite of \u201Chappy\u201D?|sad|glad|kind|silly|When you are sad you might cry. When you are happy you smile.
Which word means the opposite of \u201Cday\u201D?|night|noon|sun|week|Day is light. Night is dark.
Which word means the opposite of \u201Cfast\u201D?|slow|quick|high|new|A snail is slow. A race car is fast.
Which word means the opposite of \u201Cwet\u201D?|dry|cold|clean|deep|A towel makes wet hands dry.
Which word means the opposite of \u201Copen\u201D?|shut|wide|tall|begin|A shut door is a closed door.
Which word means the opposite of \u201Cold\u201D?|new|big|sad|slow|A new toy has not been used yet.
Which word means the opposite of \u201Cin\u201D?|out|at|by|on|In the house or out of the house.
Which word means the opposite of \u201Cloud\u201D?|quiet|noisy|happy|big|A whisper is quiet.
Which word means the opposite of \u201Cstop\u201D?|go|wait|rest|sit|Red light, stop. Green light, go.
Which word means the opposite of \u201Cfull\u201D?|empty|heavy|round|fat|An empty cup has nothing in it.
Which word means the opposite of \u201Chard\u201D?|soft|strong|cold|long|A pillow is soft. A rock is hard.
Which word means the opposite of \u201Clong\u201D?|short|tall|thin|wide|A long rope and a short rope.
Which word means the opposite of \u201Clight\u201D when you lift a box?|heavy|dark|empty|bright|A heavy box is hard to lift.
Which word means the opposite of \u201Cpush\u201D?|pull|press|kick|hold|You push a door away and pull it toward you.
Which word means the opposite of \u201Cfirst\u201D?|last|next|second|early|The last one in line is at the end.
Which word means the same as \u201Clittle\u201D?|small|huge|loud|new|A small bug is a little bug.
Which word means the same as \u201Chappy\u201D?|glad|mad|sad|sleepy|I am glad you came means I am happy you came.
Which word means the same as \u201Cfast\u201D?|quick|slow|late|soft|A quick rabbit is a fast rabbit.
Which word means the same as \u201Cbegin\u201D?|start|end|stop|rest|Let us start means let us begin.
Which word means the same as \u201Cshout\u201D?|yell|whisper|sing|sleep|To yell is to use a very loud voice.
Which word means the same as \u201Cjump\u201D?|hop|sit|crawl|swim|A bunny can hop.
Which word means the same as \u201Csick\u201D?|ill|well|sad|tired|If you feel ill, you may need a doctor.
Which word means the same as \u201Cmad\u201D?|angry|happy|funny|scared|An angry person may frown.
Which word means the same as \u201Clook\u201D?|see|smell|taste|hear|You look and see with your eyes.
A \u201Cpuppy\u201D is a baby\u2026|dog|cat|cow|bird|A puppy grows up to be a dog.
A \u201Cchef\u201D is a person who\u2026|cooks food|flies planes|fixes teeth|drives a bus|A chef works in a kitchen.
A \u201Cpilot\u201D is a person who\u2026|flies planes|cooks food|grows plants|paints houses|A pilot sits at the front of the plane.
A \u201Cfarmer\u201D is a person who\u2026|grows food|puts out fires|fixes cars|sells shoes|Farmers grow plants and raise animals.
Where would you \u201Cbake\u201D a cake?|in an oven|in a bath|in a tree|in a car|To bake is to cook with dry heat in an oven.
What do you do with a \u201Csong\u201D?|sing it|eat it|wear it|drink it|A song is words set to music.
What do you do with a \u201Chat\u201D?|wear it|eat it|read it|drink it|A hat goes on your head.
Which word names a color?|green|seven|chair|jump|Grass is green.
Which word names a number?|nine|blue|tree|run|Nine comes after eight.
Which word names a shape?|circle|apple|happy|under|A circle is round.
Which word names a day of the week?|Monday|July|winter|morning|Monday comes after Sunday.
Which word names a month?|May|Friday|summer|noon|May comes after April.
Which word names something you eat?|bread|spoon|sock|lamp|You use a spoon to eat, but bread is the food.
Which word names something you wear?|shirt|plate|door|pencil|A shirt covers your top half.
Which word names an animal?|goat|bread|bus|shoe|A goat has horns and says "maa".
Which word is an action word?|run|table|red|cup|Run is a doing word, a verb.
A \u201Ctiny\u201D bug is very\u2026|small|big|loud|old|Tiny means very, very small.
If you \u201Cwhisper\u201D, you talk\u2026|very quietly|very loudly|very fast|in a song|A whisper is hard to hear.
If you \u201Cshare\u201D a snack, you\u2026|give some to others|eat it all|throw it out|hide it|Sharing means others get some too.
If a cup \u201Cbreaks\u201D, it\u2026|comes apart|gets bigger|gets warm|turns blue|A broken cup is in pieces.
If you \u201Cwin\u201D a race, you come\u2026|first|last|third|late|The winner is in front at the end.
A \u201Cfriend\u201D is someone you\u2026|like|do not know|run from|never see|Friends like each other and are kind to each other.
Your \u201Cneck\u201D is between your head and your\u2026|body|knee|foot|hand|Your neck holds up your head.
A \u201Clake\u201D is made of\u2026|water|sand|grass|wood|A lake has land all around it.
A \u201Cnest\u201D is a home for\u2026|birds|fish|cars|people|Birds build nests for their eggs.
Which word means \u201Cnot clean\u201D?|dirty|neat|new|shiny|Muddy shoes are dirty.
Which word means \u201Ca lot of\u201D?|many|few|none|one|Many stars means lots of stars.
Which word means \u201Cthe one after this\u201D?|next|last|same|old|The next page comes after this page.
Which word goes with \u201Cbread and \u2026\u201D?|butter|spoon|chair|rain|People spread butter on bread.
Something \u201Cabove\u201D you is\u2026|over your head|under your feet|behind you|far away|The sky is above us.
Something \u201Cbelow\u201D the table is\u2026|under it|on top of it|next to it|far from it|Below means lower than.
To \u201Cfix\u201D a toy is to\u2026|make it work again|lose it|buy it|paint it red|A fixed toy is not broken any more.
To \u201Chide\u201D is to go where\u2026|no one can see you|it is loud|it is warm|you can eat|In hide-and-seek, you hide.
To \u201Cvisit\u201D Grandma is to\u2026|go and see her|call her on the phone|draw her|forget her|A visit means you go there.
# level 3
Which word means the opposite of \u201Cancient\u201D?|modern|heavy|narrow|silent|Ancient means very, very old. Modern means of today.
Which word means \u201Cvery happy\u201D?|joyful|sleepy|angry|hungry|Joyful means full of joy.
Which word means \u201Cto look at closely\u201D?|examine|ignore|carry|whisper|A doctor examines you to see if you are well.
A \u201Cbrave\u201D person is\u2026|willing to do scary things|very tired|always late|quite loud|Brave people may feel afraid, but they act anyway.
Which word means the opposite of \u201Carrive\u201D?|leave|come|reach|land|You arrive at a place, and later you leave it.
Which word means the opposite of \u201Cshallow\u201D?|deep|low|flat|thin|You can stand in shallow water. Deep water goes over your head.
Which word means the opposite of \u201Crough\u201D?|smooth|bumpy|hard|dry|Sandpaper is rough. Glass is smooth.
Which word means the opposite of \u201Cforget\u201D?|remember|lose|miss|guess|If you remember, it stays in your mind.
Which word means the opposite of \u201Cpolite\u201D?|rude|kind|shy|calm|Saying please is polite. Pushing in line is rude.
Which word means the opposite of \u201Cstrong\u201D?|weak|tough|tall|brave|A weak branch snaps easily.
Which word means the opposite of \u201Cwide\u201D?|narrow|broad|long|large|A narrow path has little room.
Which word means the opposite of \u201Csharp\u201D?|dull|pointy|bright|thin|A dull pencil needs sharpening.
Which word means the opposite of \u201Csafe\u201D?|dangerous|careful|secure|quiet|Dangerous things can hurt you.
Which word means the same as \u201Csilent\u201D?|without a sound|very bright|full of people|easy to do|In a silent room you hear nothing.
Which word means the same as \u201Chuge\u201D?|enormous|tiny|ordinary|heavy|A whale is huge, or enormous.
Which word means the same as \u201Crepair\u201D?|fix|break|buy|lend|To repair a bike is to make it work again.
Which word means the same as \u201Csleepy\u201D?|drowsy|lively|hungry|grumpy|Drowsy means almost asleep.
Which word means the same as \u201Cgift\u201D?|present|party|letter|ribbon|You give a present, or gift, at a birthday.
Which word means the same as \u201Cfinish\u201D?|complete|begin|pause|follow|When you complete a puzzle, it is done.
Which word means the same as \u201Cafraid\u201D?|frightened|friendly|proud|bored|A frightened cat may run and hide.
Which word means the same as \u201Cchoose\u201D?|pick|drop|lose|share|To pick a book is to choose one.
Which word means the same as \u201Cdifficult\u201D?|hard|simple|short|funny|A difficult puzzle takes a lot of thinking.
To \u201Cgather\u201D leaves is to\u2026|bring them together|throw them away|paint them|count them|You gather things into one place.
To \u201Cborrow\u201D a book is to\u2026|use it and give it back|keep it forever|write it|tear it|At a library you borrow books.
To \u201Cpredict\u201D is to\u2026|say what will happen|tell what happened|ask for help|draw a picture|"Pre" means before. You say it before it happens.
To \u201Cprotect\u201D someone is to\u2026|keep them safe|make them laugh|leave them alone|teach them math|A helmet protects your head.
To \u201Cdisappear\u201D is to\u2026|go out of sight|get louder|grow taller|come closer|"Dis" can mean the opposite: the opposite of appear.
To \u201Ccompare\u201D two things is to\u2026|see how they are alike and different|put them away|break them|hide one of them|You can compare an apple and an orange.
To \u201Cdescribe\u201D a picture is to\u2026|tell what it looks like|tear it up|hang it up|sell it|You use words so others can imagine it.
To \u201Ccelebrate\u201D is to\u2026|do something fun for a special day|clean your room|go to sleep early|write a list|People celebrate birthdays.
To \u201Cinvent\u201D something is to\u2026|make something new|find something lost|fix something old|copy something|Somebody had to invent the telephone.
To \u201Cprotest\u201D is to\u2026|say you do not agree|say thank you|fall asleep|win a prize|People protest when they think something is unfair.
A \u201Chabitat\u201D is\u2026|a place where an animal lives|a kind of hat|a small insect|a bad habit|A pond is a frog's habitat.
An \u201Cauthor\u201D is a person who\u2026|writes books|sells books|draws maps|builds houses|The author's name is on the cover.
A \u201Cjourney\u201D is\u2026|a long trip|a short nap|a loud noise|a kind of soup|You make a journey from one place to another.
A \u201Cvillage\u201D is\u2026|a small group of houses and shops|a large ocean|a tall mountain|a kind of boat|A village is smaller than a town.
A \u201Ccrowd\u201D is\u2026|a lot of people together|one lonely person|an empty room|a gold hat|At a big game there is a crowd.
A \u201Ccentury\u201D is\u2026|100 years|10 years|one year|1,000 years|"Cent" means hundred, like 100 cents in a dollar.
A \u201Cdecade\u201D is\u2026|10 years|100 years|one month|5 years|"Dec" means ten.
A \u201Cfable\u201D is a story that\u2026|teaches a lesson|is always true|has no animals|is never finished|The Tortoise and the Hare is a fable.
A \u201Crecipe\u201D tells you how to\u2026|cook something|get somewhere|play a song|fix a car|It lists what you need and the steps.
A \u201Ccurious\u201D child\u2026|wants to know things|never asks questions|is always cold|sleeps a lot|Curious people ask why.
A \u201Cgenerous\u201D person\u2026|gives freely to others|keeps everything|is always angry|forgets names|Sharing your lunch is generous.
A \u201Cstubborn\u201D mule\u2026|will not change its mind|runs very fast|loves to sing|is easy to lead|Stubborn means not willing to give in.
A \u201Cpatient\u201D person can\u2026|wait without getting upset|run without stopping|talk without breathing|see in the dark|It takes patience to wait your turn.
A \u201Cdamp\u201D towel is\u2026|a little wet|bone dry|very hot|brand new|Damp is less than soaking wet.
A \u201Cdelicious\u201D meal\u2026|tastes very good|is too cold|costs too much|is very small|You want more of something delicious.
A \u201Ccrooked\u201D line is\u2026|not straight|very short|perfectly even|bright red|A crooked picture hangs at a slant.
If you are \u201Cexhausted\u201D, you are\u2026|very tired|very excited|a little hungry|quite proud|After a long race you might be exhausted.
If something is \u201Cordinary\u201D, it is\u2026|not special|very rare|quite scary|made of gold|An ordinary day is like most other days.
If something is \u201Crare\u201D, you\u2026|do not see it often|see it every day|cannot touch it|must return it|A rare bird is hard to find.
If you \u201Csucceed\u201D, you\u2026|do what you tried to do|give up early|fall behind|get lost|If you succeed, you have success.
What does \u201Cunhappy\u201D mean?|not happy|very happy|happy again|happy before|"Un" at the start means not.
What does \u201Crewrite\u201D mean?|write again|write before|not write|write badly|"Re" at the start means again.
What does \u201Ccareless\u201D mean?|without care|full of care|able to care|caring again|"Less" at the end means without.
What does \u201Chopeful\u201D mean?|full of hope|without hope|hoping again|not hoping|"Ful" at the end means full of.
What does \u201Cteacher\u201D mean?|a person who teaches|a place to teach|to teach again|without teaching|"Er" at the end can mean a person who does it.
What does \u201Cpreview\u201D mean?|see before|see again|not see|see badly|"Pre" at the start means before.
What does \u201Ccolder\u201D mean?|more cold|the most cold|not cold|cold again|Add "er" to compare two things.
In \u201CThe sun is a ball of fire,\u201D the writer means the Sun is\u2026|round and hot|a toy|very small|made to be thrown|The writer compares it to something without using "like".
If you \u201Chold your horses\u201D, you\u2026|wait|ride fast|feed animals|shout|It is a saying that means be patient.
If a test is \u201Ca piece of cake\u201D, it is\u2026|very easy|very sweet|very long|very hard|It is a saying. No cake is involved.
Which word is a noun (a person, place or thing)?|bridge|quickly|noisy|tall|You can point at a bridge.
Which word is an adjective (a describing word)?|sparkly|sparkler|dance|slowly|A sparkly dress: the word tells you about the dress.
# level 5
\u201CEnormous\u201D means\u2026|extremely large|very old|quite funny|hard to see|An enormous cake could feed a whole school.
To \u201Chesitate\u201D is to\u2026|pause before acting|run very fast|speak loudly|give a gift|You might hesitate before diving into cold water.
Which word means \u201Cto make something better\u201D?|improve|damage|borrow|repeat|Practice helps you improve.
A \u201Cfragile\u201D object is easily\u2026|broken|found|washed|stretched|A thin glass is fragile, so handle it with care.
\u201CReluctant\u201D means\u2026|unwilling|excited|thankful|confused|A reluctant swimmer does not want to get in.
To \u201Cconceal\u201D is to\u2026|hide|show|count|build|The mask concealed her face means it hid her face.
To \u201Cpersuade\u201D someone is to\u2026|talk them into something|follow them quietly|pay them|scare them away|Good reasons help persuade people.
To \u201Cabandon\u201D something is to\u2026|leave it behind|take care of it|repair it|measure it|An abandoned house has nobody living in it.
To \u201Caccomplish\u201D a goal is to\u2026|achieve it|forget it|change it|write it down|You accomplish something when you finish it well.
To \u201Canticipate\u201D is to\u2026|expect something ahead of time|remember the past|refuse to go|move backward|You anticipate a storm when you see dark clouds.
To \u201Ccontribute\u201D is to\u2026|give something toward a shared goal|take more than your share|leave early|argue|Everyone contributed an idea to the project.
To \u201Cexaggerate\u201D is to\u2026|make something sound bigger than it is|tell the exact truth|speak too quietly|explain step by step|"I've told you a million times" is an exaggeration.
To \u201Cdemolish\u201D a building is to\u2026|tear it down|paint it|move into it|draw a plan of it|Workers demolish old buildings to make room.
To \u201Cnavigate\u201D is to\u2026|find the way|sink a boat|take a nap|fly a kite|Sailors once used stars to navigate.
To \u201Csummarize\u201D a story is to\u2026|tell the main points briefly|read it aloud|copy every word|change the ending|A summary is much shorter than the story.
To \u201Canalyze\u201D data is to\u2026|study it carefully|throw it away|make it up|keep it secret|You look at the parts to understand the whole.
To \u201Cevaporate\u201D is to\u2026|turn from liquid into vapor|freeze solid|sink down|burn up|A puddle evaporates on a sunny day.
To \u201Cinspire\u201D someone is to\u2026|make them want to do something|make them tired|give them orders|copy their work|A great book can inspire you to write.
To \u201Cpostpone\u201D a game is to\u2026|move it to a later time|cancel it forever|win it|start it early|"Post" means after.
To \u201Creveal\u201D a secret is to\u2026|make it known|keep it|forget it|write it in code|Reveal is the opposite of conceal.
A \u201Cconsequence\u201D is\u2026|a result of something|a kind of contest|a long journey|a secret plan|If you skip lunch, being hungry is the consequence.
An \u201Cobstacle\u201D is\u2026|something in the way|a type of glasses|a sea animal|a helpful tool|Runners jump over obstacles.
A \u201Ctradition\u201D is\u2026|something people do year after year|a new invention|a train ticket|a quick trade|Families pass traditions down.
A \u201Cdilemma\u201D is\u2026|a hard choice|an easy win|a large animal|a kind of lamp|Neither choice feels quite right.
A \u201Csummit\u201D is\u2026|the top of a mountain|the bottom of the sea|a math problem|a short poem|Climbers try to reach the summit.
An \u201Copponent\u201D is\u2026|someone you play against|someone on your team|a referee|a fan|In chess you have one opponent.
A \u201Cdrought\u201D is\u2026|a long time with little rain|a sudden flood|a cold wind|a heavy snowfall|Crops may die in a drought.
Your \u201Cancestors\u201D are\u2026|family members who lived long ago|your future children|your neighbors|your classmates|Your great-great-grandparents are your ancestors.
A \u201Csynonym\u201D is a word that\u2026|means nearly the same as another|means the opposite of another|sounds like an animal|has no vowels|Big and large are synonyms.
An \u201Cantonym\u201D is a word that\u2026|means the opposite of another|means the same as another|rhymes with another|is always short|Hot and cold are antonyms.
\u201CHomophones\u201D are words that\u2026|sound the same but are spelled differently|mean the same|are opposites|have the same number of letters only|Sea and see are homophones.
A \u201Cbiography\u201D is\u2026|the story of a real person's life written by someone else|a made-up story|a book of maps|a list of plants|"Bio" means life and "graph" means write.
\u201CTransparent\u201D means\u2026|clear enough to see through|very heavy|painted black|shaped like a tube|A window is transparent.
\u201CAbundant\u201D means\u2026|more than enough|not enough|completely missing|badly made|Fish are abundant in a lake that is full of them.
\u201CCautious\u201D means\u2026|careful to avoid danger|quick to anger|full of energy|easily bored|A cautious driver goes slowly on ice.
\u201CHostile\u201D means\u2026|unfriendly|very welcoming|well rested|expensive|A hostile look makes you feel unwelcome.
\u201CDrastic\u201D means\u2026|extreme and sudden|small and slow|made of plastic|very funny|Cutting off all your hair is a drastic change.
\u201CAuthentic\u201D means\u2026|real, not a copy|very cheap|written by hand|full of errors|An authentic dinosaur bone really came from a dinosaur.
\u201CCourageous\u201D means\u2026|brave|careless|crowded|polite|Courage is what a brave person shows.
\u201CVivid\u201D colors are\u2026|bright and strong|pale and faint|black and white|impossible to see|A vivid dream feels real and clear.
\u201CVacant\u201D means\u2026|empty|crowded|on holiday|noisy|A vacant seat has no one in it.
\u201CTemporary\u201D means\u2026|lasting for a short time|lasting forever|happening twice|very early|A tent is a temporary home.
\u201CPermanent\u201D means\u2026|lasting for a very long time or forever|lasting one day|easy to erase|not allowed|Permanent marker does not wash off.
\u201CVisible\u201D means\u2026|able to be seen|able to be heard|not real|hidden|"Vis" means see, as in vision.
\u201CFrequently\u201D means\u2026|often|never|once|slowly|If you frequently visit, you go many times.
\u201CGradually\u201D means\u2026|little by little|all at once|not at all|by accident|The sky gradually gets dark in the evening.
\u201CEventually\u201D means\u2026|in the end, after some time|right now|every day|not ever|Keep trying and eventually you will get it.
\u201CApproximately 50\u201D means\u2026|about 50|exactly 50|far more than 50|less than 5|Approximately means close to, not exact.
Which word is the opposite of \u201Cexpand\u201D?|shrink|grow|stretch|spread|A balloon expands when you blow it up.
Which word is the opposite of \u201Cvictory\u201D?|defeat|prize|battle|triumph|One team's victory is the other's defeat.
Which word is the opposite of \u201Cincrease\u201D?|decrease|add|multiply|continue|"In" goes up here, "de" goes down.
Which word is the opposite of \u201Cartificial\u201D?|natural|plastic|clever|false|Artificial things are made by people.
Which word is the opposite of \u201Cflexible\u201D?|stiff|bendy|soft|strong|A flexible ruler bends. A stiff one does not.
Which word is the opposite of \u201Cguilty\u201D?|innocent|sorry|dishonest|afraid|An innocent person did not do it.
Which word is a synonym for \u201Cbrief\u201D?|short|long|loud|careful|A brief talk is over quickly.
Which word is a synonym for \u201Cfurious\u201D?|very angry|very fast|very quiet|very proud|Furious is stronger than mad.
Which word is a synonym for \u201Cancient\u201D?|very old|very new|very large|very strange|The ancient pyramids are thousands of years old.
What does the root \u201Cport\u201D mean in \u201Ctransport\u201D and \u201Cportable\u201D?|carry|water|door|look|Portable things can be carried.
What does the prefix \u201Cmis\u201D mean in \u201Cmisspell\u201D?|wrongly|again|before|under|To misspell is to spell wrongly.
What does the prefix \u201Csub\u201D mean in \u201Csubmarine\u201D?|under|over|after|against|A submarine goes under the sea.
What does the prefix \u201Cinter\u201D mean in \u201Cinternational\u201D?|between|inside|not|against|International means between nations.
What does the suffix \u201Cless\u201D mean in \u201Cfearless\u201D?|without|full of|more|like|A fearless person has no fear.
If someone \u201Cspills the beans\u201D, they\u2026|tell a secret|make a mess in the kitchen|plant a garden|lose a game|It is a saying about giving a secret away.
If you are \u201Cunder the weather\u201D, you are\u2026|feeling sick|standing in the rain|very happy|flying a plane|It is a saying that means not feeling well.
# level 7
\u201CAmbiguous\u201D means\u2026|open to more than one meaning|very clear|extremely rare|easily broken|"I saw her duck" is ambiguous: a bird, or a movement?
To \u201Cscrutinize\u201D is to\u2026|examine very carefully|forget quickly|praise loudly|move away|A detective scrutinizes every clue.
\u201CBenevolent\u201D means\u2026|kind and generous|dishonest|forgetful|easily angered|"Bene" means good, as in benefit.
A \u201Cmeticulous\u201D person is\u2026|very careful about details|often late|easily bored|very loud|A meticulous model builder checks every tiny part.
\u201CInevitable\u201D means\u2026|certain to happen|very unlikely|already finished|hard to explain|Sunset is inevitable: you cannot stop it.
To \u201Cmitigate\u201D is to\u2026|make less severe|make larger|make up|make fun of|Seat belts mitigate the harm in a crash.
\u201CResilient\u201D means\u2026|able to recover quickly|easily defeated|very shiny|unwilling to share|Resilient people bounce back after hard times.
\u201CCandid\u201D means\u2026|honest and direct|sweet to eat|secretive|carefully posed|A candid answer tells you what the person really thinks.
\u201CSkeptical\u201D means\u2026|doubtful until shown proof|ready to believe anything|full of germs|extremely tired|A skeptical reader asks how we know.
\u201CDiligent\u201D means\u2026|hardworking and careful|lazy|lucky|quick to argue|Diligent students keep at it.
\u201CObsolete\u201D means\u2026|out of date and no longer used|brand new|impossible to break|very popular|Floppy disks are obsolete.
\u201CTedious\u201D means\u2026|long and boring|exciting|dangerous|tiny|Copying a list 100 times is tedious.
\u201CVersatile\u201D means\u2026|useful in many ways|good at only one thing|written in verse|hard to carry|A pocketknife is versatile.
\u201CEloquent\u201D means\u2026|speaking well and powerfully|unable to speak|very wealthy|easily fooled|An eloquent speech can move a crowd.
\u201CLethargic\u201D means\u2026|lacking energy|deadly|full of energy|very neat|You may feel lethargic when you have the flu.
\u201CFrugal\u201D means\u2026|careful with money|wasteful|fruity|frightened|A frugal shopper looks for bargains.
\u201CArrogant\u201D means\u2026|acting as if better than others|shy and modest|generous|well organized|Arrogant people brag and look down on others.
\u201CHypothetical\u201D means\u2026|imagined for the sake of argument|proven true|very serious|under the skin|"What if we lived on Mars?" is a hypothetical question.
\u201CPlausible\u201D means\u2026|believable|impossible|worth clapping for|foolish|A plausible excuse could be true.
\u201CTrivial\u201D means\u2026|of little importance|very serious|split in three|hard to lift|Which sock goes on first is a trivial matter.
\u201CUnanimous\u201D means\u2026|agreed by everyone|without a name|decided by one person|not yet decided|If all 12 vote yes, the vote is unanimous.
\u201CAnonymous\u201D means\u2026|from someone who is not named|agreed by everyone|famous|written twice|"Onym" means name: without a name.
\u201CSimultaneous\u201D means\u2026|happening at the same time|happening one after another|happening by surprise|never happening|Two buzzers pressed at once are simultaneous.
\u201CConcise\u201D means\u2026|short and clear|long and detailed|confusing|exact in measurement only|A concise note says it in a few words.
\u201CPrevalent\u201D means\u2026|common or widespread|very rare|happening before|worth a lot|Colds are prevalent in winter.
\u201CConspicuous\u201D means\u2026|easy to notice|hidden|planning in secret|unimportant|A clown at a funeral is conspicuous.
\u201CAdversity\u201D means\u2026|hardship|good luck|a sales message|a birthday|Overcoming adversity means getting through hard times.
\u201CEmpathy\u201D means\u2026|understanding how someone else feels|feeling nothing|being in charge|feeling proud of yourself|Empathy is putting yourself in another person's shoes.
\u201CIntegrity\u201D means\u2026|being honest and doing right|being very clever|being a whole number|being rich|A person with integrity does right even when no one is watching.
A \u201Chypocrite\u201D is someone who\u2026|says one thing and does another|always tells the truth|treats sick animals|fears needles|Telling others not to litter while you litter is hypocritical.
A \u201Cparadox\u201D is\u2026|a statement that seems to contradict itself|two doctors|a clear fact|a type of ship|"Less is more" is a paradox.
A \u201Ccatalyst\u201D is something that\u2026|causes or speeds up change|stops all change|lists items|holds water|One speech was the catalyst for the whole movement.
A \u201Cprecedent\u201D is\u2026|an earlier example that guides later ones|a leader of a country|a gift|a prediction|A court looks at precedents, earlier decisions.
A \u201Cnuance\u201D is\u2026|a small, subtle difference|a loud noise|a big mistake|a new idea|Good actors show every nuance of a feeling.
A \u201Cconsensus\u201D is\u2026|general agreement|a count of the people|a heated argument|a final exam|A group reaches a consensus when nearly all agree.
An \u201Canecdote\u201D is\u2026|a short, interesting story about something real|a cure for poison|a long history book|a false name|An antidote cures poison. An anecdote is a little story.
An \u201Cincentive\u201D is\u2026|something that encourages you to act|a punishment|a sudden event|a scented candle|A bonus is an incentive to work hard.
To \u201Cadvocate\u201D for something is to\u2026|support it publicly|argue against it|ignore it|pay for it|An advocate speaks up for a cause.
To \u201Calleviate\u201D pain is to\u2026|make it easier to bear|make it worse|measure it|cause it|Alleviate means to lighten.
To \u201Ccorroborate\u201D a story is to\u2026|back it up with evidence|prove it false|make it up|retell it as a joke|A second witness can corroborate the first.
To \u201Cdeteriorate\u201D is to\u2026|get worse|get better|stay the same|get louder|Old paper deteriorates and crumbles.
To \u201Celaborate\u201D is to\u2026|add more detail|make shorter|work in a lab|refuse to answer|"Can you elaborate?" means tell me more.
To \u201Cinfer\u201D is to\u2026|work out from clues|state openly|move into|make a guess with no clues|Wet umbrellas let you infer that it is raining.
To \u201Cimply\u201D is to\u2026|suggest without saying directly|say very clearly|use force|copy exactly|The speaker implies. The listener infers.
To \u201Cprocrastinate\u201D is to\u2026|put off doing something|do it at once|plan carefully|predict the future|Leaving homework to the last minute is procrastinating.
To \u201Crefute\u201D a claim is to\u2026|prove it wrong|agree with it|repeat it|write it down|You refute a claim with evidence against it.
To \u201Ccollaborate\u201D is to\u2026|work together|work alone|compete|fall apart|"Co" means together and "labor" means work.
To \u201Cemulate\u201D someone is to\u2026|try to be like them|argue with them|hire them|avoid them|Young players emulate their heroes.
To \u201Ccondone\u201D bad behavior is to\u2026|accept or allow it|punish it|report it|be surprised by it|If you say nothing, some may think you condone it.
To \u201Cfluctuate\u201D is to\u2026|rise and fall|stay steady|float on water|only go up|Temperatures fluctuate from day to day.
Which word is the opposite of \u201Cscarce\u201D?|plentiful|rare|scary|hidden|Scarce means there is not enough.
Which word is the opposite of \u201Coptimistic\u201D?|pessimistic|hopeful|cheerful|realistic|An optimist expects good things. A pessimist expects bad ones.
Which word is the opposite of \u201Crigid\u201D?|flexible|frozen|solid|strict|Rigid things do not bend.
Which word is the opposite of \u201Cnovice\u201D?|expert|beginner|student|child|A novice is new at something.
Which word is the opposite of \u201Cprohibit\u201D?|allow|forbid|prevent|demand|A sign that prohibits swimming says you may not swim.
Which word is a synonym for \u201Ccrucial\u201D?|extremely important|optional|cruel|crowded|A crucial step is one you cannot skip.
Which word is a synonym for \u201Cadequate\u201D?|enough|excellent|lacking|equal|Adequate food is enough food, not a feast.
Which word is a synonym for \u201Creveal\u201D?|disclose|conceal|repeat|deny|To disclose is to make known.
What does the root \u201Cchron\u201D mean in \u201Cchronological\u201D?|time|color|sound|order of size|Chronological order is the order in time.
What does the root \u201Cdict\u201D mean in \u201Cpredict\u201D and \u201Cdictate\u201D?|say|write|see|carry|To predict is to say before.
What does the root \u201Cspect\u201D mean in \u201Cinspect\u201D and \u201Cspectator\u201D?|look|hear|respect|build|A spectator looks on.
What does the prefix \u201Canti\u201D mean in \u201Cantibacterial\u201D?|against|before|in favor of|inside|Antibacterial soap works against bacteria.
What does the prefix \u201Cmicro\u201D mean in \u201Cmicroscope\u201D?|very small|very far|very old|very loud|A microscope lets you see very small things.
\u201CThe classroom was a zoo\u201D is an example of\u2026|a metaphor|a simile|a rhyme|alliteration|A simile would use "like" or "as".
\u201CAs brave as a lion\u201D is an example of\u2026|a simile|a metaphor|a pun|an opposite|It compares using "as".
`,NM=`
# level 1
cat dog sun hat frog milk tree book fish bird cake ball duck moon star rain snow boat bike lamp hand foot nose door king ring sock ship drum crab goat lion wolf bear corn plum leaf farm barn road hill pond sand wave kite jump swim walk read play sing blue pink gold five nine good kind fast slow warm cold park home desk bell coat
# level 3
planet garden rabbit pencil castle bridge island winter summer spring orange yellow purple silver turtle monkey dragon spider flower forest river ocean valley desert window kitchen blanket pillow basket bucket ladder hammer button ribbon pocket jacket mitten helmet cookie butter cheese carrot tomato potato banana cherry market school friend family mother doctor farmer driver teacher letter number circle square puzzle rocket engine
# level 5
adventure mountain triangle library yesterday beautiful kingdom gravity dinosaur elephant crocodile butterfly hurricane lightning telescope submarine vegetable breakfast chocolate birthday newspaper calendar alphabet dictionary paragraph sentence question different important favorite wonderful dangerous excellent invisible delicious discover remember imagine celebrate decorate explore continue measure position century thousand multiply fraction rectangle continent hemisphere volcano earthquake waterfall wilderness treasure festival orchestra trumpet umbrella furniture backpack
# level 7
knowledge environment separate government independent temperature restaurant definitely rhythm conscience schedule mathematics laboratory atmosphere photograph encyclopedia architecture civilization democracy constitution parliament refrigerator thermometer electricity technology communication pronunciation imagination organization opportunity responsibility extraordinary particularly approximately immediately unfortunately embarrass accommodate recommend exaggerate acquaintance miscellaneous questionnaire entrepreneur bureaucracy hypothesis metaphor synonym biography autobiography chronological circumference perpendicular parallel equilibrium phenomenon privilege maintenance guarantee colonel lieutenant conscious curiosity vocabulary
`;kM=td(IM,Y0),UM=td(LM,Y0),FM=td(NM,t=>t.split(/\s+/)),nd=[{id:"math.add",subject:"math",label:"Addition",grades:[1,4],prereqs:[],ask:!0},{id:"math.sub",subject:"math",label:"Subtraction",grades:[1,4],prereqs:["math.add"],ask:!0},{id:"math.mul",subject:"math",label:"Multiplication",grades:[3,6],prereqs:["math.add"],ask:!0},{id:"math.div",subject:"math",label:"Division",grades:[3,6],prereqs:["math.mul"],ask:!0},{id:"math.frac",subject:"math",label:"Comparing fractions",grades:[4,7],prereqs:["math.div"],ask:!0},{id:"math.pct",subject:"math",label:"Percentages",grades:[6,8],prereqs:["math.frac"],ask:!0},{id:"math.eq",subject:"math",label:"Solving for x",grades:[5,8],prereqs:["math.sub"],ask:!0},{id:"math.place",subject:"math",label:"Place value",grades:[2,4],prereqs:[],ask:!0},{id:"math.word",subject:"math",label:"Word problems",grades:[2,6],prereqs:["math.add"],ask:!0},{id:"math.worksheet",subject:"math",label:"Math worksheets",grades:[1,8],prereqs:[],ask:!1,game:"math-packet"},{id:"logic.seq",subject:"logic",label:"Number patterns",grades:[1,8],prereqs:[],ask:!0},{id:"logic.grid",subject:"logic",label:"Logic grids",grades:[1,8],prereqs:[],ask:!1,game:"logic-grid"},{id:"logic.sudoku",subject:"logic",label:"Sudoku",grades:[1,8],prereqs:[],ask:!1,game:"sudoku"},{id:"logic.kenken",subject:"logic",label:"KenKen",grades:[3,8],prereqs:["math.mul"],ask:!1,game:"kenken"},{id:"language.unscramble",subject:"language",label:"Spelling",grades:[1,8],prereqs:[],ask:!0},{id:"language.vocab",subject:"language",label:"Vocabulary",grades:[1,8],prereqs:[],ask:!0},{id:"science.facts",subject:"science",label:"Science",grades:[1,8],prereqs:[],ask:!0},{id:"language.wordsearch",subject:"language",label:"Word search",grades:[1,8],prereqs:[],ask:!1,game:"word-search"},{id:"language.typing",subject:"language",label:"Typing",grades:[1,8],prereqs:[],ask:!1,game:"typing"},{id:"spatial.turns",subject:"spatial",label:"Turns and directions",grades:[1,8],prereqs:[],ask:!0},{id:"spatial.shapes",subject:"spatial",label:"Shapes and space",grades:[1,8],prereqs:[],ask:!0},{id:"spatial.maze",subject:"spatial",label:"Mazes",grades:[1,8],prereqs:[],ask:!1,game:"maze"}],pA=new Map(nd.map(t=>[t.id,t])),mA=new Map(nd.filter(t=>t.game).map(t=>[t.game,t.id])),at=(t,e,n)=>e+Math.floor(t()*(n-e+1)),Fs=(t,e)=>e[Math.floor(t()*e.length)];Z0=(t,e)=>{let n=[...e];for(let i=n.length-1;i>0;i--){let s=at(t,0,i);[n[i],n[s]]=[n[s],n[i]]}return n};J0=t=>t>=7?7:t>=5?5:t>=3?3:1;OM=["Maya","Leo","Zoe","Sam","Ava","Noah","Mia","Eli"],K0=["apples","stickers","marbles","cards","cookies","coins"],BM=(t,e)=>{let[n,i]=t>=e?[t,e]:[e,t];if(i<=10)return`Start at ${n} and count up ${i}: ${n} + ${i} = ${t+e}.`;let s=i-i%10;return i%10?`Add in two jumps: ${n} + ${s} = ${n+s}, then ${n+s} + ${i%10} = ${t+e}.`:`Add the tens: ${n} + ${i} = ${t+e}.`},zM=(t,e)=>{if(e<=10)return`Start at ${t} and count back ${e}: ${t} \u2212 ${e} = ${t-e}.`;let n=e-e%10;return e%10?`Take away in two jumps: ${t} \u2212 ${n} = ${t-n}, then ${t-n} \u2212 ${e%10} = ${t-e}.`:`Take away the tens: ${t} \u2212 ${e} = ${t-e}.`},WM=(t,e)=>e>10?`Split it: ${t} \xD7 10 = ${t*10} and ${t} \xD7 ${e-10} = ${t*(e-10)}. Together ${t*e}.`:`${t} \xD7 ${e} is ${e} more than ${t-1} \xD7 ${e}: ${(t-1)*e} + ${e} = ${t*e}.`,id={"math.word":(t,e,n)=>{let i=Fs(t,OM),s=Fs(t,n),r=e<=2?10:e<=4?40:120,a=at(t,0,e>=3?3:1);if(a===0){let h=at(t,3,r),u=at(t,2,r);return{prompt:`${i} has ${h} ${s} and gets ${u} more. How many ${s} now?`,answer:String(h+u),distractors:_n(t,h+u,3),how:`\u201CGets more\u201D means add: ${h} + ${u} = ${h+u}.`}}if(a===1){let h=at(t,6,r),u=at(t,1,h-1);return{prompt:`${i} has ${h} ${s} and gives away ${u}. How many are left?`,answer:String(h-u),distractors:_n(t,h-u,3),how:`\u201CGives away\u201D means take away: ${h} \u2212 ${u} = ${h-u}.`}}if(a===2){let h=at(t,2,9),u=at(t,2,e>=5?12:9);return{prompt:`${i} has ${h} bags with ${u} ${s} in each. How many ${s} in all?`,answer:String(h*u),distractors:_n(t,h*u,Math.max(3,h)),how:`${h} equal groups of ${u} means multiply: ${h} \xD7 ${u} = ${h*u}.`}}let o=at(t,2,9),l=at(t,2,12);return{prompt:`${i} shares ${o*l} ${s} equally among ${o} friends. How many does each friend get?`,answer:String(l),distractors:_n(t,l,3),how:`Sharing equally means divide: ${o*l} \xF7 ${o} = ${l}.`}},"math.place":(t,e)=>{let n=e<=2?2:e<=3?3:4,i=at(t,10**(n-1),10**n-1),s=String(i),r=at(t,0,n-1),a=["ones","tens","hundreds","thousands"],o=a[n-1-r];return{prompt:`In ${i}, which digit is in the ${o} place?`,answer:s[r],distractors:[...new Set([...s].filter(l=>l!==s[r]).concat(["0","7","3","9"].filter(l=>l!==s[r])))].slice(0,3),how:`Count places from the right: ${a.slice(0,n).join(", ")}. The ${o} digit of ${i} is ${s[r]}.`}},"language.vocab":(t,e)=>q0(UM,e,t),"science.facts":(t,e)=>q0(kM,e,t),"math.add":(t,e)=>{let n=e<=1?10:e===2?50:e===3?500:5e3,i=at(t,1,n),s=at(t,1,n),r=i+s;return{prompt:`${i} + ${s} = ?`,answer:String(r),distractors:_n(t,r,Math.max(2,Math.round(n/10))),how:BM(i,s)}},"math.sub":(t,e)=>{let n=e<=1?12:e===2?50:e===3?500:5e3,i=at(t,Math.ceil(n/4),n),s=at(t,1,i),r=i-s;return{prompt:`${i} \u2212 ${s} = ?`,answer:String(r),distractors:_n(t,r,Math.max(2,Math.round(n/10))),how:zM(i,s)}},"math.mul":(t,e)=>{let n=at(t,2,e<=3?9:12),i=at(t,2,e>=5?25:e===4?12:9),s=n*i;return{prompt:`${n} \xD7 ${i} = ?`,answer:String(s),distractors:_n(t,s,Math.max(3,n)),how:WM(n,i)}},"math.div":(t,e)=>{let n=at(t,2,e<=3?9:12),i=at(t,2,e>=5?20:12),s=n*i;return{prompt:`${s} \xF7 ${n} = ?`,answer:String(i),distractors:_n(t,i,3),how:`Think ${n} times what makes ${s}: ${n} \xD7 ${i} = ${s}.`}},"math.frac":t=>{let e,n,i,s;do n=at(t,2,9),s=at(t,2,9),e=at(t,1,n-1),i=at(t,1,s-1);while(e*s===i*n);let r=e*s>i*n;return{prompt:`Which is larger: ${e}/${n} or ${i}/${s}?`,answer:r?`${e}/${n}`:`${i}/${s}`,distractors:[r?`${i}/${s}`:`${e}/${n}`,"They are equal","Cannot tell"],how:`Give them the same bottom number: ${e}/${n} = ${e*s}/${n*s} and ${i}/${s} = ${i*n}/${n*s}.`}},"math.pct":t=>{let e=Fs(t,[5,10,20,25,30,40,50,60,75]),n=20*at(t,1,15),i=e*n/100;return{prompt:`What is ${e}% of ${n}?`,answer:String(i),distractors:_n(t,i,Math.max(2,Math.round(i/4))),how:`${e}% means ${e} out of every 100: ${n} \xD7 ${e} \xF7 100 = ${i}.`}},"math.eq":(t,e)=>{if(e>=7&&t()<.5){let s=at(t,2,9),r=at(t,2,12);return{prompt:`${s}x = ${s*r}. What is x?`,answer:String(r),distractors:_n(t,r,3),how:`Divide both sides by ${s}: x = ${s*r} \xF7 ${s} = ${r}.`}}let n=at(t,2,30),i=at(t,1,30);return{prompt:`x + ${n} = ${i+n}. What is x?`,answer:String(i),distractors:_n(t,i,4),how:`Take ${n} from both sides: x = ${i+n} \u2212 ${n} = ${i}.`}},"logic.seq":(t,e)=>{if(e>=5&&t()<.4){let a=at(t,1,4),o=at(t,2,3),l=[0,1,2,3].map(u=>a*o**u),h=a*o**4;return{prompt:`What comes next? ${l.join(", ")}, \u2026`,answer:String(h),distractors:_n(t,h,a*o),how:`Each number is ${o} times the one before: ${a*o**3} \xD7 ${o} = ${h}.`}}let n=at(t,1,20),i=at(t,2,e>=4?12:5),s=[0,1,2,3].map(a=>n+i*a),r=n+i*4;return{prompt:`What comes next? ${s.join(", ")}, \u2026`,answer:String(r),distractors:_n(t,r,i),how:`It goes up by ${i} each time: ${n+i*3} + ${i} = ${r}.`}},"language.unscramble":(t,e)=>{let n=FM[J0(e)],i=Fs(t,n),s=Z0(t,n.filter(r=>r!==i)).sort((r,a)=>Math.abs(r.length-i.length)-Math.abs(a.length-i.length)).slice(0,3);return{prompt:`Unscramble the word: ${DM(t,i)}`,answer:i,distractors:s,key:i,how:`It is spelled ${[...i].join("-")}.`}},"spatial.turns":(t,e)=>{let n=Fs(t,GM),i=at(t,0,3),s=["north","east","south","west"],r=e<=2?1:e<=4?2:3,a=Array.from({length:r},()=>Fs(t,VM.slice(0,e<=2?2:3))),o=[i];for(let h of a)o.push((o[o.length-1]+h.by)%4);let l=s[o[r]];return{prompt:`A ${n} faces ${s[i]}. It turns ${a.map(h=>h.say).join(", then ")}. Which way does it face now?`,answer:l,distractors:s.filter(h=>h!==l),how:`Clockwise the order is north, east, south, west. ${o.map(h=>s[h]).join(" \u2192 ")}.`}},"spatial.shapes":(t,e)=>{if(e>=5&&t()<.5){let[a,o,l]=[at(t,2,6),at(t,2,6),at(t,2,e>=7?9:5)],h=a*o*l;return{prompt:`A box is ${a} cubes long, ${o} cubes wide and ${l} cubes tall. How many cubes fill it?`,answer:String(h),distractors:_n(t,h,a*2),how:`One layer is ${a} \xD7 ${o} = ${a*o} cubes, and there are ${l} layers: ${a*o} \xD7 ${l} = ${h}.`}}if(e>=3&&t()<.6){let a=at(t,2,9),o=at(t,2,9);return t()<.5?{prompt:`A rectangle is ${a} squares long and ${o} squares wide. How many squares cover it?`,answer:String(a*o),distractors:_n(t,a*o,a+1),how:`${o} rows of ${a} squares: ${o} \xD7 ${a} = ${a*o}.`}:{prompt:`A rectangle is ${a} steps long and ${o} steps wide. How many steps is it all the way around?`,answer:String(2*(a+o)),distractors:_n(t,2*(a+o),4),how:`Add all four sides: ${a} + ${o} + ${a} + ${o} = ${2*(a+o)}.`}}let n=Fs(t,$0.slice(0,e<=2?5:$0.length)),i=at(t,1,e<=2?3:5),s=n[1]*i,r=t()<.5?"sides":"corners";return{prompt:i===1?`How many ${r} does a ${n[0]} have?`:`How many ${r} do ${i} separate ${n[0]}s have in all?`,answer:String(s),distractors:_n(t,s,2),how:i===1?`A ${n[0]} has ${n[1]} sides and ${n[1]} corners.`:`One ${n[0]} has ${n[1]} ${r}, so ${i} have ${i} \xD7 ${n[1]} = ${s}.`}}},GM=["robot","turtle","pirate","penguin","knight","rover","fox","duck"],VM=[{say:"right",by:1},{say:"left",by:3},{say:"all the way to face backward",by:2}],$0=[["triangle",3],["square",4],["rectangle",4],["pentagon",5],["hexagon",6],["octagon",8]],j0=nd.filter(t=>t.ask&&t.id in id).map(({id:t,subject:e,label:n,grades:i})=>({id:t,subject:e,label:n,grades:i}))});function tg(t,e=Math.random,n=[]){let i=j0.filter(o=>t>=o.grades[0]&&t<=o.grades[1]),s=Uh(e,i.filter(o=>o.subject==="math")),r=Uh(e,i.filter(o=>o!==s[0])),a=[];for(let o of[s[0],...r].filter(Boolean).slice(0,os)){let l,h=0;do l=id[o.id](e,t,K0);while(h++<40&&(n.includes(l.key||l.prompt)||new Set([l.answer,...l.distractors]).size<3));a.push(sd({prompt:l.prompt,answer:l.answer,how:l.how,key:l.key||l.prompt,subject:o.subject,choices:[...new Set([l.answer,...l.distractors])]},e))}return Uh(e,a)}var os,eg,Uh,sd,jo=Lt(()=>{Q0();os=2,eg={math:"Math",logic:"Patterns",language:"Words",science:"Science"},Uh=(t,e)=>{let n=[...e];for(let i=n.length-1;i>0;i--){let s=Math.floor(t()*(i+1));[n[i],n[s]]=[n[s],n[i]]}return n},sd=(t,e=Math.random)=>({...t,choices:Uh(e,t.choices)})});function Fh(t,e,n){od=e,ld=n,el=!1,et("quiz").hidden=!1,et("quizTop").textContent=t,et("quizStop").hidden=!0,et("quizNext").textContent="Got it",Ds.grade?sg():ig()}function ig(){et("quizCount").textContent="This picks questions that fit you.",et("quizQ").textContent="What grade are you in?",et("quizHow").hidden=et("quizNext").hidden=et("quizGrade").hidden=!0,et("quizBar").hidden=!0,et("quizA").className="eight",et("quizA").replaceChildren(...[1,2,3,4,5,6,7,8].map(t=>{let e=document.createElement("button");return e.textContent=t===1?"K or 1":t===8?"8 or up":t,e.dataset.grade=t,e.onclick=()=>{We.tap(),Ds.grade=t,gn(Ds),sg()},e}))}function sg(){wa=tg(Ds.grade,Math.random,rd),rd=[...rd,...wa.map(t=>t.key)].slice(-60),Tr=Qo=0,ad=new Set,rg()}function rg(){let t=wa[Tr];et("quizBar").hidden=!1,et("quizBar").innerHTML=Array.from({length:os},(e,n)=>`<i class="${n<Qo?"on":""}"></i>`).join(""),et("quizCount").textContent=Tr<os?`Question ${Tr+1} of ${os}`:"Try this one again",et("quizQ").textContent=t.prompt,et("quizHow").hidden=et("quizNext").hidden=!0,et("quizGrade").hidden=!1,et("quizGrade").textContent=`Change grade (now ${Ds.grade})`,et("quizA").className="",ng=performance.now()+450,et("quizA").replaceChildren(...t.choices.map(e=>{let n=document.createElement("button");return n.textContent=e,n.onclick=()=>HM(t,e,n),n})),et("quiz").scrollTop=0}function HM(t,e,n){if(performance.now()<ng)return;let i=e===t.answer,s=Ds.learn[t.subject]||=[0,0];ad.has(t.key)||(ad.add(t.key),s[1]++,i&&s[0]++),gn(Ds);for(let r of et("quizA").children)r.disabled=!0,r.textContent===t.answer&&(r.className="yes");et("quizGrade").hidden=!0,i?(Qo++,et("quizBar").children[Qo-1]?.classList.add("on"),We.perfect(Qo*2),sn("light"),setTimeout(ag,650)):(n.className="no",We.tick(0),wa.push(sd(t)),et("quizHow").textContent=`The answer is ${t.answer}. ${t.how}`,et("quizHow").hidden=et("quizNext").hidden=!1,et("quizNext").focus())}function ag(){if(Ar()){if(el)return og(od);if(++Tr<wa.length)return rg();We.glue(),el=!0,et("quizTop").textContent="You did it!",et("quizCount").textContent="",et("quizQ").textContent="Your game is saved.",et("quizA").replaceChildren(),et("quizHow").hidden=et("quizGrade").hidden=!0,et("quizNext").textContent="Keep playing",et("quizNext").hidden=et("quizStop").hidden=!1}}function og(t){et("quiz").hidden=!0,od=ld=null,el=!1,t?.()}function lg(t){Ds=t,et("quizNext").addEventListener("click",()=>{We.tap(),ag()}),et("quizStop").addEventListener("click",()=>{We.tap(),el&&og(ld)}),et("quizGrade").addEventListener("click",()=>{We.tap(),ig()})}var et,Ds,wa,Tr,Qo,rd,od,ld,ad,ng,el,Ar,cg,cd=Lt(()=>{jo();Wo();Xo();et=t=>document.getElementById(t),wa=[],Tr=0,Qo=0,rd=[],od=null,ld=null,ad=null,ng=0,el=!1,Ar=()=>!et("quiz").hidden;cg={get q(){return wa[Tr]},get at(){return Tr}}});function dg(){let t=Math.min(2,devicePixelRatio||1),e=innerWidth,n=innerHeight;Bi.width=e*t,Bi.height=n*t;let i=Math.min(e/Fn,n/Ni);Aa={d:t,k:i,x:(e-Fn*i)/2,y:(n-Ni*i)/2}}function Oh(){let t=Qf();yd(),$e("games").hidden=!1,$e("arc").hidden=!0,kt=null,$e("premGo").hidden=t,$e("premGo").querySelector("b").textContent="",Sa&&($e("premWhat").textContent="5 more games"),$e("premTag").hidden=!t||!!Sa||!0,$e("starTag").innerHTML=`${nl(1).split("</svg>")[0]}</svg>${Mr.reduce((s,r)=>s+Ii(Bs(r.id),r.good),0)} of ${Mr.length*3} stars`,t&&$e("freeHead").before($e("premHead"),$e("premList"));for(let[s,r]of[["freeList",Ih],["premList",va]])$e(s).replaceChildren(...r.map(a=>{let o=document.createElement("button"),l=Zf(a.id)&&!t,h=Bs(a.id),u=Ii(h,a.good);return o.className="game",o.dataset.game=a.id,o.setAttribute("aria-label",`${a.name}${l?"":h?`, best ${zs(h)}, ${u} of 3 stars`:", new"}`),o.innerHTML=`<canvas width="480" height="400"></canvas><span class="under"><span class="stars">${nl(u)}</span><small>${l?"":h?`Best ${zs(h)}`:"New!"}</small></span>${l?'<i><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></i>':""}`,o.classList.toggle("new",!l&&!h),dd[a.id]&&pd(o.firstChild,a.id),o.onclick=()=>{$n(),We.tap(),l?void 0:vd(a.id)},o}));let e=[...t?va:[],...Ih,...va].filter(s=>!dd[s.id]),n=++fd,i=()=>{let s=e.shift();!s||n!==fd||$e("games").hidden||(pd(document.querySelector(`[data-game=${s.id}] canvas`),s.id),requestAnimationFrame(i))};pg.then(()=>requestAnimationFrame(i))}function pd(t,e){let n=dd[e]||=W0(document.createElement("canvas"),Mr.find(i=>i.id===e));t&&(t.width=n.width,t.height=n.height,t.getContext("2d").drawImage(n,0,0))}function mg(t,e,n){let i=$e("arcTip");i.hidden=!1,i.innerHTML=`${n?'<canvas width="480" height="400" aria-hidden="true"></canvas>':""}<b class="big"></b><span></span>`,i.classList.toggle("pic",!!n),i.querySelector("b").textContent=t,i.querySelector("span").textContent=e,n&&xd(i.querySelector("canvas"),n)}function vd(t){kt=Mr.find(e=>e.id===t),!(!kt||Zf(t)&&!Qf())&&(fd++,$e("games").hidden=!0,St=w0(kt,Math.random()*2**31|0),Pt=Ah(),Ta=Ea=Cr=tl=0,Dh=ud=!1,gi=null,Er={},Rn.clear(),Rn.dress(zi),$e("games").hidden=!0,$e("arc").hidden=!1,$e("arcEnd").hidden=!0,mg(kt.name,kt.tip,t),$e("arcN").textContent="0",$e("arcX").hidden=!1,dg(),fg(),gd(0))}function gg(){zi.pending=null;let t=_d(zi,kt.id,St.score);return gn(zi),yd(),t}function _d(t,e,n){let i=Mr.find(l=>l.id===e);if(!i)return null;let s=t.arcade[e]?.best||0,r=n>s,a=Math.max(0,Ii(n,i.good)-Ii(s,i.good)),o=h0(n,i.good,r&&s>0)+a*c0;return t.arcade[i.id]={best:Math.max(s,n),plays:(t.arcade[i.id]?.plays||0)+1},t.bucks+=o,{had:s,won:r,bucks:o,fresh:a}}function XM(){let t=gg(),e=t.had-St.score;$e("arcEnd").hidden=!1,$e("arcX").hidden=!0,$e("arcEnd").classList.toggle("rec",t.won),$e("arcEndN").textContent=zs(St.score),$e("arcEndUnit").textContent=kt.unit,$e("arcEndMsg").textContent=t.won?t.had?"New personal record!":"Your first record!":e===0&&t.had?"You tied your record!":t.had?`Your record is ${zs(t.had)}`:"Give it another go!",$e("arcStars").innerHTML=nl(Ii(Math.max(t.had,St.score),kt.good)),$e("arcStars").setAttribute("aria-label",`${Ii(Math.max(t.had,St.score),kt.good)} of 3 stars`),$e("arcEndWhy").textContent=St.why,$e("arcEarn").hidden=!t.bucks,$e("arcEarn").innerHTML=`<span class="coin">B</span>+${t.bucks} buck${t.bucks===1?"":"s"}${t.fresh?t.fresh>1?` for ${t.fresh} new stars!`:" for a new star!":""}`,t.won&&We.record()}function yg(){Ho(),zi.pending={id:kt.id,score:St.score},gn(zi)}function xg(){Fh(`Answer ${os} to keep playing!`,()=>{zi.pending=null,gn(zi),A0(kt,St),Pt=Ah(),gi=null,Er={},Ta=Ea=Cr=0,Rn.clear(),Rn.word("Go!",200,260,"#ffd34d",44),Dh=!1,mg("You saved it!",`Your score is still ${zs(St.score)}.`)},XM)}function md(){if(St?.over&&$e("arcEnd").hidden)return Ea||yg(),xg();St&&!St.over&&St.score&&(gg(),Ho()),St=null,Oh()}function qM(t){let e=t.n||1;t.k==="point"?(t.quiet?We.tick(.4):We.perfect(e),Rn.burst(t.x,t.y,t.quiet?5:9),t.quiet||sn("light")):t.k==="big"?(We.glue(),sn("medium"),Rn.burst(t.x,t.y,30,1.3)):t.k==="hit"?t.quiet?We.tick(0):We.land(.3):t.k==="tap"?We.tap():t.k==="note"?We.perfect(e*2+1):t.k==="bad"?(We.miss(),sn("heavy"),Cr=.25):t.k==="no"||t.k==="wave"?We.tick(.6):t.k==="dead"&&(We.crash(),sn("heavy"),Cr=.5,Rn.burst(t.x,t.y,40,1.7)),t.text&&Rn.word(t.text,t.x,t.y-14,t.k==="bad"||t.k==="no"?"#ff9a9e":"#ffd34d",t.k==="big"?31:25)}function gd(t){let{d:e,k:n,x:i,y:s}=Aa;Os.setTransform(1,0,0,1,0,0),Rn.use(Os,kt),Rn.back(Bi.width,Bi.height,St.t);let r=ug?0:Cr*16;Os.setTransform(e*n,0,0,e*n,e*(i+(Math.random()-.5)*r),e*(s+(Math.random()-.5)*r)),Os.save(),Os.beginPath(),Os.rect(-1,-400,Fn+2,Ni+800),Os.clip(),kt.draw(St,Rn),Rn.after(t),Os.restore()}function bd(t){if(!($e("arc").hidden||!St||Ar()||!$e("prem").hidden)){if(Cr=Math.max(0,Cr-t),!Dh)if(Pt.tap||Pt.swipe)Dh=!0,$e("arcTip").hidden=!0;else return gd(0);for((Er.ArrowLeft||Er.ArrowRight)&&(Pt.x=Math.max(0,Math.min(Fn,Pt.x+((Er.ArrowRight?1:0)-(Er.ArrowLeft?1:0))*460*t))),Ta=Math.min(Ta+t,.1);Ta>=xa;)Ta-=xa,St.over||(T0(kt,St,Pt),St.ev.splice(0).forEach(qM));if(St.score!==tl){let e=Ii(Math.max(Bs(kt.id),tl),kt.good),n=Ii(Math.max(Bs(kt.id),St.score),kt.good);n>e&&!St.over&&(We.record(),sn("medium"),Rn.word(n===3?"Third star!":n===2?"Second star!":"First star!",200,240,"#ffd34d",38),Rn.burst(200,240,36,1.4)),tl=St.score,$e("arcN").textContent=zs(tl),$e("arcN").classList.remove("bump"),$e("arcN").offsetWidth,$e("arcN").classList.add("bump"),fg()}if(!ud&&Bs(kt.id)&&St.score>Bs(kt.id)&&(ud=!0,We.record(),Rn.word("New record!",200,200,"#ffd34d",40),Rn.burst(200,200,50,1.6)),St.over&&$e("arcEnd").hidden&&(Ea||yg(),Ea+=t,Ea>1.1))return xg();gd(t)}}function Md(t,e){if($e("arc").hidden||Ar()||!$e("prem").hidden)return!1;if(t.key==="Escape"&&e)return md(),!0;if(!$e("arcEnd").hidden||!St)return!0;let n=t.code==="Space"||t.code==="Enter";return n&&document.activeElement?.tagName==="BUTTON"&&document.activeElement.id==="arcX"||((n||hd[t.key])&&t.preventDefault(),Er[t.key]=e,t.repeat)||(n&&(Pt.down=e,e?Pt.tap=!0:Pt.up=Pt.click=!0),hd[t.key]&&e&&(Pt.swipe=hd[t.key])),!0}function _g(t,e,n,i){zi=t,yd=e,hg=n,ug=matchMedia("(prefers-reduced-motion:reduce)").matches;let s=o=>{Pt.x=(o.clientX-Aa.x)/Aa.k,Pt.y=(o.clientY-Aa.y)/Aa.k};Bi.addEventListener("pointerdown",o=>{if(o.preventDefault(),$n(),!(!o.isPrimary||!$e("arcEnd").hidden)){try{Bi.setPointerCapture(o.pointerId)}catch{}s(o),Pt.down=Pt.tap=!0,gi={x:Pt.x,y:Pt.y,dir:""}}}),Bi.addEventListener("pointermove",o=>{if(!o.isPrimary)return;if(!gi){o.pointerType==="mouse"&&s(o);return}s(o);let l=Pt.x-gi.x,h=Pt.y-gi.y;if(Math.hypot(l,h)<24)return;let u=Math.abs(l)>Math.abs(h)?l>0?"r":"l":h>0?"d":"u";u!==gi.dir&&(Pt.swipe=u),gi={x:Pt.x,y:Pt.y,dir:u}});let r=o=>{!o.isPrimary||!gi||(Pt.down=!1,Pt.up=!0,!gi.dir&&o.type==="pointerup"&&(Pt.click=!0),gi=null)};Bi.addEventListener("pointerup",r),Bi.addEventListener("pointercancel",r),addEventListener("resize",()=>{$e("arc").hidden||dg()});let a=(o,l)=>$e(o).addEventListener("click",()=>{$n(),We.tap(),document.activeElement?.blur(),l()});a("arcX",md),a("arcAgain",()=>vd(kt.id)),a("arcBack",md),a("arcShop",()=>{St=null,i()}),a("premGo",H0)}var $e,Rn,Bi,Os,zi,yd,hg,kt,St,Pt,Ta,Ea,Cr,Dh,ud,ug,gi,Er,Aa,fd,tl,Bs,zs,nl,fg,dd,pg,xd,vg,hd,bg,Mg=Lt(()=>{F0();qo();Jf();V0();_h();Bo();Wo();Xo();ed();jo();cd();$e=t=>document.getElementById(t),Rn=G0(jt),Bi=$e("ac"),Os=Bi.getContext("2d"),kt=null,St=null,Pt=Ah(),Ta=0,Ea=0,Cr=0,Dh=!1,ud=!1,ug=!1,gi=null,Er={},Aa={k:1,x:0,y:0},fd=0,tl=0,Bs=t=>zi.arcade[t]?.best||0,zs=t=>t.toLocaleString("en-US"),nl=t=>[0,1,2].map(e=>`<svg class="star${e<t?" on":""}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.2 6.7.8-5 4.6 1.4 6.7L12 17.400l-6 3.400 1.400-6.700-5-4.600 6.700-.8z"/></svg>`).join(""),fg=()=>{let t=Cf(kt.good)[Ii(Math.max(Bs(kt.id),St.score),kt.good)];$e("arcGoal").innerHTML=t?`${nl(1).split("</svg>")[0]}</svg>${zs(t)}`:nl(3),$e("arcGoal").setAttribute("aria-label",t?`Next star at ${zs(t)}`:"All 3 stars")};dd={},pg=(document.fonts?.load('46px "Lilita One"')??Promise.resolve()).catch(()=>{});xd=(t,e)=>pg.then(()=>pd(t,e));vg=()=>!$e("arc").hidden&&!!St&&!St.over,hd={ArrowLeft:"l",ArrowRight:"r",ArrowUp:"u",ArrowDown:"d"};bg={get s(){return St},get io(){return Pt},get game(){return kt},get best(){return Bs},games:Mr,play:vd,frame:bd,bot(){kt.bot(St,Pt,xa)}}});var tS={};function zh(t){ti=t,Le("home").hidden=t!=="home",Le("hud").hidden=t!=="play",Le("end").hidden=t!=="end"}function $M(){return+mr().replaceAll("-","")}function rl(t=Wi){Wi=t,_t=new Ia(Wi?$M():Math.random()*2**31|0),Ht.reset(),Wi&&Te.daily.date!==mr()&&(Te.daily={date:mr(),best:0}),il=Wi?Te.daily.best:Te.best,Ht.setFlag(il),Td=!1,Gi=0,sl={},Ws=null,Ad(0),zh("play"),Bh(),Pr(Te.games<2?"Tap to drop the block":"")}function Ir(t=0){document.querySelectorAll(".purse:not(#got)").forEach(e=>{e.innerHTML=`<span class="coin">B</span>${Te.bucks+t}`})}function al(){let t=[0,1,2,3,4,5].map(s=>3.1-s*.27),e=[0,.14,-.1,.08,.12,-.04],n=-.1;_t=new Ia(7),Ht.reset(),Ht.flag.visible=!1,_t.floors=t.map((s,r)=>({w:s,x:n+=e[r],id:r})),_t.block.state="gone",Ht.homeTower(t),zh("home"),Ir(),Le("bestTag").hidden=!Te.best,Le("bestTag").textContent=`Your record: ${Te.best} floor${Te.best===1?"":"s"}`;let i=Te.daily.date===mr()?Te.daily.best:0;Le("dayTag").hidden=!i,Le("dayTag").textContent=i,Le("packTag").hidden=!Ts(Te)}function Pr(t){Le("tip").hidden=!t,Le("tip").textContent=t}function Bh(t){Le("n").textContent=_t.n,t&&(Le("n").classList.remove("pop"),Le("n").offsetWidth,Le("n").classList.add("pop"));let e=_t.streak&&_t.streak%5===0?5:_t.streak%5;[...Le("glue").children].forEach((n,i)=>n.classList.toggle("on",i<e))}function Ca(t,e,n,i="#fff"){let s=document.createElement("div"),r=document.createElement("span");s.className="word big",r.textContent=t,s.append(r);let[a,o]=Ht.screen(e,n);s.style.left=Math.max(110,Math.min(innerWidth-110,a))+"px",s.style.top=Math.max(190,o)+"px",s.style.color=i,Le("ui").append(s),setTimeout(()=>s.remove(),960)}function Ad(t,e="#ffd34d"){Le("heat").style.opacity=Math.min(1,Math.max(0,t-1)/5),Le("heat").style.color=e}function ZM(t){let e=_t.topX(),n=_t.n*1.15;t.type==="drop"&&We.drop(),t.type==="land"&&(Ht.placed(_t,t),Bh(!0),_t.n===1?Pr(Te.games<2?"Now land the next one right on top":""):_t.n===3&&!sl.lean&&Pr(""),t.perfect?(We.perfect(t.streak),sn("medium"),Ca(YM[t.streak-1]||`Perfect x${t.streak}`,e,n+.6,jt[(_t.n-1)%jt.length]),Ht.cheer(e,n,12+Math.min(20,t.streak*2))):(We.land(Math.min(1,Math.abs(t.off))),sn("light")),Ad(t.perfect?t.streak:0,jt[(_t.n-1)%jt.length]),_t.n%10===0&&_t.n!==il+1&&(We.glue(),Ca(`${_t.n} floors!`,e,n+2.4,"#ffd34d"),Ht.cheer(e,n+1,60,{speed:9,up:6,life:1.5})),il>=3&&!Td&&_t.n>il&&(Td=!0,We.record(),sn("heavy"),Ca(Wi?"Best today!":"New record!",e,n+2.4,"#ffd34d"),Ht.cheer(e,n+1,90,{speed:10,up:6,life:1.8}),Ht.flag.visible=!1)),t.type==="glue"&&(We.glue(),Ca("Super glue!",e,n-1.6,"#ffd34d"),Bh(),Ht.burst(e,n-1,40,{colors:["#ffd34d","#ffffff"],wide:1.8})),t.type==="miss"&&(Ht.missed(_t,t),We.miss(),sn("heavy"),Ca("Missed!",e,n+1,"#ff8a8e")),t.type==="wind"&&(We.wind(),Ca("Wind!",e-t.dir*1.5,n+1.8,"#d6f3ff")),t.type==="collapse"&&(Ad(0),Ht.collapse(_t,t),We.crash(),sn("heavy"),Pr(""),JM(t))}function JM(t){Gi=1e-4,Ws={...t},Te.pending={run:wg(),daily:Wi},gn(Te),Ho()}function KM(){Fh(`Answer ${os} to save your tower!`,()=>{_t.revive(),Ht.rebuild(_t),Te.pending=null,gn(Te),Gi=0,Ws=null,zh("play"),Bh()},()=>{Te.pending=null,Ws.r=Vf(Te,wg(),Wi),gn(Te),jM()})}function jM(){let t=Ws.r,e=_t.n,n=t.best||t.daily,i=Wi?Te.daily.best:Te.best,s=i-e;Le("endN").textContent=`${e} floor${e===1?"":"s"}`,Le("end").classList.toggle("rec",n),Le("endMsg").textContent=t.best?"New personal record!":t.daily?"Your best today!":s===0?"You tied your record!":s<=5?`So close! ${s+1} more to beat your record`:`Your ${Wi?"best today":"record"} is ${i}`,Le("endWhy").textContent=t.streak?`New best streak: ${Te.bestStreak} perfects in a row.`:Ws.why==="tipped"?`It leaned too far ${Ws.dir>0?"right":"left"}. Next time, drop a few to the ${Ws.dir>0?"left":"right"}.`:"That one missed the tower. One life, one miss!",Le("earn").innerHTML=t.bucks?`<span class="coin">B</span>+${t.bucks} buck${t.bucks===1?"":"s"}`:`<span class="coin">B</span>${cr-Te.total%cr} more floor${cr-Te.total%cr===1?"":"s"} to earn a buck`,Le("endShop").textContent=Ts(Te)?"Open a pack!":"Packs",Ir(),zh("end"),n&&We.record()}function Pd(){$n(),ti==="play"&&!_t.over?_t.drop()&&!sl.lean&&_t.n>1&&Pr(""):ti==="end"&&Gi>2.5&&Tg()}function Wh(){zf(),Eg.forEach(t=>{Le(t).hidden=!0}),Ir(),Le("packTag").hidden=!Ts(Te),Le("endShop").textContent=Ts(Te)?"Open a pack!":"Packs"}function QM(){let t=Te.daily.date===mr()?Te.daily.best:0;Le("recList").innerHTML=[["Tallest tower",Te.best],["Longest perfect streak",Te.bestStreak],["Most perfects in one tower",Te.mostPerfects],["Today's daily tower",t||"-"],["Floors built ever",Te.total],["Towers built",Te.games],...Object.entries(eg).filter(([n])=>Te.learn[n]).map(([n,i])=>[`${i} questions right`,`${Te.learn[n][0]} of ${Te.learn[n][1]}`])].map(([n,i])=>`<dt>${n}</dt><dd>${i}</dd>`).join("");let e=Math.max(1,...Te.last);Le("bars").innerHTML=Te.last.length?Te.last.map((n,i)=>`<i style="height:${n/e*100}%;background:${jt[i%jt.length]}"><b>${n}</b></i>`).join(""):"Build one and it shows up here.",Le("warn").hidden=ya,Le("records").hidden=!1}function Cg(t){Te[pa[t.kind].slot]=t.id,Sg(),gn(Te),ti==="home"&&al()}function Cd(){let t=As.filter(n=>n.kind===Rr),e=pa[Rr];Le("got").textContent=`${Te.owned.length} of ${As.length}`,Le("tabs").replaceChildren(...Object.entries(pa).map(([n,i])=>{let s=document.createElement("button"),r=As.filter(a=>a.kind===n);return s.dataset.page=n,s.setAttribute("aria-pressed",String(n===Rr)),s.innerHTML=`${i.name}<small>${r.filter(a=>Te.owned.includes(a.id)).length} of ${r.length}</small>`,s.onclick=()=>{We.tap(),Rr=n,Cd(),Le("who").scrollTop=0},s})),Le("wrapList").className=Rr,Le("wrapList").replaceChildren(...[e.first,...t].map((n,i)=>{let s=!i||Te.owned.includes(n.id),r=document.createElement("button"),a=document.createElement("span");r.className="wr",r.dataset.item=n.id,r.disabled=!s,r.style.setProperty("--r",n.rarity?On[n.rarity].color:"#fff"),r.setAttribute("aria-pressed",String(Te[e.slot]===n.id)),a.textContent=s?n.name:On[n.rarity].name;let o=s?eS[n.id]||=xh(n,jt[i*3%jt.length],jt):mi("plain","#3a3a46");if(!s){let l=o.getContext("2d");Rr!=="wrap"&&(o.height=300,l.fillStyle="#3a3a46",l.fillRect(0,0,480,300)),l.fillStyle="#fff",l.font='120px "Lilita One"',l.textAlign="center",l.fillText("?",240,o.height/2+42)}return r.append(o,a),r.onclick=()=>{We.tap(),Cg(n),Cd()},r})),Le("who").hidden=!1}function Ra(){Ir(),Le("odds").innerHTML=["common","uncommon","rare","legendary","bonus"].map(t=>`<span style="background:${On[t].color}"><b>${On[t].pct}%</b>${On[t].name}</span>`).join(""),Le("kinds").textContent=`What's inside: a wrap ${bh(hr[0],"wrap").toFixed(1)}%, a background ${bh(hr[0],"bg").toFixed(1)}%, an effect ${bh(hr[0],"fx").toFixed(1)}%, or bonus bucks ${On.bonus.pct}%.`,Le("packs").replaceChildren(...hr.map(t=>{let e=document.createElement("button");return e.className="buy",e.dataset.pack=t.id,e.disabled=!Ts(Te),e.innerHTML=`${Ff(t)}<span class="price big"><span class="coin">B</span>${Oo}</span><small>${t.items.filter(n=>Te.owned.includes(n.id)).length} of ${t.items.length}</small>`,e.onclick=()=>{$n(),Rg(t.id)},e})),Df(Le("packs")),Le("shop").hidden=!1}function Rg(t){let e=l0(Te,t);e&&(gn(Te),We.tap(),y0(e,n=>{Ir(n),Le("more").disabled=!Ts(Te),Le("more").textContent=`Another pack (${Oo} bucks)`}))}function Pg(t){if(ti==="play"){for(let i=t;i>0;i-=1/120)_t.step(Math.min(i,1/120));_t.take().forEach(ZM);let{lean:e,danger:n}=_t.balance;wd+=(Math.max(-1,Math.min(1,e))-wd)*Math.min(1,t*9),Le("bubble").style.transform=`translateX(${wd*(Le("level").clientWidth/2-13)}px)`,Le("bubble").style.background=n>.8?"#ff5a5f":n>.55?"#ffd34d":"#fff",!_t.over&&n>.6&&(Sd-=t,Sd<0&&(Sd=.9-n*.5,We.creak(n),n>.8&&sn("light")),Te.games<6&&!sl.lean&&(sl.lean=1,Pr(`Leaning ${e>0?"right":"left"}! Drop one a bit to the ${e>0?"left":"right"}`),setTimeout(()=>Pr(""),3200)))}Gi&&(Gi+=t,ti==="play"&&Gi>1.7&&!Ar()&&KM()),Ht.update(_t,t,{slow:Gi&&Gi<.6?.35:1,home:ti==="home",end:ti==="end"})}function Lg(t){requestAnimationFrame(Lg);let e=Math.min(.05,(t-Rd)/1e3||0);Rd=t,f0(vg()?0:Le("open").hidden?ti==="home"||Ed()?1:0:.4),Ig||(Ed()?bd(e):Pg(e))}var Le,Te,Ht,Sg,_t,ti,Wi,il,Td,Gi,Sd,sl,Ws,YM,wg,Vi,Tg,Ag,Eg,Ed,Rr,eS,wd,Rd,Ig,Ng=Lt(()=>{cs();_h();ua();Uo();Bo();v0();Pf();Wo();Xo();Mg();ed();jo();cd();jo();Le=t=>document.getElementById(t),Te=M0(),Ht=new vh(Le("c")),Sg=()=>{Ht.setSkin(Te.skin),Ht.setBg(Te.bg),Ht.setFx(Te.fx)};Sg();Ht.calm=matchMedia("(prefers-reduced-motion:reduce)").matches;Ht.onBump=t=>We.bump(t*.4);Nf(Te.sound);ti="home",Wi=!1,il=0,Td=!1,Gi=0,Sd=0,sl={},Ws=null;YM=["Perfect!","Perfect x2","Perfect x3","Perfect x4"];wg=()=>({floors:_t.n,bestStreak:_t.bestStreak,perfects:_t.perfects});Le("c").addEventListener("pointerdown",t=>{t.preventDefault(),Pd()});addEventListener("keyup",t=>Md(t,!1));addEventListener("keydown",t=>{if(!Ar()&&!Md(t,!0)){if(t.repeat||Ed()){t.key==="Escape"&&Wh(),t.target.id==="rip"&&!t.repeat&&(t.code==="Space"||t.code==="Enter")&&(t.preventDefault(),Bf());return}(t.code==="Space"||t.code==="Enter")&&!(document.activeElement?.tagName==="BUTTON"&&ti!=="play")&&(t.preventDefault(),ti==="home"?($n(),rl(!1)):Pd())}});Vi=(t,e)=>Le(t).addEventListener("click",()=>{$n(),We.tap(),document.activeElement?.blur(),e()}),Tg=()=>rl();Vi("play",()=>rl(!1));Vi("daily",()=>rl(!0));Vi("again",Tg);Vi("toHome",al);Vi("more15",Oh);Vi("recs",QM);Vi("endShop",Ra);Vi("shopGo",Ra);Vi("chars",Cd);Vi("snd",()=>{Te.sound=!Te.sound,Nf(Te.sound),gn(Te),Ag()});Le("homePurse").addEventListener("click",()=>{$n(),We.tap(),Ra()});Ag=()=>{Le("snd").setAttribute("aria-label",Te.sound?"Sound is on":"Sound is off"),Le("snd").classList.toggle("off",!Te.sound)};Ag();Eg=["records","who","shop","open","games","arc","prem","quiz"],Ed=()=>Eg.some(t=>!Le(t).hidden);document.querySelectorAll(".close").forEach(t=>t.addEventListener("click",()=>{We.tap(),Wh()}));Rr="wrap",eS={};Le("rip").addEventListener("pointerdown",t=>{t.preventDefault(),$n(),Bf()});Le("spinGo").addEventListener("click",()=>{$n(),x0()});Le("more").addEventListener("click",()=>Rg(Vo().pack.id));Le("done").addEventListener("click",()=>{We.tap(),zf(),Ra()});Le("wear").addEventListener("click",()=>{We.perfect(3),Cg(Vo().item),Rr=Vo().item.kind,Wh()});Le("gift")?.addEventListener("click",()=>{Te.bucks+=500,gn(Te),We.glue(),Ra()});lg(Te);X0(Te,()=>{We.glue(),sn("medium"),Le("games").hidden||Oh()});if(Te.pending){let t=Te.pending;Te.pending=null,t.id?_d(Te,t.id,t.score):Vf(Te,t.run,!!t.daily),gn(Te)}_g(Te,()=>Ir(),al,()=>{Wh(),Ra()});wd=0;Rd=0,Ig=!1;addEventListener("pointerdown",$n,{capture:!0});addEventListener("resize",()=>Ht.resize());addEventListener("contextmenu",t=>t.preventDefault());document.addEventListener("visibilitychange",()=>{Rd=performance.now(),p0(document.hidden)});document.querySelectorAll("#more15 canvas").forEach(t=>xd(t,t.dataset.cover));al();requestAnimationFrame(Lg);document.fonts?.load('46px "Lilita One"').then(()=>Ht.setFlag(0)).catch(()=>{});window.__omf={quiz:cg,items:As,arcade:bg,renderLoop:Sh,musicLevel:d0,get sim(){return _t},get mode(){return ti},get overT(){return Gi},prize:Vo,purse:Ir,rec:Te,view:Ht,start:rl,tap:Pd,home:al,hold:t=>{Ig=t},run:t=>{for(let e=0;e<t*60;e++)Pg(1/60)}}});var kg=globalThis.Marshellis?.init({game:"one-more-floor"});Promise.resolve(kg?.load()).catch(()=>null).then(t=>(globalThis.OMF_SITE={saved:t,save:e=>kg.save(e)},Promise.resolve().then(()=>(Ng(),tS))));})();
