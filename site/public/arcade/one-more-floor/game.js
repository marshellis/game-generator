(()=>{var yg=Object.create;var Cd=Object.defineProperty;var xg=Object.getOwnPropertyDescriptor;var vg=Object.getOwnPropertyNames;var _g=Object.getPrototypeOf,bg=Object.prototype.hasOwnProperty;var kt=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(i){throw n=[i],i}};var Mg=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var Sg=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of vg(e))!bg.call(t,s)&&s!==n&&Cd(t,s,{get:()=>e[s],enumerable:!(i=xg(e,s))||i.enumerable});return t};var Rd=(t,e,n)=>(n=t!=null?yg(_g(t)):{},Sg(e||!t||!t.__esModule?Cd(n,"default",{value:t,enumerable:!0}):n,t));function mi(t){let e=t>>>0;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var wg,xa,Us=kt(()=>{wg=(t,e,n)=>Math.max(e,Math.min(n,t)),xa=class{constructor(e=1){this.rand=mi(e),this.t=0,this.floors=[],this.hearts=1,this.streak=0,this.bestStreak=0,this.perfects=0,this.glues=0,this.sway=0,this.swayV=0,this.wind=0,this.windLeft=0,this.windDir=0,this.nextWind=6,this.phase=0,this.over=!1,this.events=[],this.lean=0,this.balance={lean:0,danger:0,joint:-1},this.newBlock()}get n(){return this.floors.length}emit(e,n={}){this.events.push({type:e,...n})}take(){let e=this.events;return this.events=[],e}widthFor(e){return .9+(3.1-.9)*Math.exp(-e/30)}speedFor(e){return 1.6+e*.032}newBlock(){let e=this.n;this.block={state:"swing",w:this.widthFor(e),x:0,y:0,vy:0,id:e},this.amp=2.7+Math.min(.7,e*.012),this.speed=this.speedFor(e),this.phase=this.rand()<.5?-Math.PI/2:Math.PI/2,this.swing()}swing(){this.block.x=this.amp*Math.sin(this.phase),this.block.y=this.n*1.15+3.1}bend(e){let n=this.n;return n?this.sway*Math.pow((e+1)/n,1.7):0}slope(e){let n=this.n;return n?this.sway*1.7*Math.pow((e+1)/n,.7)/(n*1.15):0}floorX(e){return e<0?0:this.floors[e].x+this.bend(e)}topX(){return this.floorX(this.n-1)}topW(){return this.n?this.floors[this.n-1].w:6}measure(){let e=0,n=0,i=0,s=0,r=-1;for(let a=this.n-1;a>=0;a--){let o=this.floors[a],l=this.floorX(a);e+=o.w,n+=o.w*l;let h=a?this.floors[a-1]:{w:6},u=this.floorX(a-1),c=Math.max(l-o.w/2,u-h.w/2),f=Math.min(l+o.w/2,u+h.w/2),d=(c+f)/2,p=(f-c)/2,y=(n/e-d)/Math.max(.05,p);Math.abs(y)>i&&(i=Math.abs(y),s=y,r=a)}return this.balance={lean:wg(s,-1.2,1.2),danger:i,joint:r},this.balance}drop(){return this.over||this.block.state!=="swing"?!1:(this.block.state="fall",this.block.vy=0,this.emit("drop"),!0)}step(e){if(this.over)return;this.t+=e;let n=this.block,i=this.n,s=2*Math.PI*(.32+1.1/(1+i*.09));this.gust(e),this.swayV+=(-s*s*this.sway-(.5+.5/(1+i*.05))*this.swayV+this.wind)*e,this.sway+=this.swayV*e;let r=.35+Math.min(1.25,i*.03);Math.abs(this.sway)>r&&(this.sway=Math.sign(this.sway)*r,this.swayV*=-.3),n.state==="swing"?(this.phase+=this.speed*e,this.swing()):n.state==="fall"?(n.vy-=46*e,n.y+=n.vy*e,n.y<=i*1.15&&this.land()):n.state==="wait"&&(n.wait-=e,n.wait<=0&&this.newBlock()),this.n>1&&this.measure().danger>=1&&this.collapse(this.balance.joint,"tipped")}gust(e){this.n<15||(this.nextWind-=e,this.nextWind<=0&&(this.windDir=this.rand()<.5?-1:1,this.windLeft=1.6,this.nextWind=7+this.rand()*6,this.emit("wind",{dir:this.windDir})),this.windLeft=Math.max(0,this.windLeft-e),this.wind=this.windLeft>0?this.windDir*Math.min(3.4,.8+this.n*.035):0)}land(){let e=this.block,n=this.n,i=this.topX(),s=e.x-i,r=this.topW()/2;if(e.y=n*1.15,n&&Math.abs(s)>=r*.96){if(this.hearts--,this.streak=0,this.swayV+=Math.sign(s)*.8,this.emit("miss",{x:e.x,y:e.y,w:e.w,dir:Math.sign(s),id:n,hearts:this.hearts}),this.hearts<=0)return this.collapse(Math.max(0,Math.floor(n*.25)),"hearts");e.state="wait",e.wait=.55;return}let a=n>0&&Math.abs(s)<=.17,o=n?this.floors[n-1].x+(a?0:s):e.x*.35;this.floors.push({w:e.w,x:o,id:n}),a?(this.streak++,this.perfects++,this.bestStreak=Math.max(this.bestStreak,this.streak),this.swayV*=.45):(n&&(this.streak=0),this.swayV+=s*(.9+Math.min(1.3,n*.03))),this.emit("land",{floor:this.n,off:s,perfect:a,streak:this.streak,first:n===0}),a&&this.streak%5===0&&this.glue(),e.state="wait",e.wait=.16}glue(){this.glues++;let e=this.floors[0].x;this.floors.forEach(n=>{n.x+=(e-n.x)*.35}),this.sway*=.4,this.swayV=0,this.emit("glue")}revive(){let e=this.floors[0]?.x??0;this.floors.forEach(n=>{n.x=e}),this.over=!1,this.hearts=1,this.sway=this.swayV=this.wind=this.windLeft=0,this.nextWind=6,this.streak=0,this.events=[],this.measure(),this.newBlock()}collapse(e,n){this.over=!0,this.block.state="gone",this.emit("collapse",{joint:e,why:n,dir:Math.sign(this.balance.lean)||1})}}});function Tg(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Eg(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Ia(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Gp(){let t=Ia("canvas");return t.style.display="block",t}function Gu(...t){let e="THREE."+t.shift();Gr?Gr("log",e,...t):console.log(e,...t)}function Hp(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function qe(...t){t=Hp(t);let e="THREE."+t.shift();if(Gr)Gr("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function He(...t){t=Hp(t);let e="THREE."+t.shift();if(Gr)Gr("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function vi(...t){let e=t.join(" ");e in Pd||(Pd[e]=!0,qe(...t))}function Xp(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function ea(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[t&255]+bn[t>>8&255]+bn[t>>16&255]+bn[t>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[n&63|128]+bn[n>>8&255]+"-"+bn[n>>16&255]+bn[n>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function mt(t,e,n){return Math.max(e,Math.min(n,t))}function Cg(t,e){return(t%e+e)%e}function kh(t,e,n){return(1-n)*t+n*e}function Zc(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Hu(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rg(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Hu(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Pg(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Hu(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}function Ig(){let t={enabled:!0,workingColorSpace:Ra,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ct&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?Pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ra]:{primaries:e,whitePoint:i,transfer:Pa,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),t}function $i(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Br(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}function Oh(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Fl.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}function Gh(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}function Kh(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){Bs.fromArray(t,r);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=e.dot(Bs),h=n.dot(Bs),u=i.dot(Bs);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}function Yg(t,e,n,i,s,r,a,o){let l;if(e.side===Pn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ps,o),l===null)return null;gl.copy(o),gl.applyMatrix4(t.matrixWorld);let h=n.ray.origin.distanceTo(gl);return h<n.near||h>n.far?null:{distance:h,point:gl.clone(),object:t}}function yl(t,e,n,i,s,r,a,o,l,h){t.getVertexAttribute("position",o,cl),t.getVertexAttribute("position",l,hl),t.getVertexAttribute("position",h,ul);let u=Yg(t,e,n,i,cl,hl,ul,$d);if(u){let c=new z;ka.getBarycoord($d,cl,hl,ul,c),s&&(t.getVertexAttribute("uv",o,fl),t.getVertexAttribute("uv",l,dl),t.getVertexAttribute("uv",h,pl),u.uv=new ue().addScaledVector(fl,c.x).addScaledVector(dl,c.y).addScaledVector(pl,c.z)),r&&(t.getVertexAttribute("uv1",o,fl),t.getVertexAttribute("uv1",l,dl),t.getVertexAttribute("uv1",h,pl),u.uv1=new ue().addScaledVector(fl,c.x).addScaledVector(dl,c.y).addScaledVector(pl,c.z)),a&&(t.getVertexAttribute("normal",o,Hd),t.getVertexAttribute("normal",l,Xd),t.getVertexAttribute("normal",h,qd),u.normal=new z().addScaledVector(Hd,c.x).addScaledVector(Xd,c.y).addScaledVector(qd,c.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new z,materialIndex:0};ka.getNormal(cl,hl,ul,f.normal),u.face=f,u.barycoord=c}return u}function Xu(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,u,c){let f=(a-r)/h-(o-r)/(h+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+c)+(l-o)/c;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}function Qd(t,e,n,i,s){let r=(i-e)*.5,a=(s-n)*.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function Kg(t,e){let n=1-t;return n*n*e}function jg(t,e){return 2*(1-t)*t*e}function Qg(t,e){return t*t*e}function Aa(t,e,n,i){return Kg(t,e)+jg(t,n)+Qg(t,i)}function ey(t,e){let n=1-t;return n*n*n*e}function ty(t,e){let n=1-t;return 3*n*n*t*e}function ny(t,e){return 3*(1-t)*t*t*e}function iy(t,e){return t*t*t*e}function Ea(t,e,n,i,s){return ey(t,e)+ty(t,n)+ny(t,i)+iy(t,s)}function sy(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=Yp(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(i&&(r=cy(t,e,r,n)),t.length>80*n){o=t[0],l=t[1];let u=o,c=l;for(let f=n;f<s;f+=n){let d=t[f],p=t[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>c&&(c=p)}h=Math.max(u-o,c-l),h=h!==0?32767/h:0}return Za(r,a,n,o,l,h,0),a}function Yp(t,e,n,i,s){let r;if(s===_y(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=ep(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=ep(a/i|0,t[a],t[a+1],r);return r&&Zr(r,r.next)&&(Ka(r),r=r.next),r}function Hs(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Zr(n,n.next)||Gt(n.prev,n,n.next)===0)){if(Ka(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Za(t,e,n,i,s,r,a){if(!t)return;!a&&r&&py(t,i,s,r);let o=t;for(;t.prev!==t.next;){let l=t.prev,h=t.next;if(r?ay(t,i,s,r):ry(t)){e.push(l.i,t.i,h.i),Ka(t),t=h.next,o=h.next;continue}if(t=h,t===o){a?a===1?(t=oy(Hs(t),e),Za(t,e,n,i,s,r,2)):a===2&&ly(t,e,n,i,s,r):Za(Hs(t),e,n,i,s,r,1);break}}}function ry(t){let e=t.prev,n=t,i=t.next;if(Gt(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,h=i.y,u=Math.min(s,r,a),c=Math.min(o,l,h),f=Math.max(s,r,a),d=Math.max(o,l,h),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=c&&p.y<=d&&Ta(s,o,r,l,a,h,p.x,p.y)&&Gt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ay(t,e,n,i){let s=t.prev,r=t,a=t.next;if(Gt(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,u=s.y,c=r.y,f=a.y,d=Math.min(o,l,h),p=Math.min(u,c,f),y=Math.max(o,l,h),g=Math.max(u,c,f),m=fu(d,p,e,n,i),b=fu(y,g,e,n,i),v=t.prevZ,_=t.nextZ;for(;v&&v.z>=m&&_&&_.z<=b;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ta(o,u,l,c,h,f,v.x,v.y)&&Gt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Ta(o,u,l,c,h,f,_.x,_.y)&&Gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Ta(o,u,l,c,h,f,v.x,v.y)&&Gt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=b;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Ta(o,u,l,c,h,f,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function oy(t,e){let n=t;do{let i=n.prev,s=n.next.next;!Zr(i,s)&&Jp(i,n,n.next,s)&&Ja(i,s)&&Ja(s,i)&&(e.push(i.i,n.i,s.i),Ka(n),Ka(n.next),n=t=s),n=n.next}while(n!==t);return Hs(n)}function ly(t,e,n,i,s,r){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yy(a,o)){let l=Kp(a,o);a=Hs(a,a.next),l=Hs(l,l.next),Za(a,e,n,i,s,r,0),Za(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function cy(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,h=Yp(t,o,l,i,!1);h===h.next&&(h.steiner=!0),s.push(gy(h))}s.sort(hy);for(let r=0;r<s.length;r++)n=uy(s[r],n);return n}function hy(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}return n}function uy(t,e){let n=fy(t,e);if(!n)return e;let i=Kp(n,t);return Hs(i,i.next),Hs(n,n.next)}function fy(t,e){let n=e,i=t.x,s=t.y,r=-1/0,a;if(Zr(t,n))return n;do{if(Zr(t,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let c=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(c<=i&&c>r&&(r=c,a=n.x<n.next.x?n:n.next,c===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,h=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Zp(s<h?i:r,s,l,h,s<h?r:i,s,n.x,n.y)){let c=Math.abs(s-n.y)/(i-n.x);Ja(n,t)&&(c<u||c===u&&(n.x>a.x||n.x===a.x&&dy(a,n)))&&(a=n,u=c)}n=n.next}while(n!==o);return a}function dy(t,e){return Gt(t.prev,t,e.prev)<0&&Gt(e.next,t,t.next)<0}function py(t,e,n,i){let s=t;do s.z===0&&(s.z=fu(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,my(s)}function my(t){let e,n=1;do{let i=t,s;t=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let h=0;h<n&&(o++,a=a.nextZ,!!a);h++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(e>1);return t}function fu(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function gy(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Zp(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Ta(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&Zp(t,e,n,i,s,r,a,o)}function yy(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!xy(t,e)&&(Ja(t,e)&&Ja(e,t)&&vy(t,e)&&(Gt(t.prev,t,e.prev)||Gt(t,e.prev,e))||Zr(t,e)&&Gt(t.prev,t,t.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Zr(t,e){return t.x===e.x&&t.y===e.y}function Jp(t,e,n,i){let s=bl(Gt(t,e,n)),r=bl(Gt(t,e,i)),a=bl(Gt(n,i,t)),o=bl(Gt(n,i,e));return!!(s!==r&&a!==o||s===0&&_l(t,n,e)||r===0&&_l(t,i,e)||a===0&&_l(n,t,i)||o===0&&_l(n,e,i))}function _l(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function bl(t){return t>0?1:t<0?-1:0}function xy(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Jp(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Ja(t,e){return Gt(t.prev,t,t.next)<0?Gt(t,e,t.next)>=0&&Gt(t,t.prev,e)>=0:Gt(t,e,t.prev)<0||Gt(t,t.next,e)<0}function vy(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Kp(t,e){let n=du(t.i,t.x,t.y),i=du(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function ep(t,e,n,i){let s=du(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ka(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function du(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _y(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}function tp(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function np(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}function My(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}function Js(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(ip(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(ip(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Sn(t){let e={};for(let n=0;n<t.length;n++){let i=Js(t[n]);for(let s in i)e[s]=i[s]}return e}function ip(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Sy(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function qu(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}function Ur(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Ml(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}function Qp(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function Ay(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function Ey(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=Qp(r,e,n,i,s)-t;if(Math.abs(o)<1e-10)break;let l=Ay(r,e,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function sp(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function rp(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}function Zu(t,e,n,i){let s=Uy(i);switch(n){case Fu:return t*e;case pc:return t*e/s.components*s.byteLength;case mc:return t*e/s.components*s.byteLength;case gs:return t*e*2/s.components*s.byteLength;case gc:return t*e*2/s.components*s.byteLength;case Ou:return t*e*3/s.components*s.byteLength;case fi:return t*e*4/s.components*s.byteLength;case yc:return t*e*4/s.components*s.byteLength;case co:case ho:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case vc:case bc:return Math.max(t,16)*Math.max(e,8)/4;case xc:case _c:return Math.max(t,8)*Math.max(e,8)/2;case Mc:case Sc:case Tc:case Ac:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case wc:case po:case Ec:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case kc:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Vc:case Gc:case Hc:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Xc:case qc:return Math.ceil(t/4)*Math.ceil(e/4)*8;case mo:case $c:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Uy(t){switch(t){case Dn:case Du:return{byteLength:1,components:1};case Qr:case Nu:case ui:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case hi:case uc:case Wn:return{byteLength:4,components:1};case ku:case Uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}var hp,xu,up,Xs,fp,Kr,ps,Pn,wi,qs,jr,ao,vu,_u,dp,$s,pp,mp,gp,yp,xp,vp,_p,bp,bu,Mu,Mp,Sp,wp,Tp,Ap,Ep,Cp,Rp,Pp,Cl,Rl,Pl,zr,Il,Ll,Dl,Nl,Su,Ip,Lp,Ti,wu,Tu,Au,Eu,Cu,Ru,Pu,Iu,ji,ms,oo,lo,Gs,xi,Wr,Ht,hc,Lu,Cn,Dp,Ys,Dn,Du,Nu,Qr,uc,hi,Wn,ui,fc,dc,Zs,ku,Uu,Fu,Ou,fi,_i,Ai,pc,mc,gs,gc,yc,co,ho,uo,fo,xc,vc,_c,bc,Mc,Sc,wc,Tc,Ac,po,Ec,Cc,Rc,Pc,Ic,Lc,Dc,Nc,kc,Uc,Fc,Oc,Bc,zc,Wc,Vc,Gc,Hc,Xc,qc,mo,$c,Ca,kl,Al,ou,lu,cu,hu,Np,Yc,kp,Qi,mn,Ra,Pa,Ct,El,Up,Fp,Op,Bp,Bu,zp,Wp,zu,Wu,Vp,Vu,qn,Vr,Ag,Pd,Gr,qp,bi,bn,Nh,Ul,ue,Mi,z,Uh,Id,Ke,Fh,Ld,Dd,vt,Tr,Fl,Lg,Hr,Dg,Bh,Rn,Ut,Ol,On,La,Bl,Rt,Ar,ni,Ng,kg,is,jo,Un,Nd,kd,Yi,Da,Ug,Ud,Er,Vi,Qo,va,Fg,Og,Fd,Od,Bd,zd,Bg,Cr,zh,Wh,Vh,gn,$n,zg,Xr,$p,ii,Fs,je,Mn,Na,si,Gi,Hh,Hi,Rr,Pr,Wd,Xh,qh,$h,Yh,Zh,Jh,ka,Si,Xi,ri,el,Ir,Lr,Dr,ss,rs,Os,_a,tl,nl,Bs,Wg,jt,il,Vg,oi,Ua,Fa,Qt,Gg,ba,jh,os,Hg,Xn,Qh,Nr,Fn,Ma,gi,sl,rl,li,eu,Xg,qg,ai,$g,ls,qi,tu,al,ol,zl,Zi,Vd,zs,ll,Gd,cl,hl,ul,Hd,Xd,qd,fl,dl,pl,nu,ml,$d,gl,Jt,Oa,Ba,kr,Yd,xl,Zd,Zg,Sa,wa,qr,Ws,Jg,vl,cs,Jd,Wl,za,hs,Ji,Wa,Va,Yn,Ga,Vl,Bn,$r,Gl,Kd,jd,iu,su,ru,Hl,Ha,Xl,Xa,ql,qa,$l,$a,uu,Yl,Ya,Yr,pu,Vs,ja,by,Qa,Ki,jp,wy,Ty,Zn,Zl,ci,Jl,Kl,us,jl,Ql,ec,tc,zn,fs,nc,ic,sc,eo,ds,rc,ac,em,oc,to,no,au,ap,op,lc,Sl,wl,yi,io,as,lp,cp,En,so,mu,ro,Fr,Or,Jr,cc,$u,Cy,Yu,Ry,Py,Iy,Ly,Dy,Ny,ky,Tl,gu,Bt,I1,yu,Ju=kt(()=>{hp=0,xu=1,up=2,Xs=1,fp=2,Kr=3,ps=0,Pn=1,wi=2,qs=0,jr=1,ao=2,vu=3,_u=4,dp=5,$s=100,pp=101,mp=102,gp=103,yp=104,xp=200,vp=201,_p=202,bp=203,bu=204,Mu=205,Mp=206,Sp=207,wp=208,Tp=209,Ap=210,Ep=211,Cp=212,Rp=213,Pp=214,Cl=0,Rl=1,Pl=2,zr=3,Il=4,Ll=5,Dl=6,Nl=7,Su=0,Ip=1,Lp=2,Ti=0,wu=1,Tu=2,Au=3,Eu=4,Cu=5,Ru=6,Pu=7,Iu=300,ji=301,ms=302,oo=303,lo=304,Gs=1e3,xi=1001,Wr=1002,Ht=1003,hc=1004,Lu=1005,Cn=1006,Dp=1007,Ys=1008,Dn=1009,Du=1010,Nu=1011,Qr=1012,uc=1013,hi=1014,Wn=1015,ui=1016,fc=1017,dc=1018,Zs=1020,ku=35902,Uu=35899,Fu=1021,Ou=1022,fi=1023,_i=1026,Ai=1027,pc=1028,mc=1029,gs=1030,gc=1031,yc=1033,co=33776,ho=33777,uo=33778,fo=33779,xc=35840,vc=35841,_c=35842,bc=35843,Mc=36196,Sc=37492,wc=37496,Tc=37488,Ac=37489,po=37490,Ec=37491,Cc=37808,Rc=37809,Pc=37810,Ic=37811,Lc=37812,Dc=37813,Nc=37814,kc=37815,Uc=37816,Fc=37817,Oc=37818,Bc=37819,zc=37820,Wc=37821,Vc=36492,Gc=36494,Hc=36495,Xc=36283,qc=36284,mo=36285,$c=36286,Ca=2300,kl=2301,Al=2302,ou=2303,lu=2400,cu=2401,hu=2402,Np=3200,Yc=0,kp=1,Qi="",mn="srgb",Ra="srgb-linear",Pa="linear",Ct="srgb",El=7680,Up=519,Fp=512,Op=513,Bp=514,Bu=515,zp=516,Wp=517,zu=518,Wu=519,Vp=35044,Vu="300 es",qn=2e3,Vr=2001;Ag={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ag.Float16Array=Float16Array);Pd={},Gr=null;qp={[Cl]:Cl,[Pl]:Dl,[Il]:Il,[zr]:Ll,[Rl]:Rl,[Dl]:Pl,[Nl]:Nl,[Ll]:zr},bi=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=Math.PI/180,Ul=180/Math.PI;ue=class{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=mt(this.x,e.x,n.x),this.y=mt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=mt(this.x,e,n),this.y=mt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mi=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],h=i[s+1],u=i[s+2],c=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],y=r[a+3];if(c!==y||l!==f||h!==d||u!==p){let g=l*f+h*d+u*p+c*y;g<0&&(f=-f,d=-d,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),v=Math.sin(b);m=Math.sin(m*b)/v,o=Math.sin(o*b)/v,l=l*m+f*o,h=h*m+d*o,u=u*m+p*o,c=c*m+y*o}else{l=l*m+f*o,h=h*m+d*o,u=u*m+p*o,c=c*m+y*o;let b=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=b,h*=b,u*=b,c*=b}}e[n]=l,e[n+1]=h,e[n+2]=u,e[n+3]=c}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],u=i[s+3],c=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[n]=o*p+u*c+l*d-h*f,e[n+1]=l*p+u*f+h*c-o*d,e[n+2]=h*p+u*d+o*f-l*c,e[n+3]=u*p-o*c-l*f-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),u=o(s/2),c=o(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*c+h*d*p,this._y=h*d*c-f*u*p,this._z=h*u*p+f*d*c,this._w=h*u*c-f*d*p;break;case"YXZ":this._x=f*u*c+h*d*p,this._y=h*d*c-f*u*p,this._z=h*u*p-f*d*c,this._w=h*u*c+f*d*p;break;case"ZXY":this._x=f*u*c-h*d*p,this._y=h*d*c+f*u*p,this._z=h*u*p+f*d*c,this._w=h*u*c-f*d*p;break;case"ZYX":this._x=f*u*c-h*d*p,this._y=h*d*c+f*u*p,this._z=h*u*p-f*d*c,this._w=h*u*c+f*d*p;break;case"YZX":this._x=f*u*c+h*d*p,this._y=h*d*c+f*u*p,this._z=h*u*p-f*d*c,this._w=h*u*c-f*d*p;break;case"XZY":this._x=f*u*c-h*d*p,this._y=h*d*c-f*u*p,this._z=h*u*p+f*d*c,this._w=h*u*c+f*d*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],h=n[2],u=n[6],c=n[10],f=i+o+c;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(i>o&&i>c){let d=2*Math.sqrt(1+i-o-c);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>c){let d=2*Math.sqrt(1+o-i-c);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+c-i-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,h=n._z,u=n._w;return this._x=i*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-i*h,this._z=r*u+a*h+i*l-s*o,this._w=a*u-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,n=Math.sin(n*h)/u,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Id.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),u=2*(o*n-r*s),c=2*(r*i-a*n);return this.x=n+l*h+a*c-o*u,this.y=i+l*u+o*h-r*c,this.z=s+l*c+r*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=mt(this.x,e.x,n.x),this.y=mt(this.y,e.y,n.y),this.z=mt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=mt(this.x,e,n),this.y=mt(this.y,e,n),this.z=mt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Uh.copy(this).projectOnVector(e),this.sub(Uh)}reflect(e){return this.sub(Uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uh=new z,Id=new Mi,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,n,i,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,h)}set(e,n,i,s,r,a,o,l,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=n,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],u=i[4],c=i[7],f=i[2],d=i[5],p=i[8],y=s[0],g=s[3],m=s[6],b=s[1],v=s[4],_=s[7],w=s[2],M=s[5],x=s[8];return r[0]=a*y+o*b+l*w,r[3]=a*g+o*v+l*M,r[6]=a*m+o*_+l*x,r[1]=h*y+u*b+c*w,r[4]=h*g+u*v+c*M,r[7]=h*m+u*_+c*x,r[2]=f*y+d*b+p*w,r[5]=f*g+d*v+p*M,r[8]=f*m+d*_+p*x,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return n*a*u-n*o*h-i*r*u+i*o*l+s*r*h-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=u*a-o*h,f=o*l-u*r,d=h*r-a*l,p=n*c+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=c*y,e[1]=(s*h-u*i)*y,e[2]=(o*i-s*a)*y,e[3]=f*y,e[4]=(u*n-s*l)*y,e[5]=(s*r-o*n)*y,e[6]=d*y,e[7]=(i*l-h*n)*y,e[8]=(a*n-i*r)*y,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+n,0,0,1),this}scale(e,n){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fh.makeScale(e,n)),this}rotate(e){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fh.makeRotation(-e)),this}translate(e,n){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fh.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fh=new Ke,Ld=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);vt=Ig();Fl=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Tr===void 0&&(Tr=Ia("canvas")),Tr.width=e.width,Tr.height=e.height;let s=Tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Tr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Ia("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor($i(n[i]/255)*255):n[i]=$i(n[i]);return{data:n,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lg=0,Hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=ea(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oh(s[a].image)):r.push(Oh(s[a]))}else r=Oh(s);i.url=r}return n||(e.images[this.uuid]=i),i}};Dg=0,Bh=new z,Rn=class t extends bi{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=xi,s=xi,r=Cn,a=Ys,o=fi,l=Dn,h=t.DEFAULT_ANISOTROPY,u=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=ea(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bh).x}get height(){return this.source.getSize(Bh).y}get depth(){return this.source.getSize(Bh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){qe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){qe(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Iu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gs:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case Wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gs:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case Wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Iu;Rn.DEFAULT_ANISOTROPY=1;Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let n=mt(e.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,h=l[0],u=l[4],c=l[8],f=l[1],d=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(c-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(c+y)<.1&&Math.abs(p+g)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let v=(h+1)/2,_=(d+1)/2,w=(m+1)/2,M=(u+f)/4,x=(c+y)/4,S=(p+g)/4;return v>_&&v>w?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=M/i,r=x/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=x/r,s=S/r),this.set(i,s,r,n),this}let b=Math.sqrt((g-p)*(g-p)+(c-y)*(c-y)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(c-y)/b,this.z=(f-u)/b,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=mt(this.x,e.x,n.x),this.y=mt(this.y,e.y,n.y),this.z=mt(this.z,e.z,n.z),this.w=mt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=mt(this.x,e,n),this.y=mt(this.y,e,n),this.z=mt(this.z,e,n),this.w=mt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends bi{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ut(0,0,e,n),this.scissorTest=!1,this.viewport=new Ut(0,0,e,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:e,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new Hr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Ol{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},La=class extends Rn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Bl=class extends Rn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Rt=class t{static{this.prototype.isMatrix4=!0}constructor(e,n,i,s,r,a,o,l,h,u,c,f,d,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,h,u,c,f,d,p,y,g)}set(e,n,i,s,r,a,o,l,h,u,c,f,d,p,y,g){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=u,m[10]=c,m[14]=f,m[3]=d,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,s=1/Ar.setFromMatrixColumn(e,0).length(),r=1/Ar.setFromMatrixColumn(e,1).length(),a=1/Ar.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*c,p=o*u,y=o*c;n[0]=l*u,n[4]=-l*c,n[8]=h,n[1]=d+p*h,n[5]=f-y*h,n[9]=-o*l,n[2]=y-f*h,n[6]=p+d*h,n[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*c,p=h*u,y=h*c;n[0]=f+y*o,n[4]=p*o-d,n[8]=a*h,n[1]=a*c,n[5]=a*u,n[9]=-o,n[2]=d*o-p,n[6]=y+f*o,n[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*c,p=h*u,y=h*c;n[0]=f-y*o,n[4]=-a*c,n[8]=p+d*o,n[1]=d+p*o,n[5]=a*u,n[9]=y-f*o,n[2]=-a*h,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*c,p=o*u,y=o*c;n[0]=l*u,n[4]=p*h-d,n[8]=f*h+y,n[1]=l*c,n[5]=y*h+f,n[9]=d*h-p,n[2]=-h,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*h,p=o*l,y=o*h;n[0]=l*u,n[4]=y-f*c,n[8]=p*c+d,n[1]=c,n[5]=a*u,n[9]=-o*u,n[2]=-h*u,n[6]=d*c+p,n[10]=f-y*c}else if(e.order==="XZY"){let f=a*l,d=a*h,p=o*l,y=o*h;n[0]=l*u,n[4]=-c,n[8]=h*u,n[1]=f*c+y,n[5]=a*u,n[9]=d*c-p,n[2]=p*c-d,n[6]=o*u,n[10]=y*c+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ng,e,kg)}lookAt(e,n,i){let s=this.elements;return Un.subVectors(e,n),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),is.crossVectors(i,Un),is.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),is.crossVectors(i,Un)),is.normalize(),jo.crossVectors(Un,is),s[0]=is.x,s[4]=jo.x,s[8]=Un.x,s[1]=is.y,s[5]=jo.y,s[9]=Un.y,s[2]=is.z,s[6]=jo.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],u=i[1],c=i[5],f=i[9],d=i[13],p=i[2],y=i[6],g=i[10],m=i[14],b=i[3],v=i[7],_=i[11],w=i[15],M=s[0],x=s[4],S=s[8],A=s[12],T=s[1],E=s[5],I=s[9],P=s[13],D=s[2],N=s[6],U=s[10],F=s[14],$=s[3],H=s[7],Z=s[11],se=s[15];return r[0]=a*M+o*T+l*D+h*$,r[4]=a*x+o*E+l*N+h*H,r[8]=a*S+o*I+l*U+h*Z,r[12]=a*A+o*P+l*F+h*se,r[1]=u*M+c*T+f*D+d*$,r[5]=u*x+c*E+f*N+d*H,r[9]=u*S+c*I+f*U+d*Z,r[13]=u*A+c*P+f*F+d*se,r[2]=p*M+y*T+g*D+m*$,r[6]=p*x+y*E+g*N+m*H,r[10]=p*S+y*I+g*U+m*Z,r[14]=p*A+y*P+g*F+m*se,r[3]=b*M+v*T+_*D+w*$,r[7]=b*x+v*E+_*N+w*H,r[11]=b*S+v*I+_*U+w*Z,r[15]=b*A+v*P+_*F+w*se,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],u=e[2],c=e[6],f=e[10],d=e[14],p=e[3],y=e[7],g=e[11],m=e[15],b=l*d-h*f,v=o*d-h*c,_=o*f-l*c,w=a*d-h*u,M=a*f-l*u,x=a*c-o*u;return n*(y*b-g*v+m*_)-i*(p*b-g*w+m*M)+s*(p*v-y*w+m*x)-r*(p*_-y*M+g*x)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],u=e[10];return n*(a*u-o*h)-i*(r*u-o*l)+s*(r*h-a*l)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=e[9],f=e[10],d=e[11],p=e[12],y=e[13],g=e[14],m=e[15],b=n*o-i*a,v=n*l-s*a,_=n*h-r*a,w=i*l-s*o,M=i*h-r*o,x=s*h-r*l,S=u*y-c*p,A=u*g-f*p,T=u*m-d*p,E=c*g-f*y,I=c*m-d*y,P=f*m-d*g,D=b*P-v*I+_*E+w*T-M*A+x*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return e[0]=(o*P-l*I+h*E)*N,e[1]=(s*I-i*P-r*E)*N,e[2]=(y*x-g*M+m*w)*N,e[3]=(f*M-c*x-d*w)*N,e[4]=(l*T-a*P-h*A)*N,e[5]=(n*P-s*T+r*A)*N,e[6]=(g*_-p*x-m*v)*N,e[7]=(u*x-f*_+d*v)*N,e[8]=(a*I-o*T+h*S)*N,e[9]=(i*T-n*I-r*S)*N,e[10]=(p*M-y*_+m*b)*N,e[11]=(c*_-u*M-d*b)*N,e[12]=(o*A-a*E-l*S)*N,e[13]=(n*E-i*A+s*S)*N,e[14]=(y*v-p*w-g*b)*N,e[15]=(u*w-c*v+f*b)*N,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,u=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+i,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,h=r+r,u=a+a,c=o+o,f=r*h,d=r*u,p=r*c,y=a*u,g=a*c,m=o*c,b=l*h,v=l*u,_=l*c,w=i.x,M=i.y,x=i.z;return s[0]=(1-(y+m))*w,s[1]=(d+_)*w,s[2]=(p-v)*w,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(f+m))*M,s[6]=(g+b)*M,s[7]=0,s[8]=(p+v)*x,s[9]=(g-b)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Ar.set(s[0],s[1],s[2]).length(),o=Ar.set(s[4],s[5],s[6]).length(),l=Ar.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let h=1/a,u=1/o,c=1/l;return ni.elements[0]*=h,ni.elements[1]*=h,ni.elements[2]*=h,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=c,ni.elements[9]*=c,ni.elements[10]*=c,n.setFromRotationMatrix(ni),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,s,r,a,o=qn,l=!1){let h=this.elements,u=2*r/(n-e),c=2*r/(i-s),f=(n+e)/(n-e),d=(i+s)/(i-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===qn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Vr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=c,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=qn,l=!1){let h=this.elements,u=2/(n-e),c=2/(i-s),f=-(n+e)/(n-e),d=-(i+s)/(i-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===qn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Vr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=c,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=p,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Ar=new z,ni=new Rt,Ng=new z(0,0,0),kg=new z(1,1,1),is=new z,jo=new z,Un=new z,Nd=new Rt,kd=new Mi,Yi=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],c=s[2],f=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nd,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return kd.setFromEuler(this),this.setFromQuaternion(kd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ug=0,Ud=new z,Er=new Mi,Vi=new Rt,Qo=new z,va=new z,Fg=new z,Og=new Mi,Fd=new z(1,0,0),Od=new z(0,1,0),Bd=new z(0,0,1),zd={type:"added"},Bg={type:"removed"},Cr={type:"childadded",child:null},zh={type:"childremoved",child:null},Wh=!0,Vh=!0,gn=class t extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new z,n=new Yi,i=new Mi,s=new z(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new Ke}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=Wh,this.matrixWorldAutoUpdate=Vh,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Er.setFromAxisAngle(e,n),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,n){return Er.setFromAxisAngle(e,n),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Fd,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,n){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Fd,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Qo.copy(e):Qo.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(va,Qo,this.up):Vi.lookAt(Qo,va,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(Vi),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zd),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Bg),zh.child=e,this.dispatchEvent(zh),zh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zd),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,e,Fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,Og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let c=l[h];r(e.shapes,c)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),u=a(e.images),c=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vh=e}};gn.DEFAULT_UP=new z(0,1,0);$n=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zg={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let y of e.hand.values()){let g=n.getJointPose(y,i),m=this._getHandJoint(h,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],f=u.position.distanceTo(c.position),d=.02,p=.005;h.inputState.pinching&&f>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new $n;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},$p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Fs={h:0,s:0,l:0};je=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=vt.workingColorSpace){return this.r=e,this.g=n,this.b=i,vt.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=vt.workingColorSpace){if(e=Cg(e,1),n=mt(n,0,1),i=mt(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=Gh(a,r,e+1/3),this.g=Gh(a,r,e),this.b=Gh(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,n=mn){function i(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=mn){let i=$p[e.toLowerCase()];return i!==void 0?this.setHex(i,n):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return vt.workingToColorSpace(Mn.copy(this),e),Math.round(mt(Mn.r*255,0,255))*65536+Math.round(mt(Mn.g*255,0,255))*256+Math.round(mt(Mn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=vt.workingColorSpace){vt.workingToColorSpace(Mn.copy(this),n);let i=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let c=a-o;switch(h=u<=.5?c/(a+o):c/(2-a-o),a){case i:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-i)/c+2;break;case r:l=(i-s)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,n=vt.workingColorSpace){return vt.workingToColorSpace(Mn.copy(this),n),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=mn){vt.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,i=Mn.g,s=Mn.b;return e!==mn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+n,ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ii),e.getHSL(Fs),ii.s===0&&(ii.h=Fs.h),Fs.s===0&&(Fs.h=ii.h);let i=kh(ii.h,Fs.h,n),s=kh(ii.s,Fs.s,n),r=kh(ii.l,Fs.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new je;je.NAMES=$p;Na=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},si=new z,Gi=new z,Hh=new z,Hi=new z,Rr=new z,Pr=new z,Wd=new z,Xh=new z,qh=new z,$h=new z,Yh=new Ut,Zh=new Ut,Jh=new Ut,ka=class t{constructor(e=new z,n=new z,i=new z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),si.subVectors(e,n),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){si.subVectors(s,n),Gi.subVectors(i,n),Hh.subVectors(e,n);let a=si.dot(si),o=si.dot(Gi),l=si.dot(Hh),h=Gi.dot(Gi),u=Gi.dot(Hh),c=a*h-o*o;if(c===0)return r.set(0,0,0),null;let f=1/c,d=(h*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return Yh.setScalar(0),Zh.setScalar(0),Jh.setScalar(0),Yh.fromBufferAttribute(e,n),Zh.fromBufferAttribute(e,i),Jh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yh,r.x),a.addScaledVector(Zh,r.y),a.addScaledVector(Jh,r.z),a}static isFrontFacing(e,n,i,s){return si.subVectors(i,n),Gi.subVectors(e,n),si.cross(Gi).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),si.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;Rr.subVectors(s,i),Pr.subVectors(r,i),Xh.subVectors(e,i);let l=Rr.dot(Xh),h=Pr.dot(Xh);if(l<=0&&h<=0)return n.copy(i);qh.subVectors(e,s);let u=Rr.dot(qh),c=Pr.dot(qh);if(u>=0&&c<=u)return n.copy(s);let f=l*c-u*h;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),n.copy(i).addScaledVector(Rr,a);$h.subVectors(e,r);let d=Rr.dot($h),p=Pr.dot($h);if(p>=0&&d<=p)return n.copy(r);let y=d*h-l*p;if(y<=0&&h>=0&&p<=0)return o=h/(h-p),n.copy(i).addScaledVector(Pr,o);let g=u*p-d*c;if(g<=0&&c-u>=0&&d-p>=0)return Wd.subVectors(r,s),o=(c-u)/(c-u+(d-p)),n.copy(s).addScaledVector(Wd,o);let m=1/(g+y+f);return a=y*m,o=f*m,n.copy(i).addScaledVector(Rr,a).addScaledVector(Pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Si=class{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ri.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ri.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=ri.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),el.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),el.copy(i.boundingBox)),el.applyMatrix4(e.matrixWorld),this.union(el)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),tl.subVectors(this.max,_a),Ir.subVectors(e.a,_a),Lr.subVectors(e.b,_a),Dr.subVectors(e.c,_a),!Kh(Wg,Ir,Lr,Dr,tl)))return!1;ss.subVectors(Lr,Ir),rs.subVectors(Dr,Lr),Os.subVectors(Ir,Dr);let n=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Os.z,Os.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Os.z,0,-Os.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Os.y,Os.x,0];return Kh(n,Ir,Lr,Dr,tl)?(nl.crossVectors(ss,rs),n=[nl.x,nl.y,nl.z],Kh(n,Ir,Lr,Dr,tl)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new z,new z,new z,new z,new z,new z,new z,new z],ri=new z,el=new Si,Ir=new z,Lr=new z,Dr=new z,ss=new z,rs=new z,Os=new z,_a=new z,tl=new z,nl=new z,Bs=new z,Wg=[1,0,0,0,1,0,0,0,1];jt=new z,il=new ue,Vg=0,oi=class extends bi{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vg++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Vp,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?Hu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)il.fromBufferAttribute(this,n),il.applyMatrix3(e),this.setXY(n,il.x,il.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.applyMatrix3(e),this.setXYZ(n,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.applyMatrix4(e),this.setXYZ(n,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.applyNormalMatrix(e),this.setXYZ(n,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)jt.fromBufferAttribute(this,n),jt.transformDirection(e),this.setXYZ(n,jt.x,jt.y,jt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Rg(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):Pg(e,this.array)}},Ua=class extends oi{constructor(e,n,i){super(new Uint16Array(e),n,i)}},Fa=class extends oi{constructor(e,n,i){super(new Uint32Array(e),n,i)}},Qt=class extends oi{constructor(e,n,i){super(new Float32Array(e),n,i)}},Gg=new Si,ba=new z,jh=new z,os=class{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Gg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);let n=ba.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(ba,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(jh)),this.expandByPoint(ba.copy(e.center).sub(jh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hg=0,Xn=new Rt,Qh=new gn,Nr=new z,Fn=new Si,Ma=new Si,gi=new z,sl=new z,rl=new z,li=class t extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tg(e)?Fa:Ua)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,n,i){return Xn.makeTranslation(e,n,i),this.applyMatrix4(Xn),this}scale(e,n,i){return Xn.makeScale(e,n,i),this.applyMatrix4(Xn),this}lookAt(e){return Qh.lookAt(e),Qh.updateMatrix(),this.applyMatrix4(Qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(sl.addVectors(this.boundingBox.min,Fn.min),rl.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(sl),this.boundingBox.expandByPoint(rl)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];Ma.setFromBufferAttribute(o),this.morphTargetsRelative?(sl.addVectors(Fn.min,Ma.min),rl.addVectors(Fn.max,Ma.max),Fn.expandByPoint(sl),Fn.expandByPoint(rl)):(Fn.expandByPoint(Ma.min),Fn.expandByPoint(Ma.max))}Fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)gi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(gi));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)gi.fromBufferAttribute(o,h),l&&(Nr.fromBufferAttribute(e,h),gi.add(Nr)),s=Math.max(s,i.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new oi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new z,l[A]=new z;let u=new z,c=new z,f=new z,d=new ue,p=new ue,y=new ue,g=new z,m=new z;function b(A,T,E){h[A]=h[T]=h[E]=1,u.fromBufferAttribute(i,A),c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,E),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,T),y.fromBufferAttribute(r,E),c.sub(u),f.sub(u),p.sub(d),y.sub(d);let I=1/(p.x*y.y-y.x*p.y);isFinite(I)&&(g.copy(c).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(c,-y.x).multiplyScalar(I),o[A].add(g),o[T].add(g),o[E].add(g),l[A].add(m),l[T].add(m),l[E].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,T=v.length;A<T;++A){let E=v[A],I=E.start,P=E.count;for(let D=I,N=Math.min(e.count,I+P);D<N;D+=3)b(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new z,w=new z,M=new z,x=new z;function S(A){M.fromBufferAttribute(s,A),x.copy(M);let T=o[A];_.copy(T),_.sub(M.multiplyScalar(M.dot(T))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),w.crossVectors(x,T);let I=w.dot(l[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,I)}for(let A=0,T=i.count;A<T;++A)h[A]&&S(A);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new oi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,h=new z,u=new z,c=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,y),a.fromBufferAttribute(n,g),u.subVectors(a,r),c.subVectors(s,r),u.cross(c),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,g),o.add(u),l.add(u),h.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,d=n.count;f<d;f+=3)s.fromBufferAttribute(n,f+0),r.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),u.subVectors(a,r),c.subVectors(s,r),u.cross(c),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)gi.fromBufferAttribute(e,n),gi.normalize(),e.setXYZ(n,gi.x,gi.y,gi.z)}toNonIndexed(){function e(o,l){let h=o.array,u=o.itemSize,c=o.normalized,f=new h.constructor(l.length*u),d=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let m=0;m<u;m++)f[p++]=h[d++]}return new oi(f,u,c)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);n.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,c=h.length;u<c;u++){let f=h[u],d=e(f,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let c=0,f=h.length;c<f;c++){let d=h[c];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(n))}let r=e.morphAttributes;for(let h in r){let u=[],c=r[h];for(let f=0,d=c.length;f<d;f++)u.push(c[f].clone(n));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},eu=new z,Xg=new z,qg=new Ke,ai=class{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=eu.subVectors(i,n).cross(Xg.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let s=e.delta(eu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||qg.getNormalMatrix(e),s=this.coplanarPoint(eu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$g=0,ls=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=ea(),this.name="",this.type="Material",this.blending=jr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bu,this.blendDst=Mu,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=El,this.stencilZFail=El,this.stencilZPass=El,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){qe(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){qe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ai().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qi=new z,tu=new z,al=new z,ol=new z,zl=class{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=qi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,n),qi.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){tu.copy(e).add(n).multiplyScalar(.5),al.copy(n).sub(e).normalize(),ol.copy(this.origin).sub(tu);let r=e.distanceTo(n)*.5,a=-this.direction.dot(al),o=ol.dot(this.direction),l=-ol.dot(al),h=ol.lengthSq(),u=Math.abs(1-a*a),c,f,d,p;if(u>0)if(c=a*l-o,f=a*o-l,p=r*u,c>=0)if(f>=-p)if(f<=p){let y=1/u;c*=y,f*=y,d=c*(c+a*f+2*o)+f*(a*c+f+2*l)+h}else f=r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;else f=-r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;else f<=-p?(c=Math.max(0,-(-a*r+o)),f=c>0?-r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+h):f<=p?(c=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(c=Math.max(0,-(a*r+o)),f=c>0?r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+h);else f=a>0?-r:r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(tu).addScaledVector(al,f),d}intersectSphere(e,n){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);let i=qi.dot(this.direction),s=qi.dot(qi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,f=this.origin;return h>=0?(i=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(i=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),c>=0?(o=(e.min.z-f.z)*c,l=(e.max.z-f.z)*c):(o=(e.max.z-f.z)*c,l=(e.min.z-f.z)*c),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,n,i,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,c=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=n.x-a.x,y=n.y-a.y,g=n.z-a.z,m=i.x-a.x,b=i.y-a.y,v=i.z-a.z,_=Math.abs(l),w=Math.abs(h),M=Math.abs(u),x,S,A,T,E,I,P,D,N,U,F,$;if(_>=w&&_>=M?(A=l,I=c,N=p,$=m,l>=0?(x=h,S=u,T=f,E=d,P=y,D=g,U=b,F=v):(x=u,S=h,T=d,E=f,P=g,D=y,U=v,F=b)):w>=M?(A=h,I=f,N=y,$=b,h>=0?(x=u,S=l,T=d,E=c,P=g,D=p,U=v,F=m):(x=l,S=u,T=c,E=d,P=p,D=g,U=m,F=v)):(A=u,I=d,N=g,$=v,u>=0?(x=l,S=h,T=c,E=f,P=p,D=y,U=m,F=b):(x=h,S=l,T=f,E=c,P=y,D=p,U=b,F=m)),A===0)return null;let H=x/A,Z=S/A,se=1/A,_e=T-H*I,Fe=E-Z*I,G=P-H*N,ae=D-Z*N,me=U-H*$,Ne=F-Z*$,ce=me*ae-Ne*G,Ce=_e*Ne-Fe*me,ot=G*Fe-ae*_e;if(s){if(ce<0||Ce<0||ot<0)return null}else if((ce<0||Ce<0||ot<0)&&(ce>0||Ce>0||ot>0))return null;let ze=ce+Ce+ot;if(ze===0)return null;let it=se*(ce*I+Ce*N+ot*$);return(ze>0?it<0:it>0)?null:this.at(it/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zi=class extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vd=new Rt,zs=new zl,ll=new os,Gd=new z,cl=new z,hl=new z,ul=new z,Hd=new z,Xd=new z,qd=new z,fl=new ue,dl=new ue,pl=new ue,nu=new Ut,ml=new Ut,$d=new z,gl=new z,Jt=class extends gn{constructor(e=new li,n=new Zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,n);let l=this.morphTargetInfluences;if(a&&l){ml.setScalar(0);for(let h=0,u=a.length;h<u;h++){let c=l[h];c!==0&&(nu.fromBufferAttribute(a[h],n),o?ml.addScaledVector(nu,c):ml.addScaledVector(nu.sub(i),c))}i.add(ml)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ll.copy(i.boundingSphere),ll.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(ll.containsPoint(zs.origin)===!1&&(zs.intersectSphere(ll,Gd)===null||zs.origin.distanceToSquared(Gd)>(e.far-e.near)**2))&&(Vd.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Vd),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,zs)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,c=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],b=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=b,w=v;_<w;_+=3){let M=o.getX(_),x=o.getX(_+1),S=o.getX(_+2);s=yl(this,m,e,i,h,u,c,M,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let b=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);s=yl(this,a,e,i,h,u,c,b,v,_),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=a[g.materialIndex],b=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=b,w=v;_<w;_+=3){let M=_,x=_+1,S=_+2;s=yl(this,m,e,i,h,u,c,M,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let b=g,v=g+1,_=g+2;s=yl(this,a,e,i,h,u,c,b,v,_),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};Oa=class extends Rn{constructor(e=null,n=1,i=1,s,r,a,o,l,h=Ht,u=Ht,c,f){super(null,a,o,l,h,u,s,r,c,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ba=class extends oi{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new Rt,Yd=new Rt,xl=[],Zd=new Si,Zg=new Rt,Sa=new Jt,wa=new os,qr=class extends Jt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Ba(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Zg)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,kr),Zd.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(Zd)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,kr),wa.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(wa)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,n){let i=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(i),e.ray.intersectsSphere(wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),Yd.multiplyMatrices(i,kr),Sa.matrixWorld=Yd,Sa.raycast(e,xl);for(let a=0,o=xl.length;a<o;a++){let l=xl[a];l.instanceId=r,l.object=this,n.push(l)}xl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new Ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oa(new Float32Array(s*this.count),s,this.count,pc,Wn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ws=new os,Jg=new ue(.5,.5),vl=new z,cs=class{constructor(e=new ai,n=new ai,i=new ai,s=new ai,r=new ai,a=new ai){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=qn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],c=r[5],f=r[6],d=r[7],p=r[8],y=r[9],g=r[10],m=r[11],b=r[12],v=r[13],_=r[14],w=r[15];if(s[0].setComponents(h-a,d-u,m-p,w-b).normalize(),s[1].setComponents(h+a,d+u,m+p,w+b).normalize(),s[2].setComponents(h+o,d+c,m+y,w+v).normalize(),s[3].setComponents(h-o,d-c,m-y,w-v).normalize(),i)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(h-l,d-f,m-g,w-_).normalize();else if(s[4].setComponents(h-l,d-f,m-g,w-_).normalize(),n===qn)s[5].setComponents(h+l,d+f,m+g,w+_).normalize();else if(n===Vr)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let n=Jg.distanceTo(e.center);return Ws.radius=.7071067811865476+n,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(vl.x=s.normal.x>0?e.max.x:e.min.x,vl.y=s.normal.y>0?e.max.y:e.min.y,vl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jd=new Rt,Wl=class t{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];Jd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new cs),i[s].setFromProjectionMatrix(Jd,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new cs),n[s].copy(i[s]);return this._count=e._count,this}clone(){return new t().copy(this)}},za=class extends Rn{constructor(e=[],n=ji,i,s,r,a,o,l,h,u){super(e,n,i,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hs=class extends Rn{constructor(e,n,i,s,r,a,o,l,h){super(e,n,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ji=class extends Rn{constructor(e,n,i=hi,s,r,a,o=Ht,l=Ht,h,u=_i,c=1){if(u!==_i&&u!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:n,depth:c};super(f,s,r,a,o,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},Wa=class extends Ji{constructor(e,n=hi,i=ji,s,r,a=Ht,o=Ht,l,h=_i){let u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,n,i,s,r,a,o,l,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Va=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yn=class t extends li{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],c=[],f=0,d=0;p("z","y","x",-1,-1,i,n,e,a,r,0),p("z","y","x",1,-1,i,n,-e,a,r,1),p("x","z","y",1,1,e,i,n,s,a,2),p("x","z","y",1,-1,e,i,-n,s,a,3),p("x","y","z",1,-1,e,n,i,s,r,4),p("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(c,2));function p(y,g,m,b,v,_,w,M,x,S,A){let T=_/x,E=w/S,I=_/2,P=w/2,D=M/2,N=x+1,U=S+1,F=0,$=0,H=new z;for(let Z=0;Z<U;Z++){let se=Z*E-P;for(let _e=0;_e<N;_e++){let Fe=_e*T-I;H[y]=Fe*b,H[g]=se*v,H[m]=D,h.push(H.x,H.y,H.z),H[y]=0,H[g]=0,H[m]=M>0?1:-1,u.push(H.x,H.y,H.z),c.push(_e/x),c.push(1-Z/S),F+=1}}for(let Z=0;Z<S;Z++)for(let se=0;se<x;se++){let _e=f+se+N*Z,Fe=f+se+N*(Z+1),G=f+(se+1)+N*(Z+1),ae=f+(se+1)+N*Z;l.push(_e,Fe,ae),l.push(Fe,G,ae),$+=6}o.addGroup(d,$,A),d+=$,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ga=class t extends li{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],c=[],f=[],d=[],p=0,y=[],g=i/2,m=0;b(),a===!1&&(e>0&&v(!0),n>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function b(){let _=new z,w=new z,M=0,x=(n-e)/i;for(let S=0;S<=r;S++){let A=[],T=S/r,E=T*(n-e)+e;for(let I=0;I<=s;I++){let P=I/s,D=P*l+o,N=Math.sin(D),U=Math.cos(D);w.x=E*N,w.y=-T*i+g,w.z=E*U,c.push(w.x,w.y,w.z),_.set(N,x,U).normalize(),f.push(_.x,_.y,_.z),d.push(P,1-T),A.push(p++)}y.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){let T=y[A][S],E=y[A+1][S],I=y[A+1][S+1],P=y[A][S+1];(e>0||A!==0)&&(u.push(T,E,P),M+=3),(n>0||A!==r-1)&&(u.push(E,I,P),M+=3)}h.addGroup(m,M,0),m+=M}function v(_){let w=p,M=new ue,x=new z,S=0,A=_===!0?e:n,T=_===!0?1:-1;for(let I=1;I<=s;I++)c.push(0,g*T,0),f.push(0,T,0),d.push(.5,.5),p++;let E=p;for(let I=0;I<=s;I++){let D=I/s*l+o,N=Math.cos(D),U=Math.sin(D);x.x=A*U,x.y=g*T,x.z=A*N,c.push(x.x,x.y,x.z),f.push(0,T,0),M.x=N*.5+.5,M.y=U*.5*T+.5,d.push(M.x,M.y),p++}for(let I=0;I<s;I++){let P=w+I,D=E+I;_===!0?u.push(D,D+1,P):u.push(D+1,D,P),S+=3}h.addGroup(m,S,_===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vl=class t extends li{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};let r=[],a=[];o(s),h(i),u(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let v=new z,_=new z,w=new z;for(let M=0;M<n.length;M+=3)d(n[M+0],v),d(n[M+1],_),d(n[M+2],w),l(v,_,w,b)}function l(b,v,_,w){let M=w+1,x=[];for(let S=0;S<=M;S++){x[S]=[];let A=b.clone().lerp(_,S/M),T=v.clone().lerp(_,S/M),E=M-S;for(let I=0;I<=E;I++)I===0&&S===M?x[S][I]=A:x[S][I]=A.clone().lerp(T,I/E)}for(let S=0;S<M;S++)for(let A=0;A<2*(M-S)-1;A++){let T=Math.floor(A/2);A%2===0?(f(x[S][T+1]),f(x[S+1][T]),f(x[S][T])):(f(x[S][T+1]),f(x[S+1][T+1]),f(x[S+1][T]))}}function h(b){let v=new z;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(b),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let b=new z;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let _=g(b)/2/Math.PI+.5,w=m(b)/Math.PI+.5;a.push(_,1-w)}p(),c()}function c(){for(let b=0;b<a.length;b+=6){let v=a[b+0],_=a[b+2],w=a[b+4],M=Math.max(v,_,w),x=Math.min(v,_,w);M>.9&&x<.1&&(v<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),w<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,v){let _=b*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function p(){let b=new z,v=new z,_=new z,w=new z,M=new ue,x=new ue,S=new ue;for(let A=0,T=0;A<r.length;A+=9,T+=6){b.set(r[A+0],r[A+1],r[A+2]),v.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),M.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),w.copy(b).add(v).add(_).divideScalar(3);let E=g(w);y(M,T+0,b,E),y(x,T+2,v,E),y(S,T+4,_,E)}}function y(b,v,_,w){w<0&&b.x===1&&(a[v]=b.x-1),_.x===0&&_.z===0&&(a[v]=w/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.detail)}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new ue:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new z,s=[],r=[],a=[],o=new z,l=new Rt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),c=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),c<=h&&(h=c,i.set(0,1,0)),f<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(mt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(n===!0){let d=Math.acos(mt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends Bn{constructor(e=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new ue){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),c=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*u-d*c+this.aX,h=f*c+d*u+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gl=class extends $r{constructor(e,n,i,s,r,a){super(e,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Kd=new z,jd=new z,iu=new Xu,su=new Xu,ru=new Xu,Hl=class extends Bn{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new z){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(jd.subVectors(s[0],s[1]).add(s[0]),h=jd);let c=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Kd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Kd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(c),d),y=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),iu.initNonuniformCatmullRom(h.x,c.x,f.x,u.x,p,y,g),su.initNonuniformCatmullRom(h.y,c.y,f.y,u.y,p,y,g),ru.initNonuniformCatmullRom(h.z,c.z,f.z,u.z,p,y,g)}else this.curveType==="catmullrom"&&(iu.initCatmullRom(h.x,c.x,f.x,u.x,this.tension),su.initCatmullRom(h.y,c.y,f.y,u.y,this.tension),ru.initCatmullRom(h.z,c.z,f.z,u.z,this.tension));return i.set(iu.calc(l),su.calc(l),ru.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ha=class extends Bn{constructor(e=new ue,n=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new ue){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ea(e,s.x,r.x,a.x,o.x),Ea(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xl=class extends Bn{constructor(e=new z,n=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new z){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ea(e,s.x,r.x,a.x,o.x),Ea(e,s.y,r.y,a.y,o.y),Ea(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends Bn{constructor(e=new ue,n=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new ue){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new ue){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ql=class extends Bn{constructor(e=new z,n=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new z){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new z){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Bn{constructor(e=new ue,n=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new ue){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Aa(e,s.x,r.x,a.x),Aa(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends Bn{constructor(e=new z,n=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new z){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Aa(e,s.x,r.x,a.x),Aa(e,s.y,r.y,a.y),Aa(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new ue){let i=n,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],c=s[a>s.length-3?s.length-1:a+2];return i.set(Qd(o,l.x,h.x,u.x,c.x),Qd(o,l.y,h.y,u.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new ue().fromArray(s))}return this}},uu=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:Hl,CubicBezierCurve:Ha,CubicBezierCurve3:Xl,EllipseCurve:$r,LineCurve:Xa,LineCurve3:ql,QuadraticBezierCurve:qa,QuadraticBezierCurve3:$l,SplineCurve:$a}),Yl=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uu[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,n)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let u=l[h];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(new uu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ya=class extends Yl{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new Xa(this.currentPoint.clone(),new ue(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,s){let r=new qa(this.currentPoint.clone(),new ue(e,n),new ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,n,i,s,r,a){let o=new Ha(this.currentPoint.clone(),new ue(e,n),new ue(i,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new $a(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,s,r,a),this}absarc(e,n,i,s,r,a){return this.absellipse(e,n,i,i,s,r,a),this}ellipse(e,n,i,s,r,a,o,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,n+u,i,s,r,a,o,l),this}absellipse(e,n,i,s,r,a,o,l){let h=new $r(e,n,i,s,r,a,o,l);if(this.curves.length>0){let c=h.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yr=class extends Ya{constructor(e){super(e),this.uuid=ea(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(new Ya().fromJSON(s))}return this}};pu=class{static triangulate(e,n,i=2){return sy(e,n,i)}},Vs=class t{static area(e){let n=e.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],s=[],r=[];tp(e),np(i,e);let a=e.length;n.forEach(tp);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,np(i,n[l]);let o=pu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};ja=class t extends li{constructor(e=new Yr([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];a(h)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){let l=[],h=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,c=n.depth!==void 0?n.depth:1,f=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:d-.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,b=n.UVGenerator!==void 0?n.UVGenerator:by,v,_=!1,w,M,x,S;if(m){v=m.getSpacedPoints(u),_=!0,f=!1;let ee=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(u,ee),M=new z,x=new z,S=new z}f||(g=0,d=0,p=0,y=0);let A=o.extractPoints(h),T=A.shape,E=A.holes;!Vs.isClockWise(T)&&(T=T.reverse());for(let ee=0,he=E.length;ee<he;ee++){let re=E[ee];Vs.isClockWise(re)&&(E[ee]=re.reverse())}function P(ee){let re=10000000000000001e-36,be=ee[0];for(let de=1;de<=ee.length;de++){let Ye=de%ee.length,Le=ee[Ye],st=Le.x-be.x,ut=Le.y-be.y,_t=st*st+ut*ut,O=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(be.x),Math.abs(be.y)),qt=re*O*O;if(_t<=qt){ee.splice(Ye,1),de--;continue}be=Le}}P(T),E.forEach(P);let D=E.length,N=T;for(let ee=0;ee<D;ee++){let he=E[ee];T=T.concat(he)}function U(ee,he,re){return he||He("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(he,re)}let F=T.length;function $(ee,he,re){let be,de,Ye,Le=ee.x-he.x,st=ee.y-he.y,ut=re.x-ee.x,_t=re.y-ee.y,O=Le*Le+st*st,qt=Le*_t-st*ut;if(Math.abs(qt)>Number.EPSILON){let lt=Math.sqrt(O),wt=Math.sqrt(ut*ut+_t*_t),oe=he.x-st/lt,$t=he.y+Le/lt,Ge=re.x-_t/wt,Je=re.y+ut/wt,L=((Ge-oe)*_t-(Je-$t)*ut)/(Le*_t-st*ut);be=oe+Le*L-ee.x,de=$t+st*L-ee.y;let C=be*be+de*de;if(C<=2)return new ue(be,de);Ye=Math.sqrt(C/2)}else{let lt=!1;Le>Number.EPSILON?ut>Number.EPSILON&&(lt=!0):Le<-Number.EPSILON?ut<-Number.EPSILON&&(lt=!0):Math.sign(st)===Math.sign(_t)&&(lt=!0),lt?(be=-st,de=Le,Ye=Math.sqrt(O)):(be=Le,de=st,Ye=Math.sqrt(O/2))}return new ue(be/Ye,de/Ye)}let H=[];for(let ee=0,he=N.length,re=he-1,be=ee+1;ee<he;ee++,re++,be++)re===he&&(re=0),be===he&&(be=0),H[ee]=$(N[ee],N[re],N[be]);let Z=[],se,_e=H.concat();for(let ee=0,he=D;ee<he;ee++){let re=E[ee];se=[];for(let be=0,de=re.length,Ye=de-1,Le=be+1;be<de;be++,Ye++,Le++)Ye===de&&(Ye=0),Le===de&&(Le=0),se[be]=$(re[be],re[Ye],re[Le]);Z.push(se),_e=_e.concat(se)}let Fe;if(g===0)Fe=Vs.triangulateShape(N,E);else{let ee=[],he=[];for(let re=0;re<g;re++){let be=re/g,de=d*Math.cos(be*Math.PI/2),Ye=p*Math.sin(be*Math.PI/2)+y;for(let Le=0,st=N.length;Le<st;Le++){let ut=U(N[Le],H[Le],Ye);Ce(ut.x,ut.y,-de),be===0&&ee.push(ut)}for(let Le=0,st=D;Le<st;Le++){let ut=E[Le];se=Z[Le];let _t=[];for(let O=0,qt=ut.length;O<qt;O++){let lt=U(ut[O],se[O],Ye);Ce(lt.x,lt.y,-de),be===0&&_t.push(lt)}be===0&&he.push(_t)}}Fe=Vs.triangulateShape(ee,he)}let G=Fe.length,ae=p+y;for(let ee=0;ee<F;ee++){let he=f?U(T[ee],_e[ee],ae):T[ee];_?(x.copy(w.normals[0]).multiplyScalar(he.x),M.copy(w.binormals[0]).multiplyScalar(he.y),S.copy(v[0]).add(x).add(M),Ce(S.x,S.y,S.z)):Ce(he.x,he.y,0)}for(let ee=1;ee<=u;ee++)for(let he=0;he<F;he++){let re=f?U(T[he],_e[he],ae):T[he];_?(x.copy(w.normals[ee]).multiplyScalar(re.x),M.copy(w.binormals[ee]).multiplyScalar(re.y),S.copy(v[ee]).add(x).add(M),Ce(S.x,S.y,S.z)):Ce(re.x,re.y,c/u*ee)}for(let ee=g-1;ee>=0;ee--){let he=ee/g,re=d*Math.cos(he*Math.PI/2),be=p*Math.sin(he*Math.PI/2)+y;for(let de=0,Ye=N.length;de<Ye;de++){let Le=U(N[de],H[de],be);Ce(Le.x,Le.y,c+re)}for(let de=0,Ye=E.length;de<Ye;de++){let Le=E[de];se=Z[de];for(let st=0,ut=Le.length;st<ut;st++){let _t=U(Le[st],se[st],be);_?Ce(_t.x,_t.y+v[u-1].y,v[u-1].x+re):Ce(_t.x,_t.y,c+re)}}}me(),Ne();function me(){let ee=s.length/3;if(f){let he=0,re=F*he;for(let be=0;be<G;be++){let de=Fe[be];ot(de[2]+re,de[1]+re,de[0]+re)}he=u+g*2,re=F*he;for(let be=0;be<G;be++){let de=Fe[be];ot(de[0]+re,de[1]+re,de[2]+re)}}else{for(let he=0;he<G;he++){let re=Fe[he];ot(re[2],re[1],re[0])}for(let he=0;he<G;he++){let re=Fe[he];ot(re[0]+F*u,re[1]+F*u,re[2]+F*u)}}i.addGroup(ee,s.length/3-ee,0)}function Ne(){let ee=s.length/3,he=0;ce(N,he),he+=N.length;for(let re=0,be=E.length;re<be;re++){let de=E[re];ce(de,he),he+=de.length}i.addGroup(ee,s.length/3-ee,1)}function ce(ee,he){let re=ee.length;for(;--re>=0;){let be=re,de=re-1;de<0&&(de=ee.length-1);for(let Ye=0,Le=u+g*2;Ye<Le;Ye++){let st=F*Ye,ut=F*(Ye+1),_t=he+be+st,O=he+de+st,qt=he+de+ut,lt=he+be+ut;ze(_t,O,qt,lt)}}}function Ce(ee,he,re){l.push(ee),l.push(he),l.push(re)}function ot(ee,he,re){it(ee),it(he),it(re);let be=s.length/3,de=b.generateTopUV(i,s,be-3,be-2,be-1);yt(de[0]),yt(de[1]),yt(de[2])}function ze(ee,he,re,be){it(ee),it(he),it(be),it(he),it(re),it(be);let de=s.length/3,Ye=b.generateSideWallUV(i,s,de-6,de-3,de-2,de-1);yt(Ye[0]),yt(Ye[1]),yt(Ye[3]),yt(Ye[1]),yt(Ye[2]),yt(Ye[3])}function it(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function yt(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return My(n,i,e)}static fromJSON(e,n){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=n[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new uu[s.type]().fromJSON(s)),new t(i,e.options)}},by={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],h=e[s*3],u=e[s*3+1];return[new ue(r,a),new ue(o,l),new ue(h,u)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],h=e[i*3],u=e[i*3+1],c=e[i*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new ue(a,1-l),new ue(h,1-c),new ue(f,1-p),new ue(y,1-m)]:[new ue(o,1-l),new ue(u,1-c),new ue(d,1-p),new ue(g,1-m)]}};Qa=class t extends Vl{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Ki=class t extends li{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),h=o+1,u=l+1,c=e/o,f=n/l,d=[],p=[],y=[],g=[];for(let m=0;m<u;m++){let b=m*f-a;for(let v=0;v<h;v++){let _=v*c-r;p.push(_,-b,0),y.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let v=b+h*m,_=b+h*(m+1),w=b+1+h*(m+1),M=b+1+h*m;d.push(v,_,M),d.push(_,w,M)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};jp={clone:Js,merge:Sn},wy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ty=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wy,this.fragmentShader=Ty,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=Sy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new je().setHex(s.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zl=class extends Zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ci=class extends ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jl=class extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};us=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break e}a=n.length;break t}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jl=class extends us{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lu,endingEnd:lu}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cu:r=e,o=2*n-i;break;case hu:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case cu:a=e,l=2*i-n;break;case hu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let h=(i-n)*.5,u=this.valueSize;this._weightPrev=h/(n-o),this._weightNext=h/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this._offsetPrev,c=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-n)/(s-n),y=p*p,g=y*p,m=-f*g+2*f*y-f*p,b=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,v=(-1-d)*g+(1.5+d)*y+.5*p,_=d*g-d*y;for(let w=0;w!==o;++w)r[w]=m*a[u+w]+b*a[h+w]+v*a[l+w]+_*a[c+w];return r}},Ql=class extends us{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=(i-n)/(s-n),c=1-u;for(let f=0;f!==o;++f)r[f]=a[h+f]*c+a[l+f]*u;return r}},ec=class extends us{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tc=class extends us{interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this.inTangents,c=this.outTangents;if(!u||!c){let p=(i-n)/(s-n),y=1-p;for(let g=0;g!==o;++g)r[g]=a[h+g]*y+a[l+g]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let y=a[h+p],g=a[l+p],m=d*f+p*2,b=c[m],v=c[m+1],_=e*f+p*2,w=u[_],M=u[_+1],x=Ey(i,n,b,w,s);r[p]=Qp(x,y,v,M,g)}return r}};zn=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ur(n,this.TimeBufferType),this.values=Ur(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Ur(e.times,Array),values:Ur(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ml(e.settings)&&(i.settings={inTangents:Ur(e.settings.inTangents,Array),outTangents:Ur(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new tc(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case Ca:n=this.InterpolantFactoryMethodDiscrete;break;case kl:n=this.InterpolantFactoryMethodLinear;break;case Al:n=this.InterpolantFactoryMethodSmooth;break;case ou:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return kl;case this.InterpolantFactoryMethodSmooth:return Al;case this.InterpolantFactoryMethodBezier:return ou}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e;Ml(this.settings)&&(sp(this.settings.inTangents,e),sp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e;Ml(this.settings)&&(rp(this.settings.inTangents,e),rp(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){He("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Eg(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){He("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Al,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],u=e[o+1];if(h!==u&&(o!==1||h!==e[0]))if(s)l=!0;else{let c=o*i,f=c-i,d=c+i;for(let p=0;p!==i;++p){let y=n[c+p];if(y!==n[f+p]||y!==n[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*i,f=a*i;for(let d=0;d!==i;++d)n[f+d]=n[c+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)n[l+h]=n[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,Ml(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=kl;fs=class extends zn{constructor(e,n,i){super(e,n,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Ca;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;nc=class extends zn{constructor(e,n,i,s){super(e,n,i,s)}};nc.prototype.ValueTypeName="color";ic=class extends zn{constructor(e,n,i,s){super(e,n,i,s)}};ic.prototype.ValueTypeName="number";sc=class extends us{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),h=e*o;for(let u=h+o;h!==u;h+=4)Mi.slerpFlat(r,0,a,h-o,a,h,l);return r}},eo=class extends zn{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;ds=class extends zn{constructor(e,n,i){super(e,n,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Ca;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;rc=class extends zn{constructor(e,n,i,s){super(e,n,i,s)}};rc.prototype.ValueTypeName="vector";ac=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,c){return h.push(u,c),this},this.removeHandler=function(u){let c=h.indexOf(u);return c!==-1&&h.splice(c,2),this},this.getHandler=function(u){for(let c=0,f=h.length;c<f;c+=2){let d=h[c],p=h[c+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},em=new ac,oc=class{constructor(e){this.manager=e!==void 0?e:em,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};oc.DEFAULT_MATERIAL_NAME="__DEFAULT";to=class extends gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},no=class extends to{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){let n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}},au=new Rt,ap=new z,op=new z,lc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera;ap.setFromMatrixPosition(e.matrixWorld),n.position.copy(ap),op.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(op),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,s){au.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(au,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===Vr||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),n.multiply(au)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sl=new z,wl=new Mi,yi=new z,io=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sl,wl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,wl,yi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){let s=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(Sl,wl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,wl,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new z,lp=new ue,cp=new ue,En=class extends io{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Ul*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ul*2*Math.atan(Math.tan(Nh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,n){return this.getViewBounds(e,lp,cp),n.subVectors(cp,lp)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Nh*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},so=class extends io{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},mu=class extends lc{constructor(){super(new so(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ro=class extends to{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new mu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},Fr=-90,Or=1,Jr=class extends gn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Fr,Or,e,n);s.layers=this.layers,this.add(s);let r=new En(Fr,Or,e,n);r.layers=this.layers,this.add(r);let a=new En(Fr,Or,e,n);a.layers=this.layers,this.add(a);let o=new En(Fr,Or,e,n);o.layers=this.layers,this.add(o);let l=new En(Fr,Or,e,n);l.layers=this.layers,this.add(l);let h=new En(Fr,Or,e,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let h of n)this.remove(h);if(e===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of n)this.add(h),h.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,c=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(c,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},cc=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},$u="\\[\\]\\.:\\/",Cy=new RegExp("["+$u+"]","g"),Yu="[^"+$u+"]",Ry="[^"+$u.replace("\\.","")+"]",Py=/((?:WC+[\/:])*)/.source.replace("WC",Yu),Iy=/(WCOD+)?/.source.replace("WCOD",Ry),Ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),Dy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),Ny=new RegExp("^"+Py+Iy+Ly+Dy+"$"),ky=["material","materials","bones","map"],Tl=["__proto__","constructor","prototype"],gu=class{constructor(e,n,i){let s=i||Bt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Bt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cy,"")}static parseTrackName(e){let n=Ny.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ky.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Tl.includes(i)||Tl.includes(n.objectIndex)||Tl.includes(s)||Tl.includes(r)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=n.objectIndex;switch(i){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=n.nodeName;He("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=gu;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];I1=new Float32Array(1),yu=class{static{this.prototype.isMatrix2=!0}constructor(e,n,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,s){let r=this.elements;return r[0]=e,r[2]=n,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Mm(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Oy(t){let e=new WeakMap;function n(l,h){let u=l.array,c=l.usage,f=u.byteLength,d=t.createBuffer();t.bindBuffer(h,d),t.bufferData(h,u,c),l.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,h,u){let c=h.array,f=h.updateRanges;if(t.bindBuffer(u,l),f.length===0)t.bufferSubData(u,0,c);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let y=f[d],g=f[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,y=f.length;p<y;p++){let g=f[p];t.bufferSubData(u,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(t.deleteBuffer(h.buffer),e.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let c=e.get(l);(!c||c.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,n(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,h),u.version=l.version}}return{get:r,remove:a,update:o}}function Qc(t,e,n){return new xo(t,{minFilter:Ys,generateMipmaps:e,type:ui,colorSpace:Ra,depthBuffer:n})}function na(t,e,n){return new Zn({name:t,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:n,side:Pn,blending:qs,depthTest:!1,depthWrite:!1})}function tm(t){return na(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nm(t){return na(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function __(){return na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function M_(t,e,n,i,s,r){let a=new je(0),o=s===!0?0:1,l,h,u=null,c=0,f=null,d=new WeakMap,p=null;function y(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let x=M.mapping;(x===ji||x===ms||x===oo||x===lo)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(w):M=e.get(M)}return M}function g(w){let M=w.background,x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let A=M.image;if(!(A&&(M.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Qu(t)),x.renderTarget=p.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(w){let M=!1,x=y(w);x===null?v(a,o):x&&x.isColor&&(v(x,1),M=!0);let S=t.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function b(w,M){let x=y(M);x&&x.isCubeTexture?(h===void 0&&(h=new Jt(new Yn(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Js(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(b_.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Sm),h.material.toneMapped=vt.getTransfer(x.colorSpace)!==Ct,(u!==x||c!==x.version||f!==t.toneMapping)&&(h.material.needsUpdate=!0,u=x,c=x.version,f=t.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Jt(new Ki(2,2),new Zn({name:"BackgroundMaterial",uniforms:Js(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=vt.getTransfer(x.colorSpace)!==Ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||c!==x.version||f!==t.toneMapping)&&(l.material.needsUpdate=!0,u=x,c=x.version,f=t.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function v(w,M){w.getRGB(Jc,qu(t)),n.buffers.color.setClear(Jc.r,Jc.g,Jc.b,M,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,v(a,o)},render:m,addToRenderList:b,dispose:_}}function S_(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(E,I,P,D,N){let U=!1,F=c(E,D,P,I);r!==F&&(r=F,h(r.object)),U=d(E,D,P,N),U&&p(E,D,P,N),N!==null&&e.update(N,t.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,_(E,I,P,D),N!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return t.createVertexArray()}function h(E){return t.bindVertexArray(E)}function u(E){return t.deleteVertexArray(E)}function c(E,I,P,D){let N=D.wireframe===!0,U=i[I.id];U===void 0&&(U={},i[I.id]=U);let F=E.isInstancedMesh===!0?E.id:0,$=U[F];$===void 0&&($={},U[F]=$);let H=$[P.id];H===void 0&&(H={},$[P.id]=H);let Z=H[N];return Z===void 0&&(Z=f(l()),H[N]=Z),Z}function f(E){let I=[],P=[],D=[];for(let N=0;N<n;N++)I[N]=0,P[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:D,object:E,attributes:{},index:null}}function d(E,I,P,D){let N=r.attributes,U=I.attributes,F=0,$=P.getAttributes();for(let H in $)if($[H].location>=0){let se=N[H],_e=U[H];if(_e===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(_e=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(_e=E.instanceColor)),se===void 0||se.attribute!==_e||_e&&se.data!==_e.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function p(E,I,P,D){let N={},U=I.attributes,F=0,$=P.getAttributes();for(let H in $)if($[H].location>=0){let se=U[H];se===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(se=E.instanceColor));let _e={};_e.attribute=se,se&&se.data&&(_e.data=se.data),N[H]=_e,F++}r.attributes=N,r.attributesNum=F,r.index=D}function y(){let E=r.newAttributes;for(let I=0,P=E.length;I<P;I++)E[I]=0}function g(E){m(E,0)}function m(E,I){let P=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;P[E]=1,D[E]===0&&(t.enableVertexAttribArray(E),D[E]=1),N[E]!==I&&(t.vertexAttribDivisor(E,I),N[E]=I)}function b(){let E=r.newAttributes,I=r.enabledAttributes;for(let P=0,D=I.length;P<D;P++)I[P]!==E[P]&&(t.disableVertexAttribArray(P),I[P]=0)}function v(E,I,P,D,N,U,F){F===!0?t.vertexAttribIPointer(E,I,P,N,U):t.vertexAttribPointer(E,I,P,D,N,U)}function _(E,I,P,D){y();let N=D.attributes,U=P.getAttributes(),F=I.defaultAttributeValues;for(let $ in U){let H=U[$];if(H.location>=0){let Z=N[$];if(Z===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(Z=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(Z=E.instanceColor)),Z!==void 0){let se=Z.normalized,_e=Z.itemSize,Fe=e.get(Z);if(Fe===void 0)continue;let G=Fe.buffer,ae=Fe.type,me=Fe.bytesPerElement,Ne=ae===t.INT||ae===t.UNSIGNED_INT||Z.gpuType===uc;if(Z.isInterleavedBufferAttribute){let ce=Z.data,Ce=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,ot=Z.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let ze=0;ze<H.locationSize;ze++)m(H.location+ze,ce.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ze=0;ze<H.locationSize;ze++)g(H.location+ze);t.bindBuffer(t.ARRAY_BUFFER,G);for(let ze=0;ze<H.locationSize;ze++)v(H.location+ze,_e/H.locationSize,ae,se,Ce*me,(ot+_e/H.locationSize*ze)*me,Ne)}else{if(Z.isInstancedBufferAttribute){for(let ce=0;ce<H.locationSize;ce++)m(H.location+ce,Z.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ce=0;ce<H.locationSize;ce++)g(H.location+ce);t.bindBuffer(t.ARRAY_BUFFER,G);for(let ce=0;ce<H.locationSize;ce++)v(H.location+ce,_e/H.locationSize,ae,se,_e*me,_e/H.locationSize*ce*me,Ne)}}else if(F!==void 0){let se=F[$];if(se!==void 0)switch(se.length){case 2:t.vertexAttrib2fv(H.location,se);break;case 3:t.vertexAttrib3fv(H.location,se);break;case 4:t.vertexAttrib4fv(H.location,se);break;default:t.vertexAttrib1fv(H.location,se)}}}}b()}function w(){A();for(let E in i){let I=i[E];for(let P in I){let D=I[P];for(let N in D){let U=D[N];for(let F in U)u(U[F].object),delete U[F];delete D[N]}}delete i[E]}}function M(E){if(i[E.id]===void 0)return;let I=i[E.id];for(let P in I){let D=I[P];for(let N in D){let U=D[N];for(let F in U)u(U[F].object),delete U[F];delete D[N]}}delete i[E.id]}function x(E){for(let I in i){let P=i[I];for(let D in P){let N=P[D];if(N[E.id]===void 0)continue;let U=N[E.id];for(let F in U)u(U[F].object),delete U[F];delete N[E.id]}}}function S(E){for(let I in i){let P=i[I],D=E.isInstancedMesh===!0?E.id:0,N=P[D];if(N!==void 0){for(let U in N){let F=N[U];for(let $ in F)u(F[$].object),delete F[$];delete N[U]}delete P[D],Object.keys(P).length===0&&delete i[I]}}}function A(){T(),a=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function w_(t,e,n){let i;function s(l){i=l}function r(l,h){t.drawArrays(i,l,h),n.update(h,i,1)}function a(l,h,u){u!==0&&(t.drawArraysInstanced(i,l,h,u),n.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let d=0;d<u;d++)f+=h[d];n.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function T_(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==fi&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Dn&&x!==Wn&&!S&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp",u=l(h);u!==h&&(qe("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let c=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&c===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),b=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),M=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:c,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,maxSamples:w,samples:M}}function A_(t){let e=this,n=null,i=0,s=!1,r=!1,a=new ai,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){let d=c.length!==0||f||i!==0||s;return s=f,i=c.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,f){n=u(c,f,0)},this.setState=function(c,f,d){let p=c.clippingPlanes,y=c.clipIntersection,g=c.clipShadows,m=t.get(c);if(!s||p===null||p.length===0||r&&!g)r?u(null):h();else{let b=r?0:i,v=b*4,_=m.clippingState||null;l.value=_,_=u(p,f,v,d);for(let w=0;w!==v;++w)_[w]=n[w];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function h(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(c,f,d,p){let y=c!==null?c.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=d+y*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,_=d;v!==y;++v,_+=4)a.copy(c[v]).applyMatrix4(b,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function L_(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wm}u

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
	`)}function D_(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tm}},`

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
	`)}function N_(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C_}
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
	`)}function k_(t){let e=new WeakMap,n=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===oo||d===lo)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new xo(p.height);return y.fromEquirectangularTexture(t,f),e.set(f,y),f.addEventListener("dispose",h),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===oo||d===lo,y=d===ji||d===ms;if(p||y){let g=n.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new eh(t)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),g.texture;if(g!==void 0)return g.texture;{let b=f.image;return p&&b&&b.height>0||y&&b&&l(b)?(i===null&&(i=new eh(t)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,d){return d===oo?f.mapping=ji:d===lo&&(f.mapping=ms),f}function l(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=n.get(d);p!==void 0&&(n.delete(d),p.dispose())}function c(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:c}}function U_(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&vi("WebGLRenderer: "+i+" extension not supported."),s}}}function F_(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function h(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++),y}function u(p){let y=p.attributes;for(let g in y)e.update(y[g],t.ARRAY_BUFFER)}function c(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=y!==null?y.count:g.count-1,v=g.count>=65535?Fa:Ua,_=new v(Math.ceil(b/3)*6,1),w=_.array;if(y!==null){let x=y.array;m=y.version;for(let S=0,A=0;S<b;S+=3){let T=x[S+0],E=x[S+1],I=x[S+2];w[A++]=T,w[A++]=E,w[A++]=E,w[A++]=I,w[A++]=I,w[A++]=T}}else{m=g.version;for(let x=0,S=0;x<b;x+=3){let A=x+0,T=x+1,E=x+2;w[S++]=A,w[S++]=T,w[S++]=T,w[S++]=E,w[S++]=E,w[S++]=A}}_.version=m;let M=r.get(p);M&&e.remove(M),r.set(p,_)}function f(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&c(p)}else c(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:h,update:u,getWireframeAttribute:f,dispose:d}}function O_(t,e,n){let i;function s(c){i=c}let r,a;function o(c){r=c.type,a=c.bytesPerElement}function l(c,f){t.drawElements(i,f,r,c*a),n.update(f,i,1)}function h(c,f,d){d!==0&&(t.drawElementsInstanced(i,f,r,c*a,d),n.update(f,i,d))}function u(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,c,0,d);let y=0;for(let g=0;g<d;g++)y+=f[g];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function B_(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function z_(t,e,n){let i=new WeakMap,s=new Ut;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==c){let A=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),y===!0&&(v=3);let _=o.attributes.position.count*v,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*w*4*c),x=new La(M,_,w,c);x.type=Wn,x.needsUpdate=!0;let S=v*4;for(let T=0;T<c;T++){let E=g[T],I=m[T],P=b[T],D=_*w*4*T;for(let N=0;N<E.count;N++){let U=N*S;d===!0&&(s.fromBufferAttribute(E,N),M[D+U+0]=s.x,M[D+U+1]=s.y,M[D+U+2]=s.z,M[D+U+3]=0),p===!0&&(s.fromBufferAttribute(I,N),M[D+U+4]=s.x,M[D+U+5]=s.y,M[D+U+6]=s.z,M[D+U+7]=0),y===!0&&(s.fromBufferAttribute(P,N),M[D+U+8]=s.x,M[D+U+9]=s.y,M[D+U+10]=s.z,M[D+U+11]=P.itemSize===4?s.w:1)}}f={count:c,texture:x,size:new ue(_,w)},i.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let d=0;for(let y=0;y<h.length;y++)d+=h[y];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(t,"morphTargetBaseInfluence",p),l.getUniforms().setValue(t,"morphTargetInfluences",h)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:r}}function W_(t,e,n,i,s){let r=new WeakMap;function a(h){let u=s.render.frame,c=h.geometry,f=e.get(h,c);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(n.update(h.instanceMatrix,t.ARRAY_BUFFER),h.instanceColor!==null&&n.update(h.instanceColor,t.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:a,dispose:o}}function G_(t,e,n,i,s,r){let a=new On(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new li;u.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let c=new Zl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Jt(u,c),d=new so(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,b=null,v=[],_=!1,w=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<v.length;S++){let A=v[S];A.setSize&&A.setSize(M,x)}},this.setEffects=function(M){v=M,_=v.length>0&&v[0].isRenderPass===!0;let x=a.width,S=a.height;v.length>0&&o===null&&(o=new On(x,S,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new On(x,S,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&v.some(T=>T.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&h===null&&(h=new Ji(x,S),r===!0&&(h.format=Ai,h.type=Zs)),a.dispose(),a.depthTexture=A?h:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let T=0;T<v.length;T++){let E=v[T];E.setSize&&E.setSize(x,S),A&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(h)}},this.begin=function(M,x){if(g||M.toneMapping===Ti&&v.length===0)return!1;if(b=x,x!==null){let S=x.width,A=x.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return _===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Ti,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=m,g=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let A=a,T=o;for(let E=0;E<v.length;E++){let I=v[E];I.enabled!==!1&&(I.render(M,T,A,S),I.needsSwap!==!1&&(A=T,T=T===o?l:o))}if(p!==M.outputColorSpace||y!==M.toneMapping){p=M.outputColorSpace,y=M.toneMapping,c.defines={},vt.getTransfer(p)===Ct&&(c.defines.SRGB_TRANSFER="");let E=V_[y];E&&(c.defines[E]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=A.texture,M.setRenderTarget(b),M.render(f,d),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),c.dispose()}}function ia(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=rm[s];if(r===void 0&&(r=new Float32Array(s),rm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function on(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function ln(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function nh(t,e){let n=am[e];n===void 0&&(n=new Int32Array(e),am[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function H_(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function X_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(on(n,e))return;t.uniform2fv(this.addr,e),ln(n,e)}}function q_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(on(n,e))return;t.uniform3fv(this.addr,e),ln(n,e)}}function $_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(on(n,e))return;t.uniform4fv(this.addr,e),ln(n,e)}}function Y_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(on(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),ln(n,e)}else{if(on(n,i))return;cm.set(i),t.uniformMatrix2fv(this.addr,!1,cm),ln(n,i)}}function Z_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(on(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),ln(n,e)}else{if(on(n,i))return;lm.set(i),t.uniformMatrix3fv(this.addr,!1,lm),ln(n,i)}}function J_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(on(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),ln(n,e)}else{if(on(n,i))return;om.set(i),t.uniformMatrix4fv(this.addr,!1,om),ln(n,i)}}function K_(t,e){let n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function j_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(on(n,e))return;t.uniform2iv(this.addr,e),ln(n,e)}}function Q_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(on(n,e))return;t.uniform3iv(this.addr,e),ln(n,e)}}function eb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(on(n,e))return;t.uniform4iv(this.addr,e),ln(n,e)}}function tb(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function nb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(on(n,e))return;t.uniform2uiv(this.addr,e),ln(n,e)}}function ib(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(on(n,e))return;t.uniform3uiv(this.addr,e),ln(n,e)}}function sb(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(on(n,e))return;t.uniform4uiv(this.addr,e),ln(n,e)}}function ih(t){return t.version===0&&(t.compareFunction=Wu,t.needsUpdate=!0),t}function rb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?r=ih(Em):r=Am,n.setTexture2D(e||r,s)}function ab(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Pm,s)}function ob(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_CUBE_SHADOW?r=ih(Cm):r=Im,n.setTextureCube(e||r,s)}function lb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Rm,s)}function cb(t){switch(t){case 5126:return H_;case 35664:return X_;case 35665:return q_;case 35666:return $_;case 35674:return Y_;case 35675:return Z_;case 35676:return J_;case 5124:case 35670:return K_;case 35667:case 35671:return j_;case 35668:case 35672:return Q_;case 35669:case 35673:return eb;case 5125:return tb;case 36294:return nb;case 36295:return ib;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return lb}}function hb(t,e){t.uniform1fv(this.addr,e)}function ub(t,e){let n=ia(e,this.size,2);t.uniform2fv(this.addr,n)}function fb(t,e){let n=ia(e,this.size,3);t.uniform3fv(this.addr,n)}function db(t,e){let n=ia(e,this.size,4);t.uniform4fv(this.addr,n)}function pb(t,e){let n=ia(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function mb(t,e){let n=ia(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function gb(t,e){let n=ia(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function yb(t,e){t.uniform1iv(this.addr,e)}function xb(t,e){t.uniform2iv(this.addr,e)}function vb(t,e){t.uniform3iv(this.addr,e)}function _b(t,e){t.uniform4iv(this.addr,e)}function bb(t,e){t.uniform1uiv(this.addr,e)}function Mb(t,e){t.uniform2uiv(this.addr,e)}function Sb(t,e){t.uniform3uiv(this.addr,e)}function wb(t,e){t.uniform4uiv(this.addr,e)}function Tb(t,e,n){let i=this.cache,s=e.length,r=nh(n,s);on(i,r)||(t.uniform1iv(this.addr,r),ln(i,r));let a;this.type===t.SAMPLER_2D_SHADOW?a=ih(Em):a=Am;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function Ab(t,e,n){let i=this.cache,s=e.length,r=nh(n,s);on(i,r)||(t.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Pm,r[a])}function Eb(t,e,n){let i=this.cache,s=e.length,r=nh(n,s);on(i,r)||(t.uniform1iv(this.addr,r),ln(i,r));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=ih(Cm):a=Im;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function Cb(t,e,n){let i=this.cache,s=e.length,r=nh(n,s);on(i,r)||(t.uniform1iv(this.addr,r),ln(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||Rm,r[a])}function Rb(t){switch(t){case 5126:return hb;case 35664:return ub;case 35665:return fb;case 35666:return db;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return yb;case 35667:case 35671:return xb;case 35668:case 35672:return vb;case 35669:case 35673:return _b;case 5125:return bb;case 36294:return Mb;case 36295:return Sb;case 36296:return wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Ab;case 35680:case 36300:case 36308:case 36293:return Eb;case 36289:case 36303:case 36311:case 36292:return Cb}}function hm(t,e){t.seq.push(e),t.map[e.id]=e}function Pb(t,e,n){let i=t.name,s=i.length;for(Ku.lastIndex=0;;){let r=Ku.exec(i),a=Ku.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){hm(n,h===void 0?new ef(o,t,e):new tf(o,t,e));break}else{let c=n.map[o];c===void 0&&(c=new nf(o),hm(n,c)),n=c}}}function um(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}function Db(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}function Nb(t){vt._getMatrix(fm,vt.workingColorSpace,t);let e=`mat3( ${fm.elements.map(n=>n.toFixed(4))} )`;switch(vt.getTransfer(t)){case Pa:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function dm(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Db(t.getShaderSource(e),o)}else return r}function kb(t,e){let n=Nb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Fb(t,e){let n=Ub[e];return n===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Ob(){vt.getLuminanceCoefficients(Kc);let t=Kc.x.toFixed(4),e=Kc.y.toFixed(4),n=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function zb(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Wb(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function yo(t){return t!==""}function pm(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function sf(t){return t.replace(Vb,Gb)}function Gb(t,e){let n=ht[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sf(n)}function gm(t){return t.replace(Hb,Xb)}function Xb(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ym(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function $b(t){return qb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Zb(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":Yb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Kb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":Jb[t.combine]||"ENVMAP_BLENDING_NONE"}function jb(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=$b(n),h=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Zb(n),c=Kb(n),f=Bb(n),d=zb(r),p=s.createProgram(),y,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(yo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(yo).join(`
`),g.length>0&&(g+=`
`)):(y=[ym(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),g=[ym(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ti?"#define TONE_MAPPING":"",n.toneMapping!==Ti?ht.tonemapping_pars_fragment:"",n.toneMapping!==Ti?Fb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,kb("linearToOutputTexel",n.outputColorSpace),Ob(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(yo).join(`
`)),a=sf(a),a=pm(a,n),a=mm(a,n),o=sf(o),o=pm(o,n),o=mm(o,n),a=gm(a),o=gm(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",n.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+y+a,v=m+g+o,_=um(s,s.VERTEX_SHADER,b),w=um(s,s.FRAGMENT_SHADER,v);s.attachShader(p,_),s.attachShader(p,w),n.index0AttributeName!==void 0?s.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(T){if(t.debug.checkShaderErrors){let E=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(w)||"",D=E.trim(),N=I.trim(),U=P.trim(),F=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,p,_,w);else{let H=dm(s,_,"vertex"),Z=dm(s,w,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+H+`
`+Z)}else D!==""?qe("WebGLProgram: Program Info Log:",D):(N===""||U==="")&&($=!1);$&&(T.diagnostics={runnable:F,programLog:D,vertexShader:{log:N,prefix:y},fragmentShader:{log:U,prefix:g}})}s.deleteShader(_),s.deleteShader(w),x=new ta(s,p),S=Wb(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,Ib)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Lb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}function eM(t){return t===gs||t===po||t===mo}function tM(t,e,n,i,s,r){let a=new Da,o=new rf,l=new Set,h=[],u=new Map,c=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,A,T,E,I){let P=T.fog,D=E.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=e.get(x.envMap||N,U),$=f[x.type],H=i.precision;x.precision!==null&&(H=i.getMaxPrecision(x.precision),H!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,se=Z!==void 0?Z.length:0,_e=0;D.morphAttributes.position!==void 0&&(_e=1),D.morphAttributes.normal!==void 0&&(_e=2),D.morphAttributes.color!==void 0&&(_e=3);let Fe,G,ae,me;if($){let Se=Ci[$];Fe=Se.vertexShader,G=Se.fragmentShader}else{Fe=x.vertexShader,G=x.fragmentShader;let Se=o.getVertexShaderStage(x),ct=o.getFragmentShaderStage(x);o.update(x,Se,ct),ae=Se.id,me=ct.id}let Ne=t.getRenderTarget(),ce=t.state.buffers.depth.getReversed(),Ce=E.isInstancedMesh===!0,ot=E.isBatchedMesh===!0,ze=!!x.map,it=!!x.matcap,yt=!!F,ee=yt&&F.isPMREMTexture===!0,he=!!x.aoMap,re=!!x.lightMap,be=!!x.bumpMap&&x.wireframe===!1,de=!!x.normalMap,Ye=!!x.displacementMap,Le=!!x.emissiveMap,st=!!x.metalnessMap,ut=!!x.roughnessMap,_t=x.anisotropy>0,O=x.clearcoat>0,qt=x.diffuseRoughness>0,lt=x.dispersion>0,wt=x.retroreflectivity>0,oe=x.iridescence>0,$t=x.sheen>0,Ge=x.transmission>0,Je=_t&&!!x.anisotropyMap,L=O&&!!x.clearcoatMap,C=O&&!!x.clearcoatNormalMap,W=O&&!!x.clearcoatRoughnessMap,te=qt&&!!x.diffuseRoughnessMap,Q=oe&&!!x.iridescenceMap,fe=oe&&!!x.iridescenceThicknessMap,ge=$t&&!!x.sheenColorMap,K=$t&&!!x.sheenRoughnessMap,j=!!x.specularMap,pe=!!x.specularColorMap,Re=!!x.specularIntensityMap,k=Ge&&!!x.transmissionMap,J=Ge&&!!x.thicknessMap,ne=!!x.gradientMap,le=!!x.alphaMap,ve=x.alphaTest>0,Me=!!x.alphaHash,Xe=!!x.extensions,ie=Ti;x.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ie=t.toneMapping);let rt=ee?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ke={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Fe,fragmentShader:G,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:ot,batchingColor:ot&&E._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&E.instanceColor!==null,instancingMorph:Ce&&E.morphTexture!==null,outputColorSpace:Ne===null?t.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ze,matcap:it,envMap:yt,envMapMode:yt&&F.mapping,envMapPMREM:ee,envMapMaxLod:ee?rt.length-1:null,envMapSize:ee?rt[0].width:null,aoMap:he,lightMap:re,bumpMap:be,normalMap:de,displacementMap:Ye,emissiveMap:Le,normalMapObjectSpace:de&&x.normalMapType===kp,normalMapTangentSpace:de&&x.normalMapType===Yc,packedNormalMap:de&&x.normalMapType===Yc&&eM(x.normalMap.format),metalnessMap:st,roughnessMap:ut,anisotropy:_t,anisotropyMap:Je,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:W,diffuseRoughness:qt,diffuseRoughnessMap:te,dispersion:lt,retroreflection:wt,iridescence:oe,iridescenceMap:Q,iridescenceThicknessMap:fe,sheen:$t,sheenColorMap:ge,sheenRoughnessMap:K,specularMap:j,specularColorMap:pe,specularIntensityMap:Re,transmission:Ge,transmissionMap:k,thicknessMap:J,gradientMap:ne,opaque:x.transparent===!1&&x.blending===jr&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:ve,alphaHash:Me,combine:x.combine,mapUv:ze&&d(x.map.channel),aoMapUv:he&&d(x.aoMap.channel),lightMapUv:re&&d(x.lightMap.channel),bumpMapUv:be&&d(x.bumpMap.channel),normalMapUv:de&&d(x.normalMap.channel),displacementMapUv:Ye&&d(x.displacementMap.channel),emissiveMapUv:Le&&d(x.emissiveMap.channel),metalnessMapUv:st&&d(x.metalnessMap.channel),roughnessMapUv:ut&&d(x.roughnessMap.channel),anisotropyMapUv:Je&&d(x.anisotropyMap.channel),clearcoatMapUv:L&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:j&&d(x.specularMap.channel),specularColorMapUv:pe&&d(x.specularColorMap.channel),specularIntensityMapUv:Re&&d(x.specularIntensityMap.channel),transmissionMapUv:k&&d(x.transmissionMap.channel),thicknessMapUv:J&&d(x.thicknessMap.channel),alphaMapUv:le&&d(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(de||_t),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!D.attributes.uv&&(ze||le),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&de===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:ce,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:_e,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&A.length>0,shadowMapType:t.shadowMap.type,toneMapping:ie,decodeVideoTexture:ze&&x.map.isVideoTexture===!0&&vt.getTransfer(x.map.colorSpace)===Ct,decodeVideoTextureEmissive:Le&&x.emissiveMap.isVideoTexture===!0&&vt.getTransfer(x.emissiveMap.colorSpace)===Ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wi,flipSided:x.side===Pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)S.push(A),S.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let S=f[x.type],A;if(S){let T=Ci[S];A=jp.clone(T.uniforms)}else A=x.uniforms;return A}function v(x,S){let A=u.get(S);return A!==void 0?++A.usedTimes:(A=new jb(t,S,x,s),h.push(A),u.set(S,A)),A}function _(x){if(--x.usedTimes===0){let S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:b,acquireProgram:v,releaseProgram:_,releaseShaderCache:w,programs:h,dispose:M}}function nM(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function iM(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function xm(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function vm(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,y,g,m){let b=t[e];return b===void 0?(b={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},t[e]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=p,b.materialVariant=a(f),b.groupOrder=y,b.renderOrder=f.renderOrder,b.z=g,b.group=m),e++,b}function l(f,d,p,y,g,m,b){b.reversedDepth===!0&&(g=-g);let v=o(f,d,p,y,g,m);p.transmission>0?i.push(v):p.transparent===!0?s.push(v):n.push(v)}function h(f,d,p,y,g,m){let b=o(f,d,p,y,g,m);p.transmission>0?i.unshift(b):p.transparent===!0?s.unshift(b):n.unshift(b)}function u(f,d){n.length>1&&n.sort(f||iM),i.length>1&&i.sort(d||xm),s.length>1&&s.sort(d||xm)}function c(){for(let f=e,d=t.length;f<d;f++){let p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:c,sort:u}}function sM(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new vm,t.set(i,[a])):s>=r.length?(a=new vm,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function rM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new je};break;case"SpotLight":n={position:new z,direction:new z,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new je,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new je,groundColor:new je};break;case"RectAreaLight":n={color:new je,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function aM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}function lM(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function cM(t){let e=new rM,n=aM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Rt,a=new Rt;function o(h){let u=0,c=0,f=0,d=0,p=0,y=0,g=0,m=0,b=0,v=0,_=0,w=0,M=0,x=0,S=0,A=0;h.sort(lM);for(let E=0,I=h.length;E<I;E++){let P=h[E],D=P.color,N=P.intensity,U=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===gs?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=D.r*N,c+=D.g*N,f+=D.b*N;else if(P.isSunLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,Z=n.get(P);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[p]=Z,i.sunShadowMap[p]=F;let se=H.getViewportCount();for(let _e=0;_e<se;_e++)i.sunShadowMatrix[y+_e]=H.getMatrix(_e),i.sunShadowCascade[y+_e]=H._cascadeData[_e];y+=se,p++}i.sun[d]=$,d++}else if(P.isDirectionalLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,Z=n.get(P);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,i.directionalShadow[g]=Z,i.directionalShadowMap[g]=F,i.directionalShadowMatrix[g]=P.shadow.matrix,w++}i.directional[g]=$,g++}else if(P.isSpotLight){let $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(D).multiplyScalar(N),$.distance=U,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[b]=$;let H=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,H.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[b]=H.matrix,P.castShadow){let Z=n.get(P);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,i.spotShadow[b]=Z,i.spotShadowMap[b]=F,x++}b++}else if(P.isRectAreaLight){let $=e.get(P);$.color.copy(D).multiplyScalar(N),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[v]=$,v++}else if(P.isPointLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let H=P.shadow,Z=n.get(P);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,Z.shadowCameraNear=H.camera.near,Z.shadowCameraFar=H.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=P.shadow.matrix,M++}i.point[m]=$,m++}else if(P.isHemisphereLight){let $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(N),$.groundColor.copy(P.groundColor).multiplyScalar(N),i.hemi[_]=$,_++}}v>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=c,i.ambient[2]=f;let T=i.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==b||T.rectAreaLength!==v||T.hemiLength!==_||T.numSunShadows!==p||T.numDirectionalShadows!==w||T.numPointShadows!==M||T.numSpotShadows!==x||T.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=g,i.spot.length=b,i.rectArea.length=v,i.point.length=m,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,T.sunLength=d,T.directionalLength=g,T.pointLength=m,T.spotLength=b,T.rectAreaLength=v,T.hemiLength=_,T.numSunShadows=p,T.numDirectionalShadows=w,T.numPointShadows=M,T.numSpotShadows=x,T.numSpotMaps=S,i.version=oM++)}function l(h,u){let c=0,f=0,d=0,p=0,y=0,g=0,m=u.matrixWorldInverse;for(let b=0,v=h.length;b<v;b++){let _=h[b];if(_.isSunLight){let w=i.sun[c];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),c++}else if(_.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(_.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let w=i.rectArea[y];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function _m(t){let e=new cM(t),n=[],i=[],s=[];function r(c){u.camera=c,n.length=0,i.length=0,s.length=0}function a(c){c.isLightProbeGrid?s.push(c):n.push(c)}function o(c){i.push(c)}function l(){e.setup(n),s.sort((c,f)=>c.priority-f.priority||c.id-f.id)}function h(c){e.setupView(n,c)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function hM(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new _m(t),e.set(s,[o])):r>=a.length?(o=new _m(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}function mM(t,e,n){let i=new cs,s=new ue,r=new ue,a=new Ut,o=new Jl,l=new Kl,h={},u=n.maxTextureSize,c={[ps]:Pn,[Pn]:ps,[wi]:wi},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:uM,fragmentShader:fM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new li;p.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Jt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let m=this.type;this.render=function(M,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===fp&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let A=t.getRenderTarget(),T=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),I=t.state;I.setBlending(qs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=m!==this.type;P&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=M.length;D<N;D++){let U=M[D],F=U.shadow;if(F===void 0){qe("WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let $=F.getFrameExtents();s.multiply($),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,F.mapSize.y=r.y));let H=t.state.buffers.depth.getReversed();if(F.camera._reversedDepth=H,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Kr){if(U.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new On(s.x,s.y,{format:gs,type:ui,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),F.map.texture.name=U.name+".shadowMap",F.map.depthTexture=new Ji(s.x,s.y,Wn),F.map.depthTexture.name=U.name+".shadowMapDepth",F.map.depthTexture.format=_i,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ht,F.map.depthTexture.magFilter=Ht}else U.isPointLight?(F.map=new xo(s.x),F.map.depthTexture=new Wa(s.x,hi)):(F.map=new On(s.x,s.y),F.map.depthTexture=new Ji(s.x,s.y,hi)),F.map.depthTexture.name=U.name+".shadowMap",F.map.depthTexture.format=_i,this.type===Xs?(F.map.depthTexture.compareFunction=H?zu:Bu,F.map.depthTexture.minFilter=Cn,F.map.depthTexture.magFilter=Cn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ht,F.map.depthTexture.magFilter=Ht);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Z=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();U.isPointLight!==!0&&F.updateMatrices(U,S);let se=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let _e=0;_e<Z;_e++){let Fe=F.getCamera(_e);if(U.isPointLight){let G=F.camera,ae=F.matrix,me=U.distance||G.far;me!==G.far&&(G.far=me,G.updateProjectionMatrix()),go.setFromMatrixPosition(U.matrixWorld),G.position.copy(go),ju.copy(G.position),ju.add(dM[_e]),G.up.copy(pM[_e]),G.lookAt(ju),G.updateMatrixWorld(),ae.makeTranslation(-go.x,-go.y,-go.z),bm.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),F._frustum.setFromProjectionMatrix(bm,G.coordinateSystem,G.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)t.setRenderTarget(F.map,_e),t.clear();else{_e===0&&(t.setRenderTarget(F.map),t.clear());let G=F.getViewport(_e);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),I.viewport(a)}i=F.getFrustum(_e),_(x,S,Fe,U,se,this.type)}F.isPointLightShadow!==!0&&this.type===Kr&&b(F,S),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,t.setRenderTarget(A,T,E)};function b(M,x){let S=e.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new On(s.x,s.y,{format:gs,type:ui}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(x,null,S,f,y,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(x,null,S,d,y,null)}function v(M,x,S,A){let T=null,E=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)T=E;else if(T=S.isPointLight===!0?l:o,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,P=x.uuid,D=h[I];D===void 0&&(D={},h[I]=D);let N=D[P];N===void 0&&(N=T.clone(),D[P]=N,x.addEventListener("dispose",w)),T=N}if(T.visible=x.visible,T.wireframe=x.wireframe,A===Kr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:c[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=t.properties.get(T);I.light=S}return T}function _(M,x,S,A,T,E){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===Kr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let D=e.update(M),N=M.material;if(Array.isArray(N)){let U=D.groups;for(let F=0,$=U.length;F<$;F++){let H=U[F],Z=N[H.materialIndex];if(Z&&Z.visible){let se=v(M,Z,A,E);M.onBeforeShadow(t,M,x,S,D,se,H),t.renderBufferDirect(S,null,D,se,M,H),M.onAfterShadow(t,M,x,S,D,se,H)}}}else if(N.visible){let U=v(M,N,A,E);M.onBeforeShadow(t,M,x,S,D,U,null),t.renderBufferDirect(S,null,D,U,M,null),M.onAfterShadow(t,M,x,S,D,U,null)}}let P=M.children;for(let D=0,N=P.length;D<N;D++)_(P[D],x,S,A,T,E)}function w(M){M.target.removeEventListener("dispose",w);for(let S in h){let A=h[S],T=M.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function gM(t,e){function n(){let k=!1,J=new Ut,ne=null,le=new Ut(0,0,0,0);return{setMask:function(ve){ne!==ve&&!k&&(t.colorMask(ve,ve,ve,ve),ne=ve)},setLocked:function(ve){k=ve},setClear:function(ve,Me,Xe,ie,rt){rt===!0&&(ve*=ie,Me*=ie,Xe*=ie),J.set(ve,Me,Xe,ie),le.equals(J)===!1&&(t.clearColor(ve,Me,Xe,ie),le.copy(J))},reset:function(){k=!1,ne=null,le.set(-1,0,0,0)}}}function i(){let k=!1,J=!1,ne=null,le=null,ve=null;return{setReversed:function(Me){if(J!==Me){let Xe=e.get("EXT_clip_control");Me?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),J=Me;let ie=ve;ve=null,this.setClear(ie)}},getReversed:function(){return J},setTest:function(Me){Me?ce(t.DEPTH_TEST):Ce(t.DEPTH_TEST)},setMask:function(Me){ne!==Me&&!k&&(t.depthMask(Me),ne=Me)},setFunc:function(Me){if(J&&(Me=qp[Me]),le!==Me){switch(Me){case Cl:t.depthFunc(t.NEVER);break;case Rl:t.depthFunc(t.ALWAYS);break;case Pl:t.depthFunc(t.LESS);break;case zr:t.depthFunc(t.LEQUAL);break;case Il:t.depthFunc(t.EQUAL);break;case Ll:t.depthFunc(t.GEQUAL);break;case Dl:t.depthFunc(t.GREATER);break;case Nl:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}le=Me}},setLocked:function(Me){k=Me},setClear:function(Me){ve!==Me&&(ve=Me,J&&(Me=1-Me),t.clearDepth(Me))},reset:function(){k=!1,ne=null,le=null,ve=null,J=!1}}}function s(){let k=!1,J=null,ne=null,le=null,ve=null,Me=null,Xe=null,ie=null,rt=null;return{setTest:function(ke){k||(ke?ce(t.STENCIL_TEST):Ce(t.STENCIL_TEST))},setMask:function(ke){J!==ke&&!k&&(t.stencilMask(ke),J=ke)},setFunc:function(ke,Se,ct){(ne!==ke||le!==Se||ve!==ct)&&(t.stencilFunc(ke,Se,ct),ne=ke,le=Se,ve=ct)},setOp:function(ke,Se,ct){(Me!==ke||Xe!==Se||ie!==ct)&&(t.stencilOp(ke,Se,ct),Me=ke,Xe=Se,ie=ct)},setLocked:function(ke){k=ke},setClear:function(ke){rt!==ke&&(t.clearStencil(ke),rt=ke)},reset:function(){k=!1,J=null,ne=null,le=null,ve=null,Me=null,Xe=null,ie=null,rt=null}}}let r=new n,a=new i,o=new s,l={},h=new WeakMap,u={},c={},f={},d=new WeakMap,p=[],y=null,g=!1,m=null,b=null,v=null,_=null,w=null,M=null,x=null,S=new je(0,0,0),A=0,T=!1,E=null,I=null,P=null,D=null,N=null,U=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,$=0,H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=$>=2);let Z=null,se={},_e=t.getParameter(t.SCISSOR_BOX),Fe=t.getParameter(t.VIEWPORT),G=new Ut().fromArray(_e),ae=new Ut().fromArray(Fe);function me(k,J,ne,le){let ve=new Uint8Array(4),Me=t.createTexture();t.bindTexture(k,Me),t.texParameteri(k,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(k,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Xe=0;Xe<ne;Xe++)k===t.TEXTURE_3D||k===t.TEXTURE_2D_ARRAY?t.texImage3D(J,0,t.RGBA,1,1,le,0,t.RGBA,t.UNSIGNED_BYTE,ve):t.texImage2D(J+Xe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ve);return Me}let Ne={};Ne[t.TEXTURE_2D]=me(t.TEXTURE_2D,t.TEXTURE_2D,1),Ne[t.TEXTURE_CUBE_MAP]=me(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[t.TEXTURE_2D_ARRAY]=me(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ne[t.TEXTURE_3D]=me(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(t.DEPTH_TEST),a.setFunc(zr),de(!1),Ye(xu),ce(t.CULL_FACE),re(qs);function ce(k){u[k]!==!0&&(t.enable(k),u[k]=!0)}function Ce(k){u[k]!==!1&&(t.disable(k),u[k]=!1)}function ot(k,J){return k===t.FRAMEBUFFER?f[t.DRAW_FRAMEBUFFER]===J&&f[t.READ_FRAMEBUFFER]===J?!1:(t.bindFramebuffer(t.FRAMEBUFFER,J),f[t.DRAW_FRAMEBUFFER]=J,f[t.READ_FRAMEBUFFER]=J,!0):f[k]===J?!1:(t.bindFramebuffer(k,J),f[k]=J,!0)}function ze(k){return k===t.FRAMEBUFFER&&(k=t.DRAW_FRAMEBUFFER),f[k]||null}function it(k,J){let ne=p,le=!1;if(k){ne=d.get(J),ne===void 0&&(ne=[],d.set(J,ne));let ve=k.textures;if(ne.length!==ve.length||ne[0]!==t.COLOR_ATTACHMENT0){for(let Me=0,Xe=ve.length;Me<Xe;Me++)ne[Me]=t.COLOR_ATTACHMENT0+Me;ne.length=ve.length,le=!0}}else ne[0]!==t.BACK&&(ne[0]=t.BACK,le=!0);le&&t.drawBuffers(ne)}function yt(k){return y!==k?(t.useProgram(k),y=k,!0):!1}let ee={[$s]:t.FUNC_ADD,[pp]:t.FUNC_SUBTRACT,[mp]:t.FUNC_REVERSE_SUBTRACT};ee[gp]=t.MIN,ee[yp]=t.MAX;let he={[xp]:t.ZERO,[vp]:t.ONE,[_p]:t.SRC_COLOR,[bu]:t.SRC_ALPHA,[Ap]:t.SRC_ALPHA_SATURATE,[wp]:t.DST_COLOR,[Mp]:t.DST_ALPHA,[bp]:t.ONE_MINUS_SRC_COLOR,[Mu]:t.ONE_MINUS_SRC_ALPHA,[Tp]:t.ONE_MINUS_DST_COLOR,[Sp]:t.ONE_MINUS_DST_ALPHA,[Ep]:t.CONSTANT_COLOR,[Cp]:t.ONE_MINUS_CONSTANT_COLOR,[Rp]:t.CONSTANT_ALPHA,[Pp]:t.ONE_MINUS_CONSTANT_ALPHA};function re(k,J,ne,le,ve,Me,Xe,ie,rt,ke){if(k===qs){g===!0&&(Ce(t.BLEND),g=!1);return}if(g===!1&&(ce(t.BLEND),g=!0),k!==dp){if(k!==m||ke!==T){if((b!==$s||w!==$s)&&(t.blendEquation(t.FUNC_ADD),b=$s,w=$s),ke)switch(k){case jr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ao:t.blendFunc(t.ONE,t.ONE);break;case vu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case _u:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:He("WebGLState: Invalid blending: ",k);break}else switch(k){case jr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ao:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case vu:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _u:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",k);break}v=null,_=null,M=null,x=null,S.set(0,0,0),A=0,m=k,T=ke}return}ve=ve||J,Me=Me||ne,Xe=Xe||le,(J!==b||ve!==w)&&(t.blendEquationSeparate(ee[J],ee[ve]),b=J,w=ve),(ne!==v||le!==_||Me!==M||Xe!==x)&&(t.blendFuncSeparate(he[ne],he[le],he[Me],he[Xe]),v=ne,_=le,M=Me,x=Xe),(ie.equals(S)===!1||rt!==A)&&(t.blendColor(ie.r,ie.g,ie.b,rt),S.copy(ie),A=rt),m=k,T=!1}function be(k,J){k.side===wi?Ce(t.CULL_FACE):ce(t.CULL_FACE);let ne=k.side===Pn;J&&(ne=!ne),de(ne),k.blending===jr&&k.transparent===!1?re(qs):re(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let le=k.stencilWrite;o.setTest(le),le&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),st(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ce(t.SAMPLE_ALPHA_TO_COVERAGE):Ce(t.SAMPLE_ALPHA_TO_COVERAGE)}function de(k){E!==k&&(k?t.frontFace(t.CW):t.frontFace(t.CCW),E=k)}function Ye(k){k!==hp?(ce(t.CULL_FACE),k!==I&&(k===xu?t.cullFace(t.BACK):k===up?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ce(t.CULL_FACE),I=k}function Le(k){k!==P&&(F&&t.lineWidth(k),P=k)}function st(k,J,ne){k?(ce(t.POLYGON_OFFSET_FILL),(D!==J||N!==ne)&&(D=J,N=ne,a.getReversed()&&(J=-J,ne=-ne),t.polygonOffset(J,ne))):Ce(t.POLYGON_OFFSET_FILL)}function ut(k){k?ce(t.SCISSOR_TEST):Ce(t.SCISSOR_TEST)}function _t(k){k===void 0&&(k=t.TEXTURE0+U-1),Z!==k&&(t.activeTexture(k),Z=k)}function O(k,J,ne){ne===void 0&&(Z===null?ne=t.TEXTURE0+U-1:ne=Z);let le=se[ne];le===void 0&&(le={type:void 0,texture:void 0},se[ne]=le),(le.type!==k||le.texture!==J)&&(Z!==ne&&(t.activeTexture(ne),Z=ne),t.bindTexture(k,J||Ne[k]),le.type=k,le.texture=J)}function qt(){let k=se[Z];k!==void 0&&k.type!==void 0&&(t.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function lt(){try{t.compressedTexImage2D(...arguments)}catch(k){He("WebGLState:",k)}}function wt(){try{t.compressedTexImage3D(...arguments)}catch(k){He("WebGLState:",k)}}function oe(){try{t.texSubImage2D(...arguments)}catch(k){He("WebGLState:",k)}}function $t(){try{t.texSubImage3D(...arguments)}catch(k){He("WebGLState:",k)}}function Ge(){try{t.compressedTexSubImage2D(...arguments)}catch(k){He("WebGLState:",k)}}function Je(){try{t.compressedTexSubImage3D(...arguments)}catch(k){He("WebGLState:",k)}}function L(){try{t.texStorage2D(...arguments)}catch(k){He("WebGLState:",k)}}function C(){try{t.texStorage3D(...arguments)}catch(k){He("WebGLState:",k)}}function W(){try{t.texImage2D(...arguments)}catch(k){He("WebGLState:",k)}}function te(){try{t.texImage3D(...arguments)}catch(k){He("WebGLState:",k)}}function Q(k){return c[k]!==void 0?c[k]:t.getParameter(k)}function fe(k,J){c[k]!==J&&(t.pixelStorei(k,J),c[k]=J)}function ge(k){G.equals(k)===!1&&(t.scissor(k.x,k.y,k.z,k.w),G.copy(k))}function K(k){ae.equals(k)===!1&&(t.viewport(k.x,k.y,k.z,k.w),ae.copy(k))}function j(k,J){let ne=h.get(J);ne===void 0&&(ne=new WeakMap,h.set(J,ne));let le=ne.get(k);le===void 0&&(le=t.getUniformBlockIndex(J,k.name),t.uniformBlockBinding(J,le,le),ne.set(k,le))}function pe(k,J,ne){let ve=h.get(J).get(k);l[ve]!==ne&&(t.bindBufferBase(t.UNIFORM_BUFFER,ve,ne),l[ve]=ne)}function Re(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},c={},Z=null,se={},f={},l={},d=new WeakMap,p=[],y=null,g=!1,m=null,b=null,v=null,_=null,w=null,M=null,x=null,S=new je(0,0,0),A=0,T=!1,E=null,I=null,P=null,D=null,N=null,G.set(0,0,t.canvas.width,t.canvas.height),ae.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Ce,bindFramebuffer:ot,getBoundFramebuffer:ze,drawBuffers:it,useProgram:yt,setBlending:re,setMaterial:be,setFlipSided:de,setCullFace:Ye,setLineWidth:Le,setPolygonOffset:st,setScissorTest:ut,activeTexture:_t,bindTexture:O,unbindTexture:qt,compressedTexImage2D:lt,compressedTexImage3D:wt,texImage2D:W,texImage3D:te,pixelStorei:fe,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:pe,texStorage2D:L,texStorage3D:C,texSubImage2D:oe,texSubImage3D:$t,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Je,scissor:ge,viewport:K,reset:Re}}function yM(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ue,u=new WeakMap,c=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,C){return g?new OffscreenCanvas(L,C):Ia("canvas")}function b(L,C,W){let te=1,Q=Je(L);if((Q.width>W||Q.height>W)&&(te=W/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let fe=Math.floor(te*Q.width),ge=Math.floor(te*Q.height);f===void 0&&(f=m(fe,ge));let K=C?m(fe,ge):f;return K.width=fe,K.height=ge,K.getContext("2d").drawImage(L,0,0,fe,ge),qe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+fe+"x"+ge+")."),K}else return"data"in L&&qe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function v(L){return L.type===Wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function _(L){t.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(L,C,W,te,Q,fe=!1){if(L!==null){if(t[L]!==void 0)return t[L];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ge;te&&(ge=e.get("EXT_texture_norm16"),ge||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=C;if(C===t.RED&&(W===t.FLOAT&&(K=t.R32F),W===t.HALF_FLOAT&&(K=t.R16F),W===t.UNSIGNED_BYTE&&(K=t.R8),W===t.UNSIGNED_SHORT&&ge&&(K=ge.R16_EXT),W===t.SHORT&&ge&&(K=ge.R16_SNORM_EXT)),C===t.RED_INTEGER&&(W===t.UNSIGNED_BYTE&&(K=t.R8UI),W===t.UNSIGNED_SHORT&&(K=t.R16UI),W===t.UNSIGNED_INT&&(K=t.R32UI),W===t.BYTE&&(K=t.R8I),W===t.SHORT&&(K=t.R16I),W===t.INT&&(K=t.R32I)),C===t.RG&&(W===t.FLOAT&&(K=t.RG32F),W===t.HALF_FLOAT&&(K=t.RG16F),W===t.UNSIGNED_BYTE&&(K=t.RG8),W===t.UNSIGNED_SHORT&&ge&&(K=ge.RG16_EXT),W===t.SHORT&&ge&&(K=ge.RG16_SNORM_EXT)),C===t.RG_INTEGER&&(W===t.UNSIGNED_BYTE&&(K=t.RG8UI),W===t.UNSIGNED_SHORT&&(K=t.RG16UI),W===t.UNSIGNED_INT&&(K=t.RG32UI),W===t.BYTE&&(K=t.RG8I),W===t.SHORT&&(K=t.RG16I),W===t.INT&&(K=t.RG32I)),C===t.RGB_INTEGER&&(W===t.UNSIGNED_BYTE&&(K=t.RGB8UI),W===t.UNSIGNED_SHORT&&(K=t.RGB16UI),W===t.UNSIGNED_INT&&(K=t.RGB32UI),W===t.BYTE&&(K=t.RGB8I),W===t.SHORT&&(K=t.RGB16I),W===t.INT&&(K=t.RGB32I)),C===t.RGBA_INTEGER&&(W===t.UNSIGNED_BYTE&&(K=t.RGBA8UI),W===t.UNSIGNED_SHORT&&(K=t.RGBA16UI),W===t.UNSIGNED_INT&&(K=t.RGBA32UI),W===t.BYTE&&(K=t.RGBA8I),W===t.SHORT&&(K=t.RGBA16I),W===t.INT&&(K=t.RGBA32I)),C===t.RGB&&(W===t.UNSIGNED_SHORT&&ge&&(K=ge.RGB16_EXT),W===t.SHORT&&ge&&(K=ge.RGB16_SNORM_EXT),W===t.UNSIGNED_INT_5_9_9_9_REV&&(K=t.RGB9_E5),W===t.UNSIGNED_INT_10F_11F_11F_REV&&(K=t.R11F_G11F_B10F)),C===t.RGBA){let j=fe?Pa:vt.getTransfer(Q);W===t.FLOAT&&(K=t.RGBA32F),W===t.HALF_FLOAT&&(K=t.RGBA16F),W===t.UNSIGNED_BYTE&&(K=j===Ct?t.SRGB8_ALPHA8:t.RGBA8),W===t.UNSIGNED_SHORT&&ge&&(K=ge.RGBA16_EXT),W===t.SHORT&&ge&&(K=ge.RGBA16_SNORM_EXT),W===t.UNSIGNED_SHORT_4_4_4_4&&(K=t.RGBA4),W===t.UNSIGNED_SHORT_5_5_5_1&&(K=t.RGB5_A1)}return(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(L,C){let W;return L?C===null||C===hi||C===Zs?W=t.DEPTH24_STENCIL8:C===Wn?W=t.DEPTH32F_STENCIL8:C===Qr&&(W=t.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===hi||C===Zs?W=t.DEPTH_COMPONENT24:C===Wn?W=t.DEPTH_COMPONENT32F:C===Qr&&(W=t.DEPTH_COMPONENT16),W}function S(L,C){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ht&&L.minFilter!==Cn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function A(L){let C=new WeakRef(L);i.get(L).__ref=C,p.add(C),y.register(L,C,C)}function T(L){let C=i.get(L).__ref;C!==void 0&&(p.delete(C),y.unregister(C))}function E(L){P(L.target)}function I(L){D(L.target)}function P(L){L.removeEventListener("dispose",E),T(L),U(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&c.delete(L)}function D(L){L.removeEventListener("dispose",I),T(L),$(L)}function N(){for(let L of p){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?D(C):P(C))}p.clear(),c.clear()}function U(L){let C=i.get(L);if(C.__webglInit===void 0)return;let W=L.source,te=d.get(W);if(te){let Q=te[C.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&F(L),Object.keys(te).length===0&&d.delete(W)}i.remove(L)}function F(L){let C=i.get(L);t.deleteTexture(C.__webglTexture);let W=L.source,te=d.get(W);delete te[C.__cacheKey],a.memory.textures--}function $(L){let C=i.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&P(W),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(C.__webglFramebuffer[Q]))for(let fe=0;fe<C.__webglFramebuffer[Q].length;fe++)t.deleteFramebuffer(C.__webglFramebuffer[Q][fe]);else t.deleteFramebuffer(C.__webglFramebuffer[Q]);C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer[Q])}else{if(Array.isArray(C.__webglFramebuffer))for(let Q=0;Q<C.__webglFramebuffer.length;Q++)t.deleteFramebuffer(C.__webglFramebuffer[Q]);else t.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&t.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Q=0;Q<C.__webglColorRenderbuffer.length;Q++)C.__webglColorRenderbuffer[Q]&&t.deleteRenderbuffer(C.__webglColorRenderbuffer[Q]);C.__webglDepthRenderbuffer&&t.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let te=L.textures;for(let Q=0,fe=te.length;Q<fe;Q++){let ge=i.get(te[Q]);ge.__webglTexture&&(t.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(te[Q])}i.remove(L)}let H=0;function Z(){H=0}function se(){return H}function _e(L){H=L}function Fe(){let L=H;return L>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,L}function G(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function ae(L,C){let W=i.get(L);if(L.isVideoTexture&&$t(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let te=L.image;if(te===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{re(W,L,C);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,W.__webglTexture,t.TEXTURE0+C)}function me(L,C){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){re(W,L,C);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,W.__webglTexture,t.TEXTURE0+C)}function Ne(L,C){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){re(W,L,C);return}n.bindTexture(t.TEXTURE_3D,W.__webglTexture,t.TEXTURE0+C)}function ce(L,C){let W=i.get(L);if(L.version>0&&W.__version!==L.version){be(W,L,C);return}n.bindTexture(t.TEXTURE_CUBE_MAP,W.__webglTexture,t.TEXTURE0+C)}let Ce={[Gs]:t.REPEAT,[xi]:t.CLAMP_TO_EDGE,[Wr]:t.MIRRORED_REPEAT},ot={[Ht]:t.NEAREST,[hc]:t.NEAREST_MIPMAP_NEAREST,[Lu]:t.NEAREST_MIPMAP_LINEAR,[Cn]:t.LINEAR,[Dp]:t.LINEAR_MIPMAP_NEAREST,[Ys]:t.LINEAR_MIPMAP_LINEAR},ze={[Fp]:t.NEVER,[Wu]:t.ALWAYS,[Op]:t.LESS,[Bu]:t.LEQUAL,[Bp]:t.EQUAL,[zu]:t.GEQUAL,[zp]:t.GREATER,[Wp]:t.NOTEQUAL};function it(L,C){let W=C.magFilter,te=C.minFilter;if(C.type===Wn&&C.format!==_i&&C.format!==Ai&&e.has("OES_texture_float_linear")===!1&&((W!==Ht||te!==Ht&&te!==hc)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ht,te=te!==Ht&&te!==Cn&&C.mipmaps.length>0?hc:Ht),t.texParameteri(L,t.TEXTURE_WRAP_S,Ce[C.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,Ce[C.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,Ce[C.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,ot[W]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,ot[te]),C.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,ze[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ht||C.minFilter!==Lu&&C.minFilter!==Ys||C.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function yt(L,C){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",E),A(C));let te=C.source,Q=d.get(te);Q===void 0&&(Q={},d.set(te,Q));let fe=G(C);if(fe!==L.__cacheKey){Q[fe]===void 0&&(Q[fe]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,W=!0),Q[fe].usedTimes++;let ge=Q[L.__cacheKey];ge!==void 0&&(Q[L.__cacheKey].usedTimes--,ge.usedTimes===0&&F(C)),L.__cacheKey=fe,L.__webglTexture=Q[fe].texture}return W}function ee(L,C,W){return Math.floor(Math.floor(L/W)/C)}function he(L,C,W,te){let fe=L.updateRanges;if(fe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,C.width,C.height,W,te,C.data);else{fe.sort((Re,k)=>Re.start-k.start);let ge=0;for(let Re=1;Re<fe.length;Re++){let k=fe[ge],J=fe[Re],ne=k.start+k.count,le=ee(J.start,C.width,4),ve=ee(k.start,C.width,4);J.start<=ne+1&&le===ve&&ee(J.start+J.count-1,C.width,4)===le?k.count=Math.max(k.count,J.start+J.count-k.start):(++ge,fe[ge]=J)}fe.length=ge+1;let K=n.getParameter(t.UNPACK_ROW_LENGTH),j=n.getParameter(t.UNPACK_SKIP_PIXELS),pe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,C.width);for(let Re=0,k=fe.length;Re<k;Re++){let J=fe[Re],ne=Math.floor(J.start/4),le=Math.ceil(J.count/4),ve=ne%C.width,Me=Math.floor(ne/C.width),Xe=le,ie=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(t.UNPACK_SKIP_ROWS,Me),n.texSubImage2D(t.TEXTURE_2D,0,ve,Me,Xe,ie,W,te,C.data)}L.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,K),n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,pe)}}function re(L,C,W){let te=t.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),C.isData3DTexture&&(te=t.TEXTURE_3D);let Q=yt(L,C),fe=C.source;n.bindTexture(te,L.__webglTexture,t.TEXTURE0+W);let ge=i.get(fe);if(fe.version!==ge.__version||Q===!0){if(n.activeTexture(t.TEXTURE0+W),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ie=vt.getPrimaries(vt.workingColorSpace),rt=C.colorSpace===Qi?null:vt.getPrimaries(C.colorSpace),ke=C.colorSpace===Qi||ie===rt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}n.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment);let j=b(C.image,!1,s.maxTextureSize);j=Ge(C,j);let pe=r.convert(C.format,C.colorSpace),Re=r.convert(C.type),k=M(C.internalFormat,pe,Re,C.normalized,C.colorSpace,C.isVideoTexture);it(te,C);let J,ne=C.mipmaps,le=C.isVideoTexture!==!0,ve=ge.__version===void 0||Q===!0,Me=fe.dataReady,Xe=S(C,j);if(C.isDepthTexture)k=x(C.format===Ai,C.type),ve&&(le?n.texStorage2D(t.TEXTURE_2D,1,k,j.width,j.height):n.texImage2D(t.TEXTURE_2D,0,k,j.width,j.height,0,pe,Re,null));else if(C.isDataTexture)if(ne.length>0){le&&ve&&n.texStorage2D(t.TEXTURE_2D,Xe,k,ne[0].width,ne[0].height);for(let ie=0,rt=ne.length;ie<rt;ie++)J=ne[ie],le?Me&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,J.width,J.height,pe,Re,J.data):n.texImage2D(t.TEXTURE_2D,ie,k,J.width,J.height,0,pe,Re,J.data);C.generateMipmaps=!1}else le?(ve&&n.texStorage2D(t.TEXTURE_2D,Xe,k,j.width,j.height),Me&&he(C,j,pe,Re)):n.texImage2D(t.TEXTURE_2D,0,k,j.width,j.height,0,pe,Re,j.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){le&&ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Xe,k,ne[0].width,ne[0].height,j.depth);for(let ie=0,rt=ne.length;ie<rt;ie++)if(J=ne[ie],C.format!==fi)if(pe!==null)if(le){if(Me)if(C.layerUpdates.size>0){let ke=Zu(J.width,J.height,C.format,C.type);for(let Se of C.layerUpdates){let ct=J.data.subarray(Se*ke/J.data.BYTES_PER_ELEMENT,(Se+1)*ke/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,Se,J.width,J.height,1,pe,ct)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,J.width,J.height,j.depth,pe,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ie,k,J.width,J.height,j.depth,0,J.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Me&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,J.width,J.height,j.depth,pe,Re,J.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ie,k,J.width,J.height,j.depth,0,pe,Re,J.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{le&&ve&&n.texStorage2D(t.TEXTURE_2D,Xe,k,ne[0].width,ne[0].height);for(let ie=0,rt=ne.length;ie<rt;ie++)J=ne[ie],C.format!==fi?pe!==null?le?Me&&n.compressedTexSubImage2D(t.TEXTURE_2D,ie,0,0,J.width,J.height,pe,J.data):n.compressedTexImage2D(t.TEXTURE_2D,ie,k,J.width,J.height,0,J.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Me&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,J.width,J.height,pe,Re,J.data):n.texImage2D(t.TEXTURE_2D,ie,k,J.width,J.height,0,pe,Re,J.data)}else if(C.isDataArrayTexture)if(le){if(ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Xe,k,j.width,j.height,j.depth),Me)if(C.layerUpdates.size>0){let ie=Zu(j.width,j.height,C.format,C.type);for(let rt of C.layerUpdates){let ke=j.data.subarray(rt*ie/j.data.BYTES_PER_ELEMENT,(rt+1)*ie/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,rt,j.width,j.height,1,pe,Re,ke)}C.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pe,Re,j.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,k,j.width,j.height,j.depth,0,pe,Re,j.data);else if(C.isData3DTexture)le?(ve&&n.texStorage3D(t.TEXTURE_3D,Xe,k,j.width,j.height,j.depth),Me&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pe,Re,j.data)):n.texImage3D(t.TEXTURE_3D,0,k,j.width,j.height,j.depth,0,pe,Re,j.data);else if(C.isFramebufferTexture){if(ve)if(le)n.texStorage2D(t.TEXTURE_2D,Xe,k,j.width,j.height);else{let ie=j.width,rt=j.height;for(let ke=0;ke<Xe;ke++)n.texImage2D(t.TEXTURE_2D,ke,k,ie,rt,0,pe,Re,null),ie>>=1,rt>>=1}}else if(C.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let ie=t.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ie){ie.appendChild(j),c.add(C),ie.onpaint=ct=>{let Kt=ct.changedElements;for(let ei of c)Kt.includes(ei.image)&&(ei.needsUpdate=!0)},ie.requestPaint();return}let rt;try{rt=ie.getElementImageDefaultSize(j)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;ie.requestPaint();return}let ke=Math.ceil(rt.width),Se=Math.ceil(rt.height);if(ke===0||Se===0)return;(ve||L.__width!==ke||L.__height!==Se)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,ke,Se,0,t.RGBA,t.UNSIGNED_BYTE,null),L.__width=ke,L.__height=Se),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,j,{width:ke,height:Se}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ne.length>0){if(le&&ve){let ie=Je(ne[0]);n.texStorage2D(t.TEXTURE_2D,Xe,k,ie.width,ie.height)}for(let ie=0,rt=ne.length;ie<rt;ie++)J=ne[ie],le?Me&&n.texSubImage2D(t.TEXTURE_2D,ie,0,0,pe,Re,J):n.texImage2D(t.TEXTURE_2D,ie,k,pe,Re,J);C.generateMipmaps=!1}else if(le){if(ve){let ie=Je(j);n.texStorage2D(t.TEXTURE_2D,Xe,k,ie.width,ie.height)}Me&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,pe,Re,j)}else n.texImage2D(t.TEXTURE_2D,0,k,pe,Re,j);v(C)&&C.mipmapsAutoUpdate===!0&&_(te),ge.__version=fe.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function be(L,C,W){if(C.image.length!==6)return;let te=yt(L,C),Q=C.source;n.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+W);let fe=i.get(Q);if(Q.version!==fe.__version||te===!0){n.activeTexture(t.TEXTURE0+W);let ge=vt.getPrimaries(vt.workingColorSpace),K=C.colorSpace===Qi?null:vt.getPrimaries(C.colorSpace),j=C.colorSpace===Qi||ge===K?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pe=C.isCompressedTexture||C.image[0].isCompressedTexture,Re=C.image[0]&&C.image[0].isDataTexture,k=[];for(let Se=0;Se<6;Se++)!pe&&!Re?k[Se]=b(C.image[Se],!0,s.maxCubemapSize):k[Se]=Re?C.image[Se].image:C.image[Se],k[Se]=Ge(C,k[Se]);let J=k[0],ne=r.convert(C.format,C.colorSpace),le=r.convert(C.type),ve=M(C.internalFormat,ne,le,C.normalized,C.colorSpace),Me=C.isVideoTexture!==!0,Xe=fe.__version===void 0||te===!0,ie=Q.dataReady,rt=S(C,J);it(t.TEXTURE_CUBE_MAP,C);let ke;if(C.isDepthTexture){if(ve=x(C.format===Ai,C.type),Xe)if(Me)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let Se=0;Se<6;Se++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,J.width,J.height,0,ne,le,null)}else if(pe){Me&&Xe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,rt,ve,J.width,J.height);for(let Se=0;Se<6;Se++){ke=k[Se].mipmaps;for(let ct=0;ct<ke.length;ct++){let Kt=ke[ct];C.format!==fi?ne!==null?Me?ie&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,0,0,Kt.width,Kt.height,ne,Kt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,ve,Kt.width,Kt.height,0,Kt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,0,0,Kt.width,Kt.height,ne,le,Kt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,ve,Kt.width,Kt.height,0,ne,le,Kt.data)}}}else{if(ke=C.mipmaps,Me&&Xe){ke.length>0&&rt++;let Se=Je(k[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,rt,ve,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Re){Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,k[Se].width,k[Se].height,ne,le,k[Se].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,k[Se].width,k[Se].height,0,ne,le,k[Se].data);for(let ct=0;ct<ke.length;ct++){let ei=ke[ct].image[Se].image;Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,0,0,ei.width,ei.height,ne,le,ei.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,ve,ei.width,ei.height,0,ne,le,ei.data)}}else{Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ne,le,k[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,ne,le,k[Se]);for(let ct=0;ct<ke.length;ct++){let Kt=ke[ct];Me?ie&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,0,0,ne,le,Kt.image[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,ve,ne,le,Kt.image[Se])}}}v(C)&&C.mipmapsAutoUpdate===!0&&_(t.TEXTURE_CUBE_MAP),fe.__version=Q.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function de(L,C,W,te,Q,fe){let ge=r.convert(W.format,W.colorSpace),K=r.convert(W.type),j=M(W.internalFormat,ge,K,W.normalized,W.colorSpace),pe=i.get(C),Re=i.get(W);if(Re.__renderTarget=C,!pe.__hasExternalTextures){let k=Math.max(1,C.width>>fe),J=Math.max(1,C.height>>fe);Q===t.TEXTURE_3D||Q===t.TEXTURE_2D_ARRAY?n.texImage3D(Q,fe,j,k,J,C.depth,0,ge,K,null):n.texImage2D(Q,fe,j,k,J,0,ge,K,null)}n.bindFramebuffer(t.FRAMEBUFFER,L),oe(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,Q,Re.__webglTexture,0,wt(C)):(Q===t.TEXTURE_2D||Q>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,Q,Re.__webglTexture,fe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ye(L,C,W){if(t.bindRenderbuffer(t.RENDERBUFFER,L),C.depthBuffer){let te=C.depthTexture,Q=te&&te.isDepthTexture?te.type:null,fe=x(C.stencilBuffer,Q),ge=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;oe(C)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,wt(C),fe,C.width,C.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,wt(C),fe,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,fe,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ge,t.RENDERBUFFER,L)}else{let te=C.textures;for(let Q=0;Q<te.length;Q++){let fe=te[Q],ge=r.convert(fe.format,fe.colorSpace),K=r.convert(fe.type),j=M(fe.internalFormat,ge,K,fe.normalized,fe.colorSpace);oe(C)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,wt(C),j,C.width,C.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,wt(C),j,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,j,C.width,C.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Le(L,C,W){let te=C.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(C.depthTexture);Q.__renderTarget=C;let fe=te?C.depthTexture.image[0]:C.depthTexture.image;(!Q.__webglTexture||fe.width!==C.width||fe.height!==C.height)&&(fe.width=C.width,fe.height=C.height,C.depthTexture.needsUpdate=!0),te?ce(C.depthTexture,0):ae(C.depthTexture,0);let ge=Q.__webglTexture,K=wt(C),j=te?t.TEXTURE_CUBE_MAP_POSITIVE_X+W:t.TEXTURE_2D,pe=C.depthTexture.format===Ai?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(C.depthTexture.format===_i)oe(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,j,ge,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,pe,j,ge,0);else if(C.depthTexture.format===Ai)oe(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,j,ge,0,K):t.framebufferTexture2D(t.FRAMEBUFFER,pe,j,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(L){let C=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let te=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),te){let Q=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),C.__depthDisposeCallback=Q}C.__boundDepthTexture=te}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(W)for(let te=0;te<6;te++)Le(C.__webglFramebuffer[te],L,te);else L.texture.mipmaps.length>0?Le(C.__webglFramebuffer[0],L,0):Le(C.__webglFramebuffer,L,0);else if(W){C.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[te]),C.__webglDepthbuffer[te]===void 0)C.__webglDepthbuffer[te]=t.createRenderbuffer(),Ye(C.__webglDepthbuffer[te],L,!1);else{let Q=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=C.__webglDepthbuffer[te];t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,fe)}}else if(L.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=t.createRenderbuffer(),Ye(C.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=C.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,fe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ut(L,C,W){let te=i.get(L);C!==void 0&&de(te.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),W!==void 0&&st(L)}function _t(L){let C=L.texture,W=i.get(L),te=i.get(C);L.addEventListener("dispose",I),A(L);let Q=L.textures,fe=L.isWebGLCubeRenderTarget===!0,ge=Q.length>1;if(ge||(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=C.version,a.memory.textures++),fe){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(C.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let j=0;j<C.mipmaps.length;j++)W.__webglFramebuffer[K][j]=t.createFramebuffer()}else W.__webglFramebuffer[K]=t.createFramebuffer()}else{if(C.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<C.mipmaps.length;K++)W.__webglFramebuffer[K]=t.createFramebuffer()}else W.__webglFramebuffer=t.createFramebuffer();if(ge)for(let K=0,j=Q.length;K<j;K++){let pe=i.get(Q[K]);pe.__webglTexture===void 0&&(pe.__webglTexture=t.createTexture(),a.memory.textures++)}if(L.samples>0&&oe(L)===!1){W.__webglMultisampledFramebuffer=t.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];W.__webglColorRenderbuffer[K]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let pe=r.convert(j.format,j.colorSpace),Re=r.convert(j.type),k=M(j.internalFormat,pe,Re,j.normalized,j.colorSpace,L.isXRRenderTarget===!0),J=wt(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,k,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+K,t.RENDERBUFFER,W.__webglColorRenderbuffer[K])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=t.createRenderbuffer(),Ye(W.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(fe){n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),it(t.TEXTURE_CUBE_MAP,C);for(let K=0;K<6;K++)if(C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)de(W.__webglFramebuffer[K][j],L,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else de(W.__webglFramebuffer[K],L,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);v(C)?_(t.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),n.unbindTexture()}else if(ge){for(let K=0,j=Q.length;K<j;K++){let pe=Q[K],Re=i.get(pe),k=t.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(k=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(k,Re.__webglTexture),it(k,pe),de(W.__webglFramebuffer,L,pe,t.COLOR_ATTACHMENT0+K,k,0),v(pe)&&_(k)}n.unbindTexture()}else{let K=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(K=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(K,te.__webglTexture),it(K,C),C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)de(W.__webglFramebuffer[j],L,C,t.COLOR_ATTACHMENT0,K,j);else de(W.__webglFramebuffer,L,C,t.COLOR_ATTACHMENT0,K,0);v(C)?_(K):C.mipmaps.length>0&&t.texParameteri(K,t.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),n.unbindTexture()}L.depthBuffer&&st(L)}function O(L){let C=L.textures;for(let W=0,te=C.length;W<te;W++){let Q=C[W];if(v(Q)&&Q.mipmapsAutoUpdate===!0){let fe=w(L),ge=i.get(Q).__webglTexture;n.bindTexture(fe,ge),_(fe),n.unbindTexture()}}}let qt=[];function lt(L){if(L.samples>0){if(oe(L)===!1){let C=L.textures,W=L.width,te=L.height,Q=t.COLOR_BUFFER_BIT,fe=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=i.get(L),K=C.length>1;if(K)for(let pe=0;pe<C.length;pe++)n.bindFramebuffer(t.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ge.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let pe=0;pe<C.length;pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=t.STENCIL_BUFFER_BIT)),K){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let Re=i.get(C[pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Re,0)}t.blitFramebuffer(0,0,W,te,0,0,W,te,Q,t.NEAREST),l===!0&&(qt.length=0,qt.push(t.COLOR_ATTACHMENT0+pe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&qt.push(fe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,qt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),K)for(let pe=0;pe<C.length;pe++){n.bindFramebuffer(t.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);let Re=i.get(C[pe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ge.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,Re,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let C=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[C])}}}function wt(L){return Math.min(s.maxSamples,L.samples)}function oe(L){let C=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function $t(L){let C=a.render.frame;u.get(L)!==C&&(u.set(L,C),L.update())}function Ge(L,C){let W=L.colorSpace,te=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Ra&&W!==Qi&&(vt.getTransfer(W)===Ct?(te!==fi||Q!==Dn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",W)),C}function Je(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=Fe,this.resetTextureUnits=Z,this.getTextureUnits=se,this.setTextureUnits=_e,this.setTexture2D=ae,this.setTexture2DArray=me,this.setTexture3D=Ne,this.setTextureCube=ce,this.rebindTextures=ut,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=de,this.useMultisampledRTT=oe,this.dispose=N}function xM(t,e){function n(i,s=Qi){let r,a=vt.getTransfer(s);if(i===Dn)return t.UNSIGNED_BYTE;if(i===fc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===dc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===ku)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Uu)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Du)return t.BYTE;if(i===Nu)return t.SHORT;if(i===Qr)return t.UNSIGNED_SHORT;if(i===uc)return t.INT;if(i===hi)return t.UNSIGNED_INT;if(i===Wn)return t.FLOAT;if(i===ui)return t.HALF_FLOAT;if(i===Fu)return t.ALPHA;if(i===Ou)return t.RGB;if(i===fi)return t.RGBA;if(i===_i)return t.DEPTH_COMPONENT;if(i===Ai)return t.DEPTH_STENCIL;if(i===pc)return t.RED;if(i===mc)return t.RED_INTEGER;if(i===gs)return t.RG;if(i===gc)return t.RG_INTEGER;if(i===yc)return t.RGBA_INTEGER;if(i===co||i===ho||i===uo||i===fo)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xc||i===vc||i===_c||i===bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mc||i===Sc||i===wc||i===Tc||i===Ac||i===po||i===Ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mc||i===Sc)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tc)return r.COMPRESSED_R11_EAC;if(i===Ac)return r.COMPRESSED_SIGNED_R11_EAC;if(i===po)return r.COMPRESSED_RG11_EAC;if(i===Ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cc||i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Nc||i===kc||i===Uc||i===Fc||i===Oc||i===Bc||i===zc||i===Wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ic)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vc||i===Gc||i===Hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vc)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xc||i===qc||i===mo||i===$c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zs?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}function MM(t,e){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,qu(t)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,v,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),c(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,v):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m),v=b.envMap,_=b.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(bM.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Lm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=v*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function c(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function SM(t,e,n,i){let s={},r={};function a(b,v){let _=v.program;i.uniformBlockBinding(b,_,s[b.id])}function o(b,v){let _=s[b.id];_===void 0&&(p(b),_=l(b),s[b.id]=_,b.addEventListener("dispose",g));let w=v.program;i.updateUBOMapping(b,w);let M=e.render.frame;r[b.id]!==M&&(h(b),r[b.id]=M)}function l(b){let v=t.createBuffer(),_=b.__size,w=b.usage;return t.bindBuffer(t.UNIFORM_BUFFER,v),t.bufferData(t.UNIFORM_BUFFER,_,w),t.bindBuffer(t.UNIFORM_BUFFER,null),v}function h(b){let v=s[b.id],_=b.uniforms,w=b.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let M=0,x=_.length;M<x;M++){let S=_[M];if(Array.isArray(S))for(let A=0,T=S.length;A<T;A++)u(S[A],M,A,w);else u(S,M,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(b,v,_,w){if(f(b,v,_,w)===!0){let M=b.__offset,x=b.value;if(Array.isArray(x)){let S=0;for(let A=0;A<x.length;A++){let T=x[A],E=y(T,!0);c(T,b.__data,S),S+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else c(x,b.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,M,b.__data)}}function c(b,v,_){typeof b=="number"||typeof b=="boolean"?v[_]=b:b.isMatrix3?(v[_]=b.elements[0],v[_+1]=b.elements[1],v[_+2]=b.elements[2],v[_+3]=0,v[_+4]=b.elements[3],v[_+5]=b.elements[4],v[_+6]=b.elements[5],v[_+7]=0,v[_+8]=b.elements[6],v[_+9]=b.elements[7],v[_+10]=b.elements[8],v[_+11]=0):ArrayBuffer.isView(b)?v.set(b.subarray(0,v.length-_),_):b.toArray(v,_)}function f(b,v,_,w){let M=b.value,x=v+"_"+_;if(Array.isArray(M)){w[x]===void 0&&(w[x]=[]);let S=w[x],A=!1;for(let T=0;T<M.length;T++)d(M[T],S,T)===!0&&(A=!0);return A}return d(M,w,x)}function d(b,v,_){if(v[_]===void 0)return typeof b=="number"||typeof b=="boolean"?v[_]=b:ArrayBuffer.isView(b)?v[_]=b.slice():v[_]=b.clone(),!0;{let w=v[_];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return v[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function p(b){let v=b.uniforms,_=0,w=16;for(let x=0,S=v.length;x<S;x++){let A=Array.isArray(v[x])?v[x]:[v[x]];for(let T=0,E=A.length;T<E;T++){let I=A[T],P=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(v[x])||Array.isArray(I.value),N=_;for(let F=0,$=P.length;F<$;F++){let H=P[F],Z=y(H,D),se=_%w,_e=se%Z.boundary,Fe=se+_e;_+=_e,Fe!==0&&w-Fe<Z.storage&&(_+=w-Fe),F===0&&(N=_),_+=Z.storage}let U=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new U((_-N)/Float32Array.BYTES_PER_ELEMENT),I.__offset=N}}let M=_%w;return M>0&&(_+=w-M),b.__size=_,b.__cache={},this}function y(b,v){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",b),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(b){let v=b.target;v.removeEventListener("dispose",g),t.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let b in s)t.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}function TM(){return Ei===null&&(Ei=new Oa(wM,16,16,gs,ui),Ei.name="DFG_LUT",Ei.minFilter=Cn,Ei.magFilter=Cn,Ei.wrapS=xi,Ei.wrapT=xi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var By,zy,Wy,Vy,Gy,Hy,Xy,qy,$y,Yy,Zy,Jy,Ky,jy,Qy,ex,tx,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,fx,dx,px,mx,gx,yx,xx,vx,_x,bx,Mx,Sx,wx,Tx,Ax,Ex,Cx,Rx,Px,Ix,Lx,Dx,Nx,kx,Ux,Fx,Ox,Bx,zx,Wx,Vx,Gx,Hx,Xx,qx,$x,Yx,Zx,Jx,Kx,jx,Qx,ev,tv,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,fv,dv,pv,mv,gv,yv,xv,vv,_v,bv,Mv,Sv,wv,Tv,Av,Ev,Cv,Rv,Pv,Iv,Lv,Dv,Nv,kv,Uv,Fv,Ov,Bv,zv,Wv,Vv,Gv,Hv,Xv,qv,$v,Yv,Zv,Jv,Kv,jv,Qv,e_,t_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,f_,d_,p_,m_,g_,y_,ht,xo,jc,x_,im,v_,Qu,Te,Ci,Jc,b_,Sm,sm,E_,C_,wm,Tm,R_,P_,I_,eh,V_,Am,Em,Cm,Rm,Pm,Im,rm,am,om,lm,cm,ef,tf,nf,Ku,ta,Ib,Lb,fm,Ub,Kc,Vb,Hb,qb,Yb,Jb,Qb,rf,af,oM,uM,fM,dM,pM,bm,go,ju,vM,_M,of,lf,bM,Lm,wM,Ei,th,cf=kt(()=>{Ju();Ju();By=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zy=`#ifdef USE_ALPHAHASH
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
#endif`,Wy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xy=`#ifdef USE_AOMAP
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
#endif`,qy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$y=`#ifdef USE_BATCHING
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
#endif`,Yy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ky=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jy=`#ifdef USE_IRIDESCENCE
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
#endif`,Qy=`#ifdef USE_BUMPMAP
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lx=`#define PI 3.141592653589793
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
} // validated`,cx=`vec3 transformedNormal = objectNormal;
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
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,px="gl_FragColor = linearToOutputTexel( gl_FragColor );",mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tx=`#ifdef USE_GRADIENTMAP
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
}`,Ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Px=`#ifdef USE_ANISOTROPY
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
#endif`,Ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kx=`PhysicalMaterial material;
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
#endif`,Ux=`uniform sampler2D dfgLUT;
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
}`,Fx=`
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
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yx=`#if defined( USE_POINTS_UV )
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
#endif`,Zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ev=`#ifdef USE_MORPHTARGETS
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
#endif`,tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ov=`#ifdef USE_NORMALMAP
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
#endif`,lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sv=`float getShadowMask() {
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
}`,wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tv=`#ifdef USE_SKINNING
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
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bv=`uniform sampler2D t2D;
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`uniform float backgroundBlurriness;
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`#include <common>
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
}`,Xv=`#if DEPTH_PACKING == 3200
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
}`,qv=`#define DISTANCE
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
}`,$v=`#define DISTANCE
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`uniform float scale;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Qv=`uniform vec3 diffuse;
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
}`,e_=`#define LAMBERT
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
}`,t_=`#define LAMBERT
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
}`,n_=`#define MATCAP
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
}`,i_=`#define MATCAP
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
}`,s_=`#define NORMAL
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
}`,r_=`#define NORMAL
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
}`,a_=`#define PHONG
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
}`,o_=`#define PHONG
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
}`,l_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
}`,h_=`#define TOON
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
}`,u_=`#define TOON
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
}`,f_=`uniform float size;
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
}`,d_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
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
}`,g_=`uniform float rotation;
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
}`,y_=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:By,alphahash_pars_fragment:zy,alphamap_fragment:Wy,alphamap_pars_fragment:Vy,alphatest_fragment:Gy,alphatest_pars_fragment:Hy,aomap_fragment:Xy,aomap_pars_fragment:qy,batching_pars_vertex:$y,batching_vertex:Yy,begin_vertex:Zy,beginnormal_vertex:Jy,bsdfs:Ky,iridescence_fragment:jy,bumpmap_pars_fragment:Qy,clipping_planes_fragment:ex,clipping_planes_pars_fragment:tx,clipping_planes_pars_vertex:nx,clipping_planes_vertex:ix,color_fragment:sx,color_pars_fragment:rx,color_pars_vertex:ax,color_vertex:ox,common:lx,defaultnormal_vertex:cx,displacementmap_pars_vertex:hx,displacementmap_vertex:ux,emissivemap_fragment:fx,emissivemap_pars_fragment:dx,colorspace_fragment:px,colorspace_pars_fragment:mx,envmap_fragment:gx,envmap_common_pars_fragment:yx,envmap_pars_fragment:xx,envmap_pars_vertex:vx,envmap_physical_pars_fragment:Px,envmap_vertex:_x,fog_vertex:bx,fog_pars_vertex:Mx,fog_fragment:Sx,fog_pars_fragment:wx,gradientmap_pars_fragment:Tx,lightmap_pars_fragment:Ax,lights_lambert_fragment:Ex,lights_lambert_pars_fragment:Cx,lights_pars_begin:Rx,lights_toon_fragment:Ix,lights_toon_pars_fragment:Lx,lights_phong_fragment:Dx,lights_phong_pars_fragment:Nx,lights_physical_fragment:kx,lights_physical_pars_fragment:Ux,lights_fragment_begin:Fx,lights_fragment_maps:Ox,lights_fragment_end:Bx,lightprobes_pars_fragment:zx,logdepthbuf_fragment:Wx,logdepthbuf_pars_fragment:Vx,logdepthbuf_pars_vertex:Gx,logdepthbuf_vertex:Hx,map_fragment:Xx,map_pars_fragment:qx,map_particle_fragment:$x,map_particle_pars_fragment:Yx,metalnessmap_fragment:Zx,metalnessmap_pars_fragment:Jx,morphinstance_vertex:Kx,morphcolor_vertex:jx,morphnormal_vertex:Qx,morphtarget_pars_vertex:ev,morphtarget_vertex:tv,normal_fragment_begin:nv,normal_fragment_maps:iv,normal_pars_fragment:sv,normal_pars_vertex:rv,normal_vertex:av,normalmap_pars_fragment:ov,clearcoat_normal_fragment_begin:lv,clearcoat_normal_fragment_maps:cv,clearcoat_pars_fragment:hv,iridescence_pars_fragment:uv,opaque_fragment:fv,packing:dv,premultiplied_alpha_fragment:pv,project_vertex:mv,dithering_fragment:gv,dithering_pars_fragment:yv,roughnessmap_fragment:xv,roughnessmap_pars_fragment:vv,shadowmap_pars_fragment:_v,shadowmap_pars_vertex:bv,shadowmap_vertex:Mv,shadowmask_pars_fragment:Sv,skinbase_vertex:wv,skinning_pars_vertex:Tv,skinning_vertex:Av,skinnormal_vertex:Ev,specularmap_fragment:Cv,specularmap_pars_fragment:Rv,tonemapping_fragment:Pv,tonemapping_pars_fragment:Iv,transmission_fragment:Lv,transmission_pars_fragment:Dv,uv_pars_fragment:Nv,uv_pars_vertex:kv,uv_vertex:Uv,worldpos_vertex:Fv,background_vert:Ov,background_frag:Bv,backgroundCube_vert:zv,backgroundCube_frag:Wv,cube_vert:Vv,cube_frag:Gv,depth_vert:Hv,depth_frag:Xv,distance_vert:qv,distance_frag:$v,equirect_vert:Yv,equirect_frag:Zv,linedashed_vert:Jv,linedashed_frag:Kv,meshbasic_vert:jv,meshbasic_frag:Qv,meshlambert_vert:e_,meshlambert_frag:t_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:s_,meshnormal_frag:r_,meshphong_vert:a_,meshphong_frag:o_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:h_,meshtoon_frag:u_,points_vert:f_,points_frag:d_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:y_},xo=class extends On{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new za(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:Js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:qs});r.uniforms.tEquirect.value=n;let a=new Jt(s,r),o=n.minFilter;return n.minFilter===Ys&&(n.minFilter=Cn),new Jr(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},jc=class{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new Jt(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===ji||e.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=nm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=n;let a=e.width>>n;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};x_=256,im=256,v_=512,Qu=class{constructor(e){this._cubeMapGenerator=new jc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){let s=n*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zc(6/r),16),x_),o=Math.min(2*a,im),l=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Qc(a,!1,!1),i.texture.minFilter=Cn);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=__());let f=this._blurMaterial.uniforms;return f.envMap.value=c.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(c.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let n=e.image,s=e.mapping===ji||e.mapping===ms?n[0].width||n[0].image.width:n.width/8,r=Math.min(Math.max(Zc(s),im),v_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Te={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Ci={basic:{uniforms:Sn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Sn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Sn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Sn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Sn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new je(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Sn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Sn([Te.points,Te.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Sn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Sn([Te.common,Te.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Sn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Sn([Te.sprite,Te.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Sn([Te.common,Te.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Sn([Te.lights,Te.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Ci.physical={uniforms:Sn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};Jc={r:0,b:0,g:0},b_=new Rt,Sm=new Ke;Sm.set(-1,0,0,0,1,0,0,0,1);sm=256,E_=3,C_=20,wm=256,Tm=16,R_=3,P_=new z,I_=new je,eh=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=P_}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);let c=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(I_));let g=new Jr(i,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=c,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=y,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,n)),this._applyPMREM(h),h}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(sm,Zc(e))}_fromTexture(e,n){e.mapping===ji||e.mapping===ms?this._setSize(e.image.length===0?sm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=Qc(e,!1,!1),i=Math.log2(e)-E_;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qc(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=L_(),this._integrationMaterial=D_());let n=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/Tm);for(let a=0;a<=i;a++){let o=t.lodToRoughness(a,i);if(a>i-R_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(wm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=N_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};V_={[wu]:"LINEAR_TONE_MAPPING",[Tu]:"REINHARD_TONE_MAPPING",[Au]:"CINEON_TONE_MAPPING",[Eu]:"ACES_FILMIC_TONE_MAPPING",[Ru]:"AGX_TONE_MAPPING",[Pu]:"NEUTRAL_TONE_MAPPING",[Cu]:"CUSTOM_TONE_MAPPING"};Am=new Rn,Em=new Ji(1,1),Cm=new Wa(1),Rm=new La,Pm=new Bl,Im=new za,rm=[],am=[],om=new Float32Array(16),lm=new Float32Array(9),cm=new Float32Array(4);ef=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=cb(n.type)}},tf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Rb(n.type)}},nf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},Ku=/(\w+)(\])?(\[|\.)?/g;ta=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);Pb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};Ib=37297,Lb=0;fm=new Ke;Ub={[wu]:"Linear",[Tu]:"Reinhard",[Au]:"Cineon",[Eu]:"ACESFilmic",[Ru]:"AgX",[Pu]:"Neutral",[Cu]:"Custom"};Kc=new z;Vb=/^[ \t]*#include +<([\w\d./]+)>/gm;Hb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;qb={[Xs]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};Yb={[ms]:"ENVMAP_MODE_REFRACTION"};Jb={[Su]:"ENVMAP_BLENDING_MULTIPLY",[Ip]:"ENVMAP_BLENDING_MIX",[Lp]:"ENVMAP_BLENDING_ADD"};Qb=0,rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new af(e),n.set(e,i)),i}},af=class{constructor(e){this.id=Qb++,this.code=e,this.usedTimes=0}};oM=0;uM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fM=`uniform sampler2D shadow_pass;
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
}`,dM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],pM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],bm=new Rt,go=new z,ju=new z;vM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_M=`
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

}`,of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new Va(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Zn({vertexShader:vM,fragmentShader:_M,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Jt(new Ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lf=class extends bi{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,c=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",g=new of,m={},b=n.getContextAttributes(),v=null,_=null,w=[],M=[],x=new ue,S=null,A=null,T=new En;T.viewport=new Ut;let E=new En;E.viewport=new Ut;let I=[T,E],P=new cc,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ae=w[G];return ae===void 0&&(ae=new Xr,w[G]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(G){let ae=w[G];return ae===void 0&&(ae=new Xr,w[G]=ae),ae.getGripSpace()},this.getHand=function(G){let ae=w[G];return ae===void 0&&(ae=new Xr,w[G]=ae),ae.getHandSpace()};function U(G){let ae=M.indexOf(G.inputSource);if(ae===-1)return;let me=w[ae];me!==void 0&&(me.update(G.inputSource,G.frame,h||a),me.dispatchEvent({type:G.type,data:G.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",$);for(let G=0;G<w.length;G++){let ae=M[G];ae!==null&&(M[G]=null,w[G].disconnect(ae))}D=null,N=null,g.reset();for(let G in m)delete m[G];if(e.setRenderTarget(v),d=null,f=null,c=null,s=null,_=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),A!==null){let G=A.camera;G.fov=A.fov,G.zoom=A.zoom,G.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(G){h=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return c===null&&y&&(c=new XRWebGLBinding(s,n)),c},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",$),b.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ne=null,ce=null;b.depth&&(ce=b.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,me=b.stencil?Ai:_i,Ne=b.stencil?Zs:hi);let Ce={colorFormat:n.RGBA8,depthFormat:ce,scaleFactor:r};c=this.getBinding(),f=c.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new On(f.textureWidth,f.textureHeight,{format:fi,type:Dn,depthTexture:new Ji(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,n,me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new On(d.framebufferWidth,d.framebufferHeight,{format:fi,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(G){for(let ae=0;ae<G.removed.length;ae++){let me=G.removed[ae],Ne=M.indexOf(me);Ne>=0&&(M[Ne]=null,w[Ne].disconnect(me))}for(let ae=0;ae<G.added.length;ae++){let me=G.added[ae],Ne=M.indexOf(me);if(Ne===-1){for(let Ce=0;Ce<w.length;Ce++)if(Ce>=M.length){M.push(me),Ne=Ce;break}else if(M[Ce]===null){M[Ce]=me,Ne=Ce;break}if(Ne===-1)break}let ce=w[Ne];ce&&ce.connect(me)}}function H(G,ae){ae===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ae.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ae=G.near,me=G.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(me=g.depthFar)),P.near=E.near=T.near=ae,P.far=E.far=T.far=me,(D!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,N=P.far),P.layers.mask=G.layers.mask|6,T.layers.mask=P.layers.mask&-5,E.layers.mask=P.layers.mask&-3;let Ne=G.parent,ce=P.cameras;H(P,Ne);for(let Ce=0;Ce<ce.length;Ce++)H(ce[Ce],Ne);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&G.isPerspectiveCamera&&(A={camera:G,fov:G.fov,zoom:G.zoom}),Z(G,P,Ne)};function Z(G,ae,me){me===null?G.matrix.copy(ae.matrixWorld):(G.matrix.copy(me.matrixWorld),G.matrix.invert(),G.matrix.multiply(ae.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ae.projectionMatrix),G.projectionMatrixInverse.copy(ae.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ul*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(G){return m[G]};let se=null;function _e(G,ae){if(u=ae.getViewerPose(h||a),p=ae,u!==null){let me=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ne=!1;me.length!==P.cameras.length&&(P.cameras.length=0,Ne=!0);for(let ze=0;ze<me.length;ze++){let it=me[ze],yt=null;if(d!==null)yt=d.getViewport(it);else{let he=c.getViewSubImage(f,it);yt=he.viewport,ze===0&&(e.setRenderTargetTextures(_,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(_))}let ee=I[ze];ee===void 0&&(ee=new En,ee.layers.enable(ze),ee.viewport=new Ut,I[ze]=ee),ee.matrix.fromArray(it.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(it.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(yt.x,yt.y,yt.width,yt.height),ze===0&&(P.matrix.copy(ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ne===!0&&P.cameras.push(ee)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){c=i.getBinding();let ze=c.getDepthInformation(me[0]);ze&&ze.isValid&&ze.texture&&g.init(ze,s.renderState)}if(ce&&ce.includes("camera-access")&&y){e.state.unbindTexture(),c=i.getBinding();for(let ze=0;ze<me.length;ze++){let it=me[ze].camera;if(it){let yt=m[it];yt||(yt=new Va,m[it]=yt);let ee=c.getCameraImage(it);yt.sourceTexture=ee}}}}for(let me=0;me<w.length;me++){let Ne=M[me],ce=w[me];Ne!==null&&ce!==void 0&&ce.update(Ne,ae,h||a)}se&&se(G,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),p=null}let Fe=new Mm;Fe.setAnimationLoop(_e),this.setAnimationLoop=function(G){se=G},this.dispose=function(){}}},bM=new Rt,Lm=new Ke;Lm.set(-1,0,0,0,1,0,0,0,1);wM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;th=class{constructor(e={}){let{canvas:n=Gp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Dn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=d,g=new Set([yc,gc,mc]),m=new Set([Dn,hi,Qr,Zs,fc,dc]),b=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,x=[],S=[],A=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,I=null,P=null,D=null,N=null;this._outputColorSpace=mn;let U=0,F=0,$=null,H=-1,Z=null,se=new Ut,_e=new Ut,Fe=null,G=new je(0),ae=0,me=n.width,Ne=n.height,ce=1,Ce=null,ot=null,ze=new Ut(0,0,me,Ne),it=new Ut(0,0,me,Ne),yt=!1,ee=new cs,he=new Wl,re=!1,be=!1,de=new Rt,Ye=new z,Le=new Ut,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function _t(){return $===null?ce:1}let O=i;function qt(R,B){return n.getContext(R,B)}let lt,wt,oe,$t,Ge,Je,L,C,W,te,Q,fe,ge,K,j,pe,Re,k,J,ne,le,ve,Me;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",rt,!1),n.addEventListener("webglcontextrestored",ke,!1),n.addEventListener("webglcontextcreationerror",Se,!1),O===null){let B="webgl2";if(O=qt(B,R),O===null)throw qt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(R){throw n.removeEventListener("webglcontextlost",rt,!1),n.removeEventListener("webglcontextrestored",ke,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),He("WebGLRenderer: "+R.message),R}function Xe(){lt=new U_(O),lt.init(),le=new xM(O,lt),wt=new T_(O,lt,e,le),oe=new gM(O,lt),wt.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),P=O.createFramebuffer(),D=O.createFramebuffer(),N=O.createFramebuffer(),$t=new B_(O),Ge=new nM,Je=new yM(O,lt,oe,Ge,wt,le,$t),L=new k_(T),C=new Oy(O),ve=new S_(O,C),W=new F_(O,C,$t,ve),te=new W_(O,W,C,ve,$t),k=new z_(O,wt,Je),j=new A_(Ge),Q=new tM(T,L,lt,wt,ve,j),fe=new MM(T,Ge),ge=new sM,K=new hM(lt),Re=new M_(T,L,oe,te,p,l),pe=new mM(T,te,wt),Me=new SM(O,$t,wt,oe),J=new w_(O,lt,$t),ne=new O_(O,lt,$t),$t.programs=Q.programs,T.capabilities=wt,T.extensions=lt,T.properties=Ge,T.renderLists=ge,T.shadowMap=pe,T.state=oe,T.info=$t}y!==Dn&&(A=new G_(y,n.width,n.height,o,s,r));let ie=new lf(T,O);this.xr=ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(R){R===void 0||R===ce||(ce=R,this.setSize(me,Ne,!1))},this.getSize=function(R){return R.set(me,Ne)},this.setSize=function(R,B,Y=!0){if(ie.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}me=R,Ne=B,n.width=Math.floor(R*ce),n.height=Math.floor(B*ce),Y===!0&&(n.style.width=R+"px",n.style.height=B+"px"),A!==null&&A.setSize(n.width,n.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(me*ce,Ne*ce).floor()},this.setDrawingBufferSize=function(R,B,Y){me=R,Ne=B,ce=Y,n.width=Math.floor(R*Y),n.height=Math.floor(B*Y),A!==null&&A.setSize(n.width,n.height),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(y===Dn){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(se)},this.getViewport=function(R){return R.copy(ze)},this.setViewport=function(R,B,Y,V){R.isVector4?ze.set(R.x,R.y,R.z,R.w):ze.set(R,B,Y,V),oe.viewport(se.copy(ze).multiplyScalar(_t()).round())},this.getScissor=function(R){return R.copy(it)},this.setScissor=function(R,B,Y,V){R.isVector4?it.set(R.x,R.y,R.z,R.w):it.set(R,B,Y,V),oe.scissor(_e.copy(it).multiplyScalar(_t()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(R){oe.setScissorTest(yt=R)},this.setOpaqueSort=function(R){Ce=R},this.setTransparentSort=function(R){ot=R},this.getClearColor=function(R){return R.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,Y=!0){let V=0;if(R){let q=!1;if($!==null){let ye=$.texture.format;q=g.has(ye)}if(q){let ye=$.texture.type,Pe=m.has(ye),xe=Re.getClearColor(),Ae=Re.getClearAlpha(),Be=xe.r,Ze=xe.g,xt=xe.b;Pe?(b[0]=Be,b[1]=Ze,b[2]=xt,b[3]=Ae,O.clearBufferuiv(O.COLOR,0,b)):(v[0]=Be,v[1]=Ze,v[2]=xt,v[3]=Ae,O.clearBufferiv(O.COLOR,0,v))}else V|=O.COLOR_BUFFER_BIT}B&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){n.removeEventListener("webglcontextlost",rt,!1),n.removeEventListener("webglcontextrestored",ke,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),A!==null&&A.dispose(),Re.dispose(),ge.dispose(),K.dispose(),Je.dispose(),Ge.dispose(),L.dispose(),te.dispose(),W.dispose(),ve.dispose(),Me.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",xd),ie.removeEventListener("sessionend",vd),Ds.stop()};function rt(R){R.preventDefault(),Gu("WebGLRenderer: Context Lost."),E=!0}function ke(){Gu("WebGLRenderer: Context Restored."),E=!1;let R=$t.autoReset,B=pe.enabled,Y=pe.autoUpdate,V=pe.needsUpdate,q=pe.type;Xe(),$t.autoReset=R,pe.enabled=B,pe.autoUpdate=Y,pe.needsUpdate=V,pe.type=q}function Se(R){He("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ct(R){let B=R.target;B.removeEventListener("dispose",ct),Kt(B)}function Kt(R){ei(R),Ge.remove(R)}function ei(R){let B=Ge.get(R).programs;B!==void 0&&(B.forEach(function(Y){Q.releaseProgram(Y)}),(R.isShaderMaterial||R.isNodeMaterial)&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Y,V,q,ye){B===null&&(B=st);let Pe=q.isMesh&&q.matrixWorld.determinantAffine()<0,xe=pg(R,B,Y,V,q);oe.setMaterial(V,Pe);let Ae=Y.index,Be=1;if(V.wireframe===!0){if(Ae=W.getWireframeAttribute(Y),Ae===void 0)return;Be=2}let Ze=Y.drawRange,xt=Y.attributes.position,De=Ze.start*Be,pt=(Ze.start+Ze.count)*Be;ye!==null&&(De=Math.max(De,ye.start*Be),pt=Math.min(pt,(ye.start+ye.count)*Be)),Ae!==null?(De=Math.max(De,0),pt=Math.min(pt,Ae.count)):xt!=null&&(De=Math.max(De,0),pt=Math.min(pt,xt.count));let Yt=pt-De;if(Yt<0||Yt===1/0)return;ve.setup(q,V,xe,Y,Ae);let Nt,It=J;if(Ae!==null&&(Nt=C.get(Ae),It=ne,It.setIndex(Nt)),q.isMesh)V.wireframe===!0?(oe.setLineWidth(V.wireframeLinewidth*_t()),It.setMode(O.LINES)):It.setMode(O.TRIANGLES);else if(q.isLine){let vn=V.linewidth;vn===void 0&&(vn=1),oe.setLineWidth(vn*_t()),q.isLineSegments?It.setMode(O.LINES):q.isLineLoop?It.setMode(O.LINE_LOOP):It.setMode(O.LINE_STRIP)}else q.isPoints?It.setMode(O.POINTS):q.isSprite&&It.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))It.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let vn=q._multiDrawStarts,Ie=q._multiDrawCounts,An=q._multiDrawCount,Et=Ae?C.get(Ae).bytesPerElement:1,Ns=Ge.get(V).currentProgram.getUniforms();for(let _n=0;_n<An;_n++)Ns.setValue(O,"_gl_DrawID",_n),It.render(vn[_n]/Et,Ie[_n])}else if(q.isInstancedMesh)It.renderInstances(De,Yt,q.count);else if(Y.isInstancedBufferGeometry){let vn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ie=Math.min(Y.instanceCount,vn);It.renderInstances(De,Yt,Ie)}else It.render(De,Yt)};function yd(R,B,Y,V){I!==null&&R.isNodeMaterial&&I.setObject(V,R),re===!0&&j.setState(R,Y,!1),R.transparent===!0&&R.side===wi&&R.forceSinglePass===!1?(R.side=Pn,R.needsUpdate=!0,ya(R,B,V),R.side=ps,R.needsUpdate=!0,ya(R,B,V),R.side=wi):ya(R,B,V)}this.compile=function(R,B,Y=null){Y===null&&(Y=R),I!==null&&I.renderStart(R,B,Y),M=K.get(Y),M.init(B),S.push(M),Y.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),R!==Y&&R.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),be=this.localClippingEnabled,re=j.init(this.clippingPlanes,be),re===!0&&j.setGlobalState(this.clippingPlanes,B),I!==null&&pe.render(M.state.shadowsArray,Y,B);let V=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ye=q.material;if(ye)if(Array.isArray(ye))for(let Pe=0;Pe<ye.length;Pe++){let xe=ye[Pe];yd(xe,Y,B,q),V.add(xe)}else yd(ye,Y,B,q),V.add(ye)}),M=S.pop(),I!==null&&I.renderEnd(),V},this.compileAsync=function(R,B,Y=null){let V=this.compile(R,B,Y);return new Promise(q=>{function ye(){if(V.forEach(function(Pe){let Ae=Ge.get(Pe).currentProgram;(Ae===void 0||Ae.isReady())&&V.delete(Pe)}),V.size===0){q(R);return}setTimeout(ye,10)}lt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Lh=null;function fg(R){Lh&&Lh(R)}function xd(){Ds.stop()}function vd(){Ds.start()}let Ds=new Mm;Ds.setAnimationLoop(fg),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(R){Lh=R,ie.setAnimationLoop(R),R===null?Ds.stop():Ds.start()},ie.addEventListener("sessionstart",xd),ie.addEventListener("sessionend",vd),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;I!==null&&I.renderStart(R,B);let Y=ie.enabled===!0&&ie.isPresenting===!0,V=A!==null&&($===null||Y)&&A.begin(T,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(B),B=ie.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,B,$),M=K.get(R,S.length),M.init(B),M.state.textureUnits=Je.getTextureUnits(),S.push(M),de.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?he.setFromArrayCamera(B):ee.setFromProjectionMatrix(de,qn,B.reversedDepth),be=this.localClippingEnabled,re=j.init(this.clippingPlanes,be),w=ge.get(R,x.length),w.init(),x.push(w),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Pe=T.xr.getDepthSensingMesh();Pe!==null&&Dh(Pe,B,-1/0,T.sortObjects)}Dh(R,B,0,T.sortObjects),w.finish(),I!==null&&I.updateLights(M.state.lightsArray),T.sortObjects===!0&&w.sort(Ce,ot),ut=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,ut&&Re.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),re===!0&&j.beginShadows();let q=M.state.shadowsArray;if(pe.render(q,R,B),re===!0&&j.endShadows(),(V&&A.hasRenderPass())===!1){let Pe=w.opaque,xe=w.transmissive;if(M.setupLights(),B.isArrayCamera){let Ae=B.cameras;if(xe.length>0)for(let Be=0,Ze=Ae.length;Be<Ze;Be++){let xt=Ae[Be];bd(Pe,xe,R,xt)}ut&&Re.render(R);for(let Be=0,Ze=Ae.length;Be<Ze;Be++){let xt=Ae[Be];_d(w,R,xt,xt.viewport)}}else xe.length>0&&bd(Pe,xe,R,B),ut&&Re.render(R),_d(w,R,B)}$!==null&&F===0&&(Je.updateMultisampleRenderTarget($),Je.updateRenderTargetMipmap($)),V&&A.end(T),R.isScene===!0&&R.onAfterRender(T,R,B),ve.resetDefaultState(),H=-1,Z=null,S.pop(),S.length>0?(M=S[S.length-1],Je.setTextureUnits(M.state.textureUnits),re===!0&&j.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,I!==null&&I.renderEnd()};function Dh(R,B,Y,V){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Pe=B.isArrayCamera?he:ee;if(!R.frustumCulled||R.intersectsFrustum(Pe)){V&&Le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(de);let xe=te.update(R),Ae=R.material;Ae.visible&&w.push(R,xe,Ae,Y,Le.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){let Pe=B.isArrayCamera?he:ee;if(!R.frustumCulled||R.intersectsFrustum(Pe)){let xe=te.update(R),Ae=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Le.copy(R.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Le.copy(xe.boundingSphere.center)),Le.applyMatrix4(R.matrixWorld).applyMatrix4(de)),Array.isArray(Ae)){let Be=xe.groups;for(let Ze=0,xt=Be.length;Ze<xt;Ze++){let De=Be[Ze],pt=Ae[De.materialIndex];pt&&pt.visible&&w.push(R,xe,pt,Y,Le.z,De,B)}}else Ae.visible&&w.push(R,xe,Ae,Y,Le.z,null,B)}}}let ye=R.children;for(let Pe=0,xe=ye.length;Pe<xe;Pe++)Dh(ye[Pe],B,Y,V)}function _d(R,B,Y,V){let{opaque:q,transmissive:ye,transparent:Pe}=R;M.setupLightsView(Y),re===!0&&j.setGlobalState(T.clippingPlanes,Y),V&&oe.viewport(se.copy(V)),q.length>0&&Jo(q,B,Y),ye.length>0&&Jo(ye,B,Y),Pe.length>0&&Jo(Pe,B,Y),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function bd(R,B,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let De=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new On(1,1,{generateMipmaps:!0,type:De?ui:Dn,minFilter:Ys,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let ye=M.state.transmissionRenderTarget[V.id],Pe=V.viewport||se;ye.setSize(Pe.z*T.transmissionResolutionScale,Pe.w*T.transmissionResolutionScale);let xe=T.getRenderTarget(),Ae=T.getActiveCubeFace(),Be=T.getActiveMipmapLevel();T.setRenderTarget(ye),T.getClearColor(G),ae=T.getClearAlpha(),ae<1&&T.setClearColor(16777215,.5),T.clear(),ut&&Re.render(Y);let Ze=T.toneMapping;T.toneMapping=Ti;let xt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),re===!0&&j.setGlobalState(T.clippingPlanes,V),Jo(R,Y,V),Je.updateMultisampleRenderTarget(ye),Je.updateRenderTargetMipmap(ye),lt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let pt=0,Yt=B.length;pt<Yt;pt++){let Nt=B[pt],{object:It,geometry:vn,material:Ie,group:An}=Nt;if(Ie.side===wi&&It.layers.test(V.layers)){let Et=Ie.side;Ie.side=Pn,Ie.needsUpdate=!0,Md(It,Y,V,vn,Ie,An),Ie.side=Et,Ie.needsUpdate=!0,De=!0}}De===!0&&(Je.updateMultisampleRenderTarget(ye),Je.updateRenderTargetMipmap(ye))}T.setRenderTarget(xe,Ae,Be),T.setClearColor(G,ae),xt!==void 0&&(V.viewport=xt),T.toneMapping=Ze}function Jo(R,B,Y){let V=B.isScene===!0?B.overrideMaterial:null;for(let q=0,ye=R.length;q<ye;q++){let Pe=R[q],{object:xe,geometry:Ae,group:Be}=Pe,Ze=Pe.material;Ze.allowOverride===!0&&V!==null&&(Ze=V),xe.layers.test(Y.layers)&&Md(xe,B,Y,Ae,Ze,Be)}}function Md(R,B,Y,V,q,ye){I!==null&&q.isNodeMaterial&&I.setObject(R,q),R.onBeforeRender(T,B,Y,V,q,ye),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(T,B,Y,V,R,ye),q.transparent===!0&&q.side===wi&&q.forceSinglePass===!1?(q.side=Pn,q.needsUpdate=!0,T.renderBufferDirect(Y,B,V,q,R,ye),q.side=ps,q.needsUpdate=!0,T.renderBufferDirect(Y,B,V,q,R,ye),q.side=wi):T.renderBufferDirect(Y,B,V,q,R,ye),R.onAfterRender(T,B,Y,V,q,ye)}function Sd(R){let B=0;for(let Y of R)Y.texture!==null&&B++;return B}function ya(R,B,Y){B.isScene!==!0&&(B=st);let V=Ge.get(R),q=M.state.lights,ye=M.state.shadowsArray,Pe=q.state.version,xe=Q.getParameters(R,q.state,ye,B,Y,M.state.lightProbeGridArray),Ae=Q.getProgramCacheKey(xe),Be=V.programs;V.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;let Ze=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;V.envMap=L.get(R.envMap||V.environment,Ze),V.envMapRotation=V.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Be===void 0&&(R.addEventListener("dispose",ct),Be=new Map,V.programs=Be,V.programVariants=new Map);let xt=Be.get(Ae);if(xt!==void 0){if(V.currentProgram===xt&&V.lightsStateVersion===Pe)return Td(R,xe),xt}else xe.uniforms=Q.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,Y,xe),R.onBeforeCompile(xe,T),xt=Q.acquireProgram(xe,Ae),Be.set(Ae,xt),V.uniforms=xe.uniforms;let De=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(De.clippingPlanes=j.uniform),Td(R,xe),V.needsLights=gg(R),V.lightsStateVersion=Pe,V.needsLights&&(De.ambientLightColor.value=q.state.ambient,De.sunLights.value=q.state.sun,De.sunLightShadows.value=q.state.sunShadow,De.directionalLights.value=q.state.directional,De.directionalLightShadows.value=q.state.directionalShadow,De.spotLights.value=q.state.spot,De.spotLightShadows.value=q.state.spotShadow,De.rectAreaLights.value=q.state.rectArea,De.ltc_1.value=q.state.rectAreaLTC1,De.ltc_2.value=q.state.rectAreaLTC2,De.pointLights.value=q.state.point,De.pointLightShadows.value=q.state.pointShadow,De.hemisphereLights.value=q.state.hemi,De.sunShadowMatrix.value=q.state.sunShadowMatrix,De.sunShadowCascade.value=q.state.sunShadowCascade,De.directionalShadowMatrix.value=q.state.directionalShadowMatrix,De.spotLightMatrix.value=q.state.spotLightMatrix,De.spotLightMap.value=q.state.spotLightMap,De.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=Sd(M.state.lightProbeGridArray),V.currentProgram=xt,V.uniformsList=null,xt}function dg(R,B,Y,V,q){let ye=Ge.get(R),Pe=ye.currentProgram.id+","+V+","+q,xe=ye.programVariants.get(Pe);return xe===void 0?(xe=ya(R,B,Y),ye.programVariants.set(Pe,xe)):(ye.currentProgram=xe,ye.uniformsList=null,ye.outputColorSpace=V,ye.toneMapping=q),xe}function wd(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=ta.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Td(R,B){let Y=Ge.get(R);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function pg(R,B,Y,V,q){B.isScene!==!0&&(B=st),Je.resetTextureUnits();let ye=B.fog,Pe=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,xe=$===null?T.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:vt.workingColorSpace,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Be=L.get(V.envMap||Pe,Ae),Ze=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,xt=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),De=!!Y.morphAttributes.position,pt=!!Y.morphAttributes.normal,Yt=!!Y.morphAttributes.color,Nt=Ti;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Nt=T.toneMapping);let It=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,vn=It!==void 0?It.length:0,Ie=Ge.get(V),An=M.state.lights;if(re===!0&&(be===!0||R!==Z)){let Ot=R===Z&&V.id===H;j.setState(V,R,Ot)}let Et=!1,Ns=!1;V.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==An.state.version||q.isBatchedMesh&&Ie.batching===!1||!q.isBatchedMesh&&Ie.batching===!0||q.isBatchedMesh&&Ie.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ie.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ie.instancing===!1||!q.isInstancedMesh&&Ie.instancing===!0||q.isSkinnedMesh&&Ie.skinning===!1||!q.isSkinnedMesh&&Ie.skinning===!0||q.isInstancedMesh&&Ie.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ie.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ie.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ie.instancingMorph===!1&&q.morphTexture!==null||Ie.envMap!==Be||V.fog===!0&&Ie.fog!==ye||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==j.numPlanes||Ie.numIntersection!==j.numIntersection)||Ie.vertexAlphas!==Ze||Ie.vertexTangents!==xt||Ie.morphTargets!==De||Ie.morphNormals!==pt||Ie.morphColors!==Yt||Ie.morphTargetsCount!==vn||Ie.numLightProbeGrids!==Sd(M.state.lightProbeGridArray)?Et=!0:(Ie.outputColorSpace!==xe||Ie.toneMapping!==Nt)&&(Ns=!0):(Et=!0,Ie.__version=V.version);let _n=Ie.currentProgram;(Et===!0||Ns===!0)&&(_n=Ns===!0?dg(V,B,q,xe,Nt):ya(V,B,q),I&&V.isNodeMaterial&&I.onUpdateProgram(V,_n,Ie));let Ko=!1,ns=!1,ks=!1,St=_n.getUniforms(),fn=Ie.uniforms;if(oe.useProgram(_n.program)&&(Ko=!0,ns=!0,ks=!0),V.id!==H&&(H=V.id,ns=!0),Ko||Z!==R){oe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),St.setValue(O,"projectionMatrix",R.projectionMatrix),St.setValue(O,"viewMatrix",R.matrixWorldInverse);let an=St.map.cameraPosition;an!==void 0&&an.setValue(O,Ye.setFromMatrixPosition(R.matrixWorld)),wt.logarithmicDepthBuffer&&St.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&St.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,ns=!0,ks=!0)}if(Ie.needsLights&&(An.state.sunShadowMap.length>0&&St.setValue(O,"sunShadowMap",An.state.sunShadowMap,Je),An.state.directionalShadowMap.length>0&&St.setValue(O,"directionalShadowMap",An.state.directionalShadowMap,Je),An.state.spotShadowMap.length>0&&St.setValue(O,"spotShadowMap",An.state.spotShadowMap,Je),An.state.pointShadowMap.length>0&&St.setValue(O,"pointShadowMap",An.state.pointShadowMap,Je)),q.isSkinnedMesh){St.setOptional(O,q,"bindMatrix"),St.setOptional(O,q,"bindMatrixInverse");let Ot=q.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),St.setValue(O,"boneTexture",Ot.boneTexture,Je))}q.isBatchedMesh&&(St.setOptional(O,q,"batchingTexture"),St.setValue(O,"batchingTexture",q._matricesTexture,Je),St.setOptional(O,q,"batchingIdTexture"),St.setValue(O,"batchingIdTexture",q._indirectTexture,Je),St.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&St.setValue(O,"batchingColorTexture",q._colorsTexture,Je));let ti=Y.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&k.update(q,Y,_n),(ns||Ie.receiveShadow!==q.receiveShadow)&&(Ie.receiveShadow=q.receiveShadow,St.setValue(O,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&(fn.envMapIntensity.value=B.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=TM()),ns){if(St.setValue(O,"toneMappingExposure",T.toneMappingExposure),Ie.needsLights&&mg(fn,ks),ye&&V.fog===!0&&fe.refreshFogUniforms(fn,ye),fe.refreshMaterialUniforms(fn,V,ce,Ne,M.state.transmissionRenderTarget[R.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Ot=_,an=0;for(let pi of M.state.lightProbeGridArray)pi.texture!==null&&(Ot.textures[an]=pi.texture,Ot.min[an]=pi.boundingBox.min,Ot.max[an]=pi.boundingBox.max,Ot.resolution[an]=pi.resolution,Ot.intensity[an]=pi.intensity,an++);for(let pi in Ot)Ot[pi].length=an;fn.probesSH.value=Ot.textures,fn.probesMin.value=Ot.min,fn.probesMax.value=Ot.max,fn.probesResolution.value=Ot.resolution,fn.probesIntensity.value=Ot.intensity}ta.upload(O,wd(Ie),fn,Je)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ta.upload(O,wd(Ie),fn,Je),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&St.setValue(O,"center",q.center),St.setValue(O,"modelViewMatrix",q.modelViewMatrix),St.setValue(O,"normalMatrix",q.normalMatrix),St.setValue(O,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let Ot=V.uniformsGroups;for(let an=0,pi=Ot.length;an<pi;an++){let Ed=Ot[an];Me.update(Ed,_n),Me.bind(Ed,_n)}}return _n}function mg(R,B){R.ambientLightColor.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function gg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,B,Y){let V=Ge.get(R);V.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ge.get(R.texture).__webglTexture=B,Ge.get(R.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let Y=Ge.get(R);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,Y=0){$=R,U=B,F=Y;let V=null,q=!1,ye=!1;if(R){let xe=Ge.get(R);if(xe.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(O.FRAMEBUFFER,xe.__webglFramebuffer),se.copy(R.viewport),_e.copy(R.scissor),Fe=R.scissorTest,oe.viewport(se),oe.scissor(_e),oe.setScissorTest(Fe),H=-1;return}else if(xe.__webglFramebuffer===void 0)Je.setupRenderTarget(R);else if(xe.__hasExternalTextures)Je.rebindTextures(R,Ge.get(R.texture).__webglTexture,Ge.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ze=R.depthTexture;if(xe.__boundDepthTexture!==Ze){if(Ze!==null&&Ge.has(Ze)&&(R.width!==Ze.image.width||R.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(R)}}let Ae=R.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ye=!0);let Be=Ge.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Be[B])?V=Be[B][Y]:V=Be[B],q=!0):R.samples>0&&Je.useMultisampledRTT(R)===!1?V=Ge.get(R).__webglMultisampledFramebuffer:Array.isArray(Be)?V=Be[Y]:V=Be,se.copy(R.viewport),_e.copy(R.scissor),Fe=R.scissorTest}else se.copy(ze).multiplyScalar(ce).round(),_e.copy(it).multiplyScalar(ce).round(),Fe=yt;if(Y!==0&&(V=P),oe.bindFramebuffer(O.FRAMEBUFFER,V)&&oe.drawBuffers(R,V),oe.viewport(se),oe.scissor(_e),oe.setScissorTest(Fe),q){let xe=Ge.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,xe.__webglTexture,Y)}else if(ye){let xe=B;for(let Ae=0;Ae<R.textures.length;Ae++){let Be=Ge.get(R.textures[Ae]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ae,Be.__webglTexture,Y,xe)}}else if(R!==null&&Y!==0){let xe=Ge.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,Y)}H=-1};function Ad(R){let B=Ge.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=wt.textureFormatReadable(R.format),B.__typeReadable=wt.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,Y,V,q,ye,Pe,xe=0){if(!(R&&R.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Be=oe.getBoundFramebuffer(O.READ_FRAMEBUFFER);oe.bindFramebuffer(O.READ_FRAMEBUFFER,Ae);try{let Ze=R.textures[xe],xt=Ze.format,De=Ze.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let pt=Ad(Ze);if(pt.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-V&&Y>=0&&Y<=R.height-q&&O.readPixels(B,Y,V,q,le.convert(xt),le.convert(De),ye)}finally{oe.bindFramebuffer(O.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(R,B,Y,V,q,ye,Pe,xe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ae=Ae[Pe]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(B>=0&&B<=R.width-V&&Y>=0&&Y<=R.height-q){let Be=oe.getBoundFramebuffer(O.READ_FRAMEBUFFER);oe.bindFramebuffer(O.READ_FRAMEBUFFER,Ae);let Ze=R.textures[xe],xt=Ze.format,De=Ze.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let pt=Ad(Ze);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Yt),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(B,Y,V,q,le.convert(xt),le.convert(De),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(O.READ_FRAMEBUFFER,Be);let Nt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Xp(O,Nt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Yt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Yt),O.deleteSync(Nt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,Y=0){let V=Math.pow(2,-Y),q=Math.floor(R.image.width*V),ye=Math.floor(R.image.height*V),Pe=B!==null?B.x:0,xe=B!==null?B.y:0;Je.setTexture2D(R,0),oe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Pe,xe,q,ye),oe.unbindTexture()},this.copyTextureToTexture=function(R,B,Y=null,V=null,q=0,ye=0){let Pe,xe,Ae,Be,Ze,xt,De,pt,Yt,Nt=R.isCompressedTexture?R.mipmaps[ye]:R.image;if(Y!==null)Pe=Y.max.x-Y.min.x,xe=Y.max.y-Y.min.y,Ae=Y.isBox3?Y.max.z-Y.min.z:1,Be=Y.min.x,Ze=Y.min.y,xt=Y.isBox3?Y.min.z:0;else{let St=Math.pow(2,-q);Pe=Math.floor(R.width*St),xe=Math.floor(R.height*St),R.isDataArrayTexture?Ae=Nt.depth:R.isData3DTexture?Ae=Math.floor(Nt.depth*St):Ae=1,Be=0,Ze=0,xt=0}V!==null?(De=V.x,pt=V.y,Yt=V.z):(De=0,pt=0,Yt=0);let It=le.convert(B.format),vn=le.convert(B.type),Ie;B.isData3DTexture?(Je.setTexture3D(B,0),Ie=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Je.setTexture2DArray(B,0),Ie=O.TEXTURE_2D_ARRAY):(Je.setTexture2D(B,0),Ie=O.TEXTURE_2D),oe.activeTexture(O.TEXTURE0),oe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),oe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),oe.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let An=oe.getParameter(O.UNPACK_ROW_LENGTH),Et=oe.getParameter(O.UNPACK_IMAGE_HEIGHT),Ns=oe.getParameter(O.UNPACK_SKIP_PIXELS),_n=oe.getParameter(O.UNPACK_SKIP_ROWS),Ko=oe.getParameter(O.UNPACK_SKIP_IMAGES);oe.pixelStorei(O.UNPACK_ROW_LENGTH,Nt.width),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Nt.height),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,Be),oe.pixelStorei(O.UNPACK_SKIP_ROWS,Ze),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,xt);let ns=R.isDataArrayTexture||R.isData3DTexture,ks=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let St=Ge.get(R),fn=Ge.get(B),ti=Ge.get(St.__renderTarget),Ot=Ge.get(fn.__renderTarget);oe.bindFramebuffer(O.READ_FRAMEBUFFER,ti.__webglFramebuffer),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let an=0;an<Ae;an++)ns&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(R).__webglTexture,q,xt+an),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(B).__webglTexture,ye,Yt+an)),O.blitFramebuffer(Be,Ze,Be+Pe,Ze+xe,De,pt,De+Pe,pt+xe,O.DEPTH_BUFFER_BIT,O.NEAREST);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||Ge.has(R)){let St=Ge.get(R),fn=Ge.get(B);oe.bindFramebuffer(O.READ_FRAMEBUFFER,D),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,N);for(let ti=0;ti<Ae;ti++)ns?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.__webglTexture,q,xt+ti):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,St.__webglTexture,q),ks?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fn.__webglTexture,ye,Yt+ti):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fn.__webglTexture,ye),q!==0?O.blitFramebuffer(Be,Ze,Be+Pe,Ze+xe,De,pt,De+Pe,pt+xe,O.COLOR_BUFFER_BIT,O.NEAREST):ks?O.copyTexSubImage3D(Ie,ye,De,pt,Yt+ti,Be,Ze,Pe,xe):O.copyTexSubImage2D(Ie,ye,De,pt,Be,Ze,Pe,xe);oe.bindFramebuffer(O.READ_FRAMEBUFFER,null),oe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ks?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Ie,ye,De,pt,Yt,Pe,xe,Ae,It,vn,Nt.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Ie,ye,De,pt,Yt,Nt.width,Nt.height,Ae,It,Nt.data):O.texSubImage3D(Ie,ye,De,pt,Yt,Pe,xe,Ae,It,vn,Nt):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,De,pt,Pe,xe,It,vn,Nt.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,De,pt,Nt.width,Nt.height,It,Nt.data):O.texSubImage2D(O.TEXTURE_2D,ye,De,pt,Pe,xe,It,vn,Nt);oe.pixelStorei(O.UNPACK_ROW_LENGTH,An),oe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Et),oe.pixelStorei(O.UNPACK_SKIP_PIXELS,Ns),oe.pixelStorei(O.UNPACK_SKIP_ROWS,_n),oe.pixelStorei(O.UNPACK_SKIP_IMAGES,Ko),ye===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(Ie),oe.unbindTexture()},this.initRenderTarget=function(R){Ge.get(R).__webglFramebuffer===void 0&&Je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Je.setTextureCube(R,0):R.isData3DTexture?Je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Je.setTexture2DArray(R,0):Je.setTexture2D(R,0),oe.unbindTexture()},this.resetState=function(){U=0,F=0,$=null,oe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),n.unpackColorSpace=vt._getUnpackColorSpace()}}});function Jn(t,e,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;vo.copy(e),vo[i]=0,vo.normalize();let h=.5*a/(a+o),u=1-vo.angleTo(t)/l;return Math.sign(vo[n])===1?u*h:o/(a+o)+h+h*(1-u)}var vo,Ks,Dm=kt(()=>{cf();vo=new z;Ks=class t extends Yn{constructor(e=1,n=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,n/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,h=new z,u=new z(e,n,i).divideScalar(2).subScalar(r),c=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=c.length/6,y=new z,g=.5/a;for(let m=0,b=0;m<c.length;m+=3,b+=2)switch(l.fromArray(c,m),h.copy(l),h.x-=Math.sign(h.x)*g,h.y-=Math.sign(h.y)*g,h.z-=Math.sign(h.z)*g,h.normalize(),c[m+0]=u.x*Math.sign(l.x)+h.x*r,c[m+1]=u.y*Math.sign(l.y)+h.y*r,c[m+2]=u.z*Math.sign(l.z)+h.z*r,f[m+0]=h.x,f[m+1]=h.y,f[m+2]=h.z,Math.floor(m/p)){case 0:y.set(1,0,0),d[b+0]=Jn(y,h,"z","y",r,i),d[b+1]=1-Jn(y,h,"y","z",r,n);break;case 1:y.set(-1,0,0),d[b+0]=1-Jn(y,h,"z","y",r,i),d[b+1]=1-Jn(y,h,"y","z",r,n);break;case 2:y.set(0,1,0),d[b+0]=1-Jn(y,h,"x","z",r,e),d[b+1]=Jn(y,h,"z","x",r,i);break;case 3:y.set(0,-1,0),d[b+0]=1-Jn(y,h,"x","z",r,e),d[b+1]=1-Jn(y,h,"z","x",r,i);break;case 4:y.set(0,0,1),d[b+0]=1-Jn(y,h,"x","y",r,e),d[b+1]=1-Jn(y,h,"y","x",r,n);break;case 5:y.set(0,0,-1),d[b+0]=Jn(y,h,"x","y",r,e),d[b+1]=1-Jn(y,h,"y","x",r,n);break}}static fromJSON(e){return new t(e.width,e.height,e.depth,e.segments,e.radius)}}});var uf=Mg((_o,hf)=>{(function(e,n){typeof _o=="object"&&typeof hf=="object"?hf.exports=n():typeof define=="function"&&define.amd?define("Matter",[],n):typeof _o=="object"?_o.Matter=n():e.Matter=n()})(_o,function(){return(function(t){var e={};function n(i){if(e[i])return e[i].exports;var s=e[i]={i,l:!1,exports:{}};return t[i].call(s.exports,s,s.exports,n),s.l=!0,s.exports}return n.m=t,n.c=e,n.d=function(i,s,r){n.o(i,s)||Object.defineProperty(i,s,{enumerable:!0,get:r})},n.r=function(i){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(i,"__esModule",{value:!0})},n.t=function(i,s){if(s&1&&(i=n(i)),s&8||s&4&&typeof i=="object"&&i&&i.__esModule)return i;var r=Object.create(null);if(n.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:i}),s&2&&typeof i!="string")for(var a in i)n.d(r,a,function(o){return i[o]}.bind(null,a));return r},n.n=function(i){var s=i&&i.__esModule?function(){return i.default}:function(){return i};return n.d(s,"a",s),s},n.o=function(i,s){return Object.prototype.hasOwnProperty.call(i,s)},n.p="",n(n.s=20)})([(function(t,e){var n={};t.exports=n,(function(){n._baseDelta=1e3/60,n._nextId=0,n._seed=0,n._nowStartTime=+new Date,n._warnedOnce={},n._decomp=null,n.extend=function(s,r){var a,o,l;typeof r=="boolean"?(a=2,l=r):(a=1,l=!0);for(var h=a;h<arguments.length;h++){var u=arguments[h];if(u)for(var c in u)l&&u[c]&&u[c].constructor===Object&&(!s[c]||s[c].constructor===Object)?(s[c]=s[c]||{},n.extend(s[c],l,u[c])):s[c]=u[c]}return s},n.clone=function(s,r){return n.extend({},r,s)},n.keys=function(s){if(Object.keys)return Object.keys(s);var r=[];for(var a in s)r.push(a);return r},n.values=function(s){var r=[];if(Object.keys){for(var a=Object.keys(s),o=0;o<a.length;o++)r.push(s[a[o]]);return r}for(var l in s)r.push(s[l]);return r},n.get=function(s,r,a,o){r=r.split(".").slice(a,o);for(var l=0;l<r.length;l+=1)s=s[r[l]];return s},n.set=function(s,r,a,o,l){var h=r.split(".").slice(o,l);return n.get(s,r,0,-1)[h[h.length-1]]=a,a},n.shuffle=function(s){for(var r=s.length-1;r>0;r--){var a=Math.floor(n.random()*(r+1)),o=s[r];s[r]=s[a],s[a]=o}return s},n.choose=function(s){return s[Math.floor(n.random()*s.length)]},n.isElement=function(s){return typeof HTMLElement<"u"?s instanceof HTMLElement:!!(s&&s.nodeType&&s.nodeName)},n.isArray=function(s){return Object.prototype.toString.call(s)==="[object Array]"},n.isFunction=function(s){return typeof s=="function"},n.isPlainObject=function(s){return typeof s=="object"&&s.constructor===Object},n.isString=function(s){return toString.call(s)==="[object String]"},n.clamp=function(s,r,a){return s<r?r:s>a?a:s},n.sign=function(s){return s<0?-1:1},n.now=function(){if(typeof window<"u"&&window.performance){if(window.performance.now)return window.performance.now();if(window.performance.webkitNow)return window.performance.webkitNow()}return Date.now?Date.now():new Date-n._nowStartTime},n.random=function(s,r){return s=typeof s<"u"?s:0,r=typeof r<"u"?r:1,s+i()*(r-s)};var i=function(){return n._seed=(n._seed*9301+49297)%233280,n._seed/233280};n.colorToNumber=function(s){return s=s.replace("#",""),s.length==3&&(s=s.charAt(0)+s.charAt(0)+s.charAt(1)+s.charAt(1)+s.charAt(2)+s.charAt(2)),parseInt(s,16)},n.logLevel=1,n.log=function(){console&&n.logLevel>0&&n.logLevel<=3&&console.log.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},n.info=function(){console&&n.logLevel>0&&n.logLevel<=2&&console.info.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},n.warn=function(){console&&n.logLevel>0&&n.logLevel<=3&&console.warn.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},n.warnOnce=function(){var s=Array.prototype.slice.call(arguments).join(" ");n._warnedOnce[s]||(n.warn(s),n._warnedOnce[s]=!0)},n.deprecated=function(s,r,a){s[r]=n.chain(function(){n.warnOnce("\u{1F505} deprecated \u{1F505}",a)},s[r])},n.nextId=function(){return n._nextId++},n.indexOf=function(s,r){if(s.indexOf)return s.indexOf(r);for(var a=0;a<s.length;a++)if(s[a]===r)return a;return-1},n.map=function(s,r){if(s.map)return s.map(r);for(var a=[],o=0;o<s.length;o+=1)a.push(r(s[o]));return a},n.topologicalSort=function(s){var r=[],a=[],o=[];for(var l in s)!a[l]&&!o[l]&&n._topologicalSort(l,a,o,s,r);return r},n._topologicalSort=function(s,r,a,o,l){var h=o[s]||[];a[s]=!0;for(var u=0;u<h.length;u+=1){var c=h[u];a[c]||r[c]||n._topologicalSort(c,r,a,o,l)}a[s]=!1,r[s]=!0,l.push(s)},n.chain=function(){for(var s=[],r=0;r<arguments.length;r+=1){var a=arguments[r];a._chained?s.push.apply(s,a._chained):s.push(a)}var o=function(){for(var l,h=new Array(arguments.length),u=0,c=arguments.length;u<c;u++)h[u]=arguments[u];for(u=0;u<s.length;u+=1){var f=s[u].apply(l,h);typeof f<"u"&&(l=f)}return l};return o._chained=s,o},n.chainPathBefore=function(s,r,a){return n.set(s,r,n.chain(a,n.get(s,r)))},n.chainPathAfter=function(s,r,a){return n.set(s,r,n.chain(n.get(s,r),a))},n.setDecomp=function(s){n._decomp=s},n.getDecomp=function(){var s=n._decomp;try{!s&&typeof window<"u"&&(s=window.decomp),!s&&typeof global<"u"&&(s=global.decomp)}catch{s=null}return s}})()}),(function(t,e){var n={};t.exports=n,(function(){n.create=function(i){var s={min:{x:0,y:0},max:{x:0,y:0}};return i&&n.update(s,i),s},n.update=function(i,s,r){i.min.x=1/0,i.max.x=-1/0,i.min.y=1/0,i.max.y=-1/0;for(var a=0;a<s.length;a++){var o=s[a];o.x>i.max.x&&(i.max.x=o.x),o.x<i.min.x&&(i.min.x=o.x),o.y>i.max.y&&(i.max.y=o.y),o.y<i.min.y&&(i.min.y=o.y)}r&&(r.x>0?i.max.x+=r.x:i.min.x+=r.x,r.y>0?i.max.y+=r.y:i.min.y+=r.y)},n.contains=function(i,s){return s.x>=i.min.x&&s.x<=i.max.x&&s.y>=i.min.y&&s.y<=i.max.y},n.overlaps=function(i,s){return i.min.x<=s.max.x&&i.max.x>=s.min.x&&i.max.y>=s.min.y&&i.min.y<=s.max.y},n.translate=function(i,s){i.min.x+=s.x,i.max.x+=s.x,i.min.y+=s.y,i.max.y+=s.y},n.shift=function(i,s){var r=i.max.x-i.min.x,a=i.max.y-i.min.y;i.min.x=s.x,i.max.x=s.x+r,i.min.y=s.y,i.max.y=s.y+a}})()}),(function(t,e){var n={};t.exports=n,(function(){n.create=function(i,s){return{x:i||0,y:s||0}},n.clone=function(i){return{x:i.x,y:i.y}},n.magnitude=function(i){return Math.sqrt(i.x*i.x+i.y*i.y)},n.magnitudeSquared=function(i){return i.x*i.x+i.y*i.y},n.rotate=function(i,s,r){var a=Math.cos(s),o=Math.sin(s);r||(r={});var l=i.x*a-i.y*o;return r.y=i.x*o+i.y*a,r.x=l,r},n.rotateAbout=function(i,s,r,a){var o=Math.cos(s),l=Math.sin(s);a||(a={});var h=r.x+((i.x-r.x)*o-(i.y-r.y)*l);return a.y=r.y+((i.x-r.x)*l+(i.y-r.y)*o),a.x=h,a},n.normalise=function(i){var s=n.magnitude(i);return s===0?{x:0,y:0}:{x:i.x/s,y:i.y/s}},n.dot=function(i,s){return i.x*s.x+i.y*s.y},n.cross=function(i,s){return i.x*s.y-i.y*s.x},n.cross3=function(i,s,r){return(s.x-i.x)*(r.y-i.y)-(s.y-i.y)*(r.x-i.x)},n.add=function(i,s,r){return r||(r={}),r.x=i.x+s.x,r.y=i.y+s.y,r},n.sub=function(i,s,r){return r||(r={}),r.x=i.x-s.x,r.y=i.y-s.y,r},n.mult=function(i,s){return{x:i.x*s,y:i.y*s}},n.div=function(i,s){return{x:i.x/s,y:i.y/s}},n.perp=function(i,s){return s=s===!0?-1:1,{x:s*-i.y,y:s*i.x}},n.neg=function(i){return{x:-i.x,y:-i.y}},n.angle=function(i,s){return Math.atan2(s.y-i.y,s.x-i.x)},n._temp=[n.create(),n.create(),n.create(),n.create(),n.create(),n.create()]})()}),(function(t,e,n){var i={};t.exports=i;var s=n(2),r=n(0);(function(){i.create=function(a,o){for(var l=[],h=0;h<a.length;h++){var u=a[h],c={x:u.x,y:u.y,index:h,body:o,isInternal:!1};l.push(c)}return l},i.fromPath=function(a,o){var l=/L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/ig,h=[];return a.replace(l,function(u,c,f){h.push({x:parseFloat(c),y:parseFloat(f)})}),i.create(h,o)},i.centre=function(a){for(var o=i.area(a,!0),l={x:0,y:0},h,u,c,f=0;f<a.length;f++)c=(f+1)%a.length,h=s.cross(a[f],a[c]),u=s.mult(s.add(a[f],a[c]),h),l=s.add(l,u);return s.div(l,6*o)},i.mean=function(a){for(var o={x:0,y:0},l=0;l<a.length;l++)o.x+=a[l].x,o.y+=a[l].y;return s.div(o,a.length)},i.area=function(a,o){for(var l=0,h=a.length-1,u=0;u<a.length;u++)l+=(a[h].x-a[u].x)*(a[h].y+a[u].y),h=u;return o?l/2:Math.abs(l)/2},i.inertia=function(a,o){for(var l=0,h=0,u=a,c,f,d=0;d<u.length;d++)f=(d+1)%u.length,c=Math.abs(s.cross(u[f],u[d])),l+=c*(s.dot(u[f],u[f])+s.dot(u[f],u[d])+s.dot(u[d],u[d])),h+=c;return o/6*(l/h)},i.translate=function(a,o,l){l=typeof l<"u"?l:1;var h=a.length,u=o.x*l,c=o.y*l,f;for(f=0;f<h;f++)a[f].x+=u,a[f].y+=c;return a},i.rotate=function(a,o,l){if(o!==0){var h=Math.cos(o),u=Math.sin(o),c=l.x,f=l.y,d=a.length,p,y,g,m;for(m=0;m<d;m++)p=a[m],y=p.x-c,g=p.y-f,p.x=c+(y*h-g*u),p.y=f+(y*u+g*h);return a}},i.contains=function(a,o){for(var l=o.x,h=o.y,u=a.length,c=a[u-1],f,d=0;d<u;d++){if(f=a[d],(l-c.x)*(f.y-c.y)+(h-c.y)*(c.x-f.x)>0)return!1;c=f}return!0},i.scale=function(a,o,l,h){if(o===1&&l===1)return a;h=h||i.centre(a);for(var u,c,f=0;f<a.length;f++)u=a[f],c=s.sub(u,h),a[f].x=h.x+c.x*o,a[f].y=h.y+c.y*l;return a},i.chamfer=function(a,o,l,h,u){typeof o=="number"?o=[o]:o=o||[8],l=typeof l<"u"?l:-1,h=h||2,u=u||14;for(var c=[],f=0;f<a.length;f++){var d=a[f-1>=0?f-1:a.length-1],p=a[f],y=a[(f+1)%a.length],g=o[f<o.length?f:o.length-1];if(g===0){c.push(p);continue}var m=s.normalise({x:p.y-d.y,y:d.x-p.x}),b=s.normalise({x:y.y-p.y,y:p.x-y.x}),v=Math.sqrt(2*Math.pow(g,2)),_=s.mult(r.clone(m),g),w=s.normalise(s.mult(s.add(m,b),.5)),M=s.sub(p,s.mult(w,v)),x=l;l===-1&&(x=Math.pow(g,.32)*1.75),x=r.clamp(x,h,u),x%2===1&&(x+=1);for(var S=Math.acos(s.dot(m,b)),A=S/x,T=0;T<x;T++)c.push(s.add(s.rotate(_,A*T),M))}return c},i.clockwiseSort=function(a){var o=i.mean(a);return a.sort(function(l,h){return s.angle(o,l)-s.angle(o,h)}),a},i.isConvex=function(a){var o=0,l=a.length,h,u,c,f;if(l<3)return null;for(h=0;h<l;h++)if(u=(h+1)%l,c=(h+2)%l,f=(a[u].x-a[h].x)*(a[c].y-a[u].y),f-=(a[u].y-a[h].y)*(a[c].x-a[u].x),f<0?o|=1:f>0&&(o|=2),o===3)return!1;return o!==0?!0:null},i.hull=function(a){var o=[],l=[],h,u;for(a=a.slice(0),a.sort(function(c,f){var d=c.x-f.x;return d!==0?d:c.y-f.y}),u=0;u<a.length;u+=1){for(h=a[u];l.length>=2&&s.cross3(l[l.length-2],l[l.length-1],h)<=0;)l.pop();l.push(h)}for(u=a.length-1;u>=0;u-=1){for(h=a[u];o.length>=2&&s.cross3(o[o.length-2],o[o.length-1],h)<=0;)o.pop();o.push(h)}return o.pop(),l.pop(),o.concat(l)}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(3),r=n(2),a=n(7),o=n(0),l=n(1),h=n(11);(function(){i._timeCorrection=!0,i._inertiaScale=4,i._nextCollidingGroupId=1,i._nextNonCollidingGroupId=-1,i._nextCategory=1,i._baseDelta=1e3/60,i.create=function(c){var f={id:o.nextId(),type:"body",label:"Body",parts:[],plugin:{},angle:0,vertices:s.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),position:{x:0,y:0},force:{x:0,y:0},torque:0,positionImpulse:{x:0,y:0},constraintImpulse:{x:0,y:0,angle:0},totalContacts:0,speed:0,angularSpeed:0,velocity:{x:0,y:0},angularVelocity:0,isSensor:!1,isStatic:!1,isSleeping:!1,motion:0,sleepThreshold:60,density:.001,restitution:0,friction:.1,frictionStatic:.5,frictionAir:.01,collisionFilter:{category:1,mask:4294967295,group:0},slop:.05,timeScale:1,render:{visible:!0,opacity:1,strokeStyle:null,fillStyle:null,lineWidth:null,sprite:{xScale:1,yScale:1,xOffset:0,yOffset:0}},events:null,bounds:null,chamfer:null,circleRadius:0,positionPrev:null,anglePrev:0,parent:null,axes:null,area:0,mass:0,inertia:0,deltaTime:16.666666666666668,_original:null},d=o.extend(f,c);return u(d,c),d},i.nextGroup=function(c){return c?i._nextNonCollidingGroupId--:i._nextCollidingGroupId++},i.nextCategory=function(){return i._nextCategory=i._nextCategory<<1,i._nextCategory};var u=function(c,f){f=f||{},i.set(c,{bounds:c.bounds||l.create(c.vertices),positionPrev:c.positionPrev||r.clone(c.position),anglePrev:c.anglePrev||c.angle,vertices:c.vertices,parts:c.parts||[c],isStatic:c.isStatic,isSleeping:c.isSleeping,parent:c.parent||c}),s.rotate(c.vertices,c.angle,c.position),h.rotate(c.axes,c.angle),l.update(c.bounds,c.vertices,c.velocity),i.set(c,{axes:f.axes||c.axes,area:f.area||c.area,mass:f.mass||c.mass,inertia:f.inertia||c.inertia});var d=c.isStatic?"#14151f":o.choose(["#f19648","#f5d259","#f55a3c","#063e7b","#ececd1"]),p=c.isStatic?"#555":"#ccc",y=c.isStatic&&c.render.fillStyle===null?1:0;c.render.fillStyle=c.render.fillStyle||d,c.render.strokeStyle=c.render.strokeStyle||p,c.render.lineWidth=c.render.lineWidth||y,c.render.sprite.xOffset+=-(c.bounds.min.x-c.position.x)/(c.bounds.max.x-c.bounds.min.x),c.render.sprite.yOffset+=-(c.bounds.min.y-c.position.y)/(c.bounds.max.y-c.bounds.min.y)};i.set=function(c,f,d){var p;typeof f=="string"&&(p=f,f={},f[p]=d);for(p in f)if(Object.prototype.hasOwnProperty.call(f,p))switch(d=f[p],p){case"isStatic":i.setStatic(c,d);break;case"isSleeping":a.set(c,d);break;case"mass":i.setMass(c,d);break;case"density":i.setDensity(c,d);break;case"inertia":i.setInertia(c,d);break;case"vertices":i.setVertices(c,d);break;case"position":i.setPosition(c,d);break;case"angle":i.setAngle(c,d);break;case"velocity":i.setVelocity(c,d);break;case"angularVelocity":i.setAngularVelocity(c,d);break;case"speed":i.setSpeed(c,d);break;case"angularSpeed":i.setAngularSpeed(c,d);break;case"parts":i.setParts(c,d);break;case"centre":i.setCentre(c,d);break;default:c[p]=d}},i.setStatic=function(c,f){for(var d=0;d<c.parts.length;d++){var p=c.parts[d];f?(p.isStatic||(p._original={restitution:p.restitution,friction:p.friction,mass:p.mass,inertia:p.inertia,density:p.density,inverseMass:p.inverseMass,inverseInertia:p.inverseInertia}),p.restitution=0,p.friction=1,p.mass=p.inertia=p.density=1/0,p.inverseMass=p.inverseInertia=0,p.positionPrev.x=p.position.x,p.positionPrev.y=p.position.y,p.anglePrev=p.angle,p.angularVelocity=0,p.speed=0,p.angularSpeed=0,p.motion=0):p._original&&(p.restitution=p._original.restitution,p.friction=p._original.friction,p.mass=p._original.mass,p.inertia=p._original.inertia,p.density=p._original.density,p.inverseMass=p._original.inverseMass,p.inverseInertia=p._original.inverseInertia,p._original=null),p.isStatic=f}},i.setMass=function(c,f){var d=c.inertia/(c.mass/6);c.inertia=d*(f/6),c.inverseInertia=1/c.inertia,c.mass=f,c.inverseMass=1/c.mass,c.density=c.mass/c.area},i.setDensity=function(c,f){i.setMass(c,f*c.area),c.density=f},i.setInertia=function(c,f){c.inertia=f,c.inverseInertia=1/c.inertia},i.setVertices=function(c,f){f[0].body===c?c.vertices=f:c.vertices=s.create(f,c),c.axes=h.fromVertices(c.vertices),c.area=s.area(c.vertices),i.setMass(c,c.density*c.area);var d=s.centre(c.vertices);s.translate(c.vertices,d,-1),i.setInertia(c,i._inertiaScale*s.inertia(c.vertices,c.mass)),s.translate(c.vertices,c.position),l.update(c.bounds,c.vertices,c.velocity)},i.setParts=function(c,f,d){var p;for(f=f.slice(0),c.parts.length=0,c.parts.push(c),c.parent=c,p=0;p<f.length;p++){var y=f[p];y!==c&&(y.parent=c,c.parts.push(y))}if(c.parts.length!==1){if(d=typeof d<"u"?d:!0,d){var g=[];for(p=0;p<f.length;p++)g=g.concat(f[p].vertices);s.clockwiseSort(g);var m=s.hull(g),b=s.centre(m);i.setVertices(c,m),s.translate(c.vertices,b)}var v=i._totalProperties(c);c.area=v.area,c.parent=c,c.position.x=v.centre.x,c.position.y=v.centre.y,c.positionPrev.x=v.centre.x,c.positionPrev.y=v.centre.y,i.setMass(c,v.mass),i.setInertia(c,v.inertia),i.setPosition(c,v.centre)}},i.setCentre=function(c,f,d){d?(c.positionPrev.x+=f.x,c.positionPrev.y+=f.y,c.position.x+=f.x,c.position.y+=f.y):(c.positionPrev.x=f.x-(c.position.x-c.positionPrev.x),c.positionPrev.y=f.y-(c.position.y-c.positionPrev.y),c.position.x=f.x,c.position.y=f.y)},i.setPosition=function(c,f,d){var p=r.sub(f,c.position);d?(c.positionPrev.x=c.position.x,c.positionPrev.y=c.position.y,c.velocity.x=p.x,c.velocity.y=p.y,c.speed=r.magnitude(p)):(c.positionPrev.x+=p.x,c.positionPrev.y+=p.y);for(var y=0;y<c.parts.length;y++){var g=c.parts[y];g.position.x+=p.x,g.position.y+=p.y,s.translate(g.vertices,p),l.update(g.bounds,g.vertices,c.velocity)}},i.setAngle=function(c,f,d){var p=f-c.angle;d?(c.anglePrev=c.angle,c.angularVelocity=p,c.angularSpeed=Math.abs(p)):c.anglePrev+=p;for(var y=0;y<c.parts.length;y++){var g=c.parts[y];g.angle+=p,s.rotate(g.vertices,p,c.position),h.rotate(g.axes,p),l.update(g.bounds,g.vertices,c.velocity),y>0&&r.rotateAbout(g.position,p,c.position,g.position)}},i.setVelocity=function(c,f){var d=c.deltaTime/i._baseDelta;c.positionPrev.x=c.position.x-f.x*d,c.positionPrev.y=c.position.y-f.y*d,c.velocity.x=(c.position.x-c.positionPrev.x)/d,c.velocity.y=(c.position.y-c.positionPrev.y)/d,c.speed=r.magnitude(c.velocity)},i.getVelocity=function(c){var f=i._baseDelta/c.deltaTime;return{x:(c.position.x-c.positionPrev.x)*f,y:(c.position.y-c.positionPrev.y)*f}},i.getSpeed=function(c){return r.magnitude(i.getVelocity(c))},i.setSpeed=function(c,f){i.setVelocity(c,r.mult(r.normalise(i.getVelocity(c)),f))},i.setAngularVelocity=function(c,f){var d=c.deltaTime/i._baseDelta;c.anglePrev=c.angle-f*d,c.angularVelocity=(c.angle-c.anglePrev)/d,c.angularSpeed=Math.abs(c.angularVelocity)},i.getAngularVelocity=function(c){return(c.angle-c.anglePrev)*i._baseDelta/c.deltaTime},i.getAngularSpeed=function(c){return Math.abs(i.getAngularVelocity(c))},i.setAngularSpeed=function(c,f){i.setAngularVelocity(c,o.sign(i.getAngularVelocity(c))*f)},i.translate=function(c,f,d){i.setPosition(c,r.add(c.position,f),d)},i.rotate=function(c,f,d,p){if(!d)i.setAngle(c,c.angle+f,p);else{var y=Math.cos(f),g=Math.sin(f),m=c.position.x-d.x,b=c.position.y-d.y;i.setPosition(c,{x:d.x+(m*y-b*g),y:d.y+(m*g+b*y)},p),i.setAngle(c,c.angle+f,p)}},i.scale=function(c,f,d,p){var y=0,g=0;p=p||c.position;for(var m=0;m<c.parts.length;m++){var b=c.parts[m];s.scale(b.vertices,f,d,p),b.axes=h.fromVertices(b.vertices),b.area=s.area(b.vertices),i.setMass(b,c.density*b.area),s.translate(b.vertices,{x:-b.position.x,y:-b.position.y}),i.setInertia(b,i._inertiaScale*s.inertia(b.vertices,b.mass)),s.translate(b.vertices,{x:b.position.x,y:b.position.y}),m>0&&(y+=b.area,g+=b.inertia),b.position.x=p.x+(b.position.x-p.x)*f,b.position.y=p.y+(b.position.y-p.y)*d,l.update(b.bounds,b.vertices,c.velocity)}c.parts.length>1&&(c.area=y,c.isStatic||(i.setMass(c,c.density*y),i.setInertia(c,g))),c.circleRadius&&(f===d?c.circleRadius*=f:c.circleRadius=null)},i.update=function(c,f){f=(typeof f<"u"?f:1e3/60)*c.timeScale;var d=f*f,p=i._timeCorrection?f/(c.deltaTime||f):1,y=1-c.frictionAir*(f/o._baseDelta),g=(c.position.x-c.positionPrev.x)*p,m=(c.position.y-c.positionPrev.y)*p;c.velocity.x=g*y+c.force.x/c.mass*d,c.velocity.y=m*y+c.force.y/c.mass*d,c.positionPrev.x=c.position.x,c.positionPrev.y=c.position.y,c.position.x+=c.velocity.x,c.position.y+=c.velocity.y,c.deltaTime=f,c.angularVelocity=(c.angle-c.anglePrev)*y*p+c.torque/c.inertia*d,c.anglePrev=c.angle,c.angle+=c.angularVelocity;for(var b=0;b<c.parts.length;b++){var v=c.parts[b];s.translate(v.vertices,c.velocity),b>0&&(v.position.x+=c.velocity.x,v.position.y+=c.velocity.y),c.angularVelocity!==0&&(s.rotate(v.vertices,c.angularVelocity,c.position),h.rotate(v.axes,c.angularVelocity),b>0&&r.rotateAbout(v.position,c.angularVelocity,c.position,v.position)),l.update(v.bounds,v.vertices,c.velocity)}},i.updateVelocities=function(c){var f=i._baseDelta/c.deltaTime,d=c.velocity;d.x=(c.position.x-c.positionPrev.x)*f,d.y=(c.position.y-c.positionPrev.y)*f,c.speed=Math.sqrt(d.x*d.x+d.y*d.y),c.angularVelocity=(c.angle-c.anglePrev)*f,c.angularSpeed=Math.abs(c.angularVelocity)},i.applyForce=function(c,f,d){var p={x:f.x-c.position.x,y:f.y-c.position.y};c.force.x+=d.x,c.force.y+=d.y,c.torque+=p.x*d.y-p.y*d.x},i._totalProperties=function(c){for(var f={mass:0,area:0,inertia:0,centre:{x:0,y:0}},d=c.parts.length===1?0:1;d<c.parts.length;d++){var p=c.parts[d],y=p.mass!==1/0?p.mass:1;f.mass+=y,f.area+=p.area,f.inertia+=p.inertia,f.centre=r.add(f.centre,r.mult(p.position,y))}return f.centre=r.div(f.centre,f.mass),f}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(0);(function(){i.on=function(r,a,o){for(var l=a.split(" "),h,u=0;u<l.length;u++)h=l[u],r.events=r.events||{},r.events[h]=r.events[h]||[],r.events[h].push(o);return o},i.off=function(r,a,o){if(!a){r.events={};return}typeof a=="function"&&(o=a,a=s.keys(r.events).join(" "));for(var l=a.split(" "),h=0;h<l.length;h++){var u=r.events[l[h]],c=[];if(o&&u)for(var f=0;f<u.length;f++)u[f]!==o&&c.push(u[f]);r.events[l[h]]=c}},i.trigger=function(r,a,o){var l,h,u,c,f=r.events;if(f&&s.keys(f).length>0){o||(o={}),l=a.split(" ");for(var d=0;d<l.length;d++)if(h=l[d],u=f[h],u){c=s.clone(o,!1),c.name=h,c.source=r;for(var p=0;p<u.length;p++)u[p].apply(r,[c])}}}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(5),r=n(0),a=n(1),o=n(4);(function(){i.create=function(l){return r.extend({id:r.nextId(),type:"composite",parent:null,isModified:!1,bodies:[],constraints:[],composites:[],label:"Composite",plugin:{},cache:{allBodies:null,allConstraints:null,allComposites:null}},l)},i.setModified=function(l,h,u,c){if(l.isModified=h,h&&l.cache&&(l.cache.allBodies=null,l.cache.allConstraints=null,l.cache.allComposites=null),u&&l.parent&&i.setModified(l.parent,h,u,c),c)for(var f=0;f<l.composites.length;f++){var d=l.composites[f];i.setModified(d,h,u,c)}},i.add=function(l,h){var u=[].concat(h);s.trigger(l,"beforeAdd",{object:h});for(var c=0;c<u.length;c++){var f=u[c];switch(f.type){case"body":if(f.parent!==f){r.warn("Composite.add: skipped adding a compound body part (you must add its parent instead)");break}i.addBody(l,f);break;case"constraint":i.addConstraint(l,f);break;case"composite":i.addComposite(l,f);break;case"mouseConstraint":i.addConstraint(l,f.constraint);break}}return s.trigger(l,"afterAdd",{object:h}),l},i.remove=function(l,h,u){var c=[].concat(h);s.trigger(l,"beforeRemove",{object:h});for(var f=0;f<c.length;f++){var d=c[f];switch(d.type){case"body":i.removeBody(l,d,u);break;case"constraint":i.removeConstraint(l,d,u);break;case"composite":i.removeComposite(l,d,u);break;case"mouseConstraint":i.removeConstraint(l,d.constraint);break}}return s.trigger(l,"afterRemove",{object:h}),l},i.addComposite=function(l,h){return l.composites.push(h),h.parent=l,i.setModified(l,!0,!0,!1),l},i.removeComposite=function(l,h,u){var c=r.indexOf(l.composites,h);if(c!==-1){var f=i.allBodies(h);i.removeCompositeAt(l,c);for(var d=0;d<f.length;d++)f[d].sleepCounter=0}if(u)for(var d=0;d<l.composites.length;d++)i.removeComposite(l.composites[d],h,!0);return l},i.removeCompositeAt=function(l,h){return l.composites.splice(h,1),i.setModified(l,!0,!0,!1),l},i.addBody=function(l,h){return l.bodies.push(h),i.setModified(l,!0,!0,!1),l},i.removeBody=function(l,h,u){var c=r.indexOf(l.bodies,h);if(c!==-1&&(i.removeBodyAt(l,c),h.sleepCounter=0),u)for(var f=0;f<l.composites.length;f++)i.removeBody(l.composites[f],h,!0);return l},i.removeBodyAt=function(l,h){return l.bodies.splice(h,1),i.setModified(l,!0,!0,!1),l},i.addConstraint=function(l,h){return l.constraints.push(h),i.setModified(l,!0,!0,!1),l},i.removeConstraint=function(l,h,u){var c=r.indexOf(l.constraints,h);if(c!==-1&&i.removeConstraintAt(l,c),u)for(var f=0;f<l.composites.length;f++)i.removeConstraint(l.composites[f],h,!0);return l},i.removeConstraintAt=function(l,h){return l.constraints.splice(h,1),i.setModified(l,!0,!0,!1),l},i.clear=function(l,h,u){if(u)for(var c=0;c<l.composites.length;c++)i.clear(l.composites[c],h,!0);return h?l.bodies=l.bodies.filter(function(f){return f.isStatic}):l.bodies.length=0,l.constraints.length=0,l.composites.length=0,i.setModified(l,!0,!0,!1),l},i.allBodies=function(l){if(l.cache&&l.cache.allBodies)return l.cache.allBodies;for(var h=[].concat(l.bodies),u=0;u<l.composites.length;u++)h=h.concat(i.allBodies(l.composites[u]));return l.cache&&(l.cache.allBodies=h),h},i.allConstraints=function(l){if(l.cache&&l.cache.allConstraints)return l.cache.allConstraints;for(var h=[].concat(l.constraints),u=0;u<l.composites.length;u++)h=h.concat(i.allConstraints(l.composites[u]));return l.cache&&(l.cache.allConstraints=h),h},i.allComposites=function(l){if(l.cache&&l.cache.allComposites)return l.cache.allComposites;for(var h=[].concat(l.composites),u=0;u<l.composites.length;u++)h=h.concat(i.allComposites(l.composites[u]));return l.cache&&(l.cache.allComposites=h),h},i.get=function(l,h,u){var c,f;switch(u){case"body":c=i.allBodies(l);break;case"constraint":c=i.allConstraints(l);break;case"composite":c=i.allComposites(l).concat(l);break}return c?(f=c.filter(function(d){return d.id.toString()===h.toString()}),f.length===0?null:f[0]):null},i.move=function(l,h,u){return i.remove(l,h),i.add(u,h),l},i.rebase=function(l){for(var h=i.allBodies(l).concat(i.allConstraints(l)).concat(i.allComposites(l)),u=0;u<h.length;u++)h[u].id=r.nextId();return l},i.translate=function(l,h,u){for(var c=u?i.allBodies(l):l.bodies,f=0;f<c.length;f++)o.translate(c[f],h);return l},i.rotate=function(l,h,u,c){for(var f=Math.cos(h),d=Math.sin(h),p=c?i.allBodies(l):l.bodies,y=0;y<p.length;y++){var g=p[y],m=g.position.x-u.x,b=g.position.y-u.y;o.setPosition(g,{x:u.x+(m*f-b*d),y:u.y+(m*d+b*f)}),o.rotate(g,h)}return l},i.scale=function(l,h,u,c,f){for(var d=f?i.allBodies(l):l.bodies,p=0;p<d.length;p++){var y=d[p],g=y.position.x-c.x,m=y.position.y-c.y;o.setPosition(y,{x:c.x+g*h,y:c.y+m*u}),o.scale(y,h,u)}return l},i.bounds=function(l){for(var h=i.allBodies(l),u=[],c=0;c<h.length;c+=1){var f=h[c];u.push(f.bounds.min,f.bounds.max)}return a.create(u)}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(4),r=n(5),a=n(0);(function(){i._motionWakeThreshold=.18,i._motionSleepThreshold=.08,i._minBias=.9,i.update=function(o,l){for(var h=l/a._baseDelta,u=i._motionSleepThreshold,c=0;c<o.length;c++){var f=o[c],d=s.getSpeed(f),p=s.getAngularSpeed(f),y=d*d+p*p;if(f.force.x!==0||f.force.y!==0){i.set(f,!1);continue}var g=Math.min(f.motion,y),m=Math.max(f.motion,y);f.motion=i._minBias*g+(1-i._minBias)*m,f.sleepThreshold>0&&f.motion<u?(f.sleepCounter+=1,f.sleepCounter>=f.sleepThreshold/h&&i.set(f,!0)):f.sleepCounter>0&&(f.sleepCounter-=1)}},i.afterCollisions=function(o){for(var l=i._motionSleepThreshold,h=0;h<o.length;h++){var u=o[h];if(u.isActive){var c=u.collision,f=c.bodyA.parent,d=c.bodyB.parent;if(!(f.isSleeping&&d.isSleeping||f.isStatic||d.isStatic)&&(f.isSleeping||d.isSleeping)){var p=f.isSleeping&&!f.isStatic?f:d,y=p===f?d:f;!p.isStatic&&y.motion>l&&i.set(p,!1)}}}},i.set=function(o,l){var h=o.isSleeping;l?(o.isSleeping=!0,o.sleepCounter=o.sleepThreshold,o.positionImpulse.x=0,o.positionImpulse.y=0,o.positionPrev.x=o.position.x,o.positionPrev.y=o.position.y,o.anglePrev=o.angle,o.speed=0,o.angularSpeed=0,o.motion=0,h||r.trigger(o,"sleepStart")):(o.isSleeping=!1,o.sleepCounter=0,h&&r.trigger(o,"sleepEnd"))}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(3),r=n(9);(function(){var a=[],o={overlap:0,axis:null},l={overlap:0,axis:null};i.create=function(h,u){return{pair:null,collided:!1,bodyA:h,bodyB:u,parentA:h.parent,parentB:u.parent,depth:0,normal:{x:0,y:0},tangent:{x:0,y:0},penetration:{x:0,y:0},supports:[null,null],supportCount:0}},i.collides=function(h,u,c){if(i._overlapAxes(o,h.vertices,u.vertices,h.axes),o.overlap<=0||(i._overlapAxes(l,u.vertices,h.vertices,u.axes),l.overlap<=0))return null;var f=c&&c.table[r.id(h,u)],d;f?d=f.collision:(d=i.create(h,u),d.collided=!0,d.bodyA=h.id<u.id?h:u,d.bodyB=h.id<u.id?u:h,d.parentA=d.bodyA.parent,d.parentB=d.bodyB.parent),h=d.bodyA,u=d.bodyB;var p;o.overlap<l.overlap?p=o:p=l;var y=d.normal,g=d.tangent,m=d.penetration,b=d.supports,v=p.overlap,_=p.axis,w=_.x,M=_.y,x=u.position.x-h.position.x,S=u.position.y-h.position.y;w*x+M*S>=0&&(w=-w,M=-M),y.x=w,y.y=M,g.x=-M,g.y=w,m.x=w*v,m.y=M*v,d.depth=v;var A=i._findSupports(h,u,y,1),T=0;if(s.contains(h.vertices,A[0])&&(b[T++]=A[0]),s.contains(h.vertices,A[1])&&(b[T++]=A[1]),T<2){var E=i._findSupports(u,h,y,-1);s.contains(u.vertices,E[0])&&(b[T++]=E[0]),T<2&&s.contains(u.vertices,E[1])&&(b[T++]=E[1])}return T===0&&(b[T++]=A[0]),d.supportCount=T,d},i._overlapAxes=function(h,u,c,f){var d=u.length,p=c.length,y=u[0].x,g=u[0].y,m=c[0].x,b=c[0].y,v=f.length,_=Number.MAX_VALUE,w=0,M,x,S,A,T,E;for(T=0;T<v;T++){var I=f[T],P=I.x,D=I.y,N=y*P+g*D,U=m*P+b*D,F=N,$=U;for(E=1;E<d;E+=1)A=u[E].x*P+u[E].y*D,A>F?F=A:A<N&&(N=A);for(E=1;E<p;E+=1)A=c[E].x*P+c[E].y*D,A>$?$=A:A<U&&(U=A);if(x=F-U,S=$-N,M=x<S?x:S,M<_&&(_=M,w=T,M<=0))break}h.axis=f[w],h.overlap=_},i._findSupports=function(h,u,c,f){var d=u.vertices,p=d.length,y=h.position.x,g=h.position.y,m=c.x*f,b=c.y*f,v=d[0],_=v,w=m*(y-_.x)+b*(g-_.y),M,x,S;for(S=1;S<p;S+=1)_=d[S],x=m*(y-_.x)+b*(g-_.y),x<w&&(w=x,v=_);return M=d[(p+v.index-1)%p],w=m*(y-M.x)+b*(g-M.y),_=d[(v.index+1)%p],m*(y-_.x)+b*(g-_.y)<w?(a[0]=v,a[1]=_,a):(a[0]=v,a[1]=M,a)}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(16);(function(){i.create=function(r,a){var o=r.bodyA,l=r.bodyB,h={id:i.id(o,l),bodyA:o,bodyB:l,collision:r,contacts:[s.create(),s.create()],contactCount:0,separation:0,isActive:!0,isSensor:o.isSensor||l.isSensor,timeCreated:a,timeUpdated:a,inverseMass:0,friction:0,frictionStatic:0,restitution:0,slop:0};return i.update(h,r,a),h},i.update=function(r,a,o){var l=a.supports,h=a.supportCount,u=r.contacts,c=a.parentA,f=a.parentB;r.isActive=!0,r.timeUpdated=o,r.collision=a,r.separation=a.depth,r.inverseMass=c.inverseMass+f.inverseMass,r.friction=c.friction<f.friction?c.friction:f.friction,r.frictionStatic=c.frictionStatic>f.frictionStatic?c.frictionStatic:f.frictionStatic,r.restitution=c.restitution>f.restitution?c.restitution:f.restitution,r.slop=c.slop>f.slop?c.slop:f.slop,r.contactCount=h,a.pair=r;var d=l[0],p=u[0],y=l[1],g=u[1];(g.vertex===d||p.vertex===y)&&(u[1]=p,u[0]=p=g,g=u[1]),p.vertex=d,g.vertex=y},i.setActive=function(r,a,o){a?(r.isActive=!0,r.timeUpdated=o):(r.isActive=!1,r.contactCount=0)},i.id=function(r,a){return r.id<a.id?r.id.toString(36)+":"+a.id.toString(36):a.id.toString(36)+":"+r.id.toString(36)}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(3),r=n(2),a=n(7),o=n(1),l=n(11),h=n(0);(function(){i._warming=.4,i._torqueDampen=1,i._minLength=1e-6,i.create=function(u){var c=u;c.bodyA&&!c.pointA&&(c.pointA={x:0,y:0}),c.bodyB&&!c.pointB&&(c.pointB={x:0,y:0});var f=c.bodyA?r.add(c.bodyA.position,c.pointA):c.pointA,d=c.bodyB?r.add(c.bodyB.position,c.pointB):c.pointB,p=r.magnitude(r.sub(f,d));c.length=typeof c.length<"u"?c.length:p,c.id=c.id||h.nextId(),c.label=c.label||"Constraint",c.type="constraint",c.stiffness=c.stiffness||(c.length>0?1:.7),c.damping=c.damping||0,c.angularStiffness=c.angularStiffness||0,c.angleA=c.bodyA?c.bodyA.angle:c.angleA,c.angleB=c.bodyB?c.bodyB.angle:c.angleB,c.plugin={};var y={visible:!0,lineWidth:2,strokeStyle:"#ffffff",type:"line",anchors:!0};return c.length===0&&c.stiffness>.1?(y.type="pin",y.anchors=!1):c.stiffness<.9&&(y.type="spring"),c.render=h.extend(y,c.render),c},i.preSolveAll=function(u){for(var c=0;c<u.length;c+=1){var f=u[c],d=f.constraintImpulse;f.isStatic||d.x===0&&d.y===0&&d.angle===0||(f.position.x+=d.x,f.position.y+=d.y,f.angle+=d.angle)}},i.solveAll=function(u,c){for(var f=h.clamp(c/h._baseDelta,0,1),d=0;d<u.length;d+=1){var p=u[d],y=!p.bodyA||p.bodyA&&p.bodyA.isStatic,g=!p.bodyB||p.bodyB&&p.bodyB.isStatic;(y||g)&&i.solve(u[d],f)}for(d=0;d<u.length;d+=1)p=u[d],y=!p.bodyA||p.bodyA&&p.bodyA.isStatic,g=!p.bodyB||p.bodyB&&p.bodyB.isStatic,!y&&!g&&i.solve(u[d],f)},i.solve=function(u,c){var f=u.bodyA,d=u.bodyB,p=u.pointA,y=u.pointB;if(!(!f&&!d)){f&&!f.isStatic&&(r.rotate(p,f.angle-u.angleA,p),u.angleA=f.angle),d&&!d.isStatic&&(r.rotate(y,d.angle-u.angleB,y),u.angleB=d.angle);var g=p,m=y;if(f&&(g=r.add(f.position,p)),d&&(m=r.add(d.position,y)),!(!g||!m)){var b=r.sub(g,m),v=r.magnitude(b);v<i._minLength&&(v=i._minLength);var _=(v-u.length)/v,w=u.stiffness>=1||u.length===0,M=w?u.stiffness*c:u.stiffness*c*c,x=u.damping*c,S=r.mult(b,_*M),A=(f?f.inverseMass:0)+(d?d.inverseMass:0),T=(f?f.inverseInertia:0)+(d?d.inverseInertia:0),E=A+T,I,P,D,N,U;if(x>0){var F=r.create();D=r.div(b,v),U=r.sub(d&&r.sub(d.position,d.positionPrev)||F,f&&r.sub(f.position,f.positionPrev)||F),N=r.dot(D,U)}f&&!f.isStatic&&(P=f.inverseMass/A,f.constraintImpulse.x-=S.x*P,f.constraintImpulse.y-=S.y*P,f.position.x-=S.x*P,f.position.y-=S.y*P,x>0&&(f.positionPrev.x-=x*D.x*N*P,f.positionPrev.y-=x*D.y*N*P),I=r.cross(p,S)/E*i._torqueDampen*f.inverseInertia*(1-u.angularStiffness),f.constraintImpulse.angle-=I,f.angle-=I),d&&!d.isStatic&&(P=d.inverseMass/A,d.constraintImpulse.x+=S.x*P,d.constraintImpulse.y+=S.y*P,d.position.x+=S.x*P,d.position.y+=S.y*P,x>0&&(d.positionPrev.x+=x*D.x*N*P,d.positionPrev.y+=x*D.y*N*P),I=r.cross(y,S)/E*i._torqueDampen*d.inverseInertia*(1-u.angularStiffness),d.constraintImpulse.angle+=I,d.angle+=I)}}},i.postSolveAll=function(u){for(var c=0;c<u.length;c++){var f=u[c],d=f.constraintImpulse;if(!(f.isStatic||d.x===0&&d.y===0&&d.angle===0)){a.set(f,!1);for(var p=0;p<f.parts.length;p++){var y=f.parts[p];s.translate(y.vertices,d),p>0&&(y.position.x+=d.x,y.position.y+=d.y),d.angle!==0&&(s.rotate(y.vertices,d.angle,f.position),l.rotate(y.axes,d.angle),p>0&&r.rotateAbout(y.position,d.angle,f.position,y.position)),o.update(y.bounds,y.vertices,f.velocity)}d.angle*=i._warming,d.x*=i._warming,d.y*=i._warming}}},i.pointAWorld=function(u){return{x:(u.bodyA?u.bodyA.position.x:0)+(u.pointA?u.pointA.x:0),y:(u.bodyA?u.bodyA.position.y:0)+(u.pointA?u.pointA.y:0)}},i.pointBWorld=function(u){return{x:(u.bodyB?u.bodyB.position.x:0)+(u.pointB?u.pointB.x:0),y:(u.bodyB?u.bodyB.position.y:0)+(u.pointB?u.pointB.y:0)}},i.currentLength=function(u){var c=(u.bodyA?u.bodyA.position.x:0)+(u.pointA?u.pointA.x:0),f=(u.bodyA?u.bodyA.position.y:0)+(u.pointA?u.pointA.y:0),d=(u.bodyB?u.bodyB.position.x:0)+(u.pointB?u.pointB.x:0),p=(u.bodyB?u.bodyB.position.y:0)+(u.pointB?u.pointB.y:0),y=c-d,g=f-p;return Math.sqrt(y*y+g*g)}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(2),r=n(0);(function(){i.fromVertices=function(a){for(var o={},l=0;l<a.length;l++){var h=(l+1)%a.length,u=s.normalise({x:a[h].y-a[l].y,y:a[l].x-a[h].x}),c=u.y===0?1/0:u.x/u.y;c=c.toFixed(3).toString(),o[c]=u}return r.values(o)},i.rotate=function(a,o){if(o!==0)for(var l=Math.cos(o),h=Math.sin(o),u=0;u<a.length;u++){var c=a[u],f;f=c.x*l-c.y*h,c.y=c.x*h+c.y*l,c.x=f}}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(3),r=n(0),a=n(4),o=n(1),l=n(2);(function(){i.rectangle=function(h,u,c,f,d){d=d||{};var p={label:"Rectangle Body",position:{x:h,y:u},vertices:s.fromPath("L 0 0 L "+c+" 0 L "+c+" "+f+" L 0 "+f)};if(d.chamfer){var y=d.chamfer;p.vertices=s.chamfer(p.vertices,y.radius,y.quality,y.qualityMin,y.qualityMax),delete d.chamfer}return a.create(r.extend({},p,d))},i.trapezoid=function(h,u,c,f,d,p){p=p||{},d>=1&&r.warn("Bodies.trapezoid: slope parameter must be < 1."),d*=.5;var y=(1-d*2)*c,g=c*d,m=g+y,b=m+g,v;d<.5?v="L 0 0 L "+g+" "+-f+" L "+m+" "+-f+" L "+b+" 0":v="L 0 0 L "+m+" "+-f+" L "+b+" 0";var _={label:"Trapezoid Body",position:{x:h,y:u},vertices:s.fromPath(v)};if(p.chamfer){var w=p.chamfer;_.vertices=s.chamfer(_.vertices,w.radius,w.quality,w.qualityMin,w.qualityMax),delete p.chamfer}return a.create(r.extend({},_,p))},i.circle=function(h,u,c,f,d){f=f||{};var p={label:"Circle Body",circleRadius:c};d=d||25;var y=Math.ceil(Math.max(10,Math.min(d,c)));return y%2===1&&(y+=1),i.polygon(h,u,y,c,r.extend({},p,f))},i.polygon=function(h,u,c,f,d){if(d=d||{},c<3)return i.circle(h,u,f,d);for(var p=2*Math.PI/c,y="",g=p*.5,m=0;m<c;m+=1){var b=g+m*p,v=Math.cos(b)*f,_=Math.sin(b)*f;y+="L "+v.toFixed(3)+" "+_.toFixed(3)+" "}var w={label:"Polygon Body",position:{x:h,y:u},vertices:s.fromPath(y)};if(d.chamfer){var M=d.chamfer;w.vertices=s.chamfer(w.vertices,M.radius,M.quality,M.qualityMin,M.qualityMax),delete d.chamfer}return a.create(r.extend({},w,d))},i.fromVertices=function(h,u,c,f,d,p,y,g){var m=r.getDecomp(),b,v,_,w,M,x,S,A,T,E,I;for(b=!!(m&&m.quickDecomp),f=f||{},_=[],d=typeof d<"u"?d:!1,p=typeof p<"u"?p:.01,y=typeof y<"u"?y:10,g=typeof g<"u"?g:.01,r.isArray(c[0])||(c=[c]),E=0;E<c.length;E+=1)if(x=c[E],w=s.isConvex(x),M=!w,M&&!b&&r.warnOnce("Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices."),w||!b)w?x=s.clockwiseSort(x):x=s.hull(x),_.push({position:{x:h,y:u},vertices:x});else{var P=x.map(function(G){return[G.x,G.y]});m.makeCCW(P),p!==!1&&m.removeCollinearPoints(P,p),g!==!1&&m.removeDuplicatePoints&&m.removeDuplicatePoints(P,g);var D=m.quickDecomp(P);for(S=0;S<D.length;S++){var N=D[S],U=N.map(function(G){return{x:G[0],y:G[1]}});y>0&&s.area(U)<y||_.push({position:s.centre(U),vertices:U})}}for(S=0;S<_.length;S++)_[S]=a.create(r.extend(_[S],f));if(d){var F=5;for(S=0;S<_.length;S++){var $=_[S];for(A=S+1;A<_.length;A++){var H=_[A];if(o.overlaps($.bounds,H.bounds)){var Z=$.vertices,se=H.vertices;for(T=0;T<$.vertices.length;T++)for(I=0;I<H.vertices.length;I++){var _e=l.magnitudeSquared(l.sub(Z[(T+1)%Z.length],se[I])),Fe=l.magnitudeSquared(l.sub(Z[T],se[(I+1)%se.length]));_e<F&&Fe<F&&(Z[T].isInternal=!0,se[I].isInternal=!0)}}}}}return _.length>1?(v=a.create(r.extend({parts:_.slice(0)},f)),a.setPosition(v,{x:h,y:u}),v):_[0]}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(0),r=n(8);(function(){i.create=function(a){var o={bodies:[],collisions:[],pairs:null};return s.extend(o,a)},i.setBodies=function(a,o){a.bodies=o.slice(0)},i.clear=function(a){a.bodies=[],a.collisions=[]},i.collisions=function(a){var o=a.pairs,l=a.bodies,h=l.length,u=i.canCollide,c=r.collides,f=a.collisions,d=0,p,y;for(l.sort(i._compareBoundsX),p=0;p<h;p++){var g=l[p],m=g.bounds,b=g.bounds.max.x,v=g.bounds.max.y,_=g.bounds.min.y,w=g.isStatic||g.isSleeping,M=g.parts.length,x=M===1;for(y=p+1;y<h;y++){var S=l[y],A=S.bounds;if(A.min.x>b)break;if(!(v<A.min.y||_>A.max.y)&&!(w&&(S.isStatic||S.isSleeping))&&u(g.collisionFilter,S.collisionFilter)){var T=S.parts.length;if(x&&T===1){var E=c(g,S,o);E&&(f[d++]=E)}else for(var I=M>1?1:0,P=T>1?1:0,D=I;D<M;D++)for(var N=g.parts[D],m=N.bounds,U=P;U<T;U++){var F=S.parts[U],A=F.bounds;if(!(m.min.x>A.max.x||m.max.x<A.min.x||m.max.y<A.min.y||m.min.y>A.max.y)){var E=c(N,F,o);E&&(f[d++]=E)}}}}}return f.length!==d&&(f.length=d),f},i.canCollide=function(a,o){return a.group===o.group&&a.group!==0?a.group>0:(a.mask&o.category)!==0&&(o.mask&a.category)!==0},i._compareBoundsX=function(a,o){return a.bounds.min.x-o.bounds.min.x}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(0);(function(){i.create=function(r){var a={};return r||s.log("Mouse.create: element was undefined, defaulting to document.body","warn"),a.element=r||document.body,a.absolute={x:0,y:0},a.position={x:0,y:0},a.mousedownPosition={x:0,y:0},a.mouseupPosition={x:0,y:0},a.offset={x:0,y:0},a.scale={x:1,y:1},a.wheelDelta=0,a.button=-1,a.pixelRatio=parseInt(a.element.getAttribute("data-pixel-ratio"),10)||1,a.sourceEvents={mousemove:null,mousedown:null,mouseup:null,mousewheel:null},a.mousemove=function(o){var l=i._getRelativeMousePosition(o,a.element,a.pixelRatio),h=o.changedTouches;h&&(a.button=0,o.preventDefault()),a.absolute.x=l.x,a.absolute.y=l.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y,a.sourceEvents.mousemove=o},a.mousedown=function(o){var l=i._getRelativeMousePosition(o,a.element,a.pixelRatio),h=o.changedTouches;h?(a.button=0,o.preventDefault()):a.button=o.button,a.absolute.x=l.x,a.absolute.y=l.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y,a.mousedownPosition.x=a.position.x,a.mousedownPosition.y=a.position.y,a.sourceEvents.mousedown=o},a.mouseup=function(o){var l=i._getRelativeMousePosition(o,a.element,a.pixelRatio),h=o.changedTouches;h&&o.preventDefault(),a.button=-1,a.absolute.x=l.x,a.absolute.y=l.y,a.position.x=a.absolute.x*a.scale.x+a.offset.x,a.position.y=a.absolute.y*a.scale.y+a.offset.y,a.mouseupPosition.x=a.position.x,a.mouseupPosition.y=a.position.y,a.sourceEvents.mouseup=o},a.mousewheel=function(o){a.wheelDelta=Math.max(-1,Math.min(1,o.wheelDelta||-o.detail)),o.preventDefault(),a.sourceEvents.mousewheel=o},i.setElement(a,a.element),a},i.setElement=function(r,a){r.element=a,a.addEventListener("mousemove",r.mousemove,{passive:!0}),a.addEventListener("mousedown",r.mousedown,{passive:!0}),a.addEventListener("mouseup",r.mouseup,{passive:!0}),a.addEventListener("wheel",r.mousewheel,{passive:!1}),a.addEventListener("touchmove",r.mousemove,{passive:!1}),a.addEventListener("touchstart",r.mousedown,{passive:!1}),a.addEventListener("touchend",r.mouseup,{passive:!1})},i.clearSourceEvents=function(r){r.sourceEvents.mousemove=null,r.sourceEvents.mousedown=null,r.sourceEvents.mouseup=null,r.sourceEvents.mousewheel=null,r.wheelDelta=0},i.setOffset=function(r,a){r.offset.x=a.x,r.offset.y=a.y,r.position.x=r.absolute.x*r.scale.x+r.offset.x,r.position.y=r.absolute.y*r.scale.y+r.offset.y},i.setScale=function(r,a){r.scale.x=a.x,r.scale.y=a.y,r.position.x=r.absolute.x*r.scale.x+r.offset.x,r.position.y=r.absolute.y*r.scale.y+r.offset.y},i._getRelativeMousePosition=function(r,a,o){var l=a.getBoundingClientRect(),h=document.documentElement||document.body.parentNode||document.body,u=window.pageXOffset!==void 0?window.pageXOffset:h.scrollLeft,c=window.pageYOffset!==void 0?window.pageYOffset:h.scrollTop,f=r.changedTouches,d,p;return f?(d=f[0].pageX-l.left-u,p=f[0].pageY-l.top-c):(d=r.pageX-l.left-u,p=r.pageY-l.top-c),{x:d/(a.clientWidth/(a.width||a.clientWidth)*o),y:p/(a.clientHeight/(a.height||a.clientHeight)*o)}}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(0);(function(){i._registry={},i.register=function(r){if(i.isPlugin(r)||s.warn("Plugin.register:",i.toString(r),"does not implement all required fields."),r.name in i._registry){var a=i._registry[r.name],o=i.versionParse(r.version).number,l=i.versionParse(a.version).number;o>l?(s.warn("Plugin.register:",i.toString(a),"was upgraded to",i.toString(r)),i._registry[r.name]=r):o<l?s.warn("Plugin.register:",i.toString(a),"can not be downgraded to",i.toString(r)):r!==a&&s.warn("Plugin.register:",i.toString(r),"is already registered to different plugin object")}else i._registry[r.name]=r;return r},i.resolve=function(r){return i._registry[i.dependencyParse(r).name]},i.toString=function(r){return typeof r=="string"?r:(r.name||"anonymous")+"@"+(r.version||r.range||"0.0.0")},i.isPlugin=function(r){return r&&r.name&&r.version&&r.install},i.isUsed=function(r,a){return r.used.indexOf(a)>-1},i.isFor=function(r,a){var o=r.for&&i.dependencyParse(r.for);return!r.for||a.name===o.name&&i.versionSatisfies(a.version,o.range)},i.use=function(r,a){if(r.uses=(r.uses||[]).concat(a||[]),r.uses.length===0){s.warn("Plugin.use:",i.toString(r),"does not specify any dependencies to install.");return}for(var o=i.dependencies(r),l=s.topologicalSort(o),h=[],u=0;u<l.length;u+=1)if(l[u]!==r.name){var c=i.resolve(l[u]);if(!c){h.push("\u274C "+l[u]);continue}i.isUsed(r,c.name)||(i.isFor(c,r)||(s.warn("Plugin.use:",i.toString(c),"is for",c.for,"but installed on",i.toString(r)+"."),c._warned=!0),c.install?c.install(r):(s.warn("Plugin.use:",i.toString(c),"does not specify an install function."),c._warned=!0),c._warned?(h.push("\u{1F536} "+i.toString(c)),delete c._warned):h.push("\u2705 "+i.toString(c)),r.used.push(c.name))}h.length>0&&s.info(h.join("  "))},i.dependencies=function(r,a){var o=i.dependencyParse(r),l=o.name;if(a=a||{},!(l in a)){r=i.resolve(r)||r,a[l]=s.map(r.uses||[],function(u){i.isPlugin(u)&&i.register(u);var c=i.dependencyParse(u),f=i.resolve(u);return f&&!i.versionSatisfies(f.version,c.range)?(s.warn("Plugin.dependencies:",i.toString(f),"does not satisfy",i.toString(c),"used by",i.toString(o)+"."),f._warned=!0,r._warned=!0):f||(s.warn("Plugin.dependencies:",i.toString(u),"used by",i.toString(o),"could not be resolved."),r._warned=!0),c.name});for(var h=0;h<a[l].length;h+=1)i.dependencies(a[l][h],a);return a}},i.dependencyParse=function(r){if(s.isString(r)){var a=/^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/;return a.test(r)||s.warn("Plugin.dependencyParse:",r,"is not a valid dependency string."),{name:r.split("@")[0],range:r.split("@")[1]||"*"}}return{name:r.name,range:r.range||r.version}},i.versionParse=function(r){var a=/^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;a.test(r)||s.warn("Plugin.versionParse:",r,"is not a valid version or range.");var o=a.exec(r),l=Number(o[4]),h=Number(o[5]),u=Number(o[6]);return{isRange:!!(o[1]||o[2]),version:o[3],range:r,operator:o[1]||o[2]||"",major:l,minor:h,patch:u,parts:[l,h,u],prerelease:o[7],number:l*1e8+h*1e4+u}},i.versionSatisfies=function(r,a){a=a||"*";var o=i.versionParse(a),l=i.versionParse(r);if(o.isRange){if(o.operator==="*"||r==="*")return!0;if(o.operator===">")return l.number>o.number;if(o.operator===">=")return l.number>=o.number;if(o.operator==="~")return l.major===o.major&&l.minor===o.minor&&l.patch>=o.patch;if(o.operator==="^")return o.major>0?l.major===o.major&&l.number>=o.number:o.minor>0?l.minor===o.minor&&l.patch>=o.patch:l.patch===o.patch}return r===a||r==="*"}})()}),(function(t,e){var n={};t.exports=n,(function(){n.create=function(i){return{vertex:i,normalImpulse:0,tangentImpulse:0}}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(7),r=n(18),a=n(13),o=n(19),l=n(5),h=n(6),u=n(10),c=n(0),f=n(4);(function(){i._deltaMax=1e3/60,i.create=function(d){d=d||{};var p={positionIterations:6,velocityIterations:4,constraintIterations:2,enableSleeping:!1,events:[],plugin:{},gravity:{x:0,y:1,scale:.001},timing:{timestamp:0,timeScale:1,lastDelta:0,lastElapsed:0,lastUpdatesPerFrame:0}},y=c.extend(p,d);return y.world=d.world||h.create({label:"World"}),y.pairs=d.pairs||o.create(),y.detector=d.detector||a.create(),y.detector.pairs=y.pairs,y.grid={buckets:[]},y.world.gravity=y.gravity,y.broadphase=y.grid,y.metrics={},y},i.update=function(d,p){var y=c.now(),g=d.world,m=d.detector,b=d.pairs,v=d.timing,_=v.timestamp,w;p>i._deltaMax&&c.warnOnce("Matter.Engine.update: delta argument is recommended to be less than or equal to",i._deltaMax.toFixed(3),"ms."),p=typeof p<"u"?p:c._baseDelta,p*=v.timeScale,v.timestamp+=p,v.lastDelta=p;var M={timestamp:v.timestamp,delta:p};l.trigger(d,"beforeUpdate",M);var x=h.allBodies(g),S=h.allConstraints(g);for(g.isModified&&(a.setBodies(m,x),h.setModified(g,!1,!1,!0)),d.enableSleeping&&s.update(x,p),i._bodiesApplyGravity(x,d.gravity),p>0&&i._bodiesUpdate(x,p),l.trigger(d,"beforeSolve",M),u.preSolveAll(x),w=0;w<d.constraintIterations;w++)u.solveAll(S,p);u.postSolveAll(x);var A=a.collisions(m);o.update(b,A,_),d.enableSleeping&&s.afterCollisions(b.list),b.collisionStart.length>0&&l.trigger(d,"collisionStart",{pairs:b.collisionStart,timestamp:v.timestamp,delta:p});var T=c.clamp(20/d.positionIterations,0,1);for(r.preSolvePosition(b.list),w=0;w<d.positionIterations;w++)r.solvePosition(b.list,p,T);for(r.postSolvePosition(x),u.preSolveAll(x),w=0;w<d.constraintIterations;w++)u.solveAll(S,p);for(u.postSolveAll(x),r.preSolveVelocity(b.list),w=0;w<d.velocityIterations;w++)r.solveVelocity(b.list,p);return i._bodiesUpdateVelocities(x),b.collisionActive.length>0&&l.trigger(d,"collisionActive",{pairs:b.collisionActive,timestamp:v.timestamp,delta:p}),b.collisionEnd.length>0&&l.trigger(d,"collisionEnd",{pairs:b.collisionEnd,timestamp:v.timestamp,delta:p}),i._bodiesClearForces(x),l.trigger(d,"afterUpdate",M),d.timing.lastElapsed=c.now()-y,d},i.merge=function(d,p){if(c.extend(d,p),p.world){d.world=p.world,i.clear(d);for(var y=h.allBodies(d.world),g=0;g<y.length;g++){var m=y[g];s.set(m,!1),m.id=c.nextId()}}},i.clear=function(d){o.clear(d.pairs),a.clear(d.detector)},i._bodiesClearForces=function(d){for(var p=d.length,y=0;y<p;y++){var g=d[y];g.force.x=0,g.force.y=0,g.torque=0}},i._bodiesApplyGravity=function(d,p){var y=typeof p.scale<"u"?p.scale:.001,g=d.length;if(!(p.x===0&&p.y===0||y===0))for(var m=0;m<g;m++){var b=d[m];b.isStatic||b.isSleeping||(b.force.y+=b.mass*p.y*y,b.force.x+=b.mass*p.x*y)}},i._bodiesUpdate=function(d,p){for(var y=d.length,g=0;g<y;g++){var m=d[g];m.isStatic||m.isSleeping||f.update(m,p)}},i._bodiesUpdateVelocities=function(d){for(var p=d.length,y=0;y<p;y++)f.updateVelocities(d[y])}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(3),r=n(0),a=n(1);(function(){i._restingThresh=2,i._restingThreshTangent=Math.sqrt(6),i._positionDampen=.9,i._positionWarming=.8,i._frictionNormalMultiplier=5,i._frictionMaxStatic=Number.MAX_VALUE,i.preSolvePosition=function(o){var l,h,u,c=o.length;for(l=0;l<c;l++)h=o[l],h.isActive&&(u=h.contactCount,h.collision.parentA.totalContacts+=u,h.collision.parentB.totalContacts+=u)},i.solvePosition=function(o,l,h){var u,c,f,d,p,y,g,m,b=i._positionDampen*(h||1),v=r.clamp(l/r._baseDelta,0,1),_=o.length;for(u=0;u<_;u++)c=o[u],!(!c.isActive||c.isSensor)&&(f=c.collision,d=f.parentA,p=f.parentB,y=f.normal,c.separation=f.depth+y.x*(p.positionImpulse.x-d.positionImpulse.x)+y.y*(p.positionImpulse.y-d.positionImpulse.y));for(u=0;u<_;u++)c=o[u],!(!c.isActive||c.isSensor)&&(f=c.collision,d=f.parentA,p=f.parentB,y=f.normal,m=c.separation-c.slop*v,(d.isStatic||p.isStatic)&&(m*=2),d.isStatic||d.isSleeping||(g=b/d.totalContacts,d.positionImpulse.x+=y.x*m*g,d.positionImpulse.y+=y.y*m*g),p.isStatic||p.isSleeping||(g=b/p.totalContacts,p.positionImpulse.x-=y.x*m*g,p.positionImpulse.y-=y.y*m*g))},i.postSolvePosition=function(o){for(var l=i._positionWarming,h=o.length,u=s.translate,c=a.update,f=0;f<h;f++){var d=o[f],p=d.positionImpulse,y=p.x,g=p.y,m=d.velocity;if(d.totalContacts=0,y!==0||g!==0){for(var b=0;b<d.parts.length;b++){var v=d.parts[b];u(v.vertices,p),c(v.bounds,v.vertices,m),v.position.x+=y,v.position.y+=g}d.positionPrev.x+=y,d.positionPrev.y+=g,y*m.x+g*m.y<0?(p.x=0,p.y=0):(p.x*=l,p.y*=l)}}},i.preSolveVelocity=function(o){var l=o.length,h,u;for(h=0;h<l;h++){var c=o[h];if(!(!c.isActive||c.isSensor)){var f=c.contacts,d=c.contactCount,p=c.collision,y=p.parentA,g=p.parentB,m=p.normal,b=p.tangent;for(u=0;u<d;u++){var v=f[u],_=v.vertex,w=v.normalImpulse,M=v.tangentImpulse;if(w!==0||M!==0){var x=m.x*w+b.x*M,S=m.y*w+b.y*M;y.isStatic||y.isSleeping||(y.positionPrev.x+=x*y.inverseMass,y.positionPrev.y+=S*y.inverseMass,y.anglePrev+=y.inverseInertia*((_.x-y.position.x)*S-(_.y-y.position.y)*x)),g.isStatic||g.isSleeping||(g.positionPrev.x-=x*g.inverseMass,g.positionPrev.y-=S*g.inverseMass,g.anglePrev-=g.inverseInertia*((_.x-g.position.x)*S-(_.y-g.position.y)*x))}}}}},i.solveVelocity=function(o,l){var h=l/r._baseDelta,u=h*h,c=u*h,f=-i._restingThresh*h,d=i._restingThreshTangent,p=i._frictionNormalMultiplier*h,y=i._frictionMaxStatic,g=o.length,m,b,v,_;for(v=0;v<g;v++){var w=o[v];if(!(!w.isActive||w.isSensor)){var M=w.collision,x=M.parentA,S=M.parentB,A=M.normal.x,T=M.normal.y,E=M.tangent.x,I=M.tangent.y,P=w.inverseMass,D=w.friction*w.frictionStatic*p,N=w.contacts,U=w.contactCount,F=1/U,$=x.position.x-x.positionPrev.x,H=x.position.y-x.positionPrev.y,Z=x.angle-x.anglePrev,se=S.position.x-S.positionPrev.x,_e=S.position.y-S.positionPrev.y,Fe=S.angle-S.anglePrev;for(_=0;_<U;_++){var G=N[_],ae=G.vertex,me=ae.x-x.position.x,Ne=ae.y-x.position.y,ce=ae.x-S.position.x,Ce=ae.y-S.position.y,ot=$-Ne*Z,ze=H+me*Z,it=se-Ce*Fe,yt=_e+ce*Fe,ee=ot-it,he=ze-yt,re=A*ee+T*he,be=E*ee+I*he,de=w.separation+re,Ye=Math.min(de,1);Ye=de<0?0:Ye;var Le=Ye*D;be<-Le||be>Le?(b=be>0?be:-be,m=w.friction*(be>0?1:-1)*c,m<-b?m=-b:m>b&&(m=b)):(m=be,b=y);var st=me*T-Ne*A,ut=ce*T-Ce*A,_t=F/(P+x.inverseInertia*st*st+S.inverseInertia*ut*ut),O=(1+w.restitution)*re*_t;if(m*=_t,re<f)G.normalImpulse=0;else{var qt=G.normalImpulse;G.normalImpulse+=O,G.normalImpulse>0&&(G.normalImpulse=0),O=G.normalImpulse-qt}if(be<-d||be>d)G.tangentImpulse=0;else{var lt=G.tangentImpulse;G.tangentImpulse+=m,G.tangentImpulse<-b&&(G.tangentImpulse=-b),G.tangentImpulse>b&&(G.tangentImpulse=b),m=G.tangentImpulse-lt}var wt=A*O+E*m,oe=T*O+I*m;x.isStatic||x.isSleeping||(x.positionPrev.x+=wt*x.inverseMass,x.positionPrev.y+=oe*x.inverseMass,x.anglePrev+=(me*oe-Ne*wt)*x.inverseInertia),S.isStatic||S.isSleeping||(S.positionPrev.x-=wt*S.inverseMass,S.positionPrev.y-=oe*S.inverseMass,S.anglePrev-=(ce*oe-Ce*wt)*S.inverseInertia)}}}}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(9),r=n(0);(function(){i.create=function(a){return r.extend({table:{},list:[],collisionStart:[],collisionActive:[],collisionEnd:[]},a)},i.update=function(a,o,l){var h=s.update,u=s.create,c=s.setActive,f=a.table,d=a.list,p=d.length,y=p,g=a.collisionStart,m=a.collisionEnd,b=a.collisionActive,v=o.length,_=0,w=0,M=0,x,S,A;for(A=0;A<v;A++)x=o[A],S=x.pair,S?(S.isActive&&(b[M++]=S),h(S,x,l)):(S=u(x,l),f[S.id]=S,g[_++]=S,d[y++]=S);for(y=0,p=d.length,A=0;A<p;A++)S=d[A],S.timeUpdated>=l?d[y++]=S:(c(S,!1,l),S.collision.bodyA.sleepCounter>0&&S.collision.bodyB.sleepCounter>0?d[y++]=S:(m[w++]=S,delete f[S.id]));d.length!==y&&(d.length=y),g.length!==_&&(g.length=_),m.length!==w&&(m.length=w),b.length!==M&&(b.length=M)},i.clear=function(a){return a.table={},a.list.length=0,a.collisionStart.length=0,a.collisionActive.length=0,a.collisionEnd.length=0,a}})()}),(function(t,e,n){var i=t.exports=n(21);i.Axes=n(11),i.Bodies=n(12),i.Body=n(4),i.Bounds=n(1),i.Collision=n(8),i.Common=n(0),i.Composite=n(6),i.Composites=n(22),i.Constraint=n(10),i.Contact=n(16),i.Detector=n(13),i.Engine=n(17),i.Events=n(5),i.Grid=n(23),i.Mouse=n(14),i.MouseConstraint=n(24),i.Pair=n(9),i.Pairs=n(19),i.Plugin=n(15),i.Query=n(25),i.Render=n(26),i.Resolver=n(18),i.Runner=n(27),i.SAT=n(28),i.Sleeping=n(7),i.Svg=n(29),i.Vector=n(2),i.Vertices=n(3),i.World=n(30),i.Engine.run=i.Runner.run,i.Common.deprecated(i.Engine,"run","Engine.run \u27A4 use Matter.Runner.run(engine) instead")}),(function(t,e,n){var i={};t.exports=i;var s=n(15),r=n(0);(function(){i.name="matter-js",i.version="0.20.0",i.uses=[],i.used=[],i.use=function(){s.use(i,Array.prototype.slice.call(arguments))},i.before=function(a,o){return a=a.replace(/^Matter./,""),r.chainPathBefore(i,a,o)},i.after=function(a,o){return a=a.replace(/^Matter./,""),r.chainPathAfter(i,a,o)}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(6),r=n(10),a=n(0),o=n(4),l=n(12),h=a.deprecated;(function(){i.stack=function(u,c,f,d,p,y,g){for(var m=s.create({label:"Stack"}),b=u,v=c,_,w=0,M=0;M<d;M++){for(var x=0,S=0;S<f;S++){var A=g(b,v,S,M,_,w);if(A){var T=A.bounds.max.y-A.bounds.min.y,E=A.bounds.max.x-A.bounds.min.x;T>x&&(x=T),o.translate(A,{x:E*.5,y:T*.5}),b=A.bounds.max.x+p,s.addBody(m,A),_=A,w+=1}else b+=p}v+=x+y,b=u}return m},i.chain=function(u,c,f,d,p,y){for(var g=u.bodies,m=1;m<g.length;m++){var b=g[m-1],v=g[m],_=b.bounds.max.y-b.bounds.min.y,w=b.bounds.max.x-b.bounds.min.x,M=v.bounds.max.y-v.bounds.min.y,x=v.bounds.max.x-v.bounds.min.x,S={bodyA:b,pointA:{x:w*c,y:_*f},bodyB:v,pointB:{x:x*d,y:M*p}},A=a.extend(S,y);s.addConstraint(u,r.create(A))}return u.label+=" Chain",u},i.mesh=function(u,c,f,d,p){var y=u.bodies,g,m,b,v,_;for(g=0;g<f;g++){for(m=1;m<c;m++)b=y[m-1+g*c],v=y[m+g*c],s.addConstraint(u,r.create(a.extend({bodyA:b,bodyB:v},p)));if(g>0)for(m=0;m<c;m++)b=y[m+(g-1)*c],v=y[m+g*c],s.addConstraint(u,r.create(a.extend({bodyA:b,bodyB:v},p))),d&&m>0&&(_=y[m-1+(g-1)*c],s.addConstraint(u,r.create(a.extend({bodyA:_,bodyB:v},p)))),d&&m<c-1&&(_=y[m+1+(g-1)*c],s.addConstraint(u,r.create(a.extend({bodyA:_,bodyB:v},p))))}return u.label+=" Mesh",u},i.pyramid=function(u,c,f,d,p,y,g){return i.stack(u,c,f,d,p,y,function(m,b,v,_,w,M){var x=Math.min(d,Math.ceil(f/2)),S=w?w.bounds.max.x-w.bounds.min.x:0;if(!(_>x)){_=x-_;var A=_,T=f-1-_;if(!(v<A||v>T)){M===1&&o.translate(w,{x:(v+(f%2===1?1:-1))*S,y:0});var E=w?v*S:0;return g(u+E+v*p,b,v,_,w,M)}}})},i.newtonsCradle=function(u,c,f,d,p){for(var y=s.create({label:"Newtons Cradle"}),g=0;g<f;g++){var m=1.9,b=l.circle(u+g*(d*m),c+p,d,{inertia:1/0,restitution:1,friction:0,frictionAir:1e-4,slop:1}),v=r.create({pointA:{x:u+g*(d*m),y:c},bodyB:b});s.addBody(y,b),s.addConstraint(y,v)}return y},h(i,"newtonsCradle","Composites.newtonsCradle \u27A4 moved to newtonsCradle example"),i.car=function(u,c,f,d,p){var y=o.nextGroup(!0),g=20,m=-f*.5+g,b=f*.5-g,v=0,_=s.create({label:"Car"}),w=l.rectangle(u,c,f,d,{collisionFilter:{group:y},chamfer:{radius:d*.5},density:2e-4}),M=l.circle(u+m,c+v,p,{collisionFilter:{group:y},friction:.8}),x=l.circle(u+b,c+v,p,{collisionFilter:{group:y},friction:.8}),S=r.create({bodyB:w,pointB:{x:m,y:v},bodyA:M,stiffness:1,length:0}),A=r.create({bodyB:w,pointB:{x:b,y:v},bodyA:x,stiffness:1,length:0});return s.addBody(_,w),s.addBody(_,M),s.addBody(_,x),s.addConstraint(_,S),s.addConstraint(_,A),_},h(i,"car","Composites.car \u27A4 moved to car example"),i.softBody=function(u,c,f,d,p,y,g,m,b,v){b=a.extend({inertia:1/0},b),v=a.extend({stiffness:.2,render:{type:"line",anchors:!1}},v);var _=i.stack(u,c,f,d,p,y,function(w,M){return l.circle(w,M,m,b)});return i.mesh(_,f,d,g,v),_.label="Soft Body",_},h(i,"softBody","Composites.softBody \u27A4 moved to softBody and cloth examples")})()}),(function(t,e,n){var i={};t.exports=i;var s=n(9),r=n(0),a=r.deprecated;(function(){i.create=function(o){var l={buckets:{},pairs:{},pairsList:[],bucketWidth:48,bucketHeight:48};return r.extend(l,o)},i.update=function(o,l,h,u){var c,f,d,p=h.world,y=o.buckets,g,m,b=!1;for(c=0;c<l.length;c++){var v=l[c];if(!(v.isSleeping&&!u)&&!(p.bounds&&(v.bounds.max.x<p.bounds.min.x||v.bounds.min.x>p.bounds.max.x||v.bounds.max.y<p.bounds.min.y||v.bounds.min.y>p.bounds.max.y))){var _=i._getRegion(o,v);if(!v.region||_.id!==v.region.id||u){(!v.region||u)&&(v.region=_);var w=i._regionUnion(_,v.region);for(f=w.startCol;f<=w.endCol;f++)for(d=w.startRow;d<=w.endRow;d++){m=i._getBucketId(f,d),g=y[m];var M=f>=_.startCol&&f<=_.endCol&&d>=_.startRow&&d<=_.endRow,x=f>=v.region.startCol&&f<=v.region.endCol&&d>=v.region.startRow&&d<=v.region.endRow;!M&&x&&x&&g&&i._bucketRemoveBody(o,g,v),(v.region===_||M&&!x||u)&&(g||(g=i._createBucket(y,m)),i._bucketAddBody(o,g,v))}v.region=_,b=!0}}}b&&(o.pairsList=i._createActivePairsList(o))},a(i,"update","Grid.update \u27A4 replaced by Matter.Detector"),i.clear=function(o){o.buckets={},o.pairs={},o.pairsList=[]},a(i,"clear","Grid.clear \u27A4 replaced by Matter.Detector"),i._regionUnion=function(o,l){var h=Math.min(o.startCol,l.startCol),u=Math.max(o.endCol,l.endCol),c=Math.min(o.startRow,l.startRow),f=Math.max(o.endRow,l.endRow);return i._createRegion(h,u,c,f)},i._getRegion=function(o,l){var h=l.bounds,u=Math.floor(h.min.x/o.bucketWidth),c=Math.floor(h.max.x/o.bucketWidth),f=Math.floor(h.min.y/o.bucketHeight),d=Math.floor(h.max.y/o.bucketHeight);return i._createRegion(u,c,f,d)},i._createRegion=function(o,l,h,u){return{id:o+","+l+","+h+","+u,startCol:o,endCol:l,startRow:h,endRow:u}},i._getBucketId=function(o,l){return"C"+o+"R"+l},i._createBucket=function(o,l){var h=o[l]=[];return h},i._bucketAddBody=function(o,l,h){var u=o.pairs,c=s.id,f=l.length,d;for(d=0;d<f;d++){var p=l[d];if(!(h.id===p.id||h.isStatic&&p.isStatic)){var y=c(h,p),g=u[y];g?g[2]+=1:u[y]=[h,p,1]}}l.push(h)},i._bucketRemoveBody=function(o,l,h){var u=o.pairs,c=s.id,f;l.splice(r.indexOf(l,h),1);var d=l.length;for(f=0;f<d;f++){var p=u[c(h,l[f])];p&&(p[2]-=1)}},i._createActivePairsList=function(o){var l,h=o.pairs,u=r.keys(h),c=u.length,f=[],d;for(d=0;d<c;d++)l=h[u[d]],l[2]>0?f.push(l):delete h[u[d]];return f}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(3),r=n(7),a=n(14),o=n(5),l=n(13),h=n(10),u=n(6),c=n(0),f=n(1);(function(){i.create=function(d,p){var y=(d?d.mouse:null)||(p?p.mouse:null);y||(d&&d.render&&d.render.canvas?y=a.create(d.render.canvas):p&&p.element?y=a.create(p.element):(y=a.create(),c.warn("MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected")));var g=h.create({label:"Mouse Constraint",pointA:y.position,pointB:{x:0,y:0},length:.01,stiffness:.1,angularStiffness:1,render:{strokeStyle:"#90EE90",lineWidth:3}}),m={type:"mouseConstraint",mouse:y,element:null,body:null,constraint:g,collisionFilter:{category:1,mask:4294967295,group:0}},b=c.extend(m,p);return o.on(d,"beforeUpdate",function(){var v=u.allBodies(d.world);i.update(b,v),i._triggerEvents(b)}),b},i.update=function(d,p){var y=d.mouse,g=d.constraint,m=d.body;if(y.button===0){if(g.bodyB)r.set(g.bodyB,!1),g.pointA=y.position;else for(var b=0;b<p.length;b++)if(m=p[b],f.contains(m.bounds,y.position)&&l.canCollide(m.collisionFilter,d.collisionFilter))for(var v=m.parts.length>1?1:0;v<m.parts.length;v++){var _=m.parts[v];if(s.contains(_.vertices,y.position)){g.pointA=y.position,g.bodyB=d.body=m,g.pointB={x:y.position.x-m.position.x,y:y.position.y-m.position.y},g.angleB=m.angle,r.set(m,!1),o.trigger(d,"startdrag",{mouse:y,body:m});break}}}else g.bodyB=d.body=null,g.pointB=null,m&&o.trigger(d,"enddrag",{mouse:y,body:m})},i._triggerEvents=function(d){var p=d.mouse,y=p.sourceEvents;y.mousemove&&o.trigger(d,"mousemove",{mouse:p}),y.mousedown&&o.trigger(d,"mousedown",{mouse:p}),y.mouseup&&o.trigger(d,"mouseup",{mouse:p}),a.clearSourceEvents(p)}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(2),r=n(8),a=n(1),o=n(12),l=n(3);(function(){i.collides=function(h,u){for(var c=[],f=u.length,d=h.bounds,p=r.collides,y=a.overlaps,g=0;g<f;g++){var m=u[g],b=m.parts.length,v=b===1?0:1;if(y(m.bounds,d))for(var _=v;_<b;_++){var w=m.parts[_];if(y(w.bounds,d)){var M=p(w,h);if(M){c.push(M);break}}}}return c},i.ray=function(h,u,c,f){f=f||1e-100;for(var d=s.angle(u,c),p=s.magnitude(s.sub(u,c)),y=(c.x+u.x)*.5,g=(c.y+u.y)*.5,m=o.rectangle(y,g,p,f,{angle:d}),b=i.collides(m,h),v=0;v<b.length;v+=1){var _=b[v];_.body=_.bodyB=_.bodyA}return b},i.region=function(h,u,c){for(var f=[],d=0;d<h.length;d++){var p=h[d],y=a.overlaps(p.bounds,u);(y&&!c||!y&&c)&&f.push(p)}return f},i.point=function(h,u){for(var c=[],f=0;f<h.length;f++){var d=h[f];if(a.contains(d.bounds,u))for(var p=d.parts.length===1?0:1;p<d.parts.length;p++){var y=d.parts[p];if(a.contains(y.bounds,u)&&l.contains(y.vertices,u)){c.push(d);break}}}return c}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(4),r=n(0),a=n(6),o=n(1),l=n(5),h=n(2),u=n(14);(function(){var c,f;typeof window<"u"&&(c=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.msRequestAnimationFrame||function(v){window.setTimeout(function(){v(r.now())},1e3/60)},f=window.cancelAnimationFrame||window.mozCancelAnimationFrame||window.webkitCancelAnimationFrame||window.msCancelAnimationFrame),i._goodFps=30,i._goodDelta=1e3/60,i.create=function(v){var _={engine:null,element:null,canvas:null,mouse:null,frameRequestId:null,timing:{historySize:60,delta:0,deltaHistory:[],lastTime:0,lastTimestamp:0,lastElapsed:0,timestampElapsed:0,timestampElapsedHistory:[],engineDeltaHistory:[],engineElapsedHistory:[],engineUpdatesHistory:[],elapsedHistory:[]},options:{width:800,height:600,pixelRatio:1,background:"#14151f",wireframeBackground:"#14151f",wireframeStrokeStyle:"#bbb",hasBounds:!!v.bounds,enabled:!0,wireframes:!0,showSleeping:!0,showDebug:!1,showStats:!1,showPerformance:!1,showBounds:!1,showVelocity:!1,showCollisions:!1,showSeparations:!1,showAxes:!1,showPositions:!1,showAngleIndicator:!1,showIds:!1,showVertexNumbers:!1,showConvexHulls:!1,showInternalEdges:!1,showMousePosition:!1}},w=r.extend(_,v);return w.canvas&&(w.canvas.width=w.options.width||w.canvas.width,w.canvas.height=w.options.height||w.canvas.height),w.mouse=v.mouse,w.engine=v.engine,w.canvas=w.canvas||y(w.options.width,w.options.height),w.context=w.canvas.getContext("2d"),w.textures={},w.bounds=w.bounds||{min:{x:0,y:0},max:{x:w.canvas.width,y:w.canvas.height}},w.controller=i,w.options.showBroadphase=!1,w.options.pixelRatio!==1&&i.setPixelRatio(w,w.options.pixelRatio),r.isElement(w.element)&&w.element.appendChild(w.canvas),w},i.run=function(v){(function _(w){v.frameRequestId=c(_),d(v,w),i.world(v,w),v.context.setTransform(v.options.pixelRatio,0,0,v.options.pixelRatio,0,0),(v.options.showStats||v.options.showDebug)&&i.stats(v,v.context,w),(v.options.showPerformance||v.options.showDebug)&&i.performance(v,v.context,w),v.context.setTransform(1,0,0,1,0,0)})()},i.stop=function(v){f(v.frameRequestId)},i.setPixelRatio=function(v,_){var w=v.options,M=v.canvas;_==="auto"&&(_=g(M)),w.pixelRatio=_,M.setAttribute("data-pixel-ratio",_),M.width=w.width*_,M.height=w.height*_,M.style.width=w.width+"px",M.style.height=w.height+"px"},i.setSize=function(v,_,w){v.options.width=_,v.options.height=w,v.bounds.max.x=v.bounds.min.x+_,v.bounds.max.y=v.bounds.min.y+w,v.options.pixelRatio!==1?i.setPixelRatio(v,v.options.pixelRatio):(v.canvas.width=_,v.canvas.height=w)},i.lookAt=function(v,_,w,M){M=typeof M<"u"?M:!0,_=r.isArray(_)?_:[_],w=w||{x:0,y:0};for(var x={min:{x:1/0,y:1/0},max:{x:-1/0,y:-1/0}},S=0;S<_.length;S+=1){var A=_[S],T=A.bounds?A.bounds.min:A.min||A.position||A,E=A.bounds?A.bounds.max:A.max||A.position||A;T&&E&&(T.x<x.min.x&&(x.min.x=T.x),E.x>x.max.x&&(x.max.x=E.x),T.y<x.min.y&&(x.min.y=T.y),E.y>x.max.y&&(x.max.y=E.y))}var I=x.max.x-x.min.x+2*w.x,P=x.max.y-x.min.y+2*w.y,D=v.canvas.height,N=v.canvas.width,U=N/D,F=I/P,$=1,H=1;F>U?H=F/U:$=U/F,v.options.hasBounds=!0,v.bounds.min.x=x.min.x,v.bounds.max.x=x.min.x+I*$,v.bounds.min.y=x.min.y,v.bounds.max.y=x.min.y+P*H,M&&(v.bounds.min.x+=I*.5-I*$*.5,v.bounds.max.x+=I*.5-I*$*.5,v.bounds.min.y+=P*.5-P*H*.5,v.bounds.max.y+=P*.5-P*H*.5),v.bounds.min.x-=w.x,v.bounds.max.x-=w.x,v.bounds.min.y-=w.y,v.bounds.max.y-=w.y,v.mouse&&(u.setScale(v.mouse,{x:(v.bounds.max.x-v.bounds.min.x)/v.canvas.width,y:(v.bounds.max.y-v.bounds.min.y)/v.canvas.height}),u.setOffset(v.mouse,v.bounds.min))},i.startViewTransform=function(v){var _=v.bounds.max.x-v.bounds.min.x,w=v.bounds.max.y-v.bounds.min.y,M=_/v.options.width,x=w/v.options.height;v.context.setTransform(v.options.pixelRatio/M,0,0,v.options.pixelRatio/x,0,0),v.context.translate(-v.bounds.min.x,-v.bounds.min.y)},i.endViewTransform=function(v){v.context.setTransform(v.options.pixelRatio,0,0,v.options.pixelRatio,0,0)},i.world=function(v,_){var w=r.now(),M=v.engine,x=M.world,S=v.canvas,A=v.context,T=v.options,E=v.timing,I=a.allBodies(x),P=a.allConstraints(x),D=T.wireframes?T.wireframeBackground:T.background,N=[],U=[],F,$={timestamp:M.timing.timestamp};if(l.trigger(v,"beforeRender",$),v.currentBackground!==D&&b(v,D),A.globalCompositeOperation="source-in",A.fillStyle="transparent",A.fillRect(0,0,S.width,S.height),A.globalCompositeOperation="source-over",T.hasBounds){for(F=0;F<I.length;F++){var H=I[F];o.overlaps(H.bounds,v.bounds)&&N.push(H)}for(F=0;F<P.length;F++){var Z=P[F],se=Z.bodyA,_e=Z.bodyB,Fe=Z.pointA,G=Z.pointB;se&&(Fe=h.add(se.position,Z.pointA)),_e&&(G=h.add(_e.position,Z.pointB)),!(!Fe||!G)&&(o.contains(v.bounds,Fe)||o.contains(v.bounds,G))&&U.push(Z)}i.startViewTransform(v),v.mouse&&(u.setScale(v.mouse,{x:(v.bounds.max.x-v.bounds.min.x)/v.options.width,y:(v.bounds.max.y-v.bounds.min.y)/v.options.height}),u.setOffset(v.mouse,v.bounds.min))}else U=P,N=I,v.options.pixelRatio!==1&&v.context.setTransform(v.options.pixelRatio,0,0,v.options.pixelRatio,0,0);!T.wireframes||M.enableSleeping&&T.showSleeping?i.bodies(v,N,A):(T.showConvexHulls&&i.bodyConvexHulls(v,N,A),i.bodyWireframes(v,N,A)),T.showBounds&&i.bodyBounds(v,N,A),(T.showAxes||T.showAngleIndicator)&&i.bodyAxes(v,N,A),T.showPositions&&i.bodyPositions(v,N,A),T.showVelocity&&i.bodyVelocity(v,N,A),T.showIds&&i.bodyIds(v,N,A),T.showSeparations&&i.separations(v,M.pairs.list,A),T.showCollisions&&i.collisions(v,M.pairs.list,A),T.showVertexNumbers&&i.vertexNumbers(v,N,A),T.showMousePosition&&i.mousePosition(v,v.mouse,A),i.constraints(U,A),T.hasBounds&&i.endViewTransform(v),l.trigger(v,"afterRender",$),E.lastElapsed=r.now()-w},i.stats=function(v,_,w){for(var M=v.engine,x=M.world,S=a.allBodies(x),A=0,T=55,E=44,I=0,P=0,D=0;D<S.length;D+=1)A+=S[D].parts.length;var N={Part:A,Body:S.length,Cons:a.allConstraints(x).length,Comp:a.allComposites(x).length,Pair:M.pairs.list.length};_.fillStyle="#0e0f19",_.fillRect(I,P,T*5.5,E),_.font="12px Arial",_.textBaseline="top",_.textAlign="right";for(var U in N){var F=N[U];_.fillStyle="#aaa",_.fillText(U,I+T,P+8),_.fillStyle="#eee",_.fillText(F,I+T,P+26),I+=T}},i.performance=function(v,_){var w=v.engine,M=v.timing,x=M.deltaHistory,S=M.elapsedHistory,A=M.timestampElapsedHistory,T=M.engineDeltaHistory,E=M.engineUpdatesHistory,I=M.engineElapsedHistory,P=w.timing.lastUpdatesPerFrame,D=w.timing.lastDelta,N=p(x),U=p(S),F=p(T),$=p(E),H=p(I),Z=p(A),se=Z/N||0,_e=Math.round(N/D),Fe=1e3/N||0,G=4,ae=12,me=60,Ne=34,ce=10,Ce=69;_.fillStyle="#0e0f19",_.fillRect(0,50,ae*5+me*6+22,Ne),i.status(_,ce,Ce,me,G,x.length,Math.round(Fe)+" fps",Fe/i._goodFps,function(ot){return x[ot]/N-1}),i.status(_,ce+ae+me,Ce,me,G,T.length,D.toFixed(2)+" dt",i._goodDelta/D,function(ot){return T[ot]/F-1}),i.status(_,ce+(ae+me)*2,Ce,me,G,E.length,P+" upf",Math.pow(r.clamp($/_e||1,0,1),4),function(ot){return E[ot]/$-1}),i.status(_,ce+(ae+me)*3,Ce,me,G,I.length,H.toFixed(2)+" ut",1-P*H/i._goodFps,function(ot){return I[ot]/H-1}),i.status(_,ce+(ae+me)*4,Ce,me,G,S.length,U.toFixed(2)+" rt",1-U/i._goodFps,function(ot){return S[ot]/U-1}),i.status(_,ce+(ae+me)*5,Ce,me,G,A.length,se.toFixed(2)+" x",se*se*se,function(ot){return(A[ot]/x[ot]/se||0)-1})},i.status=function(v,_,w,M,x,S,A,T,E){v.strokeStyle="#888",v.fillStyle="#444",v.lineWidth=1,v.fillRect(_,w+7,M,1),v.beginPath(),v.moveTo(_,w+7-x*r.clamp(.4*E(0),-2,2));for(var I=0;I<M;I+=1)v.lineTo(_+I,w+7-(I<S?x*r.clamp(.4*E(I),-2,2):0));v.stroke(),v.fillStyle="hsl("+r.clamp(25+95*T,0,120)+",100%,60%)",v.fillRect(_,w-7,4,4),v.font="12px Arial",v.textBaseline="middle",v.textAlign="right",v.fillStyle="#eee",v.fillText(A,_+M,w-5)},i.constraints=function(v,_){for(var w=_,M=0;M<v.length;M++){var x=v[M];if(!(!x.render.visible||!x.pointA||!x.pointB)){var S=x.bodyA,A=x.bodyB,T,E;if(S?T=h.add(S.position,x.pointA):T=x.pointA,x.render.type==="pin")w.beginPath(),w.arc(T.x,T.y,3,0,2*Math.PI),w.closePath();else{if(A?E=h.add(A.position,x.pointB):E=x.pointB,w.beginPath(),w.moveTo(T.x,T.y),x.render.type==="spring")for(var I=h.sub(E,T),P=h.perp(h.normalise(I)),D=Math.ceil(r.clamp(x.length/5,12,20)),N,U=1;U<D;U+=1)N=U%2===0?1:-1,w.lineTo(T.x+I.x*(U/D)+P.x*N*4,T.y+I.y*(U/D)+P.y*N*4);w.lineTo(E.x,E.y)}x.render.lineWidth&&(w.lineWidth=x.render.lineWidth,w.strokeStyle=x.render.strokeStyle,w.stroke()),x.render.anchors&&(w.fillStyle=x.render.strokeStyle,w.beginPath(),w.arc(T.x,T.y,3,0,2*Math.PI),w.arc(E.x,E.y,3,0,2*Math.PI),w.closePath(),w.fill())}}},i.bodies=function(v,_,w){var M=w,x=v.engine,S=v.options,A=S.showInternalEdges||!S.wireframes,T,E,I,P;for(I=0;I<_.length;I++)if(T=_[I],!!T.render.visible){for(P=T.parts.length>1?1:0;P<T.parts.length;P++)if(E=T.parts[P],!!E.render.visible){if(S.showSleeping&&T.isSleeping?M.globalAlpha=.5*E.render.opacity:E.render.opacity!==1&&(M.globalAlpha=E.render.opacity),E.render.sprite&&E.render.sprite.texture&&!S.wireframes){var D=E.render.sprite,N=m(v,D.texture);M.translate(E.position.x,E.position.y),M.rotate(E.angle),M.drawImage(N,N.width*-D.xOffset*D.xScale,N.height*-D.yOffset*D.yScale,N.width*D.xScale,N.height*D.yScale),M.rotate(-E.angle),M.translate(-E.position.x,-E.position.y)}else{if(E.circleRadius)M.beginPath(),M.arc(E.position.x,E.position.y,E.circleRadius,0,2*Math.PI);else{M.beginPath(),M.moveTo(E.vertices[0].x,E.vertices[0].y);for(var U=1;U<E.vertices.length;U++)!E.vertices[U-1].isInternal||A?M.lineTo(E.vertices[U].x,E.vertices[U].y):M.moveTo(E.vertices[U].x,E.vertices[U].y),E.vertices[U].isInternal&&!A&&M.moveTo(E.vertices[(U+1)%E.vertices.length].x,E.vertices[(U+1)%E.vertices.length].y);M.lineTo(E.vertices[0].x,E.vertices[0].y),M.closePath()}S.wireframes?(M.lineWidth=1,M.strokeStyle=v.options.wireframeStrokeStyle,M.stroke()):(M.fillStyle=E.render.fillStyle,E.render.lineWidth&&(M.lineWidth=E.render.lineWidth,M.strokeStyle=E.render.strokeStyle,M.stroke()),M.fill())}M.globalAlpha=1}}},i.bodyWireframes=function(v,_,w){var M=w,x=v.options.showInternalEdges,S,A,T,E,I;for(M.beginPath(),T=0;T<_.length;T++)if(S=_[T],!!S.render.visible)for(I=S.parts.length>1?1:0;I<S.parts.length;I++){for(A=S.parts[I],M.moveTo(A.vertices[0].x,A.vertices[0].y),E=1;E<A.vertices.length;E++)!A.vertices[E-1].isInternal||x?M.lineTo(A.vertices[E].x,A.vertices[E].y):M.moveTo(A.vertices[E].x,A.vertices[E].y),A.vertices[E].isInternal&&!x&&M.moveTo(A.vertices[(E+1)%A.vertices.length].x,A.vertices[(E+1)%A.vertices.length].y);M.lineTo(A.vertices[0].x,A.vertices[0].y)}M.lineWidth=1,M.strokeStyle=v.options.wireframeStrokeStyle,M.stroke()},i.bodyConvexHulls=function(v,_,w){var M=w,x,S,A,T,E;for(M.beginPath(),A=0;A<_.length;A++)if(x=_[A],!(!x.render.visible||x.parts.length===1)){for(M.moveTo(x.vertices[0].x,x.vertices[0].y),T=1;T<x.vertices.length;T++)M.lineTo(x.vertices[T].x,x.vertices[T].y);M.lineTo(x.vertices[0].x,x.vertices[0].y)}M.lineWidth=1,M.strokeStyle="rgba(255,255,255,0.2)",M.stroke()},i.vertexNumbers=function(v,_,w){var M=w,x,S,A;for(x=0;x<_.length;x++){var T=_[x].parts;for(A=T.length>1?1:0;A<T.length;A++){var E=T[A];for(S=0;S<E.vertices.length;S++)M.fillStyle="rgba(255,255,255,0.2)",M.fillText(x+"_"+S,E.position.x+(E.vertices[S].x-E.position.x)*.8,E.position.y+(E.vertices[S].y-E.position.y)*.8)}}},i.mousePosition=function(v,_,w){var M=w;M.fillStyle="rgba(255,255,255,0.8)",M.fillText(_.position.x+"  "+_.position.y,_.position.x+5,_.position.y-5)},i.bodyBounds=function(v,_,w){var M=w,x=v.engine,S=v.options;M.beginPath();for(var A=0;A<_.length;A++){var T=_[A];if(T.render.visible)for(var E=_[A].parts,I=E.length>1?1:0;I<E.length;I++){var P=E[I];M.rect(P.bounds.min.x,P.bounds.min.y,P.bounds.max.x-P.bounds.min.x,P.bounds.max.y-P.bounds.min.y)}}S.wireframes?M.strokeStyle="rgba(255,255,255,0.08)":M.strokeStyle="rgba(0,0,0,0.1)",M.lineWidth=1,M.stroke()},i.bodyAxes=function(v,_,w){var M=w,x=v.engine,S=v.options,A,T,E,I;for(M.beginPath(),T=0;T<_.length;T++){var P=_[T],D=P.parts;if(P.render.visible)if(S.showAxes)for(E=D.length>1?1:0;E<D.length;E++)for(A=D[E],I=0;I<A.axes.length;I++){var N=A.axes[I];M.moveTo(A.position.x,A.position.y),M.lineTo(A.position.x+N.x*20,A.position.y+N.y*20)}else for(E=D.length>1?1:0;E<D.length;E++)for(A=D[E],I=0;I<A.axes.length;I++)M.moveTo(A.position.x,A.position.y),M.lineTo((A.vertices[0].x+A.vertices[A.vertices.length-1].x)/2,(A.vertices[0].y+A.vertices[A.vertices.length-1].y)/2)}S.wireframes?(M.strokeStyle="indianred",M.lineWidth=1):(M.strokeStyle="rgba(255, 255, 255, 0.4)",M.globalCompositeOperation="overlay",M.lineWidth=2),M.stroke(),M.globalCompositeOperation="source-over"},i.bodyPositions=function(v,_,w){var M=w,x=v.engine,S=v.options,A,T,E,I;for(M.beginPath(),E=0;E<_.length;E++)if(A=_[E],!!A.render.visible)for(I=0;I<A.parts.length;I++)T=A.parts[I],M.arc(T.position.x,T.position.y,3,0,2*Math.PI,!1),M.closePath();for(S.wireframes?M.fillStyle="indianred":M.fillStyle="rgba(0,0,0,0.5)",M.fill(),M.beginPath(),E=0;E<_.length;E++)A=_[E],A.render.visible&&(M.arc(A.positionPrev.x,A.positionPrev.y,2,0,2*Math.PI,!1),M.closePath());M.fillStyle="rgba(255,165,0,0.8)",M.fill()},i.bodyVelocity=function(v,_,w){var M=w;M.beginPath();for(var x=0;x<_.length;x++){var S=_[x];if(S.render.visible){var A=s.getVelocity(S);M.moveTo(S.position.x,S.position.y),M.lineTo(S.position.x+A.x,S.position.y+A.y)}}M.lineWidth=3,M.strokeStyle="cornflowerblue",M.stroke()},i.bodyIds=function(v,_,w){var M=w,x,S;for(x=0;x<_.length;x++)if(_[x].render.visible){var A=_[x].parts;for(S=A.length>1?1:0;S<A.length;S++){var T=A[S];M.font="12px Arial",M.fillStyle="rgba(255,255,255,0.5)",M.fillText(T.id,T.position.x+10,T.position.y-10)}}},i.collisions=function(v,_,w){var M=w,x=v.options,S,A,T,E,I,P,D;for(M.beginPath(),P=0;P<_.length;P++)if(S=_[P],!!S.isActive)for(A=S.collision,D=0;D<S.contactCount;D++){var N=S.contacts[D],U=N.vertex;M.rect(U.x-1.5,U.y-1.5,3.5,3.5)}for(x.wireframes?M.fillStyle="rgba(255,255,255,0.7)":M.fillStyle="orange",M.fill(),M.beginPath(),P=0;P<_.length;P++)if(S=_[P],!!S.isActive&&(A=S.collision,S.contactCount>0)){var F=S.contacts[0].vertex.x,$=S.contacts[0].vertex.y;S.contactCount===2&&(F=(S.contacts[0].vertex.x+S.contacts[1].vertex.x)/2,$=(S.contacts[0].vertex.y+S.contacts[1].vertex.y)/2),A.bodyB===A.supports[0].body||A.bodyA.isStatic===!0?M.moveTo(F-A.normal.x*8,$-A.normal.y*8):M.moveTo(F+A.normal.x*8,$+A.normal.y*8),M.lineTo(F,$)}x.wireframes?M.strokeStyle="rgba(255,165,0,0.7)":M.strokeStyle="orange",M.lineWidth=1,M.stroke()},i.separations=function(v,_,w){var M=w,x=v.options,S,A,T,E,I,P,D;for(M.beginPath(),P=0;P<_.length;P++)if(S=_[P],!!S.isActive){A=S.collision,E=A.bodyA,I=A.bodyB;var N=1;!I.isStatic&&!E.isStatic&&(N=.5),I.isStatic&&(N=0),M.moveTo(I.position.x,I.position.y),M.lineTo(I.position.x-A.penetration.x*N,I.position.y-A.penetration.y*N),N=1,!I.isStatic&&!E.isStatic&&(N=.5),E.isStatic&&(N=0),M.moveTo(E.position.x,E.position.y),M.lineTo(E.position.x+A.penetration.x*N,E.position.y+A.penetration.y*N)}x.wireframes?M.strokeStyle="rgba(255,165,0,0.5)":M.strokeStyle="orange",M.stroke()},i.inspector=function(v,_){var w=v.engine,M=v.selected,x=v.render,S=x.options,A;if(S.hasBounds){var T=x.bounds.max.x-x.bounds.min.x,E=x.bounds.max.y-x.bounds.min.y,I=T/x.options.width,P=E/x.options.height;_.scale(1/I,1/P),_.translate(-x.bounds.min.x,-x.bounds.min.y)}for(var D=0;D<M.length;D++){var N=M[D].data;switch(_.translate(.5,.5),_.lineWidth=1,_.strokeStyle="rgba(255,165,0,0.9)",_.setLineDash([1,2]),N.type){case"body":A=N.bounds,_.beginPath(),_.rect(Math.floor(A.min.x-3),Math.floor(A.min.y-3),Math.floor(A.max.x-A.min.x+6),Math.floor(A.max.y-A.min.y+6)),_.closePath(),_.stroke();break;case"constraint":var U=N.pointA;N.bodyA&&(U=N.pointB),_.beginPath(),_.arc(U.x,U.y,10,0,2*Math.PI),_.closePath(),_.stroke();break}_.setLineDash([]),_.translate(-.5,-.5)}v.selectStart!==null&&(_.translate(.5,.5),_.lineWidth=1,_.strokeStyle="rgba(255,165,0,0.6)",_.fillStyle="rgba(255,165,0,0.1)",A=v.selectBounds,_.beginPath(),_.rect(Math.floor(A.min.x),Math.floor(A.min.y),Math.floor(A.max.x-A.min.x),Math.floor(A.max.y-A.min.y)),_.closePath(),_.stroke(),_.fill(),_.translate(-.5,-.5)),S.hasBounds&&_.setTransform(1,0,0,1,0,0)};var d=function(v,_){var w=v.engine,M=v.timing,x=M.historySize,S=w.timing.timestamp;M.delta=_-M.lastTime||i._goodDelta,M.lastTime=_,M.timestampElapsed=S-M.lastTimestamp||0,M.lastTimestamp=S,M.deltaHistory.unshift(M.delta),M.deltaHistory.length=Math.min(M.deltaHistory.length,x),M.engineDeltaHistory.unshift(w.timing.lastDelta),M.engineDeltaHistory.length=Math.min(M.engineDeltaHistory.length,x),M.timestampElapsedHistory.unshift(M.timestampElapsed),M.timestampElapsedHistory.length=Math.min(M.timestampElapsedHistory.length,x),M.engineUpdatesHistory.unshift(w.timing.lastUpdatesPerFrame),M.engineUpdatesHistory.length=Math.min(M.engineUpdatesHistory.length,x),M.engineElapsedHistory.unshift(w.timing.lastElapsed),M.engineElapsedHistory.length=Math.min(M.engineElapsedHistory.length,x),M.elapsedHistory.unshift(M.lastElapsed),M.elapsedHistory.length=Math.min(M.elapsedHistory.length,x)},p=function(v){for(var _=0,w=0;w<v.length;w+=1)_+=v[w];return _/v.length||0},y=function(v,_){var w=document.createElement("canvas");return w.width=v,w.height=_,w.oncontextmenu=function(){return!1},w.onselectstart=function(){return!1},w},g=function(v){var _=v.getContext("2d"),w=window.devicePixelRatio||1,M=_.webkitBackingStorePixelRatio||_.mozBackingStorePixelRatio||_.msBackingStorePixelRatio||_.oBackingStorePixelRatio||_.backingStorePixelRatio||1;return w/M},m=function(v,_){var w=v.textures[_];return w||(w=v.textures[_]=new Image,w.src=_,w)},b=function(v,_){var w=_;/(jpg|gif|png)$/.test(_)&&(w="url("+_+")"),v.canvas.style.background=w,v.canvas.style.backgroundSize="contain",v.currentBackground=_}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(5),r=n(17),a=n(0);(function(){i._maxFrameDelta=1e3/15,i._frameDeltaFallback=1e3/60,i._timeBufferMargin=1.5,i._elapsedNextEstimate=1,i._smoothingLowerBound=.1,i._smoothingUpperBound=.9,i.create=function(l){var h={delta:16.666666666666668,frameDelta:null,frameDeltaSmoothing:!0,frameDeltaSnapping:!0,frameDeltaHistory:[],frameDeltaHistorySize:100,frameRequestId:null,timeBuffer:0,timeLastTick:null,maxUpdates:null,maxFrameTime:33.333333333333336,lastUpdatesDeferred:0,enabled:!0},u=a.extend(h,l);return u.fps=0,u},i.run=function(l,h){return l.timeBuffer=i._frameDeltaFallback,(function u(c){l.frameRequestId=i._onNextFrame(l,u),c&&l.enabled&&i.tick(l,h,c)})(),l},i.tick=function(l,h,u){var c=a.now(),f=l.delta,d=0,p=u-l.timeLastTick;if((!p||!l.timeLastTick||p>Math.max(i._maxFrameDelta,l.maxFrameTime))&&(p=l.frameDelta||i._frameDeltaFallback),l.frameDeltaSmoothing){l.frameDeltaHistory.push(p),l.frameDeltaHistory=l.frameDeltaHistory.slice(-l.frameDeltaHistorySize);var y=l.frameDeltaHistory.slice(0).sort(),g=l.frameDeltaHistory.slice(y.length*i._smoothingLowerBound,y.length*i._smoothingUpperBound),m=o(g);p=m||p}l.frameDeltaSnapping&&(p=1e3/Math.round(1e3/p)),l.frameDelta=p,l.timeLastTick=u,l.timeBuffer+=l.frameDelta,l.timeBuffer=a.clamp(l.timeBuffer,0,l.frameDelta+f*i._timeBufferMargin),l.lastUpdatesDeferred=0;var b=l.maxUpdates||Math.ceil(l.maxFrameTime/f),v={timestamp:h.timing.timestamp};s.trigger(l,"beforeTick",v),s.trigger(l,"tick",v);for(var _=a.now();f>0&&l.timeBuffer>=f*i._timeBufferMargin;){s.trigger(l,"beforeUpdate",v),r.update(h,f),s.trigger(l,"afterUpdate",v),l.timeBuffer-=f,d+=1;var w=a.now()-c,M=a.now()-_,x=w+i._elapsedNextEstimate*M/d;if(d>=b||x>l.maxFrameTime){l.lastUpdatesDeferred=Math.round(Math.max(0,l.timeBuffer/f-i._timeBufferMargin));break}}h.timing.lastUpdatesPerFrame=d,s.trigger(l,"afterTick",v),l.frameDeltaHistory.length>=100&&(l.lastUpdatesDeferred&&Math.round(l.frameDelta/f)>b?a.warnOnce("Matter.Runner: runner reached runner.maxUpdates, see docs."):l.lastUpdatesDeferred&&a.warnOnce("Matter.Runner: runner reached runner.maxFrameTime, see docs."),typeof l.isFixed<"u"&&a.warnOnce("Matter.Runner: runner.isFixed is now redundant, see docs."),(l.deltaMin||l.deltaMax)&&a.warnOnce("Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs."),l.fps!==0&&a.warnOnce("Matter.Runner: runner.fps was replaced by runner.delta, see docs."))},i.stop=function(l){i._cancelNextFrame(l)},i._onNextFrame=function(l,h){if(typeof window<"u"&&window.requestAnimationFrame)l.frameRequestId=window.requestAnimationFrame(h);else throw new Error("Matter.Runner: missing required global window.requestAnimationFrame.");return l.frameRequestId},i._cancelNextFrame=function(l){if(typeof window<"u"&&window.cancelAnimationFrame)window.cancelAnimationFrame(l.frameRequestId);else throw new Error("Matter.Runner: missing required global window.cancelAnimationFrame.")};var o=function(l){for(var h=0,u=l.length,c=0;c<u;c+=1)h+=l[c];return h/u||0}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(8),r=n(0),a=r.deprecated;(function(){i.collides=function(o,l){return s.collides(o,l)},a(i,"collides","SAT.collides \u27A4 replaced by Collision.collides")})()}),(function(t,e,n){var i={};t.exports=i;var s=n(1),r=n(0);(function(){i.pathToVertices=function(a,o){typeof window<"u"&&!("SVGPathSeg"in window)&&r.warn("Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.");var l,h,u,c,f,d,p,y,g,m,b=[],v,_,w=0,M=0,x=0;o=o||15;var S=function(T,E,I){var P=I%2===1&&I>1;if(!g||T!=g.x||E!=g.y){g&&P?(v=g.x,_=g.y):(v=0,_=0);var D={x:v+T,y:_+E};(P||!g)&&(g=D),b.push(D),M=v+T,x=_+E}},A=function(T){var E=T.pathSegTypeAsLetter.toUpperCase();if(E!=="Z"){switch(E){case"M":case"L":case"T":case"C":case"S":case"Q":M=T.x,x=T.y;break;case"H":M=T.x;break;case"V":x=T.y;break}S(M,x,T.pathSegType)}};for(i._svgPathToAbsolute(a),u=a.getTotalLength(),d=[],l=0;l<a.pathSegList.numberOfItems;l+=1)d.push(a.pathSegList.getItem(l));for(p=d.concat();w<u;){if(m=a.getPathSegAtLength(w),f=d[m],f!=y){for(;p.length&&p[0]!=f;)A(p.shift());y=f}switch(f.pathSegTypeAsLetter.toUpperCase()){case"C":case"T":case"S":case"Q":case"A":c=a.getPointAtLength(w),S(c.x,c.y,0);break}w+=o}for(l=0,h=p.length;l<h;++l)A(p[l]);return b},i._svgPathToAbsolute=function(a){for(var o,l,h,u,c,f,d=a.pathSegList,p=0,y=0,g=d.numberOfItems,m=0;m<g;++m){var b=d.getItem(m),v=b.pathSegTypeAsLetter;if(/[MLHVCSQTA]/.test(v))"x"in b&&(p=b.x),"y"in b&&(y=b.y);else switch("x1"in b&&(h=p+b.x1),"x2"in b&&(c=p+b.x2),"y1"in b&&(u=y+b.y1),"y2"in b&&(f=y+b.y2),"x"in b&&(p+=b.x),"y"in b&&(y+=b.y),v){case"m":d.replaceItem(a.createSVGPathSegMovetoAbs(p,y),m);break;case"l":d.replaceItem(a.createSVGPathSegLinetoAbs(p,y),m);break;case"h":d.replaceItem(a.createSVGPathSegLinetoHorizontalAbs(p),m);break;case"v":d.replaceItem(a.createSVGPathSegLinetoVerticalAbs(y),m);break;case"c":d.replaceItem(a.createSVGPathSegCurvetoCubicAbs(p,y,h,u,c,f),m);break;case"s":d.replaceItem(a.createSVGPathSegCurvetoCubicSmoothAbs(p,y,c,f),m);break;case"q":d.replaceItem(a.createSVGPathSegCurvetoQuadraticAbs(p,y,h,u),m);break;case"t":d.replaceItem(a.createSVGPathSegCurvetoQuadraticSmoothAbs(p,y),m);break;case"a":d.replaceItem(a.createSVGPathSegArcAbs(p,y,b.r1,b.r2,b.angle,b.largeArcFlag,b.sweepFlag),m);break;case"z":case"Z":p=o,y=l;break}(v=="M"||v=="m")&&(o=p,l=y)}}})()}),(function(t,e,n){var i={};t.exports=i;var s=n(6),r=n(0);(function(){i.create=s.create,i.add=s.add,i.remove=s.remove,i.clear=s.clear,i.addComposite=s.addComposite,i.addBody=s.addBody,i.addConstraint=s.addConstraint})()})])})});var ft,wn,X,Tt,Zt,js,bt,Qs,dn,es,ff,cn,zt,yn,In,er,sh=kt(()=>{ft=t=>`rgba(255,255,255,${t})`,wn=t=>`rgba(20,14,44,${t})`,X=(t,e)=>Array.from({length:t},(n,i)=>e(i)),Tt=(t,e,n,i)=>{t.beginPath(),t.arc(e,n,i,0,7),t.fill()},Zt=(t,e)=>{t.beginPath(),e.forEach(([n,i])=>t.lineTo(n,i)),t.closePath(),t.fill()},js=(t,e,n,i)=>Zt(t,X(10,s=>{let r=-Math.PI/2+s*Math.PI/5,a=s%2?i*.43:i;return[e+Math.cos(r)*a,n+Math.sin(r)*a]})),bt=(t,e,n,i)=>{t.strokeStyle=i,t.lineWidth=n,t.lineJoin=t.lineCap="round",t.beginPath(),e.forEach(([s,r])=>t.lineTo(s,r)),t.stroke()},Qs=(t,e)=>{let n=t.createLinearGradient(0,0,480,0);e.forEach((i,s)=>n.addColorStop(s/(e.length-1),i)),t.fillStyle=n,t.fillRect(0,0,480,184)},dn=(t,e)=>{t.fillStyle=e,t.fillRect(0,0,480,184)},es=(t,e,n,i,s)=>{t.save(),t.translate(e,n),t.rotate(i),s(),t.restore()},ff=(t,e,n,i,s,r)=>X(6,a=>es(t,e,n,a*Math.PI/3,()=>{bt(t,[[0,0],[0,-i]],s,r),bt(t,[[-i*.28,-i*.82],[0,-i*.55],[i*.28,-i*.82]],s,r)})),cn=(t,e,n)=>{for(let i of[t-1024,t,t+1024])i>-e&&i<1024+e&&n(i)},zt=(t,e,n)=>{let i=t.createLinearGradient(0,0,0,1024);i.addColorStop(0,e),i.addColorStop(.5,n),i.addColorStop(1,e),t.fillStyle=i,t.fillRect(0,0,512,1024)},yn=(t,e,n,i,s,r=1)=>cn(n,i,a=>{let o=t.createRadialGradient(e,a,0,e,a,i);o.addColorStop(0,s),o.addColorStop(1,"transparent"),t.globalAlpha=r,t.fillStyle=o,t.fillRect(e-i,a-i,i*2,i*2),t.globalAlpha=1}),In=(t,e,n,i,s)=>cn(n,i+2,r=>{t.fillStyle=s,Tt(t,e,r,i)}),er=(t,e,n,i="#fff")=>X(n,()=>{t.globalAlpha=.35+e()*.6,In(t,e()*512,e()*1024,.7+e()*1.8,i),t.globalAlpha=1})});var Nm,km,Um,rh,df,Fm,Om,Bm,zm,Wm,pf=kt(()=>{sh();Nm=["#ff5a9b","#ffd34d","#4ad8ff","#7dff9a","#ffffff"],km=(t,e,n,i)=>["0110110","1111111","1111111","0111110","0011100","0001000"].forEach((s,r)=>[...s].forEach((a,o)=>a==="1"&&t.fillRect(e+o*i,n+r*i,i+.5,i+.5))),Um=(t,e,n,i)=>es(t,e,n,0,()=>{t.beginPath();for(let s of[1,-1])t.moveTo(0,-i*.12),t.quadraticCurveTo(s*i*.35,-i*.5,s*i,-i*.38),t.quadraticCurveTo(s*i*.78,0,s*i*.68,i*.22),t.quadraticCurveTo(s*i*.5,0,s*i*.34,i*.2),t.quadraticCurveTo(s*i*.15,i*.05,0,i*.42),t.closePath();t.fill(),Zt(t,[[-i*.13,-i*.05],[-i*.13,-i*.36],[0,-i*.2],[i*.13,-i*.36],[i*.13,-i*.05]])}),rh=(t,e,n,i,s,r)=>{t.fillStyle=i,t.beginPath(),t.moveTo(0,184),X(97,a=>{let o=a*5,l=Math.abs(Math.sin(a/96*Math.PI*s+r));t.lineTo(o,e-n*l**.6*(.75+.25*Math.cos(a/96*Math.PI*4+r)))}),t.lineTo(480,184),t.fill()},df=(t,e,n)=>n.forEach((i,s)=>{t.fillStyle=i;for(let r=-184-e*n.length;r<664;r+=e*n.length)Zt(t,[[r+s*e,184],[r+(s+1)*e+.5,184],[r+(s+1)*e+184+.5,0],[r+s*e+184,0]])}),Fm={cookie:"#f1c98b",picnic:"#ffffff",pizza:"#e9a34f",donut:"#ffc4df",sushi:"#2f5d43",swirl:"#ffffff",mummy:"#fff6df",pumpkin:"#6fae3d",slime:"#b9ff5a",ghostfire:"#c79bff",glitch:"#8ff5ff",holo:"#e6fbff",basketball:"#ffb066",soccer:"#ffffff",baseball:"#ffffff",football:"#d99a6a",champion:"#fff0a8",candycane:"#ffffff",ice:"#eafcff",diamond:"#f2ffff"},Om=["swirl","ghostfire","holo","champion","diamond"],Bm={cookie:(t,e)=>{dn(t,"#d99a50"),t.fillStyle="rgba(120,70,25,.25)",X(60,()=>Tt(t,e()*480,e()*184,2+e()*4)),X(17,n=>{let i=18+n%9*56+(n>8?28:0),s=n>8?130+e()*24:40+e()*24;t.fillStyle="#4a2614",Tt(t,i,s,15+e()*6),t.fillStyle="#7a4527",Tt(t,i-4,s-5,5)})},sprinkles:(t,e)=>X(62,n=>es(t,n%16*31+10+e()*14,Math.floor(n/16)*46+24+e()*10,e()*6,()=>bt(t,[[-9,0],[9,0]],9,Nm[n%5]))),picnic:t=>{dn(t,"#fff"),t.fillStyle="rgba(230,50,60,.55)",X(6,e=>t.fillRect(e*80,0,40,184)),X(3,e=>t.fillRect(0,e*80-10,480,40))},pizza:(t,e)=>{dn(t,"#ffcf4d"),t.fillStyle="#e8542e",X(26,()=>Tt(t,e()*480,e()*184,5+e()*9)),t.fillStyle="#c98539",t.fillRect(0,0,480,20),X(9,n=>{let i=30+n*53,s=n%2?134:70;t.fillStyle="#a82a22",Tt(t,i,s,26),t.fillStyle="#cf3f33",Tt(t,i,s,22),t.fillStyle="#ff8a6b",Tt(t,i-7,s-6,4)}),t.fillStyle="#4c9a3a",X(9,n=>es(t,56+n*53,n%2?72:138,n,()=>t.fillRect(-10,-4,20,8)))},donut:(t,e)=>{dn(t,"#dfa35e"),t.fillStyle="#ff7db8",t.beginPath(),t.moveTo(0,0),X(97,n=>t.lineTo(n*5,112+Math.sin(n/96*Math.PI*14)*20)),t.lineTo(480,0),t.fill(),X(34,n=>es(t,10+n%17*28+e()*8,(n>16?68:24)+e()*18,e()*6,()=>bt(t,[[-7,0],[7,0]],7,Nm[n%4+1])))},sushi:t=>{dn(t,"#173527"),t.fillStyle="#21493a",X(24,e=>t.fillRect(e*20,0,3,184)),X(5,e=>{let n=48+e*96;t.fillStyle="#fff",Tt(t,n,92,41),t.fillStyle="#e6ece4",X(10,i=>Tt(t,n+Math.cos(i*.628)*31,92+Math.sin(i*.628)*31,4)),t.fillStyle=["#ff7a5a","#7cc64c","#ffcf4d"][e%3],Tt(t,n,92,19)})},swirl:t=>{df(t,20,["#ff5a9b","#ffffff","#ffb02e","#ffffff","#3cc8ff","#ffffff"]),t.fillStyle=ft(.3),t.fillRect(0,22,480,26)},cobweb:t=>X(4,e=>{let n=e*130+45,i=e%2?184:0,s=e%2?-1:1;X(7,r=>bt(t,[[n,i],[n+Math.cos(r/6*Math.PI)*130,i+s*Math.sin(r/6*Math.PI)*130]],3,ft(.65))),X(4,r=>bt(t,X(7,a=>[n+Math.cos(a/6*Math.PI)*(28+r*30),i+s*Math.sin(a/6*Math.PI)*(28+r*30)]),3,ft(.65)))}),bones:t=>{t.fillStyle=ft(.88),X(14,e=>es(t,38+e%7*68,e>6?136:48,e*.9,()=>{t.fillRect(-20,-5,40,10);for(let[n,i]of[[-21,-7],[-21,7],[21,-7],[21,7]])Tt(t,n,i,8)}))},bats:t=>{t.fillStyle=wn(.78),X(10,e=>Um(t,48+e%5*96+(e>4?0:20),e>4?136:50,37))},pumpkin:t=>{dn(t,"#ff8a1f"),X(9,e=>{let n=e*60,i=t.createLinearGradient(n,0,n+60,0);i.addColorStop(0,"#c95608"),i.addColorStop(.45,"#ffa23f"),i.addColorStop(1,"#c95608"),t.fillStyle=i,t.fillRect(n,0,60,184)}),t.fillStyle="#4d8f2f",X(8,e=>Zt(t,[[e*60,0],[e*60+60,0],[e*60+30,46]]))},mummy:(t,e)=>{dn(t,"#5c4a35"),X(9,n=>{let i=n*23-8,s=(e()-.5)*26;t.fillStyle=n%2?"#f3e6c6":"#e2d0a8",Zt(t,[[0,i],[480,i+s],[480,i+s+21],[0,i+21]]),bt(t,[[0,i+20],[480,i+s+20]],2,"rgba(90,70,40,.45)")})},slime:(t,e)=>{dn(t,"#2f1b4f"),t.fillStyle="#7ee02a",t.beginPath(),t.moveTo(0,0),X(13,n=>{let i=n*40,s=60+n*53%90;t.lineTo(i,46),t.bezierCurveTo(i+4,46,i+4,s+30,i+17,s+30),t.bezierCurveTo(i+30,s+30,i+28,46,i+40,46)}),t.lineTo(480,0),t.fill(),t.fillStyle=ft(.55),X(12,n=>{t.beginPath(),t.ellipse(n*40+12,24+e()*12,4,10,.3,0,7),t.fill()}),t.fillStyle="#b6ff5e",X(16,()=>Tt(t,e()*480,150+e()*30,3+e()*5))},ghostfire:t=>{dn(t,"#1a0b38"),rh(t,175,160,"#5a1fb0",8,0),rh(t,184,125,"#a03cf0",10,.8),rh(t,188,90,"#3fe0b0",8,1.7),rh(t,190,50,"#d8ffe9",12,.3)},pixels:(t,e)=>X(24,n=>X(10,i=>{let s=e();t.fillStyle=s>.66?ft(.5):s>.4?ft(.18):wn(s*.55),t.fillRect(n*20,i*20,20,20)})),arrows:t=>X(10,e=>bt(t,[[e*50+6,32],[e*50+34,92],[e*50+6,152]],15,e%2?ft(.8):wn(.4))),puzzle:t=>{let e=(s,r,a)=>{t.fillStyle=a,t.fillRect(s*30+1,r*30+3,28,28),t.fillStyle=ft(.4),t.fillRect(s*30+1,r*30+3,28,6)};dn(t,"#191934");let n=[[[0,0],[1,0],[2,0],[1,1]],[[0,0],[0,1],[1,1],[2,1]],[[0,0],[1,0],[0,1],[1,1]],[[1,0],[2,0],[0,1],[1,1]]],i=["#ab5bf0","#4a78f5","#ffc02e","#58c948","#ff5a5f","#1cbcc9"];X(15,s=>n[s%4].forEach(([r,a])=>e(s%5*3.2+r+.2,Math.floor(s/5)*2+a,i[s%6])))},buttons:t=>{dn(t,"#26263a"),X(4,e=>{let n=e*120+60;e%2?(t.fillStyle="#d9d9ea",t.beginPath(),t.roundRect(n-14,46,28,92,6),t.fill(),t.beginPath(),t.roundRect(n-46,78,92,28,6),t.fill()):[["#58c948",0,34],["#ff5a5f",34,0],["#2b9ff2",-34,0],["#ffc02e",0,-34]].forEach(([i,s,r])=>{t.fillStyle=i,Tt(t,n+s,92+r,17),t.fillStyle=ft(.4),Tt(t,n+s-4,87+r,5)})})},pixelhearts:t=>X(10,e=>{let n=10+e%5*96,i=e>4?104:16;t.fillStyle=wn(.5),km(t,n+5,i+5,10),t.fillStyle=e%3===1?"#fff":"#ff3d5e",km(t,n,i,10)}),glitch:(t,e)=>{dn(t,"#11111d"),X(70,()=>{t.fillStyle=["#00f0ff","#ff2d8a","#fff200","#ffffff"][Math.floor(e()*4)],t.globalAlpha=.35+e()*.65,t.fillRect(e()*480-40,Math.floor(e()*23)*8,20+e()*110,e()>.7?16:6)}),t.globalAlpha=1},holo:t=>{Qs(t,["#8ff5ff","#c9a6ff","#ffb3e6","#fff3b0","#a8ffd0","#8ff5ff"]),t.globalAlpha=.5,df(t,24,["#ffffff","transparent","transparent","transparent","transparent"]),t.globalAlpha=1,X(6,e=>{let n=40+e*80,i=e%2?126:58;bt(t,[[n,i-26],[n+23,i-13],[n+23,i+13],[n,i+26],[n-23,i+13],[n-23,i-13],[n,i-26]],5,"rgba(70,60,160,.6)")})},basketball:(t,e)=>{dn(t,"#f0792b"),t.fillStyle="rgba(120,45,5,.3)",X(260,()=>Tt(t,e()*480,e()*184,1.8));let n="#2a1710";bt(t,[[0,92],[480,92]],7,n),X(3,i=>{let s=i*160+80;bt(t,[[s,0],[s,184]],7,n);for(let r of[-1,1])bt(t,X(21,a=>[s+r*(76-40*Math.sin(a/20*Math.PI)),a/20*184]),7,n)})},soccer:t=>{dn(t,"#f6f6fa"),X(12,e=>{let n=e%6*80+(e>5?60:20),i=e>5?140:46,s=X(5,r=>[n+Math.cos(-Math.PI/2+r*1.2566)*24,i+Math.sin(-Math.PI/2+r*1.2566)*24]);t.fillStyle="#22222e",Zt(t,s),s.forEach(([r,a])=>bt(t,[[r,a],[n+(r-n)*1.75,i+(a-i)*1.75]],3,"#8a8a9c"))})},racing:t=>{t.fillStyle=ft(.92),t.fillRect(0,54,480,28),t.fillRect(0,102,480,28),t.fillStyle="#16161f",X(24,e=>{t.fillRect(e*20,e%2?0:14,20,14),t.fillRect(e*20,e%2?156:170,20,14)})},baseball:t=>{dn(t,"#fbf7ee"),X(2,e=>{let n=e*240+120;for(let i of[-1,1]){let s=r=>[n+i*(30+54*((r/14-.5)*2)**2),r/14*184];bt(t,X(15,s),4,"#d8303a"),X(14,r=>{let[a,o]=s(r+.5);bt(t,[[a-i*11,o-6],[a,o],[a+i*11,o-6]],4,"#d8303a")})}})},football:(t,e)=>{dn(t,"#8a4a26"),t.fillStyle="rgba(40,15,5,.3)",X(260,()=>Tt(t,e()*480,e()*184,1.8)),t.fillStyle="#fff",X(2,n=>{let i=n*240;t.fillRect(i+14,0,20,184),t.fillRect(i+206,0,20,184),t.fillRect(i+70,88,100,8),X(6,s=>t.fillRect(i+76+s*16,70,7,44))})},lacrosse:t=>{dn(t,"#1f3f8f"),X(20,e=>{bt(t,[[e*40-180,0],[e*40+4,184]],5,ft(.75)),bt(t,[[e*40+4,0],[e*40-180,184]],5,ft(.75))}),X(3,e=>{let n=e*160+80;t.fillStyle="#ffd34d",Tt(t,n,92,27),t.fillStyle="#fff2b5",Tt(t,n-8,83,8)})},champion:t=>{Qs(t,["#e09a00","#ffe36b","#fff9d6","#ffcb2e","#e09a00"]),X(4,e=>{let n=60+e*120;t.fillStyle="#a86400",t.fillRect(n-5,108,10,30),t.fillRect(n-21,136,42,11),t.beginPath(),t.moveTo(n-29,42),t.lineTo(n+29,42),t.quadraticCurveTo(n+27,108,n,114),t.quadraticCurveTo(n-27,108,n-29,42),t.fill();for(let i of[-1,1])t.strokeStyle="#a86400",t.lineWidth=6,t.beginPath(),t.arc(n+i*29,63,13,0,7),t.stroke();t.fillStyle="#fff6c4",js(t,n,70,15)})},flakes:t=>X(11,e=>ff(t,40+e%6*80+(e>5?40:0),e>5?136:48,33,5,ft(.88))),candycane:t=>df(t,26,["#e8303f","#ffffff","#ffffff","#ff8a92"]),sweater:t=>{let e=(n,i,s)=>X(40,r=>{i(r)&&(t.fillStyle=s,Zt(t,[[r*12,n],[r*12+6,n+5],[r*12+12,n],[r*12+12,n+8],[r*12+6,n+14],[r*12,n+8]]))});X(16,n=>{let i=n*12;e(i,()=>!0,n%5===0?ft(.85):wn(.13)),n>5&&n<10&&e(i,s=>Math.abs(s%8-4)===9-n,ft(.9)),n>10&&n<15&&e(i,s=>(s+n)%4===0,ft(.7))})},icicles:t=>{t.fillStyle="rgba(220,248,255,.92)",t.fillRect(0,0,480,24),X(17,e=>{let n=e*29-4,i=60+e*47%105;t.fillStyle="rgba(220,248,255,.92)",Zt(t,[[n,20],[n+29,20],[n+14,i]]),t.fillStyle="rgba(120,195,240,.6)",Zt(t,[[n+17,20],[n+29,20],[n+14,i]])})},plaid:t=>{X(4,e=>{let n=e*120;t.fillStyle=wn(.32),t.fillRect(n,0,52,184),t.fillStyle=ft(.75),t.fillRect(n+82,0,7,184),t.fillStyle="#ffd34d",t.fillRect(n+23,0,6,184)}),X(2,e=>{let n=e*100;t.fillStyle=wn(.32),t.fillRect(0,n+10,480,44),t.fillStyle=ft(.75),t.fillRect(0,n+76,480,7),t.fillStyle="#ffd34d",t.fillRect(0,n+29,480,6)})},ice:(t,e)=>{let n=t.createLinearGradient(0,0,0,184);n.addColorStop(0,"#c9f4ff"),n.addColorStop(1,"#4fa8e0"),t.fillStyle=n,t.fillRect(0,0,480,184),X(7,i=>{let s=35+i*68,r=92,a=e()*6;X(4,o=>{let l=s,h=r,u=a+o*1.6,c=[[l,h]];X(4,()=>{l+=Math.cos(u)*22,h+=Math.sin(u)*22,u+=(e()-.5)*1.3,c.push([l,h])}),bt(t,c,4,"#fff"),bt(t,c.map(([f,d])=>[f+3,d+3]),2,"rgba(20,80,150,.5)")})})},diamond:t=>{let e=["#e9feff","#9fe9ff","#5cc4f5","#c8f6ff","#7ad6ff","#ffffff"];X(8,n=>X(3,i=>{let s=n*60,r=i*62,a=[s+30,r+31],o=[[s,r],[s+60,r],[s+60,r+62],[s,r+62]];X(4,l=>{t.fillStyle=e[(n*3+i*2+l*5)%6],Zt(t,[o[l],o[(l+1)%4],a])})})),t.fillStyle="#fff",X(6,n=>{let i=40+n*80,s=n%2?130:50;Zt(t,[[i,s-24],[i+5,s-5],[i+24,s],[i+5,s+5],[i,s+24],[i-5,s+5],[i-24,s],[i-5,s-5]])})}},zm={"bg-chocolate":.05,"bg-storm":.22,"bg-cyber":.3,"bg-champions":.12,"bg-crystal":.035},Wm={"bg-candyland":(t,e)=>{zt(t,"#5a1f5e","#8a2f6e"),X(17,n=>{let i=e()*512,s=n*60+e()*20,r=22+e()*26,a=["#ff7db8","#ffc02e","#4ad8ff","#8cf07a"][n%4];t.globalAlpha=.5,cn(s,150,o=>{t.fillStyle="rgba(255,255,255,.6)",t.fillRect(i-3,o,6,r*2.6),t.fillStyle=a,Tt(t,i,o,r),t.strokeStyle="rgba(255,255,255,.8)",t.lineWidth=5,t.beginPath(),X(40,l=>t.lineTo(i+Math.cos(l*.4)*l*r/42,o+Math.sin(l*.4)*l*r/42)),t.stroke()}),t.globalAlpha=1})},"bg-soda":(t,e)=>{zt(t,"#5e1a12","#a3451c"),X(120,()=>{let n=e()*512,i=e()*1024,s=3+e()**2*26;t.globalAlpha=.4,In(t,n,i,s,"#ffb870"),t.globalAlpha=.85,In(t,n-s*.3,i-s*.3,s*.25,"#ffe9cf"),t.globalAlpha=1})},"bg-chocolate":t=>{zt(t,"#2a120a","#3a1a0e"),X(11,e=>{let n=["#5e2f1a","#7d4426","#48210f","#9c5c36"][e%4],i=r=>e*50+Math.sin(r/1024*6.283*2+e*1.3)*24,s=X(65,r=>[i(r*16),r*16]);bt(t,s,30,n),bt(t,s.map(([r,a])=>[r-8,a]),5,"rgba(255,215,175,.35)")})},"bg-haunted":(t,e)=>{zt(t,"#12101f","#2b2145"),yn(t,370,300,230,"#c9b8ff",.4),In(t,370,300,62,"#efe6ff");let n=(i,s,r,a,o)=>{let l=i+Math.cos(r)*a,h=s+Math.sin(r)*a;for(let u of[-1024,0,1024])bt(t,[[i,s+u],[l,h+u]],o,"#07060d");o>2&&(n(l,h,r-.35-e()*.35,a*.74,o*.66),n(l,h,r+.3+e()*.35,a*.74,o*.66))};X(8,i=>n(i%2?517:-5,i*128+90,i%2?Math.PI+.35:-.35,84,16)),X(12,()=>yn(t,e()*512,e()*1024,130,"#8f7fc4",.16))},"bg-batcave":(t,e)=>{zt(t,"#170a24","#4a1c48"),X(8,()=>yn(t,e()*512,e()*1024,140,"#ff7a3a",.25)),X(30,n=>{let i=e()*512,s=n*34+e()*20,r=16+e()*30;cn(s,r,a=>{t.fillStyle="rgba(8,4,14,.9)",Um(t,i,a,r)})})},"bg-storm":(t,e)=>{zt(t,"#0c1024","#252f57"),X(34,()=>yn(t,e()*512,e()*1024,70+e()*80,"#5a6aa8",.22)),X(150,()=>{let n=e()*512,i=e()*1024;cn(i,40,s=>bt(t,[[n,s],[n-7,s+30]],2,"rgba(170,200,255,.35)"))}),X(4,n=>{let i=80+n*118,s=n*256+20,r=[[i,s]];X(8,()=>{i+=(e()-.5)*70,s+=27,r.push([i,s])}),yn(t,i,s-100,170,"#9fc4ff",.5);for(let a of[-1024,0,1024]){let o=r.map(([l,h])=>[l,h+a]);bt(t,o,10,"rgba(160,200,255,.45)"),bt(t,o,4,"#fff")}})},"bg-pixelsky":(t,e)=>{X(32,n=>{let i=1-Math.abs(n/16-1);t.fillStyle=`rgb(${24+30*i},${44+66*i},${110+70*i})`,t.fillRect(0,n*32,512,33)}),X(14,n=>{let i=Math.floor(e()*14)*32,s=n*73;t.fillStyle="rgba(255,255,255,.3)",cn(Math.round(s/16)*16,70,r=>{t.fillRect(i,r,128,32),t.fillRect(i+32,r-16,64,16)})}),X(50,()=>{let n=Math.floor(e()*64)*8,i=Math.floor(e()*128)*8;t.fillStyle="rgba(255,255,255,.6)",t.fillRect(n,i,5,5)})},"bg-circuitcity":(t,e)=>{zt(t,"#031a1c","#06302f"),X(46,n=>{let i=Math.floor(e()*16)*32,s=Math.floor(e()*32)*32,r=[[i,s]];X(3,o=>{o%2?i+=(e()>.5?1:-1)*64:s+=32+Math.floor(e()*3)*32,r.push([i,s])});let a=n%4?"rgba(45,190,160,.55)":"rgba(140,255,215,.9)";for(let o of[-1024,0,1024])bt(t,r.map(([l,h])=>[l,h+o]),4,a);In(t,i,s,8,a),n%4||yn(t,i,s,40,"#7dffd0",.6)})},"bg-cyber":(t,e)=>{zt(t,"#010a06","#03180e"),t.font="bold 22px monospace",X(22,n=>{let i=n*24,s=10+Math.floor(e()*16),r=e()*1024;X(2,a=>X(s,o=>{let l=(r+a*512+o*24)%1024,h="01<>+=#*%&$?/[]{}"[Math.floor(e()*17)];t.globalAlpha=.12+.75*(o/s),t.fillStyle=o===s-1?"#e6ffe9":"#2fe06a",cn(l,24,u=>t.fillText(h,i,u))}))}),t.globalAlpha=1},"bg-stadium":(t,e)=>{zt(t,"#0b1730","#1c3a5e"),X(4,n=>{let i=n*256+60,s=n%2?420:92;yn(t,s,i,220,"#dfefff",.42),X(8,r=>{In(t,s-45+r%4*30,i+(r>3?14:-14),10,"#fff")})}),X(260,()=>{t.globalAlpha=.4,In(t,e()*512,e()*1024,2.6,["#ff8a8e","#8fc7ff","#ffe08a","#ffffff"][Math.floor(e()*4)]),t.globalAlpha=1})},"bg-court":(t,e)=>{t.fillStyle="#8a5a30",t.fillRect(0,0,512,1024),X(13,n=>X(4,i=>{t.fillStyle=`rgba(${e()>.5?"255,205,140":"50,22,5"},${.05+e()*.13})`,t.fillRect(n*40,i*256+n%2*128-(i===3&&n%2?1024:0),38,254)})),X(13,n=>bt(t,[[n*40-1,0],[n*40-1,1024]],2,"rgba(50,22,5,.5)")),t.strokeStyle="rgba(255,255,255,.75)",t.lineWidth=9,t.beginPath(),t.arc(256,512,150,0,7),t.stroke(),bt(t,[[0,512],[512,512]],9,"rgba(255,255,255,.75)"),t.beginPath(),t.arc(256,0,210,0,Math.PI),t.stroke(),t.beginPath(),t.arc(256,1024,210,Math.PI,0),t.stroke(),t.fillStyle="rgba(20,8,0,.38)",t.fillRect(0,0,512,1024)},"bg-champions":(t,e)=>{zt(t,"#241503","#5a3a08"),X(9,()=>yn(t,e()*512,e()*1024,150,"#ffc53d",.35)),X(110,n=>{let i=e()*512,s=e()*1024,r=e()*6;cn(s,20,a=>es(t,i,a,r,()=>{t.fillStyle=["#ffd34d","#fff3b8","#ffb300","#ffffff"][n%4],t.globalAlpha=.85,t.fillRect(-9,-4,18,8),t.globalAlpha=1}))}),X(12,n=>{let i=e()*512,s=n*85;cn(s,30,r=>{t.fillStyle="#ffe88a",js(t,i,r,17)})})},"bg-snowfall":(t,e)=>{zt(t,"#13294a","#3a6494"),X(190,()=>{t.globalAlpha=.4+e()*.5,In(t,e()*512,e()*1024,1.5+e()**2*7,"#fff"),t.globalAlpha=1}),X(9,n=>{let i=e()*512,s=n*113+40;cn(s,40,r=>ff(t,i,r,24,3,"rgba(255,255,255,.55)"))})},"bg-icecave":(t,e)=>{zt(t,"#082a4a","#11608c"),X(70,()=>{let n=e()*512,i=e()*1024,s=50+e()*80,r=e()*6,a=X(3,l=>[Math.cos(r+l*2.1)*s,Math.sin(r+l*2.1)*s*.8]),o=`rgba(${e()>.5?"170,235,255":"5,30,70"},${.08+e()*.17})`;cn(i,s,l=>{t.fillStyle=o,Zt(t,a.map(([h,u])=>[n+h,l+u]))})}),X(18,()=>{let n=e()*512,i=e()*1024;yn(t,n,i,24,"#dffaff",.7)})},"bg-crystal":(t,e)=>{zt(t,"#0a0a35","#2b1a6e"),X(12,()=>yn(t,e()*512,e()*1024,150,["#5ce0ff","#b06cff","#ff7ad9"][Math.floor(e()*3)],.35)),X(30,n=>{let i=e()*512,s=n*34+e()*20,r=20+e()*38,a=(e()-.5)*1.6,o=[["#c9f8ff","#5cc9f5","#2b7fd0"],["#ecd9ff","#b07cf5","#6a3cc0"],["#ffdcf5","#ff8ad9","#c04a9c"]][n%3];cn(s,r*1.4,l=>es(t,i,l,a,()=>{t.fillStyle=o[1],Zt(t,[[0,-r*1.3],[r*.42,-r*.4],[r*.3,r],[0,r*1.25],[-r*.3,r],[-r*.42,-r*.4]]),t.fillStyle=o[0],Zt(t,[[0,-r*1.3],[-r*.42,-r*.4],[-r*.3,r],[-r*.08,0]]),t.fillStyle=o[2],Zt(t,[[r*.42,-r*.4],[r*.3,r],[0,r*1.25],[r*.12,0]])}))}),er(t,e,80)}}});function Ri(t,e){let n=document.createElement("canvas"),i=n.getContext("2d");return n.width=480,n.height=184,i.fillStyle=e,i.fillRect(0,0,480,184),EM[t]?.(i,mi(t.length*77+5)),n}var Vm,Gm,EM,sa=kt(()=>{Us();sh();pf();Vm={...Fm,melon:"#ff8a9a",lava:"#ff9a3d",dragon:"#fff0a8",galaxy:"#c9a6ff",moon:"#e9e9f2",rainbow:"#ffffff"},Gm=new Set(["rainbow","dragon","galaxy",...Om]),EM={...Bm,stripes:t=>{t.fillStyle=ft(.5),X(7,e=>Zt(t,[[e*80-10,0],[e*80+30,0],[e*80-20,184],[e*80-60,184]]))},dots:t=>{t.fillStyle=ft(.6),X(8,e=>(e%2?[92]:[46,138]).forEach(n=>Tt(t,30+e*60,n,20)))},checks:t=>{t.fillStyle=ft(.45),X(10,e=>X(4,n=>(e+n)%2&&t.fillRect(e*48,n*46,48,46)))},zigzag:t=>X(3,e=>bt(t,X(13,n=>[n*40,34+e*58+(n%2?-17:17)]),15,[ft(.85),wn(.45),ft(.85)][e])),confetti:(t,e)=>X(80,()=>{t.save(),t.translate(e()*480,e()*184),t.rotate(e()*6),t.fillStyle=["#fff","#ffd34d","#ff5a9b","#1cbcc9","#7c65f3"][Math.floor(e()*5)],t.fillRect(-9,-5,18,10),t.restore()}),disco:(t,e)=>X(16,n=>X(6,i=>{let s=e();t.fillStyle=s>.8?"#fff":s>.5?ft(.55):s>.25?ft(.2):wn(.35),t.fillRect(n*30+2,i*31+2,26,27)})),rainbow:t=>{Qs(t,["#ff5a5f","#ff9d2e","#ffe14d","#58c948","#1cbcc9","#4a78f5","#ab5bf0","#ff5a9b","#ff5a5f"]),t.fillStyle=ft(.95),X(6,e=>js(t,40+e*80,e%2?130:55,21))},bricks:t=>{t.fillStyle=ft(.35),X(4,e=>X(7,n=>{t.beginPath(),t.roundRect(n*80-(e%2?40:0)+4,e*46+4,72,38,6),t.fill()}))},leaves:(t,e)=>X(22,n=>{t.save(),t.translate(n%8*62+20+e()*16,Math.floor(n/8)*64+30),t.rotate(e()*6),t.fillStyle=n%2?ft(.6):wn(.3),t.beginPath(),t.moveTo(-26,0),t.quadraticCurveTo(0,-24,26,0),t.quadraticCurveTo(0,24,-26,0),t.fill(),t.restore()}),waves:t=>X(4,e=>bt(t,X(61,n=>[n*8,24+e*46+Math.sin(n/60*Math.PI*8)*13]),14,e%2?wn(.28):ft(.7))),tiger:t=>{t.fillStyle=wn(.82),X(9,e=>{let n=e*56+10;Zt(t,[[n,0],[n+26,0],[n+14,62],[n+20,100]]),Zt(t,[[n+28,184],[n+54,184],[n+36,120],[n+40,84]])})},melon:t=>{t.fillStyle="#ff5468",t.fillRect(0,0,480,184),t.fillStyle="#eaffd0",t.fillRect(0,126,480,16),t.fillStyle="#36a852",t.fillRect(0,140,480,44),t.fillStyle="#1f7d3c",X(8,e=>t.fillRect(e*60+18,140,22,44)),t.fillStyle="#2a1424",X(16,e=>{t.beginPath(),t.ellipse(18+e*30,e%2?88:42,6,11,0,0,7),t.fill()})},lava:(t,e)=>{t.fillStyle="#ff7a1a",t.fillRect(0,0,480,184),t.fillStyle="#ffd34d",X(14,()=>Tt(t,e()*480,e()*184,8+e()*18)),t.fillStyle="#2b1220",X(8,n=>X(3,i=>{let s=n*62+i%2*30+14,r=i*64+28;Zt(t,X(7,a=>{let o=a/7*6.283,l=22+e()*11;return[s+Math.cos(o)*l,r+Math.sin(o)*l]}))}))},dragon:t=>{Qs(t,["#ffc21f","#fff0a0","#ffb300","#ffe680","#ffc21f"]);for(let e=5;e>=0;e--)X(13,n=>{let i=n*40+e%2*20-20,s=e*36;t.fillStyle="rgba(255,214,64,.55)",t.beginPath(),t.arc(i+10,s,23,0,Math.PI),t.fill(),t.strokeStyle="#b56a00",t.lineWidth=4,t.stroke()})},stars:t=>{t.fillStyle=ft(.85),X(7,e=>js(t,35+e*69,e%2?128:58,28))},grid:t=>{X(13,e=>bt(t,[[e*40,0],[e*40,184]],5,ft(.5))),X(5,e=>bt(t,[[0,e*46],[480,e*46]],5,ft(.5)))},bubbles:(t,e)=>X(30,()=>{let n=e()*480,i=e()*184,s=8+e()*24;t.fillStyle=ft(.22),Tt(t,n,i,s),t.strokeStyle=ft(.75),t.lineWidth=4,t.stroke(),t.fillStyle=ft(.9),Tt(t,n-s*.35,i-s*.35,s*.18)}),circuit:t=>{t.fillStyle=wn(.55),t.fillRect(0,0,480,184),X(8,e=>{let n=e*60+24,i=[40,92,142][e%3];bt(t,[[n,e%2?0:184],[n,i],[n+38,i+(e%2?26:-26)]],6,"#7dffd0"),t.fillStyle="#7dffd0",Tt(t,n+38,i+(e%2?26:-26),11)})},moon:(t,e)=>{t.fillStyle="#cfcfdc",t.fillRect(0,0,480,184),X(18,n=>{let i=n*97%480,s=20+e()*145,r=10+e()*22;t.fillStyle="#a3a3b8",Tt(t,i,s,r),t.fillStyle="#b8b8ca",Tt(t,i+3,s+4,r*.78)})},comet:(t,e)=>{t.fillStyle=wn(.6),t.fillRect(0,0,480,184),t.fillStyle=ft(.8),X(40,()=>Tt(t,e()*480,e()*184,1+e()*2.5)),X(4,n=>{let i=105+n*118,s=n%2?128:58,r=t.createLinearGradient(i-100,0,i,0);r.addColorStop(0,"rgba(90,220,255,0)"),r.addColorStop(1,"#8ff0ff"),t.fillStyle=r,Zt(t,[[i-100,s+14],[i,s-17],[i,s+17]]),t.fillStyle="#fff",Tt(t,i,s,18)})},galaxy:(t,e)=>{Qs(t,["#1a0f4a","#6a2bc4","#e04fc0","#3a3fd0","#1a0f4a"]),X(10,()=>{let n=60+e()*360,i=e()*184,s=t.createRadialGradient(n,i,0,n,i,60);s.addColorStop(0,"rgba(255,170,240,.5)"),s.addColorStop(1,"rgba(255,170,240,0)"),t.fillStyle=s,t.fillRect(0,0,480,184)}),t.fillStyle="#fff",X(90,()=>Tt(t,e()*480,e()*184,1+e()*3)),X(4,n=>js(t,70+n*115,n%2?130:50,17))}}});function bo(t){let e=document.createElement("canvas"),n=e.getContext("2d");return e.width=512,e.height=1024,n.fillStyle="#000",n.fillRect(0,0,512,1024),CM[t]?.(n,mi(t.length*31+7)),e}function RM(t,e){let n=document.createElement("canvas"),i=n.getContext("2d"),s=ra[t],r=mi(t.length*13+3),a=s.colors||e;return n.width=480,n.height=300,i.fillStyle="#15151d",i.fillRect(0,0,480,300),X(24,o=>{let l=o*2.4,h=24+Math.sqrt(o/24)*200,u=(s.shape==="box"?26:46)*(.7+r()*.6);i.save(),i.translate(240+Math.cos(l)*h,150+Math.sin(l)*h*.58),s.shape!=="flame"&&i.rotate(s.shape==="heart"?(r()-.5)*.8:r()*6),i.fillStyle=a[o%a.length],i.beginPath(),aa[s.shape].forEach(([c,f])=>i.lineTo(c*u,-f*u)),i.fill(),i.restore()}),n}function oh(t,e,n){if(t.kind==="fx")return RM(t.id,n);if(t.kind!=="bg")return Ri(t.id,e);let i=document.createElement("canvas"),s=i.getContext("2d");return i.width=480,i.height=300,s.drawImage(bo(t.id),0,350,512,320,0,0,480,300),i}var ah,CM,ra,aa,Mo=kt(()=>{Us();sa();sh();pf();ah={"bg-fireworks":.03,"bg-aurora":.02,"bg-warp":.55,...zm},CM={...Wm,"bg-sunset":(t,e)=>{zt(t,"#4a2468","#c2543f"),yn(t,256,512,300,"#ffb54d",.75),X(15,()=>{let n=e()*512,i=e()*1024,s=60+e()*100;cn(i,40,r=>{t.fillStyle="rgba(255,205,190,.17)";for(let[a,o]of[[-.5,.6],[0,1],[.55,.7]])t.beginPath(),t.ellipse(n+a*s,r,s*.55*o,20*o,0,0,7),t.fill()})})},"bg-lights":(t,e)=>{zt(t,"#1c0b36","#3a1159"),X(46,()=>{let n=["#ff5a9b","#ffc02e","#1cbcc9","#7c65f3","#58c948"][Math.floor(e()*5)],i=e()*512,s=e()*1024,r=14+e()*40;t.globalAlpha=.22+e()*.2,In(t,i,s,r,n),t.globalAlpha=1})},"bg-fireworks":(t,e)=>{zt(t,"#060a24","#141a4a"),er(t,e,60),X(9,n=>{let i=60+e()*390,s=(n+.5)*(1024/9),r=55+e()*60,a=["#ff5a5f","#ffd34d","#4ad8ff","#ff7ac8","#7dff9a"][n%5];yn(t,i,s,r*1.3,a,.28),X(18,o=>{let l=o/18*6.283;cn(s,r+5,h=>{t.strokeStyle=a,t.lineWidth=3,t.lineCap="round",t.beginPath(),t.moveTo(i+Math.cos(l)*r*.35,h+Math.sin(l)*r*.35),t.lineTo(i+Math.cos(l)*r*.85,h+Math.sin(l)*r*.85),t.stroke()}),In(t,i+Math.cos(l)*r,s+Math.sin(l)*r,3.4,"#fff")})})},"bg-forest":(t,e)=>{zt(t,"#0a2a22","#164a34");for(let[n,i]of[[34,"rgba(38,110,72,.5)"],[30,"rgba(12,48,36,.75)"]])X(n,()=>{let s=e()*512,r=e()*1024,a=e()*6.28,o=36+e()*40;cn(r,o,l=>{t.save(),t.translate(s,l),t.rotate(a),t.fillStyle=i,t.beginPath(),t.moveTo(-o,0),t.quadraticCurveTo(0,-o*.75,o,0),t.quadraticCurveTo(0,o*.75,-o,0),t.fill(),t.restore()})});X(26,()=>{let n=e()*512,i=e()*1024;yn(t,n,i,20,"#e8ff8a",.75),In(t,n,i,2.4,"#fbffd8")})},"bg-ocean":(t,e)=>{zt(t,"#052a55","#0e6f9c"),X(6,n=>{t.fillStyle="rgba(160,235,255,.07)",t.beginPath(),t.moveTo(n*100-10,0),t.lineTo(n*100+36,0),t.lineTo(n*100+36,1024),t.lineTo(n*100-10,1024),t.fill()}),X(56,()=>{let n=e()*512,i=e()*1024,s=3+e()*17;cn(i,s+3,r=>{t.strokeStyle="rgba(200,245,255,.5)",t.lineWidth=2,t.beginPath(),t.arc(n,r,s,0,7),t.stroke()}),In(t,n-s*.35,i-s*.35,s*.17,"rgba(255,255,255,.75)")})},"bg-aurora":(t,e)=>{zt(t,"#04101f","#08283a"),er(t,e,110),t.globalCompositeOperation="lighter",[["#2dffa6",150,0],["#27c7ff",300,2],["#a45cff",420,4]].forEach(([n,i,s])=>X(205,r=>{let a=r*5,o=55+Math.sin(r/205*6.283*2+s)*26,l=i+Math.sin(r/205*6.283+s)*62,h=t.createLinearGradient(l-o,0,l+o,0);h.addColorStop(0,"transparent"),h.addColorStop(.5,n),h.addColorStop(1,"transparent"),t.globalAlpha=.62,t.fillStyle=h,t.fillRect(l-o,a,o*2,5)})),t.globalAlpha=1,t.globalCompositeOperation="source-over"},"bg-night":(t,e)=>{zt(t,"#0a1036","#1d2a68"),er(t,e,190),X(5,n=>{let i=60+e()*400,s=n*205+80;yn(t,i,s,34,"#cfe0ff",.8),In(t,i,s,4,"#fff")})},"bg-nebula":(t,e)=>{zt(t,"#0d0524","#1c0a3c"),t.globalCompositeOperation="lighter",X(24,()=>yn(t,e()*512,e()*1024,110+e()*130,["#7a1fa8","#b0286f","#2440b8","#0f7b86"][Math.floor(e()*4)],.42)),t.globalCompositeOperation="source-over",er(t,e,170)},"bg-warp":(t,e)=>{zt(t,"#040726","#1a1460"),X(95,()=>{let n=e()*512,i=e()*1024,s=50+e()*210,r=["#7fd4ff","#ffffff","#b48cff"][Math.floor(e()*3)];cn(i,s,a=>{let o=t.createLinearGradient(0,a-s,0,a);o.addColorStop(0,"transparent"),o.addColorStop(1,r),t.globalAlpha=.85,t.fillStyle=o,t.fillRect(n,a-s,2+s/38,s),t.globalAlpha=1})})}};ra={"fx-confetti":{shape:"box"},"fx-hearts":{shape:"heart",colors:["#ff5a9b","#ff5a5f","#ffb3cf"],grav:3,up:3.5,size:.3,life:1.5},"fx-rockets":{shape:"star",colors:["#ffd34d","#4ad8ff","#ff7ac8","#ffffff"],speed:13,grav:7,up:5,size:.24,life:1.5,more:2},"fx-petals":{shape:"petal",colors:["#ffc3dc","#ff9cc4","#ffffff"],speed:5,grav:2.4,up:3,size:.26,life:2},"fx-flames":{shape:"flame",colors:["#ffd34d","#ff8a3d","#ff5a2f","#fff0b0"],speed:4.5,grav:-9,up:1.5,size:.34,life:1,more:2},"fx-snow":{shape:"ball",colors:["#ffffff","#d6f0ff"],speed:6,grav:3.2,up:3.5,size:.17,life:2},"fx-stardust":{shape:"star",colors:["#ffd34d","#fff3b8","#ffb300"],speed:7,grav:-1.5,up:1,size:.22,life:1.9,more:2},"fx-gumballs":{shape:"ball",colors:["#ff5a9b","#ffd34d","#4ad8ff","#7dff9a"],speed:8,grav:15,up:6,size:.24,life:1.5},"fx-popcorn":{shape:"puff",colors:["#fff8e0","#ffe9a0","#ffffff"],speed:7,grav:13,up:8,size:.36,life:1.5,more:2},"fx-bats":{shape:"bat",colors:["#8a5cf0","#5a3aa8","#c0a5ff"],speed:8,grav:-4,up:2,size:.42,life:1.6},"fx-ghostfire":{shape:"flame",colors:["#b05cff","#3fe0b0","#d8ffe9","#7a2fe0"],speed:4.5,grav:-9,up:1.5,size:.36,life:1.1,more:2},"fx-pixels":{shape:"box",colors:["#2fe06a","#b6ff5e","#00f0ff"],speed:8,grav:9,up:4,size:.22,life:1.3},"fx-bolts":{shape:"bolt",colors:["#ffe94d","#ffffff","#7fd4ff"],speed:12,grav:2,up:2,size:.4,life:.9,more:2},"fx-streamers":{shape:"strip",colors:["#ff5a5f","#ffc02e","#58c948","#2b9ff2"],speed:8,grav:5,up:6,size:.34,life:1.9},"fx-crowns":{shape:"crown",colors:["#ffd34d","#ffb300","#fff3b8"],speed:7,grav:9,up:7,size:.38,life:1.6,more:1.6},"fx-icechips":{shape:"gem",colors:["#c9f8ff","#5cc9f5","#ffffff"],speed:9,grav:14,up:5,size:.27,life:1.3},"fx-snowflakes":{shape:"flake",colors:["#ffffff","#bfeaff","#8fd4ff"],speed:6,grav:2,up:3,size:.38,life:2.2,more:2}},aa={star:X(10,t=>{let e=Math.PI/2+t*Math.PI/5,n=t%2?.26:.6;return[Math.cos(e)*n,Math.sin(e)*n]}),heart:X(28,t=>{let e=t/28*6.283;return[Math.sin(e)**3*.56,(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e))*.036]}),petal:X(18,t=>{let e=t/18*6.283;return[Math.cos(e)*.55,Math.sin(e)*.3*(1+.35*Math.cos(e))]}),flame:X(22,t=>{let e=t/22*6.283;return[Math.sin(e)*.36*(1-.45*Math.cos(e)),Math.cos(e)*.6]}),puff:X(30,t=>{let e=t/30*6.283,n=.42+.13*Math.abs(Math.sin(e*2.5));return[Math.cos(e)*n,Math.sin(e)*n]}),bat:[[0,.12],[.1,.3],[.14,.12],[.4,.32],[.8,.26],[.62,-.12],[.44,0],[.3,-.18],[.14,-.06],[0,-.32],[-.14,-.06],[-.3,-.18],[-.44,0],[-.62,-.12],[-.8,.26],[-.4,.32],[-.14,.12],[-.1,.3]],bolt:[[.12,.62],[-.3,-.06],[-.03,-.06],[-.14,-.62],[.32,.12],[.05,.12]],strip:[[-.7,-.09],[.7,-.09],[.7,.09],[-.7,.09]],crown:[[-.5,-.36],[.5,-.36],[.6,.36],[.25,0],[0,.46],[-.25,0],[-.6,.36]],gem:[[0,.6],[.34,.1],[0,-.6],[-.34,.1]],flake:X(24,t=>{let e=t/24*6.283,n=[.62,.3,.16,.3][t%4];return[Math.cos(e)*n,Math.sin(e)*n]}),ball:X(16,t=>[Math.cos(t/16*6.283)*.5,Math.sin(t/16*6.283)*.5]),box:[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]}});var Kn,hn,mf,ys,So,wo,lh,ch=kt(()=>{cf();Dm();Kn=Rd(uf(),1);Us();Mo();sa();hn=["#ff5a5f","#ff8a3d","#ffc02e","#b9d936","#58c948","#22c493","#1cbcc9","#2b9ff2","#4a78f5","#7c65f3","#ab5bf0","#e254cf","#ff5a9b"],mf=2.3,ys=40,So=(t,e,n)=>t+(e-t)*n,wo=(t,e)=>1-Math.exp(-t*e),lh=class{constructor(e){this.r=new th({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=Xs,this.scene=new Na,this.cam=new En(34,1,.5,260),this.scene.background=new je("#000"),this.blocks=[],this.loose=[],this.skin="plain",this.shake=0,this.camY=3,this.camX=0,this.zoom=1,this.time=0,this.bits=[],this.geo(),this.backdrop(),this.lights(),this.ground(),this.crane(),this.confettiPool(),this.flagMesh(),this.resize()}geo(){this.g={body:new Ks(3,1.15,mf,4,.17),trim:new Ks(3.12,.16,mf+.12,2,.07)},this.mats=hn.map(e=>({body:new ci({color:e,roughness:.5}),trim:new ci({color:new je(e).lerp(new je("#fff"),.5),roughness:.5})})),this.wrapMats={},this.moving=[]}look(e){let n=e%hn.length;if(this.skin==="plain")return this.mats[n];let i=Vm[this.skin],s=this.skin+(i?"":n);if(this.wrapMats[s])return this.wrapMats[s];let r=new hs(Ri(this.skin,hn[n]));return r.colorSpace=mn,r.anisotropy=4,r.wrapS=Gs,Gm.has(this.skin)&&this.moving.push(r),this.wrapMats[s]={body:new ci({map:r,roughness:.45}),trim:i?new ci({color:i,roughness:.5}):this.mats[n].trim}}backdrop(){this.bgU={map:{value:null},off:{value:0},wide:{value:1}},this.bgT={};let e=new Zn({depthTest:!1,depthWrite:!1,uniforms:this.bgU,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform sampler2D map;uniform float off,wide;varying vec2 v;void main(){gl_FragColor=texture2D(map,vec2((v.x-.5)*wide+.5,v.y+off));
#include <colorspace_fragment>
}`});this.bgMesh=new Jt(new Ki(2,2),e),this.bgMesh.frustumCulled=!1,this.bgMesh.renderOrder=-10,this.bgMesh.visible=!1,this.scene.add(this.bgMesh)}setBg(e){if(this.bg=e,this.bgMesh.visible=e!=="bg-black",!!this.bgMesh.visible){if(!this.bgT[e]){let n=new hs(bo(e));n.colorSpace=mn,n.wrapS=Wr,n.wrapT=Gs,this.bgT[e]=n}this.bgU.map.value=this.bgT[e]}}setFx(e){let n=this.fx=ra[e];this.bitGeo||={};let i=n.shape;this.bitMesh.geometry=this.bitGeo[i]||=i==="box"?new Yn(1,1,.3):i==="ball"?new Qa(.5,1):new ja(new Yr(aa[i].map(([s,r])=>new ue(s,r))),{depth:.12,bevelEnabled:!1})}cheer(e,n,i,s={}){let{shape:r,more:a=1,...o}=this.fx;this.burst(e,n,Math.round(i*a),{...s,...o})}lights(){this.hemi=new no("#ffffff","#b9a6d8",1.9),this.scene.add(this.hemi);let e=this.sun=new ro("#fff3dc",2.8);e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.bias=-8e-4,e.shadow.normalBias=.03,Object.assign(e.shadow.camera,{left:-11,right:11,top:13,bottom:-13,near:1,far:50}),this.scene.add(e,e.target)}ground(){let e=new Jt(new Ks(6,.45,4.4,3,.12),new ci({color:"#4a4a58",roughness:.8}));e.position.y=-.225,e.receiveShadow=!0,this.slab=e,this.scene.add(e);let n=document.createElement("canvas"),i=n.getContext("2d"),s=(n.width=n.height=128,i.createRadialGradient(64,64,0,64,64,64));s.addColorStop(0,"rgba(255,255,255,.9)"),s.addColorStop(.35,"rgba(255,255,255,.32)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,128,128);let r=new hs(n),a=(o,l,h,u)=>{let c=new Jt(new Ki(o,l),new Zi({map:r,transparent:!0,depthWrite:!1,blending:ao}));return c.position.set(0,h,u),c.visible=!1,this.scene.add(c),c};this.halo=a(17,17,4.4,-5),this.pool=a(13,9,-.02,0),this.pool.rotation.x=-Math.PI/2}crane(){this.rope=new Jt(new Ga(.05,.05,1,8),new ci({color:"#a9a9b8"})),this.hook=new Jt(new Ks(.75,.32,.75,2,.1),new ci({color:"#ffc02e",roughness:.4})),this.hook.castShadow=!0,this.scene.add(this.rope,this.hook)}confettiPool(){this.bitMesh=new qr(new Yn(1,1,.3),new Zi({color:"#fff"}),260),this.bitMesh.frustumCulled=!1,this.bitMesh.count=0;for(let e=0;e<260;e++)this.bitMesh.setColorAt(e,new je("#fff"));this.scene.add(this.bitMesh),this.tmp=new gn,this.setFx("fx-confetti")}burst(e,n,i,{colors:s=hn,speed:r=6,size:a=.17,up:o=3,life:l=1.1,grav:h=12,wide:u=1.4}={}){for(let c=0;c<i&&this.bits.length<260;c++){let f=Math.random()*6.28,d=r*(.35+Math.random()*.65);this.bits.push({x:e+(Math.random()-.5)*u*2,y:n,z:1.2*Math.random()+.4,vx:Math.cos(f)*d,vy:Math.abs(Math.sin(f))*d*.7+o,vz:Math.random()*3,r:f,vr:(Math.random()-.5)*14,life:l,max:l,s:a*(.6+Math.random()*.8),g:h,c:new je(s[Math.floor(Math.random()*s.length)])})}}dust(e,n,i=10){this.burst(e,n,i,{colors:["#ffffff","#f5e8d2","#e8ddf2"],speed:4.5,size:.24,up:.3,life:.55,grav:2})}flagMesh(){this.flagC=document.createElement("canvas"),this.flagC.width=512,this.flagC.height=96,this.flagT=new hs(this.flagC),this.flagT.colorSpace=mn,this.flag=new $n;let e=new Jt(new Ki(4.6,.86),new Zi({map:this.flagT,transparent:!0,fog:!1}));e.position.set(-3.6,.5,-1.6),this.flag.add(e);let n=new qr(new Yn(.5,.08,.05),new Zi({color:"#fff",fog:!1}),22),i=new gn;for(let s=0;s<22;s++)i.position.set(-9.5+s*.9,0,-1.6),i.updateMatrix(),n.setMatrixAt(s,i.matrix);this.flag.add(n),this.scene.add(this.flag),this.flag.visible=!1}setFlag(e){if(this.flag.visible=e>=3,!this.flag.visible)return;this.flag.position.y=e*1.15;let n=this.flagC.getContext("2d");n.clearRect(0,0,512,96),n.fillStyle="#ffd34d",n.beginPath(),n.roundRect(4,8,504,80,24),n.fill(),n.fillStyle="#1d1636",n.font='46px "Lilita One", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(`Your record: ${e}`,256,50),this.flagT.needsUpdate=!0}makeBlock(e,n){let i=new $n,s=new $n,r=this.look(e),a=n/3,o=n/3.1,l=new Jt(this.g.body,r.body),h=new Jt(this.g.trim,r.trim);return l.scale.set(a,1,o),h.scale.set(a,1,o),h.position.y=1.15/2-.06,l.castShadow=l.receiveShadow=h.receiveShadow=!0,s.add(l,h),s.position.y=1.15/2,i.add(s),this.scene.add(i),{g:i,inner:s,w:n,id:e,sq:0,sqV:0}}homeTower(e){this.blocks=e.map((n,i)=>Object.assign(this.makeBlock(i,n),{wait:.25+i*.2,fall:13,fv:0})),this.mirror=this.blocks.map((n,i)=>{let s=n.inner.clone();s.traverse(a=>{a.isMesh&&(a.material=a.material.clone(),a.material.transparent=!0,a.material.opacity=.34*Math.max(0,1-i/3.2),a.castShadow=a.receiveShadow=!1)});let r=new $n;return r.scale.y=-1,r.add(s),this.scene.add(r),r})}homeStep(e){let n=this.time*.05%1;this.halo.material.color.setHSL(n,.85,.42),this.pool.material.color.setHSL(n,.85,.3);let i=this.cam.position;if(this.halo.position.set(-i.x*.16,4.2,-i.z*.16),this.halo.lookAt(i),this.halo.scale.setScalar(1+Math.sin(this.time*1.3)*.05),this.mote=(this.mote||0)-e,this.mote<0&&!this.calm){this.mote=.13;let r=Math.random()*6.28,a=2.4+Math.random()*3.6;this.bits.push({x:Math.cos(r)*a,y:-.4+Math.random()*4,z:Math.sin(r)*a,vx:0,vy:1+Math.random(),vz:0,r,vr:1.5,life:3.4,max:3.4,s:.07+Math.random()*.1,g:-.15,c:new je(hn[Math.floor(Math.random()*hn.length)])})}let s=Math.floor(this.time%3.6/.07);this.blocks.forEach((r,a)=>{if(r.fall>0){if((r.wait-=e)<=0&&(r.fv+=62*e,r.fall-=r.fv*e,r.fall<=0||this.calm)){r.fall=0;for(let o=0;o<=a;o++)this.blocks[o].sqV-=6/(1+(a-o));this.dust(r.shift||0,a*1.15,7)}}else s!==this.beat&&s===a&&this.blocks.every(o=>!o.fall)&&(r.sqV+=3.4)}),this.beat=s}setSkin(e){this.skin=e}reset(){for(let e of[...this.blocks,...this.loose])this.scene.remove(e.g);this.held&&this.scene.remove(this.held.g);for(let e of this.mirror||[])this.scene.remove(e);this.mirror=null,this.bits=[],this.blocks=[],this.loose=[],this.held=null,this.heldRef=null,this.world=null,this.fallen=null,this.zoom=1}rebuild(e){this.reset(),this.blocks=e.floors.map(n=>this.makeBlock(n.id,n.w))}placed(e,n){let i=this.held;if(this.held=null,this.heldRef=null,!i)return;this.blocks.push(i);let s=n.perfect?.5:.8;for(let r=0;r<5;r++){let a=this.blocks[this.blocks.length-1-r];a&&(a.sqV-=s*7/(1+r*.9))}this.dust(e.topX(),(e.n-1)*1.15+.05,n.perfect?6:12),this.shake=Math.max(this.shake,n.perfect?.05:.12)}physics(){let e=Kn.default.Engine.create();e.gravity.y=1.5,e.positionIterations=8,this.world=e;let n=Kn.default.Bodies.rectangle(0,.5*40*10,9e3,400,{isStatic:!0,friction:.9});Kn.default.Composite.add(e.world,n),this.statics=[]}body(e,n,i,s,r){let a=Kn.default.Bodies.rectangle(n*ys,-(i+1.15/2)*ys,e.w*ys,1.15*ys*.98,{isStatic:r,chamfer:{radius:5},friction:.45,restitution:.22,density:.001});return Kn.default.Body.setAngle(a,-s),Kn.default.Composite.add(this.world.world,a),a}setStatics(e,n){this.statics.length&&Kn.default.Composite.remove(this.world.world,this.statics),this.statics=[];for(let i=Math.max(0,n-24);i<n;i++)this.statics.push(this.body(this.blocks[i],e.floorX(i),i*1.15,-e.slope(i),!0))}loosen(e,n,i,s,r){e.body=n,e.z=0,e.vz=(Math.random()-.35)*2.2,e.ry=0,e.vry=(Math.random()-.5)*2,this.loose.push(e),Kn.default.Body.setVelocity(n,{x:i*ys/60,y:-s*ys/60}),Kn.default.Body.setAngularVelocity(n,r/60)}missed(e,n){let i=this.held;this.held=null,this.heldRef=null,i&&(this.world||this.physics(),this.setStatics(e,e.n),this.loosen(i,this.body(i,n.x,n.y+.08,0,!1),n.dir*2.2,.5,n.dir*2.6),this.shake=.18,this.dust(n.x-n.dir,n.y,8))}collapse(e,n){this.world||this.physics(),this.held&&(this.scene.remove(this.held.g),this.held=null);let i=n.joint;this.setStatics(e,i),this.blocks.splice(i).forEach((r,a)=>{let o=a*1.15;this.loosen(r,this.body(r,e.floorX(i+a),(i+a)*1.15,-e.slope(i+a),!1),n.dir*Math.min(7,.9+o*.3),-o*.02,n.dir*.35)}),this.fallen={t:0,top:e.n*1.15,base:i*1.15},this.shake=.35}resize(){let e=innerWidth,n=innerHeight;this.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),this.r.setSize(e,n,!1),this.cam.aspect=e/n,this.cam.updateProjectionMatrix();let i=Math.tan(this.cam.fov*Math.PI/360);this.dist=Math.max(5.1/(i*this.cam.aspect),7.6/i)}update(e,n,{slow:i=1,home:s=!1,end:r=!1}={}){if(this.time+=n,!this.calm)for(let m of this.moving)m.offset.x=this.time*.12%1;let a=this.blocks.length;if(this.slab.visible=!s,this.halo.visible=this.pool.visible=s,s&&this.homeStep(n),!e.over&&e.block.state!=="gone"&&e.block.state!=="wait"){this.heldRef!==e.block&&(this.held&&this.scene.remove(this.held.g),this.held=this.makeBlock(e.block.id,e.block.w),this.heldRef=e.block,this.held.pop=0);let m=this.held,b=e.block.state==="swing";m.pop=Math.min(1,m.pop+n*7),m.g.scale.setScalar(.4+.6*m.pop*(2-m.pop)),m.g.position.set(e.block.x,e.block.y,0),m.g.rotation.z=b?-Math.cos(e.phase)*.07:m.g.rotation.z*.85,b&&(this.hookX=e.block.x,this.hookY=e.block.y+1.15+.2)}this.hookY2=So(this.hookY2??this.hookY,this.hookY+(this.held&&this.heldRef.state==="swing"?0:1.2),wo(12,n)),this.heldRef?.state==="swing"&&(this.hookY2=this.hookY),this.hook.position.set(this.hookX||0,this.hookY2||0,0),this.rope.position.set((this.hookX||0)*.86,(this.hookY2||0)+10,0),this.rope.scale.y=20,this.rope.rotation.z=Math.atan2((this.hookX||0)*.28,20),this.hook.visible=this.rope.visible=!e.over&&!s;for(let m=0;m<a;m++){let b=this.blocks[m],v=m*1.15;if(b.sqV+=(-260*b.sq-15*b.sqV)*n,b.sq=Math.max(-.3,Math.min(.3,b.sq+b.sqV*n)),b.g.visible=Math.abs(v-this.camY)<26*this.zoom,!b.g.visible)continue;b.shift=So(b.shift??e.floorX(m),e.floorX(m),wo(30,n)),b.g.position.set(b.shift,v+(b.fall||0),0),b.g.rotation.z=-e.slope(m),b.inner.scale.set(1-b.sq*.35,1+b.sq,1-b.sq*.35),b.fall&&b.wait>0&&(b.g.visible=!1);let _=this.mirror?.[m];_&&(_.visible=b.g.visible,_.position.set(b.shift,-v-(b.fall||0),0))}if(this.world&&this.loose.length){for(this.acc=Math.min(.05,(this.acc||0)+n*i);this.acc>=1/60;){Kn.default.Engine.update(this.world,1e3/60),this.acc-=1/60;for(let m of this.loose){let b=m.body.speed;m.last-b>5&&this.onBump&&(this.onBump(Math.min(1,(m.last-b)/18)),m.last-b>9&&this.dust(m.g.position.x,m.g.position.y,4)),m.last=b}}for(let m of this.loose){let b=m.body.position,v=Math.min(1,m.body.speed/3)*n*i;m.z=Math.max(-3,Math.min(3.2,m.z+m.vz*v)),m.ry+=m.vry*v,m.inner.position.y=0,m.g.position.set(b.x/ys,-b.y/ys,m.z),m.g.rotation.set(0,m.ry,-m.body.angle),m.g.scale.setScalar(1)}this.fallen||(this.loose=this.loose.filter(m=>m.g.position.y>this.camY-24?!0:(this.scene.remove(m.g),Kn.default.Composite.remove(this.world.world,m.body),!1)))}this.bgU.off.value=(this.camY*.012+(this.calm?0:this.time*(ah[this.bg]||0)))%1,this.bgU.wide.value=this.cam.aspect*1024/512,this.bits=this.bits.filter(m=>(m.life-=n)>0),this.bits.forEach((m,b)=>{m.vy-=m.g*n,m.x+=m.vx*n,m.y+=m.vy*n,m.z+=m.vz*n,m.vx*=1-1.6*n,m.r+=m.vr*n;let v=Math.min(1,m.life/m.max*2)*m.s;this.tmp.position.set(m.x,m.y,m.z),this.fx.shape==="flame"?this.tmp.rotation.set(0,m.r,0):this.fx.shape==="heart"?this.tmp.rotation.set(0,m.r*.5,Math.sin(m.r)*.4):this.tmp.rotation.set(m.r,m.r*.7,m.r),this.tmp.scale.setScalar(v),this.tmp.updateMatrix(),this.bitMesh.setMatrixAt(b,this.tmp.matrix),this.bitMesh.setColorAt(b,m.c)}),this.bitMesh.count=this.bits.length,this.bitMesh.instanceMatrix.needsUpdate=!0,this.bitMesh.instanceColor&&(this.bitMesh.instanceColor.needsUpdate=!0);let o=Math.max(3.4,e.n*1.15+.3),l=e.n?e.topX()*.35:0,h=1,u=5;if(s){let m=this.cam.aspect>.5;o=m?1.2:3,h=m?1.3:1.12,l=0}if(this.fallen){this.fallen.t+=n;let m=this.loose.map(b=>b.g.position.y).sort((b,v)=>b-v);o=Math.max(4.5,m[Math.floor(m.length*.6)]??4.5),r&&(o=Math.max(o-5.5,-2.6)),l=0,h=1.3,u=this.fallen.t<.5?1.5:4}this.camY=So(this.camY,o,wo(u,n)),this.camX=So(this.camX,l,wo(3,n)),this.zoom=So(this.zoom,h,wo(3,n)),this.shake=Math.max(0,this.shake-n*.9*(.3+this.shake));let c=this.dist*this.zoom,f=s?.3+Math.sin(this.time*.4)*.5:.3+Math.sin(this.time*.25)*.03,d=.13,p=this.calm?0:this.shake,y=(Math.random()-.5)*p*2,g=(Math.random()-.5)*p*2;this.cam.position.set(this.camX+Math.sin(f)*c+y,this.camY+Math.sin(d)*c+g,Math.cos(f)*c),this.cam.lookAt(this.camX+y,this.camY+g,0),this.sun.position.set(this.camX-7,this.camY+17,13),this.sun.target.position.set(this.camX,this.camY-1,0),this.r.render(this.scene,this.cam)}screen(e,n){let i=new z(e,n,mf/2).project(this.cam);return[(i.x+1)/2*innerWidth,(1-i.y)/2*innerHeight]}}});function LM(t,e){let n=e*yf(t);for(let i of t){if(n<gf[i.kind])return i;n-=gf[i.kind]}return t.at(-1)}function DM(t){let e=t*100;for(let[n,i]of Object.entries(Nn)){if(e<i.pct)return n;e-=i.pct}return"common"}function Ym(t,e,n=Math.random){let i=tr.find(l=>l.id===e);if(!i||!vs(t))return null;t.bucks-=To;let s=DM(n());if(s==="bonus")return t.bucks+=Hm,{pack:i,rarity:s,item:null,dupe:!1,back:Hm};let r=LM(qm(i,s),n()),a=t.owned.includes(r.id),o=a?Nn[s].back:0;return a?t.bucks+=o:t.owned.push(r.id),{pack:i,rarity:s,item:r,dupe:a,back:o}}var Nn,To,Hm,Xm,vs,Oe,Wt,Tn,gf,oa,tr,_s,qm,yf,hh,xs,NM,$m,Zm,xf,Pi,Jm,Ao=kt(()=>{Nn={common:{name:"Common",pct:50,color:"#b7b5c8",back:10},uncommon:{name:"Uncommon",pct:25,color:"#58c948",back:20},rare:{name:"Rare",pct:15,color:"#2b9ff2",back:30},legendary:{name:"Legendary",pct:5,color:"#ffd34d",back:50},bonus:{name:"Bonus",pct:5,color:"#ff5a9b"}},To=100,Hm=200,Xm=100,vs=t=>t.bucks>=To,Oe=(t,e,n)=>({kind:"wrap",id:t,name:e,rarity:n}),Wt=(t,e,n)=>({kind:"bg",id:"bg-"+t,name:e,rarity:n}),Tn=(t,e,n)=>({kind:"fx",id:"fx-"+t,name:e,rarity:n}),gf={wrap:1,bg:.5,fx:.5},oa={wrap:{name:"Wraps",one:"wrap",slot:"skin",first:{kind:"wrap",id:"plain",name:"Plain"}},bg:{name:"Backgrounds",one:"background",slot:"bg",first:{kind:"bg",id:"bg-black",name:"Black"}},fx:{name:"Effects",one:"effect",slot:"fx",first:{kind:"fx",id:"fx-confetti",name:"Confetti"}}},tr=[{id:"party",name:"Party pack",a:"#ff5a9b",b:"#ff8a3d",items:[Oe("stripes","Stripes","common"),Oe("dots","Dots","common"),Oe("checks","Checks","common"),Oe("zigzag","Zigzag","uncommon"),Oe("confetti","Confetti","uncommon"),Oe("disco","Disco","rare"),Oe("rainbow","Rainbow","legendary"),Wt("sunset","Sunset","uncommon"),Wt("lights","Party lights","rare"),Wt("fireworks","Firework night","legendary"),Tn("hearts","Hearts","common"),Tn("rockets","Star pop","rare")]},{id:"wild",name:"Wild pack",a:"#58c948",b:"#1c9c7c",items:[Oe("bricks","Bricks","common"),Oe("leaves","Leaves","common"),Oe("waves","Waves","common"),Oe("tiger","Tiger","uncommon"),Oe("melon","Watermelon","uncommon"),Oe("lava","Lava","rare"),Oe("dragon","Gold dragon","legendary"),Wt("forest","Firefly forest","uncommon"),Wt("ocean","Deep ocean","rare"),Wt("aurora","Northern lights","legendary"),Tn("petals","Petals","common"),Tn("flames","Flames","rare")]},{id:"cosmic",name:"Cosmic pack",a:"#4a78f5",b:"#ab5bf0",items:[Oe("stars","Stars","common"),Oe("grid","Grid","common"),Oe("bubbles","Bubbles","common"),Oe("circuit","Circuit","uncommon"),Oe("moon","Moon","uncommon"),Oe("comet","Comet","rare"),Oe("galaxy","Galaxy","legendary"),Wt("night","Starry night","uncommon"),Wt("nebula","Nebula","rare"),Wt("warp","Warp speed","legendary"),Tn("snow","Snow","common"),Tn("stardust","Stardust","rare")]},{id:"snack",name:"Snack pack",a:"#ffb02e",b:"#e8542e",items:[Oe("cookie","Cookie","common"),Oe("sprinkles","Sprinkles","common"),Oe("picnic","Picnic","common"),Oe("pizza","Pizza","uncommon"),Oe("donut","Donut","uncommon"),Oe("sushi","Sushi","rare"),Oe("swirl","Candy swirl","legendary"),Wt("candyland","Candy land","uncommon"),Wt("soda","Soda fizz","rare"),Wt("chocolate","Chocolate falls","legendary"),Tn("gumballs","Gumballs","common"),Tn("popcorn","Popcorn","rare")]},{id:"spooky",name:"Spooky pack",a:"#8a3fe0",b:"#2f1b4f",items:[Oe("cobweb","Cobwebs","common"),Oe("bones","Bones","common"),Oe("bats","Bats","common"),Oe("pumpkin","Pumpkin","uncommon"),Oe("mummy","Mummy","uncommon"),Oe("slime","Slime","rare"),Oe("ghostfire","Ghost fire","legendary"),Wt("haunted","Haunted woods","uncommon"),Wt("batcave","Bat cave","rare"),Wt("storm","Lightning storm","legendary"),Tn("bats","Bats","common"),Tn("ghostfire","Ghost fire","rare")]},{id:"gamer",name:"Gamer pack",a:"#16c47f",b:"#1b2a6b",items:[Oe("pixels","Pixels","common"),Oe("arrows","Arrows","common"),Oe("puzzle","Puzzle blocks","common"),Oe("buttons","Buttons","uncommon"),Oe("pixelhearts","Pixel hearts","uncommon"),Oe("glitch","Glitch","rare"),Oe("holo","Hologram","legendary"),Wt("pixelsky","Pixel sky","uncommon"),Wt("circuitcity","Circuit city","rare"),Wt("cyber","Cyber rain","legendary"),Tn("pixels","Pixels","common"),Tn("bolts","Bolts","rare")]},{id:"sports",name:"Sports pack",a:"#ff5a5f",b:"#a3222f",items:[Oe("basketball","Basketball","common"),Oe("soccer","Soccer","common"),Oe("racing","Racing stripes","common"),Oe("baseball","Baseball","uncommon"),Oe("football","Football","uncommon"),Oe("lacrosse","Lacrosse","rare"),Oe("champion","Champion","legendary"),Wt("stadium","Stadium","uncommon"),Wt("court","Home court","rare"),Wt("champions","Champions","legendary"),Tn("streamers","Streamers","common"),Tn("crowns","Crowns","rare")]},{id:"frozen",name:"Frozen pack",a:"#5cc9f5",b:"#2b6fd0",items:[Oe("flakes","Snowflakes","common"),Oe("candycane","Candy cane","common"),Oe("sweater","Sweater","common"),Oe("icicles","Icicles","uncommon"),Oe("plaid","Winter plaid","uncommon"),Oe("ice","Cracked ice","rare"),Oe("diamond","Diamond","legendary"),Wt("snowfall","Snowfall","uncommon"),Wt("icecave","Ice cave","rare"),Wt("crystal","Crystal storm","legendary"),Tn("icechips","Ice chips","common"),Tn("snowflakes","Snowflakes","rare")]}],_s=tr.flatMap(t=>t.items),qm=(t,e)=>t.items.filter(n=>n.rarity===e),yf=t=>t.reduce((e,n)=>e+gf[n.kind],0);hh=(t,e)=>["common","uncommon","rare","legendary"].reduce((n,i)=>{let s=qm(t,i);return n+Nn[i].pct*yf(s.filter(r=>r.kind===e))/yf(s)},0);xs=5,NM=2,$m=(t,e,n=0)=>Math.floor((n+t.floors)/xs)-Math.floor(n/xs)+t.glues+(t.floors>=xs?NM:0)+(e?5:0);Zm=5,xf=t=>[Math.ceil(t/2),t,t*2],Pi=(t,e)=>xf(e).filter(n=>t>=n).length,Jm=(t,e,n)=>Math.min(4,Math.floor(t/e*2))+(n?2:0)});async function fh(){let t=4*Ms,e=Math.round(kM*bs),n=new OfflineAudioContext(2,e+Math.round(t*bs),bs),i=mi(42),s=n.createBiquadFilter(),r=n.createGain();s.type="lowpass",s.frequency.value=5200,s.Q.value=.3;let a=n.createDynamicsCompressor();a.threshold.value=-24,a.ratio.value=3,a.attack.value=.01,a.release.value=.25,s.connect(a),a.connect(r),r.connect(n.destination);let o=n.createConvolver(),l=n.createGain(),h=n.createBuffer(2,bs*1.8,bs);for(let T=0;T<2;T++){let E=h.getChannelData(T),I=0;for(let P=0;P<E.length;P++)I+=(i()*2-1-I)*.35,E[P]=I*(1-P/E.length)**3.2}o.buffer=h,l.gain.value=.3,o.connect(l),l.connect(s);let u=n.createBuffer(1,bs*2,bs),c=u.getChannelData(0);for(let T=0;T<c.length;T++)c[T]=i()*2-1;let f=(T,E=0)=>{let I=n.createGain(),P=n.createStereoPanner(),D=n.createGain();return P.pan.value=E,D.gain.value=T,I.connect(P),P.connect(s),P.connect(D),D.connect(o),I},d=f(.55,-.12),p=f(.9,.22),y=f(.05),g=f(.25,.05),m=(T,E,I,P,D)=>{T.gain.setValueAtTime(1e-4,E),T.gain.exponentialRampToValueAtTime(I,E+P),T.gain.exponentialRampToValueAtTime(1e-4,E+D)},b=(T,E,I,P)=>{let D=vf(T),N=n.createOscillator(),U=n.createOscillator(),F=n.createGain(),$=n.createGain();N.frequency.value=D,U.frequency.value=D,N.detune.value=(i()-.5)*7,F.gain.setValueAtTime(D*1.3,E),F.gain.exponentialRampToValueAtTime(D*.12,E+.5),U.connect(F),F.connect(N.frequency),$.gain.setValueAtTime(1e-4,E),$.gain.exponentialRampToValueAtTime(I,E+.012),$.gain.exponentialRampToValueAtTime(I*.16,E+P),$.gain.exponentialRampToValueAtTime(1e-4,E+P+.5),N.connect($),$.connect(d);for(let H of[N,U])H.start(E),H.stop(E+P+.55)},v=(T,E,I)=>{for(let[P,D,N]of[[1,I,1.7],[2,I*.28,.9],[4,I*.09,.35]]){let U=n.createOscillator(),F=n.createGain();U.frequency.value=vf(T)*P,m(F,E,D,.008,N),U.connect(F),F.connect(p),U.start(E),U.stop(E+N+.05)}},_=(T,E,I,P)=>{let D=n.createOscillator(),N=n.createBiquadFilter(),U=n.createGain();D.type="triangle",D.frequency.value=vf(T),N.type="lowpass",N.frequency.value=420,m(U,E,I,.02,P),D.connect(N),N.connect(U),U.connect(y),D.start(E),D.stop(E+P+.05)},w=(T,E,I,P,D)=>{let N=n.createBufferSource(),U=n.createBiquadFilter(),F=n.createGain();N.buffer=u,U.type=P,U.frequency.value=D,m(F,T,E,.006,I),N.connect(U),U.connect(F),F.connect(g),N.start(T,i()),N.stop(T+I+.02)},M=(T,E)=>{let I=n.createOscillator(),P=n.createGain();I.frequency.setValueAtTime(105,T),I.frequency.exponentialRampToValueAtTime(44,T+.13),m(P,T,E,.006,.26),I.connect(P),P.connect(g),I.start(T),I.stop(T+.3)};for(let T=0;T<Km;T++){let E=T*4*Ms+.01,I=U=>E+BM(U)*Ms+i()*.012,P=UM[T%8],D=T>=8,N=(U,F,$,H)=>uh[U][1].forEach((Z,se)=>b(Z,I(F)+se*.017,$*(.9+i()*.2),H*Ms));P.length===1?(N(P[0],0,.15,3.4),N(P[0],2.5,.1,2.2),_(uh[P[0]][0],I(0),.13,1.9*Ms),_(uh[P[0]][0]+(P[0]==="C"?12:7),I(2.5),.09,1.3*Ms)):P.forEach((U,F)=>{N(U,F*2,.14,2.6),_(uh[U][0],I(F*2),.12,1.7*Ms)});for(let[U,F]of(D?OM:FM)[T%8])v(F,I(U),D?.12:.15);M(I(0),.13),M(I(2.5),.07),w(I(1),.05,.2,"bandpass",1900),w(I(3),.055,.22,"bandpass",1900);for(let U=0;U<4;U+=.5)w(I(U),U%1?.011:.018,.06,"highpass",4200)}let x=await n.startRendering(),S=new AudioBuffer({length:e,numberOfChannels:2,sampleRate:bs}),A=0;for(let T=0;T<2;T++){let E=x.getChannelData(T),I=S.getChannelData(T);for(let P=0;P<e;P++)I[P]=E[P]+(e+P<E.length?E[e+P]:0),A=Math.max(A,Math.abs(I[P]))}for(let T=0;T<2;T++){let E=S.getChannelData(T);for(let I=0;I<e;I++)E[I]*=.7/A}return S}var Ms,Km,bs,vf,kM,uh,UM,FM,OM,BM,_f=kt(()=>{Us();Ms=60/76,Km=16,bs=32e3,vf=t=>440*2**((t-69)/12),kM=Km*4*Ms,uh={F:[41,[57,60,64,67]],Em:[40,[55,59,62,64]],Dm:[38,[53,57,60,64]],C:[36,[52,55,59,62]],A:[45,[55,59,61,64]],G:[43,[53,57,60,62]]},UM=[["F"],["Em"],["Dm"],["C"],["F"],["Em","A"],["Dm","G"],["C"]],FM=[[[0,76],[1.5,74],[2,72],[3,67]],[[.5,71],[1.5,74],[2,71]],[[0,72],[1.5,69],[2,72],[3,76]],[[0,74],[2,67]],[[0,81],[1,79],[1.5,76],[2.5,72]],[[0,74],[1.5,76],[2.5,73]],[[0,77],[1,76],[2,74],[3,69]],[[0,71],[1,67],[2,64]]],OM=[[],[[2,79],[2.5,76]],[],[[1.5,79],[2,83],[3,79]],[[0,84],[1.5,79]],[],[[0,81],[1.5,77],[2,74]],[[0,76],[2,72]]],BM=t=>t%1===.5?Math.floor(t)+.6:t});function jm(t){t!==dh&&(dh=t,Mf())}function Mf(){ws&&ws.gain.setTargetAtTime(Eo?dh*.62:0,Ft.currentTime,dh?.5:.22)}async function WM(){ws=Ft.createGain(),ws.gain.value=0,ws.connect(Ft.destination);try{let t=await zM;if(!t)return;ca=Ft.createBufferSource(),ca.buffer=t,ca.loop=!0,ca.connect(ws),ca.start(),Mf()}catch{}}function e0(t){Ft&&(t?Ft.suspend():Ft.resume())}function Sf(t){Eo=t,nr&&(nr.gain.value=t?.55:0),Mf()}function Vn(){try{if(!Ft){Ft=new(window.AudioContext||window.webkitAudioContext);let t=Ft.createDynamicsCompressor();nr=Ft.createGain(),nr.gain.value=Eo?.55:0,nr.connect(t),t.connect(Ft.destination),bf=Ft.createBuffer(1,Ft.sampleRate,Ft.sampleRate);let e=bf.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;WM()}Ft.state==="suspended"&&Ft.resume()}catch{}}function en(t,e,{type:n="sine",vol:i=.3,to:s=t,at:r=0}={}){if(!Ft||!Eo)return;let a=Ft.currentTime+r,o=Ft.createOscillator(),l=Ft.createGain();o.type=n,o.frequency.setValueAtTime(t,a),o.frequency.exponentialRampToValueAtTime(Math.max(20,s),a+e),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(i,a+.008),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l),l.connect(nr),o.start(a),o.stop(a+e+.02)}function la(t,{f:e=800,to:n=e,q:i=.8,vol:s=.3,type:r="lowpass",at:a=0}={}){if(!Ft||!Eo)return;let o=Ft.currentTime+a,l=Ft.createBufferSource(),h=Ft.createBiquadFilter(),u=Ft.createGain();l.buffer=bf,l.loop=!0,h.type=r,h.Q.value=i,h.frequency.setValueAtTime(e,o),h.frequency.exponentialRampToValueAtTime(n,o+t),u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(s,o+Math.min(.02,t/4)),u.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(h),h.connect(u),u.connect(nr),l.start(o,Math.random()*.5),l.stop(o+t+.02)}function tn(t){try{window.ReactNativeWebView?window.ReactNativeWebView.postMessage(JSON.stringify({type:"haptic",kind:t})):navigator.vibrate?.({light:10,medium:22,heavy:[40,30,90]}[t])}catch{}}var zM,ca,ws,dh,Qm,Ft,nr,Eo,bf,VM,Ss,We,Co=kt(()=>{_f();zM=fh().catch(()=>null),ca=null,ws=null,dh=0;Qm=()=>ca&&ws?ws.gain.value:0;Ft=null,nr=null,Eo=!0,bf=null;VM=[0,2,4,7,9],Ss=t=>392*2**((VM[t%5]+12*Math.floor(t/5))/12),We={drop:()=>en(520,.12,{type:"triangle",vol:.1,to:260}),land:(t=.5)=>{en(150,.16,{vol:.5,to:58}),la(.09,{f:900,to:200,vol:.2+.2*t})},perfect:t=>{let e=Math.min(t-1,14);en(Ss(e),.5,{type:"triangle",vol:.26}),en(Ss(e)*2,.35,{vol:.1,at:.03}),en(Ss(e+2),.5,{type:"triangle",vol:.14,at:.07})},glue:()=>[0,2,4,5,7].forEach((t,e)=>en(Ss(t+3),.4,{type:"triangle",vol:.2,at:e*.06})),miss:()=>{en(300,.4,{type:"sawtooth",vol:.12,to:90}),en(150,.12,{vol:.3,to:70})},creak:t=>{let e=90+Math.random()*50;en(e,.22,{type:"sawtooth",vol:.05+.05*t,to:e*1.35})},wind:()=>la(1.6,{f:300,to:900,q:3,vol:.22,type:"bandpass"}),crash:()=>{la(1.5,{f:1200,to:90,vol:.55}),en(85,.9,{vol:.5,to:28}),["0","1","2","3"].forEach((t,e)=>en(500+Math.random()*400,.5,{type:"triangle",vol:.07,to:160,at:e*.09}))},bump:t=>{en(110+Math.random()*60,.12,{vol:Math.min(.4,t),to:50}),la(.07,{f:700,to:200,vol:Math.min(.25,t)})},record:()=>[0,2,4,5,7,9,10].forEach((t,e)=>en(Ss(t+2),.55,{type:"triangle",vol:.2,at:e*.075})),slice:t=>{la(t+.05,{f:1500,to:8500,q:2.2,vol:.5,type:"bandpass"}),en(1400,t,{vol:.05,to:3800})},pop:()=>{en(170,.28,{vol:.6,to:42}),la(.4,{f:5e3,to:500,vol:.32}),[0,2,4,7,9].forEach((t,e)=>en(Ss(t+1),.7,{type:"triangle",vol:.17,at:.05+e*.055}))},tick:t=>en(900+t*500,.035,{type:"square",vol:.05+t*.05}),win:t=>[[0,2,4],[0,2,4,5],[0,2,4,5,7,9],[0,2,4,5,7,9,10,12,14]][t].forEach((e,n)=>{en(Ss(e+1),.6,{type:"triangle",vol:.22,at:n*.08}),t>2&&en(Ss(e+1)*2,.5,{vol:.09,at:n*.08+.04})}),tap:()=>en(620,.06,{type:"triangle",vol:.12})}});function Af(t){return`<span class="pack" style="--a:${t.a};--b:${t.b}"><span class="top"></span><span class="bod"><b class="big">${t.name.replace(" ","<br>")}</b><i></i></span></span>`}function HM(){let t=Vt("wheel"),e=t.getContext("2d"),n=300;t.width=t.height=n*2,e.translate(n,n);for(let i of n0){let s=i.at*sr-Math.PI/2,r=s+i.size*sr,a=Nn[i.k];e.fillStyle=a.color,e.beginPath(),e.moveTo(0,0),e.arc(0,0,n-14,s,r),e.fill(),e.strokeStyle="#fff",e.lineWidth=5,e.stroke(),e.save(),e.rotate((s+r)/2),e.fillStyle="#1d1636",e.textAlign="right",e.textBaseline="middle";let o=i.size<.1;e.font=`${o?27:31}px "Lilita One",sans-serif`,e.fillText(`${a.name} ${a.pct}%`,n-34,0),e.restore()}e.strokeStyle="#fff",e.lineWidth=14,e.beginPath(),e.arc(0,0,n-10,0,sr),e.stroke(),e.fillStyle="#1d1636";for(let i=0;i<20;i++)e.beginPath(),e.arc(Math.cos(i/20*sr-Math.PI/2)*(n-10),Math.sin(i/20*sr-Math.PI/2)*(n-10),5,0,sr),e.fill()}function Tf(t,e,{x:n=innerWidth/2,y:i=innerHeight*.42,aim:s=null,speed:r=770,life:a=1.5,size:o=15}={}){let l=Vt("sparks"),h=l.getContext("2d");if((l.width!==innerWidth||l.height!==innerHeight)&&(l.width=innerWidth,l.height=innerHeight),Ro)return;let u=rr.length;for(let d=0;d<e;d++){let p=s===null?Math.random()*sr:s+(Math.random()-.5)*1.5,y=r*(.2+Math.random()*.8);rr.push({x:n,y:i,vx:Math.cos(p)*y,vy:Math.sin(p)*y-160,r:p,l:a*(.6+Math.random()*.4),s:o*(.4+Math.random()*.6),c:t[d%t.length]})}if(u)return;let c=performance.now(),f=d=>{let p=Math.min(.04,(d-c)/1e3);c=d,h.clearRect(0,0,l.width,l.height),rr=rr.filter(y=>(y.l-=p)>0);for(let y of rr)y.vy+=760*p,y.vx*=1-p,y.x+=y.vx*p,y.y+=y.vy*p,y.r+=8*p,h.save(),h.translate(y.x,y.y),h.rotate(y.r),h.globalAlpha=Math.min(1,y.l*2),h.fillStyle=y.c,h.fillRect(-y.s/2,-y.s/3,y.s,y.s*.66),h.restore();rr.length&&requestAnimationFrame(f)};requestAnimationFrame(f)}function Ef(t){for(let e of["rip","spin","won"])Vt(e).hidden=e!==t;Vt("open").dataset.step=t}function i0(t,e){Ts++,Ii=t,wf=!1,rr=[],Vt("open").hidden=!1,Vt("open").style.setProperty("--glow","#fff"),e(-t.back),Ef("rip"),Vt("ripPack").innerHTML=`<em id="beam"></em>${Af(t.pack)}<em id="seam"></em><em id="blade"></em>`,Vt("ripPack").className="",Vt("ripTip").textContent="Tap to cut it open!",Ii.show=e}function Cf(){if(wf)return;wf=!0;let t=Vt("ripPack"),e=Ts,n=s=>()=>{e===Ts&&s()};Vt("ripTip").textContent="";let i=t.querySelector(".bod").getBoundingClientRect();if(t.className="cut",tn("light"),Ro){We.pop(),setTimeout(n(t0),150);return}setTimeout(n(()=>{We.slice((ir.to-ir.from)/1e3);let s=performance.now(),r=a=>{if(e!==Ts)return;let o=(a-s)/(ir.to-ir.from);o>=1||(Tf(["#fff","#ffe28a",Ii.pack.a],4,{x:i.left+i.width*Math.max(0,o),y:i.top,aim:-2.5,speed:520,life:.5,size:8}),requestAnimationFrame(r))};requestAnimationFrame(r)}),ir.from),setTimeout(n(()=>{We.pop(),tn("heavy"),Tf([Ii.pack.a,Ii.pack.b,"#fff","#ffe28a"],110,{y:i.top,aim:-Math.PI/2,speed:1e3,life:1.7})}),ir.pop),setTimeout(n(t0),ir.done)}function t0(){HM(),Vt("wheel").style.transform="rotate(0)",Vt("spinGo").disabled=!1,Ef("spin")}function s0(){let t=Vt("spinGo"),e=Ts;if(t.disabled)return;t.disabled=!0;let n=n0.find(h=>h.k===Ii.rarity),i=1-(n.at+n.size*(.06+Math.random()*.88)),s=(Ro?1:6)+i,r=Ro?900:5200,a=performance.now(),o=0,l=h=>{if(e!==Ts)return;let u=Math.min(1,Math.max(0,(h-a)/r)),c=s*(1-(1-u)**3.4);Vt("wheel").style.transform=`rotate(${c*360}deg)`;let f=Math.floor(c*20);f!==o&&(o=f,We.tick(u),Vt("pin").animate?.([{transform:"rotate(-14deg)"},{transform:"none"}],90)),u<1?requestAnimationFrame(l):setTimeout(()=>e===Ts&&XM(),Ro?100:550)};requestAnimationFrame(l)}function XM(){let{rarity:t,item:e,dupe:n,back:i}=Ii,s=Nn[t];Vt("open").style.setProperty("--glow",s.color),Ef("won"),Vt("wonRar").textContent=s.name,Vt("wonName").textContent=e?e.name:`+${i} bucks`,Vt("wonArt").replaceChildren(...e&&e.kind!=="wrap"?[Object.assign(oh(e,"#000",hn),{className:"pic"})]:e?[2,1,0].map(a=>{let o=Ri(e.id,hn[[0,7,4][a]]);return o.style.width=200-a*26+"px",o}):[Object.assign(document.createElement("span"),{className:"coin huge big",textContent:"B"})]),Vt("wonSub").textContent=e?n?`You already have it, so you get ${i} bucks back.`:`New ${oa[e.kind].one} from the ${Ii.pack.name}!`:"That's enough for two more packs!",Vt("wear").hidden=!e,Vt("wear").textContent=e?.kind==="wrap"?"Put it on":"Use it",Ii.show(0);let r={common:0,uncommon:1,rare:2,bonus:2,legendary:3}[t];We.win(r),tn(r>1?"heavy":"medium"),Tf(t==="legendary"?["#ffd34d","#fff","#ffb300"]:[s.color,"#fff"],30+r*60)}function Rf(){Ts++,Vt("open").hidden=!0}var Vt,sr,GM,n0,Ro,ir,Ii,wf,rr,Ts,Po,r0=kt(()=>{Ao();sa();Mo();ch();Co();Vt=t=>document.getElementById(t),sr=Math.PI*2,GM=["common","legendary","uncommon","bonus","rare"],n0=(()=>{let t=0;return GM.map(e=>{let n={k:e,at:t,size:Nn[e].pct/100};return t+=n.size,n})})(),Ro=matchMedia("(prefers-reduced-motion:reduce)").matches,ir={from:130,to:500,pop:590,done:1350},Ii=null,wf=!1,rr=[],Ts=0;Po=()=>Ii});function a0(t){let e=If();if(!t||typeof t!="object")return e;for(let s of["best","bestStreak","mostPerfects","total","games","bucks"])Number.isFinite(t[s])&&t[s]>=0&&(e[s]=Math.floor(t[s]));Array.isArray(t.last)&&(e.last=t.last.filter(Number.isFinite).slice(-10)),t.daily&&typeof t.daily.date=="string"&&Number.isFinite(t.daily.best)&&(e.daily={date:t.daily.date,best:t.daily.best}),t.packs>0&&(e.bucks+=Math.floor(t.packs)*100);let n=Array.isArray(t.owned)?t.owned:[["stripes",8],["dots",15],["bricks",25],["stars",40]].filter(([,s])=>e.best>=s).map(([s])=>s);e.owned=[...new Set(n)].filter(s=>_s.some(r=>r.id===s));for(let s of["bg","fx"])e.owned.includes(t[s])&&t[s].startsWith(s+"-")&&(e[s]=t[s]);if(typeof t.skin=="string"&&(e.skin=e.owned.includes(t.skin)&&_s.find(s=>s.id===t.skin).kind==="wrap"?t.skin:"plain"),typeof t.sound=="boolean"&&(e.sound=t.sound),e.premium=t.premium===!0,t.arcade&&typeof t.arcade=="object")for(let[s,r]of Object.entries(t.arcade))r&&r.best>=0&&r.plays>=0&&(e.arcade[s]={best:Math.floor(r.best),plays:Math.floor(r.plays)});if(Number.isInteger(t.grade)&&t.grade>=1&&t.grade<=8&&(e.grade=t.grade),e.owe=t.owe===!0,t.learn&&typeof t.learn=="object")for(let[s,r]of Object.entries(t.learn))Array.isArray(r)&&r.length===2&&r.every(a=>Number.isInteger(a)&&a>=0)&&(e.learn[s]=r);let i=t.pending;return i&&typeof i=="object"&&(i.id?typeof i.id=="string"&&i.score>=0:i.run&&["floors","bestStreak","perfects"].every(s=>i.run[s]>=0))&&(e.pending=i),e}function l0(){return a0(o0.saved)}function nn(t){o0.save(t).then(e=>{ha=e},()=>{ha=!1})}function Io(){window.MGRounds&&MGRounds.end()}function Lf(t,e,n,i=ar()){let s={best:e.floors>t.best&&e.floors>0,streak:e.bestStreak>t.bestStreak&&e.bestStreak>1,daily:!1},r=t.best;t.best=Math.max(t.best,e.floors),t.bestStreak=Math.max(t.bestStreak,e.bestStreak),t.mostPerfects=Math.max(t.mostPerfects,e.perfects);let a=$m({glues:0,...e},s.best,t.total);return t.total+=e.floors,t.games++,t.last=[...t.last,e.floors].slice(-10),n&&(t.daily.date!==i&&(t.daily={date:i,best:0}),s.daily=e.floors>t.daily.best,t.daily.best=Math.max(t.daily.best,e.floors)),t.bucks+=a,{...s,before:r,bucks:a}}var Pf,ar,If,ha,o0,Lo=kt(()=>{Ao();Pf="one-more-floor:v2",ar=(t=new Date)=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`,If=()=>({best:0,bestStreak:0,mostPerfects:0,total:0,games:0,last:[],daily:{date:"",best:0},skin:"plain",bg:"bg-black",fx:"fx-confetti",bucks:Xm,owned:[],sound:!0,arcade:{},premium:!1,grade:0,owe:!1,learn:{},pending:null});ha=!0,o0=globalThis.OMF_SITE});function Df(t,e){let n=mi(e),i={r:n,score:0,over:!1,why:"",t:0,ev:[],pick:s=>s[Math.floor(n()*s.length)]};return t.make(i),i}function Nf(t,e,n){e.t+=or,t.step(e,or,n),n.tap=n.up=n.click=!1,n.swipe=null}function h0(t,e){e.over=!1,e.why="",e.ev.length=0,t.revive(e)}function kf(t,e,n,i=!0){let s=Df(t,e),r=Do(),a=!1,o=0;for(;!s.over&&o++<n*60;)i&&t.bot(s,r,or),r.tap=r.down&&!a,r.up=a&&!r.down,a=r.down,s.ev.length=0,Nf(t,s,r);return s}var Gn,Li,or,dt,c0,nt,Ee,Lt,Do,No=kt(()=>{Us();Gn=400,Li=700,or=1/60,dt=(t,e,n)=>Math.max(e,Math.min(n,t)),c0=(t,e)=>(t%e+e)%e,nt=(t,e)=>Array.from({length:t},(n,i)=>e(i)),Ee=(t,e,n=200,i=300,s={})=>t.ev.push({k:e,x:n,y:i,...s}),Lt=(t,e,n,i)=>{t.over||(t.over=!0,t.why=i,Ee(t,"dead",e,n))},Do=()=>({x:200,y:600,down:!1,tap:!1,up:!1,click:!1,swipe:null})});var qM,gh,u0,$M,Di,f0,Uf,ko,mh,d0,p0,As,Uo,m0=kt(()=>{No();qM=50,gh=(t,e)=>{let n=t.w/2+75,i=Math.ceil((Gn+2*n)/t.gap)*t.gap;return nt(Math.round(i/t.gap),s=>c0(t.off+t.v*e+s*t.gap,i)-n)},u0=(t,e,n,i=15)=>t.v!==0&&gh(t,n).some(s=>Math.abs(s-e)<t.w/2+i),$M=(t,e)=>[.3,.7,1.1].some(n=>gh(t,e+n).some(i=>i>-165&&i<565)),Di={revive(t){for(;t.n>0&&t.lanes[t.n].v;)t.n--;t.py=t.n,t.px=25+t.c*50,t.cam=Math.max(0,t.n-1)},id:"hop",name:"Road Hop",tip:"Tap to hop. Swipe left or right to move over.",unit:"rows",good:40,make(t){t.lanes=[],t.c=4,t.n=1,t.px=225,t.py=1,t.cam=0,t.wait=0,t.roads=0,Di.grow(t)},grow(t){for(;t.lanes.length<t.n+16;){let e=t.lanes.length,n=e>3&&t.roads<4&&t.r()<.72;t.roads=n?t.roads+1:0;let i=48+t.r()*42;t.lanes.push(n&&e>12&&t.r()<.17?{train:!0,v:t.r()<.5?-640:640,w:330,gap:2500+t.r()*900,off:t.r()*3e3,i:Math.floor(t.r()*8)}:n?{v:(t.r()<.5?-1:1)*(60+t.r()*60+Math.min(e,110)*.9),w:i,gap:i+115+t.r()*110,off:t.r()*600,i:Math.floor(t.r()*8)}:{v:0,coin:e>3&&t.r()<.5?Math.floor(t.r()*8):-1})}},step(t,e,n){let i=n.swipe||(n.click?"u":null),s=t.n;i==="u"&&t.n++,i==="d"&&t.n>0&&t.n--,i==="l"&&(t.c=Math.max(0,t.c-1)),i==="r"&&(t.c=Math.min(7,t.c+1)),i&&Ee(t,"tap"),Di.grow(t);let r=25+t.c*50,a=Math.min(1,e*22),o=t.lanes[t.n];t.px+=(r-t.px)*a,t.py+=(t.n-t.py)*a,o.coin===t.c&&(o.coin=-1,t.bonus=(t.bonus||0)+3,Ee(t,"big",r,Di.y(t,t.n),{text:"+3"})),t.top=Math.max(t.top||1,t.n),t.score=t.top-1+(t.bonus||0),t.n>s&&t.n===t.top&&(t.n-1)%10===0&&Ee(t,"point",r,Di.y(t,t.n),{text:`${t.n-1} rows`}),t.t>3&&(t.cam+=e*Math.min(1.1,.35+t.n*.006)),t.cam+=Math.max(0,t.n-3-t.cam)*Math.min(1,e*7),u0(o,t.px,t.t)?Lt(t,t.px,Di.y(t,t.n),o.train?"The train got you! Stop when the red light flashes.":"A block hit you. Wait for a gap, then go."):t.n<t.cam-2.4&&Lt(t,t.px,680,"Too slow! The road caught up with you.")},y:(t,e)=>560-(e-t.cam)*qM,draw(t,e){for(let i=Math.max(0,Math.floor(t.cam)-3);i<t.cam+12&&i<t.lanes.length;i++){let s=t.lanes[i],r=Di.y(t,i);if(e.r(0,r-25,Gn,50,s.v?"#23232e":i%2?"#2f7a3f":"#358746"),s.train){nt(14,o=>e.r(o*30+4,r-20,9,40,"#5b4632")),e.r(0,r-13,Gn,4,"#9a9aae"),e.r(0,r+9,Gn,4,"#9a9aae");let a=$M(s,t.t)&&Math.floor(t.t*8)%2;gh(s,t.t).forEach(o=>{e.b(o,r,s.w,40,s.i),nt(6,l=>e.r(o-140+l*50,r-10,28,14,"rgba(255,255,255,.8)",4))}),e.o(18,r,9,a?"#ff2d3d":"#4a2a30"),e.o(382,r,9,a?"#ff2d3d":"#4a2a30")}else s.v?(t.lanes[i+1]?.v&&!t.lanes[i+1].train&&nt(8,a=>e.r(a*52+6,r-27,26,3,"rgba(255,255,255,.35)")),gh(s,t.t).forEach(a=>{e.b(a,r,s.w,36,s.i),e.r(a+Math.sign(s.v)*(s.w/2-7)-3,r-12,6,24,"rgba(255,255,255,.75)",3)})):s.coin>=0&&e.coin(25+s.coin*50,r)}let n=Math.abs(t.py-t.n);e.o(t.px,Di.y(t,t.py)+12,17,"rgba(0,0,0,.35)",.45),t.over||e.b(t.px,Di.y(t,t.py)-4-Math.min(n,.5)*26,34,34,2,0,1)},bot(t,e,n){if((t.wait-=n)>0)return;t.wait=.2;let i=new Map,s=(o,l,h)=>{for(let u=0;u<=.2;u+=.05)if(u0(t.lanes[o],25+l*50,h+u,21))return!1;return!0},r=(o,l,h)=>{if(h>11)return o;let u=`${o},${l},${h}`;if(i.has(u))return i.get(u);let c=-99;for(let[f,d]of[[1,0],[0,0],[0,1],[0,-1],[-1,0]]){let p=o+f,y=l+d;p<0||y<0||y>7||!t.lanes[p]||!s(p,y,t.t+h*.2)||(c=Math.max(c,r(p,y,h+1)-(d||f<0?.02:0)))}return i.set(u,c),c},a=null;for(let[o,l,h]of[["u",1,0],[null,0,0],["r",0,1],["l",0,-1],["d",-1,0]]){let u=t.n+l,c=t.c+h;if(u<0||c<0||c>7||!s(u,c,t.t))continue;let f=r(u,c,1)-(o&&o!=="u"?.1:0);(!a||f>a.v)&&(a={v:f,mv:o})}a?.mv==="u"?e.click=!0:a?.mv&&(e.swipe=a.mv)}},f0={revive(t){t.y=330,t.vy=0,t.trail=[],t.gates=t.gates.filter(e=>e.x>290),t.free=t.t+1.2},id:"squeeze",name:"Sky Squeeze",tip:"Hold to fly up. Let go to drop.",unit:"gates",good:18,make(t){t.y=330,t.vy=0,t.gates=[],t.next=0,t.trail=[],t.c=[]},step(t,e,n){let i=Math.min(270,150+t.score*3);if(t.vy=dt(t.vy+(n.down?-950:950)*e,-330,360),(t.t<.9||t.t<(t.free||0))&&!n.down&&(t.vy=0),t.y+=t.vy*e,t.next-=i*e,t.next<=0){t.next=235;let s=Math.max(118,205-t.score*2.4),r=t.gates.at(-1)?.y??340,a=dt(r+(t.r()-.5)*330,80+s/2,690-s/2),o=t.gates.length+(t.passed||0);t.gates.push({x:450,y:a,y0:a,mv:o>12&&t.r()<.45?28+t.r()*26:0,ph:t.r()*6,gap:s,i:o}),o&&t.r()<.5&&t.c.push({x:332,y:dt((r+a)/2+(t.r()-.5)*70,100,660)})}for(let s of t.c)s.x-=i*e,Math.hypot(s.x-110,s.y-t.y)<34&&(s.x=-99,t.score+=2,Ee(t,"big",130,s.y,{text:"+2"}));t.c=t.c.filter(s=>s.x>-40);for(let s of t.gates)s.x-=i*e,s.mv&&(s.y=dt(s.y0+Math.sin(t.t*1.5+s.ph)*s.mv,70+s.gap/2,695-s.gap/2)),!s.done&&s.x<75&&(s.done=!0,t.score++,Ee(t,"point",110,t.y,t.score%10?{}:{text:`${t.score}!`})),Math.abs(s.x-110)<41&&Math.abs(t.y-s.y)>s.gap/2-14&&Lt(t,110,t.y,"You bumped a gate. Use short holds for small moves.");t.gates[0]?.x<-60&&(t.gates.shift(),t.passed=(t.passed||0)+1),(t.y>Li-14||t.y<56)&&Lt(t,110,dt(t.y,60,690),t.y<100?"Too high! Let go sooner.":"You fell. Hold to fly up."),t.trail.push(t.y),t.trail.length>16&&t.trail.shift()},draw(t,e){t.c.forEach(n=>e.coin(n.x,n.y,13)),t.gates.forEach(n=>{let i=n.y-n.gap/2,s=n.y+n.gap/2;e.b(n.x,i/2-20,54,i+40,n.i),e.b(n.x,(s+Li+40)/2,54,Li+40-s,n.i)}),t.trail.forEach((n,i)=>e.o(110-(16-i)*6,n,2+i*.5,`rgba(255,255,255,${i/45})`)),t.over||e.b(110,t.y,32,32,2,t.vy/900,1)},bot(t,e){let n=t.gates.find(i=>i.x>62);e.down=t.y+t.vy*.13>(n?n.y:330)}},Uf=[5,0,2,9],ko=t=>t.four?4:3,mh=(t,e)=>200+(e-(ko(t)-1)/2)*68,d0={revive(t){t.bars=[],t.next=.6},id:"gate",colors:!0,name:"Color Gate",tip:"Tap to change color, or tap a color at the bottom. Match each bar.",unit:"bars",good:25,make(t){t.me=0,t.bars=[],t.next=.3,t.last=0},step(t,e,n){let i=190+Math.min(330,t.score*6);if(t.score>=20&&!t.four&&(t.four=!0,Ee(t,"big",200,330,{text:"New shape!"})),n.tap){let s=n.y>638?nt(ko(t),r=>r).find(r=>Math.abs(mh(t,r)-n.x)<34):void 0;t.me=s??(t.me+1)%ko(t),t.flip=.15,Ee(t,"tap")}if(t.flip=Math.max(0,(t.flip||0)-e),t.next-=e,t.next<=0){t.next=Math.max(t.four?.6:.52,1.25-t.score*.014);let s=ko(t),r=t.r()<.28?t.last:(t.last+1+Math.floor(t.r()*(s-1)))%s;t.last=r,t.bars.push({y:40,i:r,gold:t.r()<.07})}for(let s of t.bars)s.y+=i*e,!s.done&&s.y>552&&(s.done=!0,s.gold?(t.score+=3,Ee(t,"big",200,560,{text:"Gold! +3"})):s.i===t.me?(t.score++,Ee(t,"point",200,570,{n:t.score})):Lt(t,200,570,"Wrong color. Tap until your shape matches the bar."));t.bars[0]?.y>760&&t.bars.shift()},draw(t,e){if(t.bars.forEach(n=>{if(!(n.done&&!t.over)){if(n.gold){e.r(4,n.y-20,392,40,"#ffd34d",10),nt(5,i=>e.coin(40+i*80,n.y,13));return}e.b(200,n.y,392,40,Uf[n.i]),nt(5,i=>e.sym(n.i,40+i*80,n.y,11))}}),!t.over){let n=62+(t.flip||0)*90;e.b(200,600,n,n,Uf[t.me],0,1),e.sym(t.me,200,600,19)}nt(ko(t),n=>{n===t.me&&e.o(mh(t,n),670,27,"#fff"),e.o(mh(t,n),670,23,e.C[Uf[n]]),e.sym(n,mh(t,n),670,10)})},bot(t,e){let n=t.bars.find(i=>!i.done);e.y=500,e.down=!e.down&&!!n&&!n.gold&&n.i!==t.me}},p0={revive(t){t.items=[],t.miss=0,t.next=.7,t.was=null},id:"slice",name:"Block Slice",tip:"Swipe through the blocks. Never touch a bomb!",unit:"points",good:40,make(t){t.items=[],t.bits=[],t.next=.4,t.miss=0,t.cut=[],t.combo=0},step(t,e,n){if((t.slow=Math.max(0,(t.slow||0)-e))>0&&(e*=.45),t.next-=e,t.next<=0){let r=1+Math.floor(t.r()*Math.min(4,1.6+t.t/22));nt(r,()=>{let a=60+t.r()*280;t.items.push({x:a,y:740,vx:(200-a)*(.2+t.r()*.5),vy:-(780+t.r()*170),a:0,va:(t.r()-.5)*5,i:Math.floor(t.r()*8),bomb:t.t>5&&t.r()<Math.min(.25,.1+t.t/500),kind:t.t>3&&t.r()<.12?t.r()<.6?"gold":"ice":""})}),t.next=Math.max(.75,1.5-t.t/90)}let i=t.was,s=n.down&&i&&Math.hypot(n.x-i.x,n.y-i.y)>2.5;n.down||(t.combo=0);for(let r of t.items){if(r.vy+=900*e,r.x+=r.vx*e,r.y+=r.vy*e,r.a+=r.va*e,s){let a=n.x-i.x,o=n.y-i.y,l=dt(((r.x-i.x)*a+(r.y-i.y)*o)/(a*a+o*o),0,1);if(Math.hypot(i.x+a*l-r.x,i.y+o*l-r.y)<(r.bomb?23:33))if(r.gone=!0,r.bomb)Lt(t,r.x,r.y,"That was a bomb!");else{t.combo++,t.score+=t.combo>2?2:1,r.kind==="gold"?(t.score+=4,Ee(t,"big",r.x,r.y,{text:"Gold! +5"})):r.kind==="ice"?(t.slow=3.5,Ee(t,"big",r.x,r.y,{text:"Slow motion!"})):Ee(t,"point",r.x,r.y,t.combo>2?{text:`Combo x${t.combo}`,n:t.combo}:{n:t.combo});let h=Math.atan2(o,a);for(let u of[-1,1])t.bits.push({x:r.x,y:r.y,vx:r.vx-Math.sin(h)*u*130,vy:r.vy*.4+Math.cos(h)*u*130,a:r.a,va:u*5,i:r.i,m:u})}}!r.gone&&r.y>760&&r.vy>0&&(r.gone=!0,r.bomb||(t.miss++,Ee(t,"bad",dt(r.x,40,360),680,{text:"Missed"}),t.miss>=3&&Lt(t,200,600,"You missed 3 blocks.")))}t.items=t.items.filter(r=>!r.gone);for(let r of t.bits)r.vy+=900*e,r.x+=r.vx*e,r.y+=r.vy*e,r.a+=r.va*e;t.bits=t.bits.filter(r=>r.y<780),t.was=n.down?{x:n.x,y:n.y}:null,n.down?t.cut.push([n.x,n.y]):t.cut.length=0,t.cut.length>9&&t.cut.shift()},draw(t,e){t.items.forEach(n=>{n.bomb?(e.o(n.x,n.y,26,"#ff5a5f"),e.o(n.x,n.y,22,"#14141c"),e.l([[n.x-9,n.y-9],[n.x+9,n.y+9]],6,"#ff5a5f"),e.l([[n.x+9,n.y-9],[n.x-9,n.y+9]],6,"#ff5a5f")):n.kind==="gold"?e.coin(n.x,n.y,27):(e.b(n.x,n.y,52,52,n.kind==="ice"?7:n.i,n.a,n.kind?1:0),n.kind&&e.sym(3,n.x,n.y,13))}),t.slow>0&&e.r(0,0,400,700,"rgba(140,215,255,.13)"),t.bits.forEach(n=>e.b(n.x,n.y,50,24,n.i,n.a)),t.cut.length>1&&(e.l(t.cut,9,"rgba(255,255,255,.4)"),e.l(t.cut,4,"#fff")),e.lives(3-t.miss,3)},bot(t,e){if(t.goal){e.down=!0,e.x=t.goal.x,e.y-=26,e.y<t.goal.y-45&&(t.goal=null,e.down=!1);return}e.down=!1;let n=t.items.find(i=>!i.bomb&&i.y<600&&!t.items.some(s=>s.bomb&&Math.abs(s.x-i.x)<62&&Math.abs(s.y-i.y)<150));n&&(e.x=n.x,e.y=n.y+45,t.goal=n)}},As={l:[-1,0],r:[1,0],u:[0,-1],d:[0,1]},Uo={revive(t){t.b=[[6,12],[5,12],[4,12]],t.d="r",t.turns=[],t.clock=.8,t.snip=null,Uo.food(t)},id:"train",name:"Block Train",tip:"Swipe to turn. Pick up blocks and grow your train.",unit:"blocks",good:20,C:16,R:23,Q:25,Y:85,make(t){t.b=[[6,12],[5,12],[4,12]],t.d="r",t.turns=[],t.clock=.4,Uo.food(t)},food(t){let e=[];for(let n=0;n<16;n++)for(let i=0;i<23;i++)t.b.some(s=>s[0]===n&&s[1]===i)||e.push([n,i]);if(t.f=t.pick(e),t.gold=t.r()<.15,t.b.length>11&&!t.snip&&t.r()<.22){let n=t.pick(e);(n[0]!==t.f[0]||n[1]!==t.f[1])&&(t.snip=n)}},step(t,e,n){if(n.swipe){let l=t.turns.at(-1)||t.d;t.turns.length<2&&As[n.swipe][0]+As[l][0]!==0|As[n.swipe][1]+As[l][1]!==0&&n.swipe!==l&&(t.turns.push(n.swipe),Ee(t,"tap"))}if((t.clock-=e)>0)return;t.clock=Math.max(.085,.17-t.b.length*.0018),t.d=t.turns.shift()||t.d;let[i,s]=[t.b[0][0]+As[t.d][0],t.b[0][1]+As[t.d][1]],r=i*25+12,a=85+s*25+12,o=i===t.f[0]&&s===t.f[1];if(i<0||s<0||i>15||s>22)return Lt(t,dt(r,10,390),dt(a,90,690),"You hit the wall.");if(t.b.slice(0,o?void 0:-1).some(l=>l[0]===i&&l[1]===s))return Lt(t,r,a,"You hit your own train.");if(t.b.unshift([i,s]),t.snip&&i===t.snip[0]&&s===t.snip[1]&&(t.snip=null,t.b.length=Math.max(3,t.b.length-6),t.score+=2,Ee(t,"big",r,a,{text:"Shorter! +2"})),o){t.fast=t.t-(t.ate??-9)<2.6?(t.fast||0)+1:0,t.ate=t.t;let l=(t.gold?3:1)+(t.fast>1?1:0);if(t.score+=l,Ee(t,t.gold?"big":"point",r,a,t.gold||l>1?{text:t.fast>1?`Quick! +${l}`:`+${l}`,n:t.fast+3}:{n:1+t.score%8}),t.b.length>360)return Lt(t,r,a,"You filled the whole board!");Uo.food(t)}else t.b.pop()},draw(t,e){e.r(0,85,400,575,"rgba(255,255,255,.07)");for(let i=0;i<16;i++)for(let s=0;s<23;s++)(i+s)%2&&e.r(i*25,85+s*25,25,25,"rgba(255,255,255,.045)");e.f(0,85,400,575,"rgba(255,255,255,.4)");let n=1+Math.sin(t.t*6)*.08;t.snip&&(e.b(t.snip[0]*25+12.5,97.5+t.snip[1]*25,25*n,25*n,7,0,1),e.sym(3,t.snip[0]*25+12.5,97.5+t.snip[1]*25,6)),t.gold?e.coin(t.f[0]*25+12,85+t.f[1]*25+12):e.b(t.f[0]*25+12.5,97.5+t.f[1]*25,20*n,20*n,0),[...t.b].reverse().forEach((i,s)=>{let r=t.b.length-1-s;e.b(i[0]*25+12.5,97.5+i[1]*25,r?23:27,r?23:27,r?1+r%7:2,0,r?0:1)})},bot(t,e){if(t.clock>.02||t.turns.length)return;let n=(o,l)=>o+l*16,i=new Set(t.b.slice(0,-1).map(o=>n(...o))),s=(o,l)=>o>=0&&l>=0&&o<16&&l<23&&!i.has(n(o,l)),r=(o,l)=>{let h=new Set([n(o,l)]),u=[[o,l,0]],c=999;for(;u.length;){let[f,d,p]=u.shift();f===t.f[0]&&d===t.f[1]&&(c=Math.min(c,p));for(let[y,g]of Object.values(As))s(f+y,d+g)&&!h.has(n(f+y,d+g))&&(h.add(n(f+y,d+g)),u.push([f+y,d+g,p+1]))}return[h.size,c]},a=null;for(let[o,[l,h]]of Object.entries(As)){let u=t.b[0][0]+l,c=t.b[0][1]+h;if(!s(u,c))continue;let[f,d]=r(u,c),p=(f>t.b.length?1e3:f)-d;(!a||p>a.v)&&(a={k:o,v:p})}a&&a.k!==t.d&&(e.swipe=a.k)}}});var Ff,ZM,yh,lr,Of,JM,g0,y0,Es,Fo,Ni,Oo,x0=kt(()=>{No();Ff=1750,ZM=640,yh={revive(t){let e=t.b.find(n=>n.x+n.w>t.d+330)||t.b.at(-1);e.box=e.spring=0,t.d=Math.max(t.d,e.x-60),t.y=e.y-17,t.vy=0,t.on=!0,t.jumps=0},id:"roofs",name:"Roof Runner",tip:"Tap to jump. Tap again in the air to jump higher.",unit:"points",good:150,make(t){t.d=0,t.y=480,t.vy=0,t.jumps=0,t.on=!0,t.b=[{x:-40,w:760,y:497,n:0}],t.c=[],t.coins=0},v:t=>230+Math.min(230,t.d/60),step(t,e,n){let i=yh.v(t),s=t.y;for(t.d+=i*e,t.score=Math.floor(t.d/50)+t.coins*5,t.vy+=Ff*e,n.tap&&t.jumps<2&&(t.vy=-ZM*(t.jumps?.85:1),t.jumps++,t.on=!1,Ee(t,"tap")),t.y+=t.vy*e;t.b.at(-1).x<t.d+900;){let l=t.b.at(-1),h=i*(.95+t.r()*.9),u=l.x+l.w+i*(.26+t.r()*.3);t.b.push({x:u,w:h,y:dt(l.y+(t.r()-.5)*170,390,590),n:l.n+1,box:t.d>1200&&h>330&&t.r()<.5?u+h*(.5+t.r()*.15):0});let c=t.b.at(-1);if(!c.box&&c.n>3&&t.r()<.3&&(c.spring=u+h*.35),t.r()<.6){let f=Math.min(l.y,c.y)-(c.spring?250:105),d=c.spring?c.spring+i*.45:(l.x+l.w+u)/2;nt(3,p=>t.c.push({x:d+(p-1)*42,y:f+Math.abs(p-1)*14}))}}for(let l of t.c)Math.hypot(l.x-t.d-90,l.y-t.y)<34&&(l.x=-999,t.coins++,Ee(t,"point",100,l.y,{text:"+5",n:2+t.coins%9}));t.c=t.c.filter(l=>l.x>t.d-60),t.b[0].x+t.b[0].w<t.d-100&&t.b.shift();let r=t.d+90,a=null;for(let l of t.b)r+13<l.x||r-13>l.x+l.w||(t.vy>=0&&s+17<=l.y+6&&t.y+17>=l.y?a=l:t.y+17>l.y+16&&Lt(t,90,t.y,"You hit a wall. Jump a little earlier."),l.box&&Math.abs(l.box-r)<27&&t.y+17>l.y-30&&Lt(t,90,t.y,"You tripped on a crate. Jump over it."));a?(!t.on&&!t.over&&Ee(t,"hit",90,a.y),t.y=a.y-17,t.vy=0,t.on=!0,t.jumps=0,a.spring&&Math.abs(a.spring-r)<24&&(t.vy=-1e3,t.on=!1,t.jumps=1,Ee(t,"big",90,a.y,{text:"Boing!"}))):t.on&&(t.on=!1,t.jumps=Math.max(1,t.jumps));let o=Math.floor(t.d/5e3);o&&o!==t.mark&&(t.mark=o,Ee(t,"big",150,t.y-40,{text:`${o*100} meters!`})),t.y>Li+20&&Lt(t,90,690,"You fell between the roofs.")},draw(t,e){nt(9,n=>{let i=((n*90-t.d*.25)%810+810)%810-90;e.r(i,330+n*67%130,62,500,"rgba(255,255,255,.07)",4)}),t.b.forEach(n=>{let i=n.x-t.d;if(i>420)return;e.r(i+6,n.y+20,n.w-12,400,"#262633");for(let r=0;r<n.w-40;r+=44)for(let a=44;a<300;a+=46)e.r(i+22+r,n.y+a,18,24,(r*7+a*3+n.n*5)%4<1.4?"#ffd34d":"#3d3d50",3);let s=Math.max(1,Math.round(n.w/60));if(nt(s,r=>{let a=n.w/s,o=i+a*(r+.5);o>-60&&o<460&&e.b(o,n.y+12,a-1,24,n.n)}),n.spring){let r=n.spring-t.d;e.l([[r-12,n.y-2],[r+12,n.y-7],[r-12,n.y-12]],4,"#c9c6d8"),e.r(r-19,n.y-21,38,8,"#ff5a9b",4)}n.box&&e.b(n.box-t.d,n.y-16,32,32,n.n+4)}),t.c.forEach(n=>e.coin(n.x-t.d,n.y,12)),t.over||e.b(90,t.y,34,34,2,t.on?0:dt(t.vy/1500,-.35,.35),1)},bot(t,e){if(e.down){e.down=!1;return}let n=yh.v(t),i=t.d+90,s=t.b.find(r=>i>r.x-13&&i<r.x+r.w+13);if(t.on&&s)(s.x+s.w-i<n*.05||s.box>i&&s.box-i<n*.14+26)&&(e.down=!0);else if(t.jumps<2&&t.vy>60){let r=t.b.find(o=>o.x+o.w>i+8),a=r&&(-t.vy+Math.sqrt(t.vy**2+2*Ff*Math.max(0,r.y-17-t.y)))/Ff;(!r||t.y+17>r.y-12&&i+13<r.x||r.x>i+n*a+8)&&t.y>(r?r.y:500)-75&&(e.down=!0)}}},lr=[[108,260,5],[292,260,0],[108,444,2],[292,444,3]],Of=t=>t.seq[t.back?t.seq.length-1-t.at:t.at],JM=(t,e)=>lr.findIndex(([n,i])=>Math.abs(t-n)<90&&Math.abs(e-i)<90),g0={revive(t){t.at=0,t.show=!0,t.clock=1,t.glow=0},id:"copy",colors:!0,name:"Copy Cat",tip:"Watch the blocks light up, then copy them.",unit:"rounds",good:7,make(t){t.seq=[0,1,2,3].sort(()=>t.r()-.5).slice(0,2),t.at=0,t.clock=.8,t.show=!0,t.lit=-1,t.glow=0},step(t,e,n){t.glow=Math.max(0,t.glow-e*(t.show?2.6:4)),t.clock-=e;let i=Math.max(.27,.6-t.seq.length*.025),s=a=>{t.lit=a,t.glow=1,Ee(t,"note",lr[a][0],lr[a][1],{n:a})};if(t.show){if(t.clock>0)return;t.at<t.seq.length?(s(t.seq[t.at++]),t.clock=i):(t.show=!1,t.at=0,t.clock=6);return}if(t.clock<0)return Lt(t,200,350,"Time ran out.");if(!n.tap)return;let r=JM(n.x,n.y);if(!(r<0)){if(r!==Of(t))return Lt(t,lr[r][0],lr[r][1],t.score?`You copied ${t.seq.length-1} in a row before this one.`:"Watch them all light up first, then copy.");s(r),t.clock=6,++t.at===t.seq.length&&(t.score+=t.back?2:1,Ee(t,t.back?"big":"point",200,350,{text:t.back?"Backwards! +2":["Nice!","Great!","Wow!"][t.score%3],n:t.score}),t.n=(t.n||0)+1,t.back=t.n>=4&&t.n%3===1,t.seq.push(Math.floor(t.r()*4)),t.show=!0,t.at=0,t.clock=1)}},draw(t,e){e.t(t.back?t.show?"Watch: backwards round!":"Now go backwards!":t.show?"Watch":"Your turn",200,138,t.back?27:34,t.back?"#ff7ac8":t.show?"#c9c6d8":"#ffd34d"),lr.forEach(([n,i,s],r)=>{let a=t.lit===r?t.glow:0;e.g.globalAlpha=.42+.58*a,e.b(n,i,168+a*10,168+a*10,s,0,a>.15),e.g.globalAlpha=1,e.sym(r,n,i,30+a*8)}),nt(Math.min(16,t.seq.length),n=>e.o(200+(n-(Math.min(16,t.seq.length)-1)/2)*20,568,6,!t.show&&n<t.at?"#ffd34d":"#4a4a5a")),t.show||e.r(60,600,280*dt(t.clock/6,0,1),10,t.clock<2?"#ff5a5f":"#fff",5)},bot(t,e,n){if(e.down=!1,t.show){t.b=.3;return}if((t.b-=n)>0)return;t.b=.25;let i=lr[t.score>11?(Of(t)+1)%4:Of(t)];e.x=i[0],e.y=i[1],e.down=!0}},y0={revive(t){t.b=[],t.shield=1,t.next=.8},id:"storm",name:"Block Storm",tip:"Drag to dodge the falling blocks. Grab coins for 5 points.",unit:"points",good:60,make(t){t.x=200,t.b=[],t.next=.5,t.time=0,t.coins=0,t.cn=3,t.c=[],t.p=[],t.pn=9,t.shield=0},step(t,e,n){if(t.x+=dt(dt(n.x,18,382)-t.x,-620*e,620*e),t.score=Math.floor(t.t)+t.coins*5,t.next-=e,t.cn-=e,t.next<=0){t.next=Math.max(.24,.85-t.t*.008);let i=34+t.r()*46;t.b.push({x:t.r()<.28?dt(t.x+(t.r()-.5)*40,20,380):20+t.r()*360,y:20,w:i,v:150+t.r()*110+Math.min(230,t.t*3),i:Math.floor(t.r()*8),a:0,va:(t.r()-.5)*3})}t.cn<=0&&(t.cn=3.2,t.c.push({x:40+t.r()*320,y:30}));for(let i of t.b)i.y+=i.v*e,i.a+=i.va*e,Math.abs(i.x-t.x)<i.w*.46+14&&Math.abs(i.y-620)<i.w*.46+14&&(t.shield?(t.shield=0,i.y=999,Ee(t,"bad",t.x,600,{text:"Shield gone!"})):Lt(t,t.x,620,"A block got you. Look up, not at yourself!"));(t.pn-=e)<=0&&(t.pn=13,t.p.push({x:50+t.r()*300,y:30,k:t.r()<.5?"shield":"blast"}));for(let i of t.p)i.y+=170*e,Math.abs(i.x-t.x)<36&&Math.abs(i.y-620)<36&&(i.y=999,i.k==="shield"?(t.shield=1,Ee(t,"big",t.x,590,{text:"Shield!"})):(t.b.forEach(s=>Ee(t,"point",s.x,s.y,{quiet:!0})),t.coins+=Math.floor(t.b.length/3),t.b=[],Ee(t,"big",t.x,560,{text:"Blast!"})));t.p=t.p.filter(i=>i.y<740);for(let i of t.c)i.y+=200*e,Math.abs(i.x-t.x)<34&&Math.abs(i.y-620)<34&&(i.y=999,t.coins++,Ee(t,"big",t.x,600,{text:"+5"}));t.b=t.b.filter(i=>i.y<760),t.c=t.c.filter(i=>i.y<740)},draw(t,e){e.r(0,640,Gn,60,"rgba(255,255,255,.1)"),t.c.forEach(n=>e.coin(n.x,n.y)),t.b.forEach(n=>e.b(n.x,n.y,n.w,n.w,n.i,n.a)),t.p.forEach(n=>{e.o(n.x,n.y,19,n.k==="shield"?"#4ad8ff":"#ff5a9b"),n.k==="shield"?e.f(n.x-7,n.y-8,14,16,"#1d1636",5):nt(4,i=>e.l([[n.x+Math.cos(i*.785)*11,n.y+Math.sin(i*.785)*11],[n.x-Math.cos(i*.785)*11,n.y-Math.sin(i*.785)*11]],3,"#fff"))}),t.over||(e.b(t.x,621,34,34,2,0,1),t.shield&&e.ring(t.x,621,29,4,"#4ad8ff"))},bot(t,e){let n=null;for(let i=20;i<=380;i+=12){let s=Math.abs(i-t.x)*.12+Math.abs(i-200)*.02;for(let r of t.b)for(let a=0;a<1.3;a+=.06){let o=r.y+r.v*a;if(Math.abs(o-620)>r.w*.46+18)continue;let l=t.x+dt(i-t.x,-620*a,620*a),h=Math.abs(r.x-l)-r.w*.46-14;h<7&&(s+=(9-h)*10/(.1+a))}for(let r of t.c)r.y>350&&Math.abs(r.x-i)<14&&(s-=14);(!n||s<n.v)&&(n={x:i,v:s})}e.x=n.x,e.down=!0}},Es=88,Fo=t=>68+t*Es,Ni={revive(t){t.g.map((e,n)=>[e,n]).filter(([e])=>e).sort((e,n)=>e[0]-n[0]).slice(0,7).forEach(([,e])=>{t.g[e]=0}),t.aim=!1,t.an=1},id:"double",colors:!0,name:"Double Up",tip:"Swipe to slide the blocks. Two of the same join together.",unit:"points",good:2500,make(t){t.g=Array(16).fill(0),t.mv=[],t.an=1,t.ham=1,t.aim=!1,Ni.add(t),Ni.add(t)},add(t){let e=t.g.flatMap((n,i)=>n?[]:[i]);if(e.length){let n=t.pick(e);t.g[n]=t.r()<.9?1:2,t.new=n}},slide(t,e){let n=Array(16).fill(0),i=[],s=0,r=!1,a=0;for(let o=0;o<4;o++){let l=nt(4,c=>e==="l"?o*4+c:e==="r"?o*4+3-c:e==="u"?c*4+o:(3-c)*4+o),h=0,u=0;for(let c of l){if(!t[c])continue;let f;u===t[c]?(f=l[h-1],n[f]++,s+=2**n[f],a=Math.max(a,n[f]),u=0,i.push([c,f,t[c],1])):(f=l[h++],n[f]=u=t[c],i.push([c,f,t[c],0])),f!==c&&(r=!0)}}return{o:n,mv:i,pts:s,moved:r,top:a}},step(t,e,n){if(t.an=Math.min(1,t.an+e/.11),n.click&&t.ham){let r=Math.floor((n.x-24)/Es),a=Math.floor((n.y-206)/Es),o=a*4+r;n.y>580&&n.y<660?(t.aim=!t.aim,Ee(t,"tap")):t.aim&&r>=0&&r<4&&a>=0&&a<4&&t.g[o]&&(t.g[o]=0,t.ham--,t.aim=!1,t.an=1,t.g.some(Boolean)||Ni.add(t),Ee(t,"big",Fo(r),250+a*Es,{text:"Smash!"}))}if(!n.swipe)return;let i=Ni.slide(t.g,n.swipe);if(!i.moved)return;t.g=i.o,t.mv=i.mv,t.an=0,t.score+=i.pts;let s=i.mv.find(r=>r[3]&&t.g[r[1]]===i.top);i.pts?Ee(t,i.top>(t.top||5)?"big":"point",s?Fo(s[1]%4):200,s?250+Math.floor(s[1]/4)*Es:350,i.top>(t.top||5)?{text:`${2**i.top}!`}:{n:i.top,quiet:!0}):Ee(t,"tap"),i.top>(t.top||5)&&(t.ham=Math.min(3,t.ham+1)),t.top=Math.max(t.top||5,i.top),Ni.add(t),["l","r","u","d"].every(r=>!Ni.slide(t.g,r).moved)&&(t.ham?(t.aim=!0,Ee(t,"wave",200,180,{text:"Stuck! Smash a block"})):Lt(t,200,380,`The board is full. Your biggest block was ${2**Math.max(...t.g)}.`))},draw(t,e){e.r(110,588,180,62,t.aim?"#ffd34d":"#2b2b38",18);let n=t.aim?"#1d1636":t.ham?"#fff":"#77778a";e.l([[140,634],[158,612]],7,n),e.l([[147,603],[168,621]],13,n),e.t(t.aim?"Pick one":`Hammer: ${t.ham}`,230,626,20,n),e.r(20,202,360,360,t.aim?"#5a4a1e":"#2b2b38",20),nt(16,r=>e.r(Fo(r%4)-40,250+Math.floor(r/4)*Es-40-4,80,80,"#3a3a4a",12));let i=(r,a,o,l=1)=>{e.b(r,a-4,80*l,80*l,o-1),e.t(String(2**o),r,a+8,(o>9?25:o>6?31:38)*l,"#fff",1)},s=r=>[Fo(r%4),250+Math.floor(r/4)*Es];if(t.an<.99){t.mv.forEach(([r,a,o])=>{let l=s(r),h=s(a);i(l[0]+(h[0]-l[0])*t.an,l[1]+(h[1]-l[1])*t.an,o)});return}t.g.forEach((r,a)=>r&&i(...s(a),r))},bot(t,e,n){if((t.w=(t.w||0)-n)>0)return;t.w=.15;let i=r=>{let a=r.filter(l=>!l).length*12,o=[15,14,13,12,8,9,10,11,7,6,5,4,0,1,2,3];return r.forEach((l,h)=>{a+=2**l*o[h]*.05}),a},s=null;for(let r of["l","u","r","d"]){let a=Ni.slide(t.g,r);if(!a.moved)continue;let o=i(a.o)+a.pts*.5,l=-999;for(let h of["l","u","r","d"]){let u=Ni.slide(a.o,h);u.moved&&(l=Math.max(l,i(u.o)+u.pts*.5))}o+=l,(!s||o>s.v)&&(s={d:r,v:o})}if(s)e.swipe=s.d;else{let r=t.g.indexOf(Math.min(...t.g));e.x=Fo(r%4),e.y=250+Math.floor(r/4)*Es,e.click=!0}}},Oo={revive(t){t.balls=[{x:t.x,y:610,vx:.4,vy:-1}],t.drops=[],t.ready=.8},id:"smash",name:"Brick Smash",tip:"Drag to move the paddle. Keep the ball up.",unit:"bricks",good:60,make(t){t.x=200,t.lv=0,t.drops=[],t.wide=0,Oo.level(t)},level(t){t.lv++;let e=Math.min(8,3+t.lv);t.br=[],nt(e,n=>nt(8,i=>{t.lv>1&&t.r()<.13||t.br.push({x:25+i*50,y:115+n*28,i:n,hp:t.lv>2&&t.r()<.12*(t.lv-2)?2:1,bomb:t.r()<.07})})),t.balls=[{x:t.x,y:610,vx:.4,vy:-1}],t.ready=.7},sp:t=>Math.min(560,330+t.lv*22+t.score*.5),step(t,e,n){let i=t.wide>0?72:48;if(t.wide-=e,t.fire=(t.fire||0)-e,t.x+=dt(dt(n.x,i,Gn-i)-t.x,-1100*e,1100*e),(t.ready-=e)>0){t.balls[0].x=t.x;return}for(let s of t.balls){let r=Math.hypot(s.vx,s.vy)||1,a=Oo.sp(t);Math.abs(s.vy/r)<.28&&(s.vy=Math.sign(s.vy||1)*.3*r);let o=Math.hypot(s.vx,s.vy);if(s.vx/=o,s.vy/=o,s.x+=s.vx*a*e,s.y+=s.vy*a*e,s.x<9&&(s.x=9,s.vx=Math.abs(s.vx)),s.x>391&&(s.x=391,s.vx=-Math.abs(s.vx)),s.y<79&&(s.y=79,s.vy=Math.abs(s.vy)),s.vy>0&&s.y>625&&s.y<652&&Math.abs(s.x-t.x)<i+9){let l=dt((s.x-t.x)/i,-1,1)*1.05;s.vx=Math.sin(l),s.vy=-Math.cos(l),s.y=625,Ee(t,"hit",s.x,640,{quiet:!0})}for(let l of t.br){let h=s.x-l.x,u=s.y-l.y,c=32-Math.abs(h),f=21-Math.abs(u);if(!(c<=0||f<=0)){t.fire>0?l.hp=1:c<f?s.vx=Math.sign(h)*Math.abs(s.vx):s.vy=Math.sign(u)*Math.abs(s.vy),--l.hp>0?Ee(t,"hit",l.x,l.y):(t.score++,Ee(t,"point",l.x,l.y,{n:1+t.score%10}),l.bomb&&(t.br.filter(p=>p!==l&&p.hp>0&&Math.abs(p.x-l.x)<75&&Math.abs(p.y-l.y)<42).forEach(p=>{p.hp=0,t.score++,Ee(t,"point",p.x,p.y,{quiet:!0})}),Ee(t,"big",l.x,l.y,{text:"Boom!"})),t.r()<.13&&t.drops.push({x:l.x,y:l.y,k:t.pick(["wide","balls","fire"])}));break}}t.br=t.br.filter(l=>l.hp>0)}t.balls=t.balls.filter(s=>s.y<720);for(let s of t.drops)s.y+=150*e,Math.abs(s.y-636)<18&&Math.abs(s.x-t.x)<i+16&&(s.y=999,s.k==="wide"?t.wide=12:s.k==="fire"?t.fire=6:t.balls.push(...[-.6,.6].map(r=>({x:t.x,y:610,vx:r,vy:-1}))),Ee(t,"big",t.x,600,{text:{wide:"Wide paddle!",fire:"Fire ball!",balls:"More balls!"}[s.k]}));if(t.drops=t.drops.filter(s=>s.y<720),!t.balls.length)return Lt(t,t.x,680,"The ball got past you.");t.br.length||(t.score+=10,Ee(t,"big",200,300,{text:`Level ${t.lv} clear! +10`}),Oo.level(t))},draw(t,e){t.br.forEach(i=>{e.b(i.x,i.y,47,25,i.i),i.bomb&&(e.o(i.x,i.y,9,"#14141c"),e.o(i.x,i.y,4,"#ff5a5f")),i.hp>1&&e.f(i.x-22,i.y-11,44,22,"#fff",6)}),t.drops.forEach(i=>{e.o(i.x,i.y,15,i.k==="fire"?"#ff8a3d":"#fff"),i.k==="fire"?e.o(i.x,i.y,7,"#ffe94d"):i.k==="wide"?e.l([[i.x-8,i.y],[i.x+8,i.y]],7,"#1d1636"):e.t("+2",i.x,i.y+6,17,"#1d1636")});let n=t.wide>0?72:48;e.b(t.x,642,n*2,20,5,0,1),t.balls.forEach(i=>{t.fire>0&&(e.o(i.x-i.vx*12,i.y-i.vy*12,8,"rgba(255,90,47,.6)"),e.o(i.x,i.y,12,"#ff8a3d")),e.o(i.x,i.y,9,t.fire>0?"#ffe94d":"#fff")})},bot(t,e){let n=[...t.balls].filter(s=>s.vy>0).sort((s,r)=>r.y-s.y)[0]||t.balls[0],i=t.br[Math.floor(t.t)%t.br.length];e.x=n?n.x+(i?dt((n.x-i.x)/10,-26,26):0):200,e.down=!0}}});var kn,jM,Bf,sn,cr,hr,zf,un,Wf,ur,QM,ki,Ui,Cs,ts,fr,ua,Bo,zo,e1,dr,v0=kt(()=>{kn=Rd(uf(),1);No();jM=t=>t.split("/").flatMap((e,n)=>[...e].flatMap((i,s)=>i==="#"?[[s,n]]:[])),Bf=["#","##","#/#","###","#/#/#","####","#/#/#/#","##/##","##/##","###/###/###","###/###","##/##/##","#./##",".#/##","##/#.","##/.#","#../###","..#/###","###/#..","###/..#","#./#./##",".#/.#/##","##/#./#.","##/.#/.#",".##/##.","##./.##",".#./###","###/.#.","#../#../###","###/#../#.."].map(t=>{let e=jM(t);return{c:e,w:1+Math.max(...e.map(n=>n[0])),h:1+Math.max(...e.map(n=>n[1]))}}),sn=44,cr=24,hr=100,zf=565,un={revive(t){for(let e=24;e<64;e++)t.g[e]=-1;t.swap=Math.max(1,t.swap),t.drag=-1,un.deal(t)},id:"fit",name:"Block Fit",tip:"Drag blocks onto the board. Fill a row or column to clear it.",unit:"points",good:900,make(t){t.g=Array(64).fill(-1),t.drag=-1,t.clr=[],t.combo=0,t.cool=0,t.swap=1,un.deal(t)},can:(t,e,n,i)=>e.c.every(([s,r])=>n+s>=0&&n+s<8&&i+r>=0&&i+r<8&&t[n+s+(i+r)*8]<0),spots(t,e){let n=[];for(let i=0;i<=8-e.h;i++)for(let s=0;s<=8-e.w;s++)un.can(t,e,s,i)&&n.push([s,i]);return n},lines(t){let e=new Set,n=0;return nt(8,i=>{nt(8,s=>t[i*8+s]).every(s=>s>=0)&&(n++,nt(8,s=>e.add(i*8+s))),nt(8,s=>t[s*8+i]).every(s=>s>=0)&&(n++,nt(8,s=>e.add(s*8+i)))}),{n,o:e}},deal(t){if(t.tray=nt(3,()=>({...t.pick(Bf),i:Math.floor(t.r()*13)})),!t.tray.some(e=>un.spots(t.g,e).length)){let e=Bf.filter(n=>un.spots(t.g,n).length);e.length&&(t.tray[0]={...t.pick(e),i:Math.floor(t.r()*13)})}},cell:t=>{let e=t.tray[t.drag];return[Math.round((t.dx-e.w*sn/2-cr)/sn),Math.round((t.dy-85-e.h*sn/2-hr)/sn)]},step(t,e,n){if(t.clr.forEach(c=>{c.t-=e*3.2}),t.clr=t.clr.filter(c=>c.t>0),n.tap&&n.y>642&&t.swap)return t.swap--,t.drag=-1,un.deal(t),Ee(t,"big",200,zf,{text:"New blocks!"});if(n.tap&&n.y>490&&n.y<=642){let c=dt(Math.floor((n.x-5)/130),0,2);t.tray[c]&&(t.drag=c,Ee(t,"tap"))}if(t.drag>=0&&(t.dx=n.x,t.dy=n.y),t.drag<0||!n.up)return;let i=t.tray[t.drag],[s,r]=un.cell(t),a=t.drag;if(t.drag=-1,!un.can(t.g,i,s,r))return Ee(t,"tap");i.c.forEach(([c,f])=>{t.g[s+c+(r+f)*8]=i.i}),t.tray[a]=null,t.score+=i.c.length;let{n:o,o:l}=un.lines(t.g),h=cr+(s+i.w/2)*sn,u=hr+(r+i.h/2)*sn;if(o){l.forEach(d=>{t.clr.push({i:d,c:t.g[d],t:1}),t.g[d]=-1}),t.combo++,t.cool=0;let c=10*o*o+(t.combo-1)*10;t.score+=c;let f=t.g.every(d=>d<0);f&&(t.score+=100),o>1&&(t.swap=Math.min(3,t.swap+1)),Ee(t,o>1||f?"big":"point",h,u,{text:f?"All clear! +100":`+${c}`,n:t.combo*2})}else Ee(t,"hit",h,u),++t.cool>2&&(t.combo=0);t.tray.every(c=>!c)&&un.deal(t),t.tray.some(c=>c&&un.spots(t.g,c).length)||(t.swap?Ee(t,"wave",200,480,{text:"Stuck! Tap New blocks"}):Lt(t,200,280,"None of your blocks fit. Leave room for big ones!"))},draw(t,e){if(e.r(cr-6,hr-6,8*sn+12,8*sn+12,"#2b2b38",14),nt(64,n=>{let i=cr+n%8*sn+22,s=hr+Math.floor(n/8)*sn+22;e.r(i-20,s-20,40,40,"#3a3a4a",7),t.g[n]>=0&&e.b(i,s,42,42,t.g[n])}),t.clr.forEach(n=>e.b(cr+n.i%8*sn+22,hr+Math.floor(n.i/8)*sn+22,42*n.t,42*n.t,n.c,0,1)),e.r(105,648,190,46,t.swap?"#ffd34d":"#2b2b38",15),e.t(`New blocks: ${t.swap}`,200,678,21,t.swap?"#1d1636":"#8a8a9c"),t.tray.forEach((n,i)=>{if(!n||i===t.drag)return;let s=23,r=un.spots(t.g,n).length;e.g.globalAlpha=r?1:.35,n.c.forEach(([a,o])=>e.b(70+i*130+(a-(n.w-1)/2)*s,zf+(o-(n.h-1)/2)*s,s-1,s-1,n.i)),e.g.globalAlpha=1}),t.drag>=0){let n=t.tray[t.drag],[i,s]=un.cell(t);un.can(t.g,n,i,s)&&n.c.forEach(([r,a])=>e.r(cr+(i+r)*sn+2,hr+(s+a)*sn+2,40,40,"rgba(255,255,255,.45)",7)),n.c.forEach(([r,a])=>e.b(t.dx+(r-(n.w-1)/2)*sn,t.dy-85+(a-(n.h-1)/2)*sn,42,42,n.i,0,1))}},bot(t,e,n){if((t.w=(t.w||.1)-n)>0)return;if(t.w=.08,t.plan){if(t.plan.n++===0){e.x=t.plan.x,e.y=t.plan.y;return}e.down=!1,t.plan=null;return}let i=null;if(t.tray.forEach((s,r)=>{if(s)for(let[a,o]of un.spots(t.g,s)){let l=[...t.g];s.c.forEach(([f,d])=>{l[a+f+(o+d)*8]=1});let{n:h,o:u}=un.lines(l);u.forEach(f=>{l[f]=-1});let c=h*40;l.forEach((f,d)=>{if(f<0){c+=1;let p=[d%8?l[d-1]:1,d%8<7?l[d+1]:1,d>7?l[d-8]:1,d<56?l[d+8]:1].filter(y=>y>=0).length;c-=[0,0,1,5,9][p]}}),un.spots(l,Bf[9]).length&&(c+=12),(!i||c>i.v)&&(i={v:c,k:r,x:a,y:o,p:s})}}),!i){t.swap&&(e.x=200,e.y=670,e.down=!0,t.plan={n:1});return}e.x=70+i.k*130,e.y=zf,e.down=!0,t.plan={n:0,x:cr+i.x*sn+i.p.w*sn/2,y:hr+i.y*sn+i.p.h*sn/2+85}}},Wf={revive(t){t.bl=[],t.shield=1,t.safe=2,t.en.forEach(e=>{e.boss||(e.dive=0,e.ty=Math.min(e.ty,220),e.y=Math.min(e.y,220))})},id:"stars",name:"Star Blaster",tip:"Drag to fly. You shoot by yourself. Dodge the red shots.",unit:"points",good:150,make(t){t.x=200,t.sh=[],t.en=[],t.bl=[],t.dr=[],t.wave=0,t.gun=1,t.shield=1,t.fire=0,t.gap=.6,t.safe=0},next(t){let e=++t.wave;if(e%5===0){let s=18+e*5;t.en.push({x:200,y:60,w:104,hp:s,max:s,i:t.wave%13,boss:!0,c:1.2,tx:200,ty:170}),Ee(t,"big",200,300,{text:"Big boss!"});return}let n=Math.min(6,3+Math.floor(e/2)),i=Math.min(4,1+Math.floor((e+1)/3));nt(i,s=>nt(n,r=>t.en.push({x:200+(r-(n-1)/2)*56,y:20-s*50,ox:200+(r-(n-1)/2)*56,w:38,hp:1+Math.floor((e+(s===0))/3),i:s*3+e,ty:230-s*50,c:1+t.r()*5,diver:e>2&&t.r()<.22?3+t.r()*6:0}))),e>1&&Ee(t,"wave",200,330,{text:`Wave ${e}`})},step(t,e,n){t.x+=dt(dt(n.x,20,380)-t.x,-720*e,720*e),t.safe-=e,!t.en.length&&(t.gap-=e)<0&&(Wf.next(t),t.gap=.9),(t.fire-=e)<0&&(t.fire=.2,nt(t.gun,r=>t.sh.push({x:t.x+(r-(t.gun-1)/2)*13,y:590,vx:(r-(t.gun-1)/2)*26})),Ee(t,"shoot"));for(let r of t.sh)r.y-=640*e,r.x+=r.vx*e;for(let r of t.bl)r.x+=r.vx*e,r.y+=r.vy*e;let i=170+Math.min(150,t.wave*9),s=(r,a)=>{t.safe>0||(t.shield>0?(t.shield--,t.safe=1.4,t.gun=Math.max(1,t.gun-1),Ee(t,"bad",t.x,600,{text:"Shield gone!"})):Lt(t,r,a,`You reached wave ${t.wave}. Grab shields when they drop.`))};for(let r of t.en){if(r.hit=Math.max(0,(r.hit||0)-e),r.boss?(r.x+=dt(r.tx-r.x,-110*e,110*e),r.y+=dt(r.ty-r.y,-90*e,90*e),Math.abs(r.x-r.tx)<3&&(r.tx=70+t.r()*260,r.ty=130+t.r()*110)):r.dive?(r.dive+=e,r.dive>.6&&(r.y+=330*e),r.hit=r.dive<.6?.05:r.hit,r.y>740&&(r.y=-30,r.dive=0,r.diver=6+t.r()*5)):(r.diver&&(r.diver-=e)<=0&&(r.dive=.001),r.y+=dt(r.ty-r.y,-150*e,150*e),r.ty+=e*(4+t.wave*.5),r.x=r.ox+Math.sin(t.t*1.1)*38),(r.c-=e)<0&&r.y>60&&!r.dive){r.c=r.boss?1.4:3.2+t.r()*5;let a=Math.atan2(620-r.y,t.x-r.x);(r.boss?[-.42,-.14,.14,.42]:[0]).forEach(o=>t.bl.push({x:r.x,y:r.y+r.w/2,vx:Math.cos(a+o)*i,vy:Math.sin(a+o)*i}))}for(let a of t.sh)if(!a.gone&&Math.abs(a.x-r.x)<r.w/2+4&&Math.abs(a.y-r.y)<r.w/2+6&&(a.gone=!0,r.hp--,r.hit=.08,r.hp<=0&&!r.gone)){r.gone=!0;let o=r.boss?25:2;t.score+=o,Ee(t,r.boss?"big":"point",r.x,r.y,r.boss?{text:"+25"}:{n:1+t.score%8}),(r.boss||t.r()<.09)&&t.dr.push({x:r.x,y:r.y,k:t.r()<.18?"bomb":t.shield<1||t.r()<.35?"shield":"gun"});break}Math.abs(r.x-t.x)<r.w/2+14&&Math.abs(r.y-610)<r.w/2+14&&s(t.x,610),r.y>660&&!r.dive&&Lt(t,r.x,660,"A block got past you.")}for(let r of t.bl)Math.hypot(r.x-t.x,r.y-612)<20&&(r.y=999,s(t.x,612));for(let r of t.dr)r.y+=140*e,Math.hypot(r.x-t.x,r.y-610)<36&&(r.y=999,r.k==="bomb"?(t.bl=[],t.en.forEach(a=>{a.hp-=4,a.hit=.15,a.hp<=0&&!a.boss?(a.gone=!0,t.score+=2,Ee(t,"point",a.x,a.y,{quiet:!0})):a.hp=Math.max(1,a.hp)})):r.k==="gun"?t.gun=Math.min(5,t.gun+1):t.shield=Math.min(2,t.shield+1),Ee(t,"big",t.x,590,{text:{gun:"More shots!",shield:"Shield!",bomb:"Kaboom!"}[r.k]}));t.en=t.en.filter(r=>!r.gone),t.sh=t.sh.filter(r=>!r.gone&&r.y>40),t.bl=t.bl.filter(r=>r.y<720&&r.x>-20&&r.x<420),t.dr=t.dr.filter(r=>r.y<720)},draw(t,e){nt(30,n=>e.o(n*97%400,(n*61+t.t*(30+n%4*26))%720,1+n%3*.6,"rgba(255,255,255,.5)")),t.sh.forEach(n=>e.r(n.x-2.5,n.y-9,5,18,"#ffe94d",2)),t.en.forEach(n=>{e.b(n.x,n.y,n.w,n.w,n.i,0,n.hit>0),n.boss&&(e.r(n.x-50,n.y-70,100,8,"#3a3a46",4),e.r(n.x-50,n.y-70,100*n.hp/n.max,8,"#ff5a5f",4))}),t.bl.forEach(n=>{e.o(n.x,n.y,8,"#ff5a5f"),e.o(n.x,n.y,4,"#fff")}),t.dr.forEach(n=>{if(e.o(n.x,n.y,17,{gun:"#ffd34d",shield:"#4ad8ff",bomb:"#ff5a9b"}[n.k]),n.k==="bomb")return e.sym(3,n.x,n.y,8);n.k==="gun"?[-6,0,6].forEach(i=>e.r(n.x+i-1.5,n.y-8,3,16,"#1d1636")):e.f(n.x-7,n.y-8,14,16,"#1d1636",5)}),!t.over&&!(t.safe>0&&Math.floor(t.t*14)%2)&&(e.b(t.x,614,36,28,7,0,1),e.b(t.x,596,15,22,2),e.o(t.x,634+Math.sin(t.t*40)*2,6,"#ff8a3d"),t.shield&&e.ring(t.x,610,31,t.shield*2.5,"#4ad8ff"))},bot(t,e){let n=null;for(let i=24;i<=376;i+=11){let s=Math.abs(i-t.x)*.06;for(let a of t.bl)for(let o=0;o<1;o+=.05){let l=a.y+a.vy*o;if(Math.abs(l-612)>27)continue;let h=t.x+dt(i-t.x,-720*o,720*o),u=Math.hypot(a.x+a.vx*o-h,l-612);u<27&&(s+=(30-u)*9/(.2+o))}for(let a of t.en)if(a.dive&&a.y<690)for(let o=0;o<1.1;o+=.05){if(Math.abs(a.y+330*o-610)>42)continue;let l=Math.abs(a.x-t.x-dt(i-t.x,-720*o,720*o));l<42&&(s+=(45-l)*8/(.2+o))}let r=t.en.reduce((a,o)=>Math.min(a,Math.abs(o.x-i)-(o.y-200)*.05),200);s+=Math.max(0,r)*.16;for(let a of t.dr)a.y>250&&(s+=Math.min(60,Math.abs(a.x-i))*.3);(!n||s<n.v)&&(n={x:i,v:s})}e.x=n.x,e.down=!0}},ur=[{name:"Zap",cost:50,range:100,rate:.55,dmg:1,i:2},{name:"Frost",cost:60,range:90,rate:.9,dmg:.5,slow:1.6,i:7},{name:"Boom",cost:90,range:115,rate:1.5,dmg:2,blast:52,i:0},{name:"Laser",cost:130,range:185,rate:1.7,dmg:6,i:10}],QM=[[[-1,1],[6,1],[6,3],[1,3],[1,6],[6,6],[6,8],[2,8],[2,11]],[[-1,0],[1,0],[1,4],[4,4],[4,1],[6,1],[6,7],[2,7],[2,9],[5,9],[5,11]],[[3,-1],[3,2],[6,2],[6,5],[1,5],[1,8],[4,8],[4,11]]],ki=t=>25+t*50,Ui=t=>105+t*50,Cs={revive(t){t.lives=3,t.en.forEach(e=>{e.d=Math.min(e.d,t.len*.25)})},id:"guard",colors:!0,name:"Tower Guard",tip:"Tap a square to build a tower. Tap a tower to upgrade it.",unit:"waves",good:9,make(t){t.path=t.pick(QM),t.r()<.5&&(t.path=t.path.map(([n,i])=>[7-n,i])),t.road=new Set,t.seg=[];let e=0;t.path.slice(1).forEach(([n,i],s)=>{let[r,a]=t.path[s],o=Math.abs(n-r)+Math.abs(i-a);t.seg.push({a:r,b:a,dx:Math.sign(n-r),dy:Math.sign(i-a),at:e,len:o*50}),nt(o+1,l=>t.road.add(`${r+Math.sign(n-r)*l},${a+Math.sign(i-a)*l}`)),e+=o*50}),t.len=e,t.tw=[],t.en=[],t.sh=[],t.coins=170,t.lives=5,t.kind=0,t.wave=0,t.left=0,t.clock=7},pos(t,e){let n=t.seg.findLast(i=>e>=i.at)||t.seg[0];return[ki(n.a)+n.dx*(e-n.at),Ui(n.b)+n.dy*(e-n.at)]},up:t=>Math.round(ur[t.k].cost*(.8+t.lv*.6)),step(t,e,n){n.tap&&n.y<80&&n.y>38&&n.x>295&&(t.fast=!t.fast,Ee(t,"tap"),n.tap=!1),Cs.run(t,e,n),t.fast&&!t.over&&Cs.run(t,e,{...n,tap:!1})},run(t,e,n){if(n.tap)if(n.y>632)t.kind=dt(Math.floor(n.x/100),0,3),Ee(t,"tap");else{let i=Math.floor(n.x/50),s=Math.floor((n.y-80)/50),r=t.tw.find(a=>a.c===i&&a.r===s);if(r){let a=Cs.up(r);r.lv<4&&t.coins>=a?(t.coins-=a,r.lv++,Ee(t,"point",ki(i),Ui(s),{text:`Level ${r.lv}`,n:r.lv*2})):Ee(t,"no",ki(i),Ui(s),{text:r.lv>3?"Top level":`Needs ${a}`})}else if(s>=0&&s<11&&i>=0&&i<8&&!t.road.has(`${i},${s}`)){let a=ur[t.kind];t.coins>=a.cost?(t.coins-=a.cost,t.tw.push({c:i,r:s,k:t.kind,lv:1,cd:0,a:0}),Ee(t,"hit",ki(i),Ui(s))):Ee(t,"no",ki(i),Ui(s),{text:`Needs ${a.cost}`})}}if(t.left){if((t.clock-=e)<0){t.left--,t.clock=Math.max(.3,.8-t.wave*.025);let i=t.wave,s=t.left===0&&i%4===0,r=i>2&&t.r()<.25,a=2.6*1.23**i*(s?7:r?.6:1);t.en.push({d:0,hp:a,max:a,v:s?45:r?115:74,w:s?42:r?22:29,i:i+t.left%3,slow:0,pay:s?40:6})}}else t.en.length||(t.ran&&(t.ran=!1,t.score=t.wave,t.coins+=20+t.wave*3,t.clock=3.5,Ee(t,"big",200,340,{text:`Wave ${t.wave} done!`})),(t.clock-=e)<0&&(t.wave++,t.left=6+t.wave,t.clock=0,t.ran=!0));for(let i of t.en)i.slow-=e,i.d+=i.v*(i.slow>0?.5:1)*e,[i.x,i.y]=Cs.pos(t,i.d),i.d>=t.len&&(i.hp=-1,i.pay=0,t.lives--,Ee(t,"bad",i.x,640,{text:"-1 life"}),t.lives<=0&&Lt(t,i.x,640,`You held off ${t.score} wave${t.score===1?"":"s"}. Try more towers near the corners.`));for(let i of t.tw){let s=ur[i.k],r=ki(i.c),a=Ui(i.r),o=s.range+i.lv*8;if((i.cd-=e)>0)continue;let l=t.en.filter(u=>u.hp>0&&Math.hypot(u.x-r,u.y-a)<o).sort((u,c)=>(s.slow?(u.slow>0)-(c.slow>0):0)||c.d-u.d)[0];if(!l)continue;i.cd=s.rate*(1-i.lv*.06),i.a=Math.atan2(l.y-a,l.x-r);let h=s.dmg*1.75**(i.lv-1);(s.blast?t.en.filter(u=>Math.hypot(u.x-l.x,u.y-l.y)<s.blast):[l]).forEach(u=>{u.hp-=h,s.slow&&(u.slow=s.slow)}),t.sh.push({x:r,y:a,u:l.x,v:l.y,t:1,k:i.k})}for(let i of t.en)i.hp<=0&&i.pay&&(t.coins+=i.pay,Ee(t,"point",i.x,i.y,{n:1+t.coins%7,quiet:!0}));t.en=t.en.filter(i=>i.hp>0),t.sh.forEach(i=>{i.t-=e*6}),t.sh=t.sh.filter(i=>i.t>0)},draw(t,e){e.r(312,45,80,30,t.fast?"#ffd34d":"#2b2b38",10),e.t(t.fast?"Fast":"Go fast",352,66,17,t.fast?"#1d1636":"#fff"),e.r(0,80,400,550,"#2c5a38"),nt(88,n=>{let i=n%8,s=Math.floor(n/8);(i+s)%2&&e.r(i*50,80+s*50,50,50,"rgba(255,255,255,.05)")}),t.road.forEach(n=>{let[i,s]=n.split(",").map(Number);s>=0&&s<11&&e.r(i*50,80+s*50,50,50,"#8d7452")}),t.en.forEach(n=>{n.x!==void 0&&(e.b(n.x,n.y,n.w,n.w,n.i),n.slow>0&&e.f(n.x-n.w/2,n.y-n.w/2,n.w,n.w,"#bfeaff",6),e.r(n.x-15,n.y-n.w/2-9,30,5,"#1a1a22",2),e.r(n.x-15,n.y-n.w/2-9,30*dt(n.hp/n.max,0,1),5,"#7dff9a",2))}),t.tw.forEach(n=>{let i=ki(n.c),s=Ui(n.r);e.b(i,s,42,42,ur[n.k].i),e.l([[i,s],[i+Math.cos(n.a)*21,s+Math.sin(n.a)*21]],9,"#1d1636"),nt(n.lv,r=>e.o(i-(n.lv-1)*4.5+r*9,s+14,3,"#fff"))}),t.sh.forEach(n=>{e.g.globalAlpha=n.t,e.l([[n.x,n.y],[n.u,n.v]],n.k===2?6:3,["#ffe94d","#bfeaff","#ff8a3d","#e9a0ff"][n.k]),n.k===2&&e.o(n.u,n.v,52*(1-n.t*.5),"rgba(255,138,61,.45)"),e.g.globalAlpha=1}),e.r(0,630,400,70,"#17171f"),ur.forEach((n,i)=>{let s=i*100+3,r=t.coins>=n.cost;e.r(s,638,94,58,i===t.kind?"#ffd34d":"#2b2b38",13),e.b(s+18,667,25,25,n.i),e.t(n.name,s+62,663,18,i===t.kind?"#1d1636":"#fff"),e.t(String(n.cost),s+62,685,17,i===t.kind?"#1d1636":r?"#ffd34d":"#ff9a9e")}),e.coin(22,102,11),e.t(String(t.coins),38,110,23,"#fff",1,"left"),e.lives(t.lives,5,102),!t.left&&!t.en.length&&e.t(`Wave ${t.wave+1} in ${Math.ceil(Math.max(0,t.clock))}`,200,612,23,"#fff",1)},bot(t,e,n){if(e.down){e.down=!1;return}if((t.w=(t.w||0)-n)>0)return;t.w=.3;let i=[0,0,1,3,2][t.tw.length%5],s=t.tw.length>6&&[...t.tw].filter(a=>a.lv<4).sort((a,o)=>a.lv-o.lv||a.k-o.k)[0];if(s&&t.coins>=Cs.up(s)){e.x=ki(s.c),e.y=Ui(s.r),e.down=!0;return}if(t.tw.length>16||t.coins<ur[i].cost)return;if(t.kind!==i){e.x=i*100+50,e.y=670,e.down=!0;return}let r=null;for(let a=0;a<8;a++)for(let o=0;o<11;o++){if(t.road.has(`${a},${o}`)||t.tw.some(h=>h.c===a&&h.r===o))continue;let l=0;for(let h=0;h<t.len;h+=25){let u=Cs.pos(t,h);Math.hypot(u[0]-ki(a),u[1]-Ui(o))<ur[i].range&&l++}(!r||l>r.n)&&(r={n:l,c:a,r:o})}r&&(e.x=ki(r.c),e.y=Ui(r.r),e.down=!0)}},ts={revive(t){t.shots=3,t.aim=null},id:"golf",name:"Block Golf",tip:"Pull back and let go to putt. Every hole gives you 2 more shots.",unit:"holes",good:7,make(t){t.shots=4,t.no=0,ts.hole(t)},hole(t){t.no++,t.used=0,t.b={x:200,y:610,vx:0,vy:0},t.h={x:60+t.r()*280,y:135+t.r()*40};let e=Math.min(4,1+Math.floor(t.no/2));t.w=nt(e,i=>{let s=110+t.r()*Math.min(150,50+t.no*9);return{x:t.r()<.5?20+s/2:380-s/2,y:250+(i+.5)*(290/e)+(t.r()-.5)*20,w:s,h:24,i:i*3+t.no,move:t.no>3&&t.r()<.4?40+t.r()*50:0,ph:t.r()*6}}),t.w.forEach(i=>{i.x0=i.move?dt(i.x,25+i.w/2+i.move,375-i.w/2-i.move):i.x,i.x=i.x0});let n=(i,s,r)=>Math.hypot(i-t.h.x,s-t.h.y)>r&&Math.hypot(i-200,s-610)>r;t.sand=[],t.bump=[],t.no>1&&nt(1+(t.no>5),()=>{let i=70+t.r()*260,s=180+t.r()*370;n(i,s,75)&&t.sand.push({x:i,y:s,q:26+t.r()*14})}),t.no>2&&e<4&&nt(e,i=>{let s=60+t.r()*280,r=250+i*(290/e);t.r()<.6&&n(s,r,62)&&t.bump.push({x:s,y:r,q:13})})},roll(t,e,n,i){for(let s=0;s<4;s++){let r=i/4,a=Math.exp((t.sand.some(h=>Math.hypot(e.x-h.x,e.y-h.y)<h.q)?-5:-1.15)*r);e.x+=e.vx*r,e.y+=e.vy*r,e.vx*=a,e.vy*=a;let o=!1;e.x<29&&(e.x=29,e.vx=Math.abs(e.vx)*.85,o=!0),e.x>371&&(e.x=371,e.vx=-Math.abs(e.vx)*.85,o=!0),e.y<99&&(e.y=99,e.vy=Math.abs(e.vy)*.85,o=!0),e.y>651&&(e.y=651,e.vy=-Math.abs(e.vy)*.85,o=!0);for(let h of t.w){let u=h.x0+(h.move?Math.sin(n*1.3+h.ph)*h.move:0),c=dt(e.x,u-h.w/2,u+h.w/2),f=dt(e.y,h.y-12,h.y+12),d=e.x-c,p=e.y-f,y=Math.hypot(d,p);if(y>=9)continue;if(y<.01){e.y=h.y+(e.y<h.y?-21.1:21.1),e.vy=-e.vy*.8;continue}let g=d/y,m=p/y,b=e.vx*g+e.vy*m;e.x=c+g*9,e.y=f+m*9,b<0&&(e.vx-=1.8*b*g,e.vy-=1.8*b*m,o=o||b<-40)}for(let h of t.bump){let u=e.x-h.x,c=e.y-h.y,f=Math.hypot(u,c)||1;if(f<h.q+9){let d=u/f,p=c/f,y=e.vx*d+e.vy*p;if(e.x=h.x+d*(h.q+9.1),e.y=h.y+p*(h.q+9.1),y<0){e.vx-=2*y*d,e.vy-=2*y*p;let g=Math.hypot(e.vx,e.vy),m=Math.min(800,g+60)/(g||1);e.vx*=m,e.vy*=m,o=!0}}}let l=Math.hypot(e.vx,e.vy);if(Math.hypot(e.x-t.h.x,e.y-t.h.y)<16&&l<460)return"in";o&&(e.hits=(e.hits||0)+1)}return Math.hypot(e.vx,e.vy)<14?(e.vx=e.vy=0,"stop"):""},step(t,e,n){if(t.w.forEach(a=>{a.x=a.x0+(a.move?Math.sin(t.t*1.3+a.ph)*a.move:0)}),t.sink){(t.sink-=e)<=0&&(t.sink=0,ts.hole(t));return}if(t.b.vx||t.b.vy){let a=t.b.hits||0,o=ts.roll(t,t.b,t.t,e);if((t.b.hits||0)>a&&Ee(t,"hit",t.b.x,t.b.y,{quiet:!0}),o==="in"){t.score++;let l=t.used===1;t.shots+=l?3:2,t.sink=.9,t.b.x=t.h.x,t.b.y=t.h.y,t.b.vx=t.b.vy=0,Ee(t,"big",t.h.x,t.h.y+40,{text:l?"Hole in one! +3":"In! +2 shots"})}else o==="stop"&&!t.shots&&Lt(t,t.b.x,t.b.y,"No shots left. Try bouncing off the walls.");return}let i=ts.roll(t,t.b,t.t,1e-4);if(t.b.vx=t.b.vy=0,n.tap&&n.y>60&&(t.aim={x:n.x,y:n.y,u:n.x,v:n.y}),!t.aim)return;if(n.down){t.aim.u=n.x,t.aim.v=n.y;return}let[s,r]=ts.pow(t);t.aim=null,!(Math.hypot(s,r)<60)&&(t.b.vx=s,t.b.vy=r,t.shots--,t.used++,Ee(t,"hit",t.b.x,t.b.y))},pow(t){let e=t.aim.x-t.aim.u,n=t.aim.y-t.aim.v,i=Math.hypot(e,n)||1,s=Math.min(150,i)*6.2;return[e/i*s,n/i*s]},draw(t,e){if(e.r(8,78,384,594,"#6b4a2c",18),e.r(20,90,360,570,"#3a9a50",10),nt(6,n=>e.r(20,90+n*95,360,47,"rgba(255,255,255,.045)")),t.sand.forEach(n=>{e.o(n.x,n.y,n.q,"#e8cf8f"),nt(6,i=>e.o(n.x+Math.cos(i*2)*n.q*.55,n.y+Math.sin(i*2)*n.q*.55,1.6,"#b99a55"))}),t.bump.forEach(n=>{e.o(n.x,n.y,n.q,"#fff"),e.o(n.x,n.y,n.q-4,"#ff5a9b")}),e.o(t.h.x,t.h.y,16,"#14141c"),e.l([[t.h.x,t.h.y],[t.h.x,t.h.y-42]],3,"#fff"),e.p([[t.h.x+1,t.h.y-43],[t.h.x+25,t.h.y-34],[t.h.x+1,t.h.y-25]],"#ff5a5f"),t.w.forEach(n=>e.b(n.x,n.y,n.w,n.h,n.i)),(!t.sink||t.sink>.6)&&e.o(t.b.x,t.b.y,t.sink?9*dt((t.sink-.6)/.3,0,1):9,"#fff"),t.aim){let[n,i]=ts.pow(t),s=Math.hypot(n,i);s>60&&(nt(9,r=>e.o(t.b.x+n/s*(r+1)*s*.02,t.b.y+i/s*(r+1)*s*.02,4.4-r*.3,"#fff")),e.r(130,676,140,10,"#3a3a46",5),e.r(130,676,140*s/930,10,s>700?"#ff5a5f":"#ffd34d",5))}e.t(`${t.shots} shot${t.shots===1?"":"s"}`,384,66,21,t.shots<2?"#ff9a9e":"#fff",0,"right")},bot(t,e,n){if(e.down){t.go&&(t.w2-=n)<0?(e.down=!1,t.go=null):t.go&&(e.x=200-t.go[0],e.y=400-t.go[1]);return}if(t.sink||t.b.vx||t.b.vy||t.aim)return;let i=null;for(let r=0;r<6.28;r+=.07)for(let a of[55,80,105,130,150]){let o={x:t.b.x,y:t.b.y,vx:Math.cos(r)*a*6.2,vy:Math.sin(r)*a*6.2},l=t.t+.12,h="",u=0;for(;!h&&u++<260;)l+=n,h=ts.roll(t,o,l,n);let c=h==="in"?-1e3+u*.1:Math.hypot(o.x-t.h.x,o.y-t.h.y);(!i||c<i.v)&&(i={v:c,a:r,p:a})}let s=(t.r()-.5)*.05;t.go=[Math.cos(i.a+s)*i.p,Math.sin(i.a+s)*i.p],t.w2=.09,e.x=200,e.y=400,e.down=!0}},fr=[28,38,50,64,80,96,114,134,156,180],ua=190,Bo=672,zo=t=>t<0?40:fr[t],e1=t=>(t.n=(t.n||0)+1)>6&&t.r()<.09?-1:Math.floor(t.r()*Math.min(5,3+t.big/3)),dr={revive(t){t.all.filter(e=>e.bounds.min.y<ua+190).forEach(e=>{e.gone=!0,kn.default.Composite.remove(t.wd,e)}),t.all=t.all.filter(e=>!e.gone),t.high=0},id:"drop",colors:!0,name:"Drop and Join",tip:"Drag and let go to drop. Two the same join into a bigger one.",unit:"points",good:900,make(t){t.e=kn.default.Engine.create(),t.e.gravity.y=1.5;let e={isStatic:!0,friction:.4};t.wd=t.e.world,kn.default.Composite.add(t.wd,[kn.default.Bodies.rectangle(200,Bo+30,460,60,e),kn.default.Bodies.rectangle(-5,350,60,1e3,e),kn.default.Bodies.rectangle(405,350,60,1e3,e)]),t.all=[],t.x=200,t.now=0,t.nx=Math.floor(t.r()*3),t.cd=.3,t.high=0,t.big=0},add(t,e,n,i){let s=kn.default.Bodies.rectangle(n,i,zo(e),zo(e),{chamfer:{radius:zo(e)*.22},friction:.25,restitution:.12,density:.001,slop:.02});return s.k=e,s.age=0,t.all.push(s),kn.default.Composite.add(t.wd,s),s},step(t,e,n){t.cd-=e;let i=zo(t.now)/2;(n.down||n.up)&&(t.x=n.x),t.x=dt(t.x,27+i,373-i),n.up&&t.cd<=0&&n.y>60&&(dr.add(t,t.now,t.x,130).angle=0,Ee(t,"tap"),t.now=t.nx,t.nx=e1(t),t.cd=.45),kn.default.Engine.update(t.e,1e3/60);let s=t.e.pairs.list.filter(a=>a.isActive).map(a=>[a.bodyA.parent,a.bodyB.parent]).filter(([a,o])=>a!==o&&a.k!==void 0&&o.k!==void 0&&(a.k===o.k||a.k<0||o.k<0));for(let[a,o]of s){if(a.gone||o.gone)continue;a.gone=o.gone=!0,kn.default.Composite.remove(t.wd,a),kn.default.Composite.remove(t.wd,o);let l=(a.position.x+o.position.x)/2,h=(a.position.y+o.position.y)/2,u=a.k<0||o.k<0,c=Math.max(a.k,o.k)+1,f=(c+1)*(c+2)/2;if(t.score+=f,c<fr.length){let d=fr[c]/2,p=dr.add(t,c,dt(l,26+d,374-d),Math.min(h,Bo-d));p.age=.5,p.pop=1,kn.default.Body.setAngle(p,a.angle),kn.default.Body.setVelocity(p,{x:0,y:-1.5})}c>t.big&&(t.big=c),Ee(t,c>5||u?"big":"point",l,h,u?{text:"Wild!"}:c>5?{text:`+${f}`,n:c}:{n:c})}t.all=t.all.filter(a=>!a.gone);let r=!1;for(let a of t.all)a.age+=e,a.pop=Math.max(0,(a.pop||0)-e*5),a.age>1.1&&a.bounds.min.y<ua&&(r=!0);t.high=r?t.high+e:0,t.high>1.6&&Lt(t,200,ua,"The pile went over the line. Keep big ones at the bottom.")},draw(t,e){e.r(25,ua-60,350,Bo-ua+60,"rgba(255,255,255,.08)",8),nt(18,n=>e.r(30+n*19.6,ua-1,11,3,t.high>0&&Math.floor(t.t*8)%2?"#ff5a5f":"rgba(255,255,255,.55)")),t.all.forEach(n=>{let i=zo(n.k)*(1+n.pop*.12);if(n.k<0)return dr.wild(t,e,n.position.x,n.position.y,n.angle);e.b(n.position.x,n.position.y,i,i,n.k*2%13,n.angle,n.pop>.4),e.t(String(n.k+1),n.position.x,n.position.y+i*.16,i*.44,"#fff",1)}),t.over||(e.r(t.x-1,130,2,Bo-130,"rgba(255,255,255,.2)"),e.g.globalAlpha=t.cd>0?.4:1,t.now<0?dr.wild(t,e,t.x,130,0):(e.b(t.x,130,fr[t.now],fr[t.now],t.now*2%13),e.t(String(t.now+1),t.x,130+fr[t.now]*.16,fr[t.now]*.44,"#fff",1)),e.g.globalAlpha=1),e.t("Next",336,64,17,"#c9c6d8",0,"right"),t.nx<0?dr.wild(t,e,362,58,0):(e.b(362,58,30,30,t.nx*2%13),e.t(String(t.nx+1),362,64,17,"#fff",1))},wild(t,e,n,i,s){e.b(n,i,38,38,Math.floor(t.t*7),s,1),e.sym(3,n,i,9)},bot(t,e){if(e.down){e.down=!1;return}if(t.cd>0)return;let n=s=>t.all.filter(r=>r.bounds.max.x>s-8&&r.bounds.min.x<s+8).sort((r,a)=>r.bounds.min.y-a.bounds.min.y)[0],i=null;for(let s=45;s<=355;s+=10){let r=n(s),a=(r?r.bounds.min.y:Bo)+(t.now<0?r?r.k*70:0:r?.k===t.now?260:r?-Math.abs(r.k-t.now)*14:0)-s*.12;(!i||a>i.v)&&(i={v:a,x:s})}e.x=i.x,e.y=300,e.down=!0}}});var Vf,xh,pr,Gf,_0=kt(()=>{m0();x0();v0();Vf=[Di,p0,yh,Ni,d0,Oo,f0,y0,Uo,g0],xh=[un,Wf,Cs,ts,dr],pr=[...Vf,...xh],Gf=t=>xh.some(e=>e.id===t)});function b0(t){let e=!1,n=null,i="plain",s=new Map,r={},a=null,o="",l="fx-confetti",h=[],u=[],c=(p,y,g,m,b)=>{n.beginPath(),n.roundRect(p,y,g,m,Math.min(b,g/2,m/2))};function f(p,y,g){let m=`${p}|${y}|${g}|${e}`,b=s.get(m);if(b)return b;s.size>500&&s.clear(),b=document.createElement("canvas"),b.width=y*2,b.height=g*2;let v=b.getContext("2d"),_=r[p]||=Ri(i,t[p]),w=y/g,M=Math.min(184,480/w),x=M*w,S=Math.min(y,g)*.4;v.beginPath(),v.roundRect(0,0,y*2,g*2,S),v.clip(),e&&i!=="plain"&&(v.fillStyle=t[p],v.fillRect(0,0,y*2,g*2),v.globalAlpha=.3),v.drawImage(_,(480-x)/2,(184-M)/2,x,M,0,0,y*2,g*2),v.globalAlpha=1;let A=Math.min(y,g)*.2;return v.fillStyle="rgba(255,255,255,.26)",v.fillRect(0,0,y*2,A),v.fillStyle="rgba(20,14,44,.26)",v.fillRect(0,g*2-A,y*2,A),s.set(m,b),b}let d={C:t,get g(){return n},use(p,y){n=p,e=!!y.colors},dress(p){p.skin!==i&&(i=p.skin,s.clear(),r={}),p.bg!==o&&(o=p.bg,a=bo(o)),l=p.fx},b(p,y,g,m,b,v=0,_=0){if(g<1||m<1)return;let w=f((b%t.length+t.length)%t.length,Math.round(g),Math.round(m));n.save(),n.translate(p,y),v&&n.rotate(v),n.drawImage(w,-g/2,-m/2,g,m),_&&(c(-g/2,-m/2,g,m,Math.min(g,m)*.2),n.strokeStyle="#fff",n.lineWidth=Math.max(2,Math.min(g,m)*.08),n.stroke()),n.restore()},r(p,y,g,m,b,v=0){n.fillStyle=b,v?(c(p,y,Math.max(0,g),m,v),n.fill()):n.fillRect(p,y,g,m)},f(p,y,g,m,b,v=0){n.strokeStyle=b,n.lineWidth=2.5,c(p,y,g,m,v),n.stroke()},o(p,y,g,m,b=1){n.fillStyle=m,n.beginPath(),n.ellipse(p,y,Math.max(0,g),Math.max(0,g*b),0,0,7),n.fill()},ring(p,y,g,m,b){n.strokeStyle=b,n.lineWidth=m,n.beginPath(),n.arc(p,y,g,0,7),n.stroke()},l(p,y,g){n.strokeStyle=g,n.lineWidth=y,n.lineCap=n.lineJoin="round",n.beginPath(),p.forEach(([m,b])=>n.lineTo(m,b)),n.stroke()},p(p,y){n.fillStyle=y,n.beginPath(),p.forEach(([g,m])=>n.lineTo(g,m)),n.closePath(),n.fill()},t(p,y,g,m,b,v=0,_="center"){n.font=`${m}px "Lilita One",Nunito,sans-serif`,n.textAlign=_,v&&(n.strokeStyle="rgba(20,14,44,.6)",n.lineWidth=m*.16,n.lineJoin="round",n.strokeText(p,y,g)),n.fillStyle=b,n.fillText(p,y,g)},sym(p,y,g,m){let b="rgba(20,14,44,.55)",v=(_,w)=>{p===0?d.o(y,g,_,w):p===1?d.p([[y,g-_*1.15],[y+_*1.1,g+_*.8],[y-_*1.1,g+_*.8]],w):p===2?d.r(y-_*.88,g-_*.88,_*1.76,_*1.76,w):d.p([[y,g-_*1.2],[y+_*1.2,g],[y,g+_*1.2],[y-_*1.2,g]],w)};v(m*1.28,b),v(m,"#fff")},coin(p,y,g=12){d.r(p-g,y-g,g*2,g*2,"#d99a1c",g*.55),d.r(p-g,y-g,g*2,g*1.75,"#ffd34d",g*.55),d.t("B",p,y+g*.45,g*1.4,"#1d1636")},lives(p,y,g=72){for(let m=0;m<y;m++)d.r(382-m*21,g-8,14,14,m<p?"#ff5a5f":"#4a4a58",4)},back(p,y,g){if(n.fillStyle="#000",n.fillRect(0,0,p,y),!a||o==="bg-black")return;let m=Math.max(p/512,y/1024),b=512*m,v=1024*m,_=(g*(ah[o]||0)%1+1)%1*v;for(let w of[_-v,_])n.drawImage(a,(p-b)/2,w,b,v+1);n.fillStyle="rgba(0,0,0,.3)",n.fillRect(0,0,p,y)},clear(){h=[],u=[]},burst(p,y,g,m=1){let b=ra[l]||ra["fx-confetti"],v=b.colors||t;for(let _=0;_<Math.min(70,g*Math.sqrt(b.more||1));_++){let w=Math.random()*6.28,M=(.3+Math.random()*.7)*(b.speed||7)*24*m;h.push({x:p,y,vx:Math.cos(w)*M,vy:Math.sin(w)*M-(b.up||4)*18,g:(b.grav??9)*40,a:Math.random()*6,va:b.shape==="flame"?0:(Math.random()-.5)*9,t:1,life:(b.life||1.3)*.6,s:(b.size||.2)*44,c:v[_%v.length],o:aa[b.shape]||aa.box})}h.length>260&&h.splice(0,h.length-260)},word(p,y,g,m="#ffd34d",b=27){u.push({t:p,x:Math.max(70,Math.min(330,y)),y:g,c:m,size:b,a:1}),u.length>6&&u.shift()},after(p){for(let y of h)y.t-=p/y.life,y.vy+=y.g*p,y.x+=y.vx*p,y.y+=y.vy*p,y.a+=y.va*p,!(y.t<=0)&&(n.save(),n.translate(y.x,y.y),n.rotate(y.a),n.globalAlpha=Math.min(1,y.t*2),n.fillStyle=y.c,n.beginPath(),y.o.forEach(([g,m])=>n.lineTo(g*y.s,-m*y.s)),n.fill(),n.restore());h=h.filter(y=>y.t>0);for(let y of u)y.a-=p*1.1,y.y-=p*42,n.globalAlpha=Math.max(0,Math.min(1,y.a*2)),d.t(y.t,y.x,y.y,y.size,y.c,1);n.globalAlpha=1,u=u.filter(y=>y.a>0)}};return d}var M0=kt(()=>{sa();Mo()});function S0(){}function w0(t,e){vh=t,Rs?.onChange(e),mr("premNo").addEventListener("click",()=>{mr("prem").hidden=!0}),mr("premYes").addEventListener("click",()=>{_h&&(vh.premium=!0,nn(vh),mr("prem").hidden=!0,e())})}var _h,mr,vh,Rs,Hf,Xf=kt(()=>{Lo();_h=!1,mr=t=>document.getElementById(t),Rs=globalThis.MarshellisMoney??null,Hf=()=>Rs?Rs.has("premium"):_h&&!!vh.premium});function qf(t,e){let n={1:[],3:[],5:[],7:[]},i;for(let s of t.split(`
`).map(r=>r.trim()).filter(Boolean)){let r=/^# level ([1357])$/.exec(s);if(r){i=Number(r[1]);continue}if(!i)throw new Error(`question bank: "${s}" is not under a level`);n[i].push(...e(s))}return n}function E0(t){let e=t.split("|").map(n=>n.trim());if(e.length!==6||e.some(n=>!n)||new Set(e.slice(1,5)).size!==4)throw new Error(`question bank: malformed line "${t}"`);return[{prompt:e[0],answer:e[1],distractors:e.slice(2,5),how:e[5]}]}function xn(t,e,n){let i=new Set,s=0;for(;i.size<3&&s++<50;){let a=at(t,1,n)*(t()<.5?-1:1);e+a!==e&&e+a>=0&&i.add(e+a)}let r=1;for(;i.size<3;)i.add(e+n+r++);return[...i].map(String)}function l1(t,e){let n=[...e].filter(s=>"aeiou".includes(s));return[[...e].filter(s=>!"aeiou".includes(s)),n].filter(s=>s.length).map(s=>C0(t,s).join("").toUpperCase()).join(" + ")}function T0(t,e,n){let{prompt:i,answer:s,distractors:r,how:a}=Ps(n,t[R0(e)]);return{prompt:i,answer:s,distractors:r,how:a}}var n1,i1,s1,r1,a1,o1,$f,FA,OA,at,Ps,C0,R0,c1,P0,h1,u1,f1,Yf,d1,p1,A0,I0,L0=kt(()=>{n1=`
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
`,i1=`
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
`,s1=`
# level 1
cat dog sun hat frog milk tree book fish bird cake ball duck moon star rain snow boat bike lamp hand foot nose door king ring sock ship drum crab goat lion wolf bear corn plum leaf farm barn road hill pond sand wave kite jump swim walk read play sing blue pink gold five nine good kind fast slow warm cold park home desk bell coat
# level 3
planet garden rabbit pencil castle bridge island winter summer spring orange yellow purple silver turtle monkey dragon spider flower forest river ocean valley desert window kitchen blanket pillow basket bucket ladder hammer button ribbon pocket jacket mitten helmet cookie butter cheese carrot tomato potato banana cherry market school friend family mother doctor farmer driver teacher letter number circle square puzzle rocket engine
# level 5
adventure mountain triangle library yesterday beautiful kingdom gravity dinosaur elephant crocodile butterfly hurricane lightning telescope submarine vegetable breakfast chocolate birthday newspaper calendar alphabet dictionary paragraph sentence question different important favorite wonderful dangerous excellent invisible delicious discover remember imagine celebrate decorate explore continue measure position century thousand multiply fraction rectangle continent hemisphere volcano earthquake waterfall wilderness treasure festival orchestra trumpet umbrella furniture backpack
# level 7
knowledge environment separate government independent temperature restaurant definitely rhythm conscience schedule mathematics laboratory atmosphere photograph encyclopedia architecture civilization democracy constitution parliament refrigerator thermometer electricity technology communication pronunciation imagination organization opportunity responsibility extraordinary particularly approximately immediately unfortunately embarrass accommodate recommend exaggerate acquaintance miscellaneous questionnaire entrepreneur bureaucracy hypothesis metaphor synonym biography autobiography chronological circumference perpendicular parallel equilibrium phenomenon privilege maintenance guarantee colonel lieutenant conscious curiosity vocabulary
`;r1=qf(n1,E0),a1=qf(i1,E0),o1=qf(s1,t=>t.split(/\s+/)),$f=[{id:"math.add",subject:"math",label:"Addition",grades:[1,4],prereqs:[],ask:!0},{id:"math.sub",subject:"math",label:"Subtraction",grades:[1,4],prereqs:["math.add"],ask:!0},{id:"math.mul",subject:"math",label:"Multiplication",grades:[3,6],prereqs:["math.add"],ask:!0},{id:"math.div",subject:"math",label:"Division",grades:[3,6],prereqs:["math.mul"],ask:!0},{id:"math.frac",subject:"math",label:"Comparing fractions",grades:[4,7],prereqs:["math.div"],ask:!0},{id:"math.pct",subject:"math",label:"Percentages",grades:[6,8],prereqs:["math.frac"],ask:!0},{id:"math.eq",subject:"math",label:"Solving for x",grades:[5,8],prereqs:["math.sub"],ask:!0},{id:"math.place",subject:"math",label:"Place value",grades:[2,4],prereqs:[],ask:!0},{id:"math.word",subject:"math",label:"Word problems",grades:[2,6],prereqs:["math.add"],ask:!0},{id:"math.worksheet",subject:"math",label:"Math worksheets",grades:[1,8],prereqs:[],ask:!1,game:"math-packet"},{id:"logic.seq",subject:"logic",label:"Number patterns",grades:[1,8],prereqs:[],ask:!0},{id:"logic.grid",subject:"logic",label:"Logic grids",grades:[1,8],prereqs:[],ask:!1,game:"logic-grid"},{id:"logic.sudoku",subject:"logic",label:"Sudoku",grades:[1,8],prereqs:[],ask:!1,game:"sudoku"},{id:"logic.kenken",subject:"logic",label:"KenKen",grades:[3,8],prereqs:["math.mul"],ask:!1,game:"kenken"},{id:"language.unscramble",subject:"language",label:"Spelling",grades:[1,8],prereqs:[],ask:!0},{id:"language.vocab",subject:"language",label:"Vocabulary",grades:[1,8],prereqs:[],ask:!0},{id:"science.facts",subject:"science",label:"Science",grades:[1,8],prereqs:[],ask:!0},{id:"language.wordsearch",subject:"language",label:"Word search",grades:[1,8],prereqs:[],ask:!1,game:"word-search"},{id:"language.typing",subject:"language",label:"Typing",grades:[1,8],prereqs:[],ask:!1,game:"typing"},{id:"spatial.turns",subject:"spatial",label:"Turns and directions",grades:[1,8],prereqs:[],ask:!0},{id:"spatial.shapes",subject:"spatial",label:"Shapes and space",grades:[1,8],prereqs:[],ask:!0},{id:"spatial.maze",subject:"spatial",label:"Mazes",grades:[1,8],prereqs:[],ask:!1,game:"maze"}],FA=new Map($f.map(t=>[t.id,t])),OA=new Map($f.filter(t=>t.game).map(t=>[t.game,t.id])),at=(t,e,n)=>e+Math.floor(t()*(n-e+1)),Ps=(t,e)=>e[Math.floor(t()*e.length)];C0=(t,e)=>{let n=[...e];for(let i=n.length-1;i>0;i--){let s=at(t,0,i);[n[i],n[s]]=[n[s],n[i]]}return n};R0=t=>t>=7?7:t>=5?5:t>=3?3:1;c1=["Maya","Leo","Zoe","Sam","Ava","Noah","Mia","Eli"],P0=["apples","stickers","marbles","cards","cookies","coins"],h1=(t,e)=>{let[n,i]=t>=e?[t,e]:[e,t];if(i<=10)return`Start at ${n} and count up ${i}: ${n} + ${i} = ${t+e}.`;let s=i-i%10;return i%10?`Add in two jumps: ${n} + ${s} = ${n+s}, then ${n+s} + ${i%10} = ${t+e}.`:`Add the tens: ${n} + ${i} = ${t+e}.`},u1=(t,e)=>{if(e<=10)return`Start at ${t} and count back ${e}: ${t} \u2212 ${e} = ${t-e}.`;let n=e-e%10;return e%10?`Take away in two jumps: ${t} \u2212 ${n} = ${t-n}, then ${t-n} \u2212 ${e%10} = ${t-e}.`:`Take away the tens: ${t} \u2212 ${e} = ${t-e}.`},f1=(t,e)=>e>10?`Split it: ${t} \xD7 10 = ${t*10} and ${t} \xD7 ${e-10} = ${t*(e-10)}. Together ${t*e}.`:`${t} \xD7 ${e} is ${e} more than ${t-1} \xD7 ${e}: ${(t-1)*e} + ${e} = ${t*e}.`,Yf={"math.word":(t,e,n)=>{let i=Ps(t,c1),s=Ps(t,n),r=e<=2?10:e<=4?40:120,a=at(t,0,e>=3?3:1);if(a===0){let h=at(t,3,r),u=at(t,2,r);return{prompt:`${i} has ${h} ${s} and gets ${u} more. How many ${s} now?`,answer:String(h+u),distractors:xn(t,h+u,3),how:`\u201CGets more\u201D means add: ${h} + ${u} = ${h+u}.`}}if(a===1){let h=at(t,6,r),u=at(t,1,h-1);return{prompt:`${i} has ${h} ${s} and gives away ${u}. How many are left?`,answer:String(h-u),distractors:xn(t,h-u,3),how:`\u201CGives away\u201D means take away: ${h} \u2212 ${u} = ${h-u}.`}}if(a===2){let h=at(t,2,9),u=at(t,2,e>=5?12:9);return{prompt:`${i} has ${h} bags with ${u} ${s} in each. How many ${s} in all?`,answer:String(h*u),distractors:xn(t,h*u,Math.max(3,h)),how:`${h} equal groups of ${u} means multiply: ${h} \xD7 ${u} = ${h*u}.`}}let o=at(t,2,9),l=at(t,2,12);return{prompt:`${i} shares ${o*l} ${s} equally among ${o} friends. How many does each friend get?`,answer:String(l),distractors:xn(t,l,3),how:`Sharing equally means divide: ${o*l} \xF7 ${o} = ${l}.`}},"math.place":(t,e)=>{let n=e<=2?2:e<=3?3:4,i=at(t,10**(n-1),10**n-1),s=String(i),r=at(t,0,n-1),a=["ones","tens","hundreds","thousands"],o=a[n-1-r];return{prompt:`In ${i}, which digit is in the ${o} place?`,answer:s[r],distractors:[...new Set([...s].filter(l=>l!==s[r]).concat(["0","7","3","9"].filter(l=>l!==s[r])))].slice(0,3),how:`Count places from the right: ${a.slice(0,n).join(", ")}. The ${o} digit of ${i} is ${s[r]}.`}},"language.vocab":(t,e)=>T0(a1,e,t),"science.facts":(t,e)=>T0(r1,e,t),"math.add":(t,e)=>{let n=e<=1?10:e===2?50:e===3?500:5e3,i=at(t,1,n),s=at(t,1,n),r=i+s;return{prompt:`${i} + ${s} = ?`,answer:String(r),distractors:xn(t,r,Math.max(2,Math.round(n/10))),how:h1(i,s)}},"math.sub":(t,e)=>{let n=e<=1?12:e===2?50:e===3?500:5e3,i=at(t,Math.ceil(n/4),n),s=at(t,1,i),r=i-s;return{prompt:`${i} \u2212 ${s} = ?`,answer:String(r),distractors:xn(t,r,Math.max(2,Math.round(n/10))),how:u1(i,s)}},"math.mul":(t,e)=>{let n=at(t,2,e<=3?9:12),i=at(t,2,e>=5?25:e===4?12:9),s=n*i;return{prompt:`${n} \xD7 ${i} = ?`,answer:String(s),distractors:xn(t,s,Math.max(3,n)),how:f1(n,i)}},"math.div":(t,e)=>{let n=at(t,2,e<=3?9:12),i=at(t,2,e>=5?20:12),s=n*i;return{prompt:`${s} \xF7 ${n} = ?`,answer:String(i),distractors:xn(t,i,3),how:`Think ${n} times what makes ${s}: ${n} \xD7 ${i} = ${s}.`}},"math.frac":t=>{let e,n,i,s;do n=at(t,2,9),s=at(t,2,9),e=at(t,1,n-1),i=at(t,1,s-1);while(e*s===i*n);let r=e*s>i*n;return{prompt:`Which is larger: ${e}/${n} or ${i}/${s}?`,answer:r?`${e}/${n}`:`${i}/${s}`,distractors:[r?`${i}/${s}`:`${e}/${n}`,"They are equal","Cannot tell"],how:`Give them the same bottom number: ${e}/${n} = ${e*s}/${n*s} and ${i}/${s} = ${i*n}/${n*s}.`}},"math.pct":t=>{let e=Ps(t,[5,10,20,25,30,40,50,60,75]),n=20*at(t,1,15),i=e*n/100;return{prompt:`What is ${e}% of ${n}?`,answer:String(i),distractors:xn(t,i,Math.max(2,Math.round(i/4))),how:`${e}% means ${e} out of every 100: ${n} \xD7 ${e} \xF7 100 = ${i}.`}},"math.eq":(t,e)=>{if(e>=7&&t()<.5){let s=at(t,2,9),r=at(t,2,12);return{prompt:`${s}x = ${s*r}. What is x?`,answer:String(r),distractors:xn(t,r,3),how:`Divide both sides by ${s}: x = ${s*r} \xF7 ${s} = ${r}.`}}let n=at(t,2,30),i=at(t,1,30);return{prompt:`x + ${n} = ${i+n}. What is x?`,answer:String(i),distractors:xn(t,i,4),how:`Take ${n} from both sides: x = ${i+n} \u2212 ${n} = ${i}.`}},"logic.seq":(t,e)=>{if(e>=5&&t()<.4){let a=at(t,1,4),o=at(t,2,3),l=[0,1,2,3].map(u=>a*o**u),h=a*o**4;return{prompt:`What comes next? ${l.join(", ")}, \u2026`,answer:String(h),distractors:xn(t,h,a*o),how:`Each number is ${o} times the one before: ${a*o**3} \xD7 ${o} = ${h}.`}}let n=at(t,1,20),i=at(t,2,e>=4?12:5),s=[0,1,2,3].map(a=>n+i*a),r=n+i*4;return{prompt:`What comes next? ${s.join(", ")}, \u2026`,answer:String(r),distractors:xn(t,r,i),how:`It goes up by ${i} each time: ${n+i*3} + ${i} = ${r}.`}},"language.unscramble":(t,e)=>{let n=o1[R0(e)],i=Ps(t,n),s=C0(t,n.filter(r=>r!==i)).sort((r,a)=>Math.abs(r.length-i.length)-Math.abs(a.length-i.length)).slice(0,3);return{prompt:`Unscramble the word: ${l1(t,i)}`,answer:i,distractors:s,key:i,how:`It is spelled ${[...i].join("-")}.`}},"spatial.turns":(t,e)=>{let n=Ps(t,d1),i=at(t,0,3),s=["north","east","south","west"],r=e<=2?1:e<=4?2:3,a=Array.from({length:r},()=>Ps(t,p1.slice(0,e<=2?2:3))),o=[i];for(let h of a)o.push((o[o.length-1]+h.by)%4);let l=s[o[r]];return{prompt:`A ${n} faces ${s[i]}. It turns ${a.map(h=>h.say).join(", then ")}. Which way does it face now?`,answer:l,distractors:s.filter(h=>h!==l),how:`Clockwise the order is north, east, south, west. ${o.map(h=>s[h]).join(" \u2192 ")}.`}},"spatial.shapes":(t,e)=>{if(e>=5&&t()<.5){let[a,o,l]=[at(t,2,6),at(t,2,6),at(t,2,e>=7?9:5)],h=a*o*l;return{prompt:`A box is ${a} cubes long, ${o} cubes wide and ${l} cubes tall. How many cubes fill it?`,answer:String(h),distractors:xn(t,h,a*2),how:`One layer is ${a} \xD7 ${o} = ${a*o} cubes, and there are ${l} layers: ${a*o} \xD7 ${l} = ${h}.`}}if(e>=3&&t()<.6){let a=at(t,2,9),o=at(t,2,9);return t()<.5?{prompt:`A rectangle is ${a} squares long and ${o} squares wide. How many squares cover it?`,answer:String(a*o),distractors:xn(t,a*o,a+1),how:`${o} rows of ${a} squares: ${o} \xD7 ${a} = ${a*o}.`}:{prompt:`A rectangle is ${a} steps long and ${o} steps wide. How many steps is it all the way around?`,answer:String(2*(a+o)),distractors:xn(t,2*(a+o),4),how:`Add all four sides: ${a} + ${o} + ${a} + ${o} = ${2*(a+o)}.`}}let n=Ps(t,A0.slice(0,e<=2?5:A0.length)),i=at(t,1,e<=2?3:5),s=n[1]*i,r=t()<.5?"sides":"corners";return{prompt:i===1?`How many ${r} does a ${n[0]} have?`:`How many ${r} do ${i} separate ${n[0]}s have in all?`,answer:String(s),distractors:xn(t,s,2),how:i===1?`A ${n[0]} has ${n[1]} sides and ${n[1]} corners.`:`One ${n[0]} has ${n[1]} ${r}, so ${i} have ${i} \xD7 ${n[1]} = ${s}.`}}},d1=["robot","turtle","pirate","penguin","knight","rover","fox","duck"],p1=[{say:"right",by:1},{say:"left",by:3},{say:"all the way to face backward",by:2}],A0=[["triangle",3],["square",4],["rectangle",4],["pentagon",5],["hexagon",6],["octagon",8]],I0=$f.filter(t=>t.ask&&t.id in Yf).map(({id:t,subject:e,label:n,grades:i})=>({id:t,subject:e,label:n,grades:i}))});function N0(t,e=Math.random,n=[]){let i=I0.filter(o=>t>=o.grades[0]&&t<=o.grades[1]),s=bh(e,i.filter(o=>o.subject==="math")),r=bh(e,i.filter(o=>o!==s[0])),a=[];for(let o of[s[0],...r].filter(Boolean).slice(0,Fi)){let l,h=0;do l=Yf[o.id](e,t,P0);while(h++<40&&(n.includes(l.key||l.prompt)||new Set([l.answer,...l.distractors]).size<3));a.push(Zf({prompt:l.prompt,answer:l.answer,how:l.how,key:l.key||l.prompt,subject:o.subject,choices:[...new Set([l.answer,...l.distractors])]},e))}return bh(e,a)}var Fi,D0,bh,Zf,Wo=kt(()=>{L0();Fi=2,D0={math:"Math",logic:"Patterns",language:"Words",science:"Science"},bh=(t,e)=>{let n=[...e];for(let i=n.length-1;i>0;i--){let s=Math.floor(t()*(i+1));[n[i],n[s]]=[n[s],n[i]]}return n},Zf=(t,e=Math.random)=>({...t,choices:bh(e,t.choices)})});function Ho(t,e,n){Mh=e,Sh=n,Go=!1,Hn.owe=!0,nn(Hn),Qe("quiz").hidden=!1,Qe("quizTop").textContent=t,Qe("quizStop").hidden=!0,Qe("quizNext").textContent="Got it",Hn.grade?F0():U0()}function U0(){Qe("quizCount").textContent="What grade are you in?",Qe("quizQ").textContent="This picks questions that fit you.",Qe("quizHow").hidden=Qe("quizNext").hidden=Qe("quizGrade").hidden=!0,Qe("quizBar").hidden=!0,Qe("quizA").className="eight",Qe("quizA").replaceChildren(...[1,2,3,4,5,6,7,8].map(t=>{let e=document.createElement("button");return e.textContent=t===1?"K or 1":t===8?"8 or up":t,e.dataset.grade=t,e.onclick=()=>{We.tap(),Hn.grade=t,nn(Hn),F0()},e}))}function F0(){fa=N0(Hn.grade,Math.random,Jf),Jf=[...Jf,...fa.map(t=>t.key)].slice(-60),gr=Vo=0,Kf=new Set,O0()}function O0(){let t=fa[gr];Qe("quizBar").hidden=!1,Qe("quizBar").innerHTML=Array.from({length:Fi},(e,n)=>`<i class="${n<Vo?"on":""}"></i>`).join(""),Qe("quizCount").textContent=gr<Fi?`Question ${gr+1} of ${Fi}`:"Try this one again",Qe("quizQ").textContent=t.prompt,Qe("quizHow").hidden=Qe("quizNext").hidden=!0,Qe("quizGrade").hidden=!1,Qe("quizGrade").textContent=`Change grade (now ${Hn.grade})`,Qe("quizA").className="",k0=performance.now()+450,Qe("quizA").replaceChildren(...t.choices.map(e=>{let n=document.createElement("button");return n.textContent=e,n.onclick=()=>m1(t,e,n),n})),Qe("quiz").scrollTop=0}function m1(t,e,n){if(performance.now()<k0)return;let i=e===t.answer,s=Hn.learn[t.subject]||=[0,0];Kf.has(t.key)||(Kf.add(t.key),s[1]++,i&&s[0]++),nn(Hn);for(let r of Qe("quizA").children)r.disabled=!0,r.textContent===t.answer&&(r.className="yes");Qe("quizGrade").hidden=!0,i?(Vo++,Qe("quizBar").children[Vo-1]?.classList.add("on"),We.perfect(Vo*2),tn("light"),setTimeout(B0,650)):(n.className="no",We.tick(0),fa.push(Zf(t)),Qe("quizHow").textContent=`The answer is ${t.answer}. ${t.how}`,Qe("quizHow").hidden=Qe("quizNext").hidden=!1,Qe("quizNext").focus())}function B0(){if(yr()){if(Go)return jf(Mh);if(++gr<fa.length)return O0();if(Hn.owe=!1,nn(Hn),We.glue(),!Sh)return jf(Mh);Go=!0,Qe("quizTop").textContent="You did it!",Qe("quizCount").textContent="",Qe("quizQ").textContent="Your game is saved.",Qe("quizA").replaceChildren(),Qe("quizHow").hidden=Qe("quizGrade").hidden=!0,Qe("quizNext").textContent="Keep playing",Qe("quizNext").hidden=Qe("quizStop").hidden=!1}}function jf(t){Qe("quiz").hidden=!0,Mh=Sh=null,Go=!1,t?.()}function z0(t){Hn=t,Qe("quizNext").addEventListener("click",()=>{We.tap(),B0()}),Qe("quizStop").addEventListener("click",()=>{We.tap(),Go&&jf(Sh)}),Qe("quizGrade").addEventListener("click",()=>{We.tap(),U0()})}var Qe,Hn,fa,gr,Vo,Jf,Mh,Sh,Kf,k0,Go,yr,xr,W0,Qf=kt(()=>{Wo();Co();Lo();Qe=t=>document.getElementById(t),fa=[],gr=0,Vo=0,Jf=[],Mh=null,Sh=null,Kf=null,k0=0,Go=!1,yr=()=>!Qe("quiz").hidden;xr=t=>Hn.owe?Ho(`Answer ${Fi} to play`,t):t();W0={get q(){return fa[gr]},get at(){return gr}}});function q0(){let t=Math.min(2,devicePixelRatio||1),e=innerWidth,n=innerHeight;Oi.width=e*t,Oi.height=n*t;let i=Math.min(e/Gn,n/Li);pa={d:t,k:i,x:(e-Gn*i)/2,y:(n-Li*i)/2}}function Ah(){let t=Hf();ad(),Ve("games").hidden=!1,Ve("arc").hidden=!0,Dt=null,Ve("premGo").hidden=t||!0,Ve("premHead").textContent="Coming soon",Ve("premGo").querySelector("b").textContent="",Rs&&(Ve("premWhat").textContent="5 more games"),Ve("premTag").hidden=!t||!!Rs,Ve("starTag").innerHTML=`${id(1).split("</svg>")[0]}</svg>${pr.reduce((e,n)=>e+Pi(jn(n.id),n.good),0)} of ${pr.length*3} stars`;for(let[e,n]of[["freeList",Vf],["premList",xh]])Ve(e).replaceChildren(...n.map(i=>{let s=document.createElement("button"),r=Gf(i.id)&&!t;s.className="game",s.dataset.game=i.id,s.setAttribute("aria-label",`${i.name}${r?", coming soon":jn(i.id)?`, best ${br(jn(i.id))}`:""}`);let a=document.createElement("canvas");a.width=a.height=240;let o=document.createElement("b"),l=document.createElement("small");o.textContent=i.name,l.textContent=r?"Coming soon":jn(i.id)?`Best ${br(jn(i.id))}`:"New";let h=document.createElement("span");if(h.className="stars",h.innerHTML=id(Pi(jn(i.id),i.good)),s.append(a,o,h,l),r){let u=document.createElement("i");u.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',s.append(u)}return s.onclick=()=>{Vn(),We.tap(),r||Eh(i.id)},s}));y1()}function y1(){let t=`${Ln.skin}|${Ln.bg}`;t!==G0&&(wh={},G0=t);let e=[...pr],n=++nd,i=()=>{if(n!==nd||Ve("games").hidden)return;let s=e.shift();if(!s)return;let r=document.querySelector(`[data-game=${s.id}] canvas`);if(!wh[s.id]){let a=document.createElement("canvas"),o=a.getContext("2d");a.width=a.height=240;let l=3,h;do h=s.id==="slice"?kf(s,l++,.8+l%20*.2,!1):kf(s,l++,g1[s.id],s.id!=="golf");while((h.over||s.id==="slice"&&h.items.filter(c=>c.y>260&&c.y<580).length<2)&&l<120);s.id==="golf"&&(h.aim={x:0,y:0,u:-20,v:95}),rn.use(o,s),rn.dress(Ln),rn.back(240,240,0);let u={hop:230,double:185,guard:80,fit:95,copy:160,gate:285,train:150,golf:270,drop:290,stars:255,storm:270,slice:220,smash:95,roofs:290,squeeze:Math.max(0,Math.min(300,h.y-200))}[s.id]??170;o.setTransform(.6,0,0,.6,0,-u*.6),s.draw(h,rn),wh[s.id]=a}r?.getContext("2d").drawImage(wh[s.id],0,0),requestAnimationFrame(i)};requestAnimationFrame(i)}function Eh(t){if(Dt=pr.find(e=>e.id===t),!(!Dt||Gf(t)&&!Hf())){if(Ln.owe)return xr(()=>Eh(t));nd++,Ve("games").hidden=!0,Mt=Df(Dt,Math.random()*2**31|0),Pt=Do(),da=ma=_r=Xo=0,Th=td=!1,di=null,vr={},rn.clear(),rn.dress(Ln),Ve("games").hidden=!0,Ve("arc").hidden=!1,Ve("arcEnd").hidden=!0,Ve("arcTip").hidden=!1,Ve("arcTip").innerHTML='<b class="big"></b><span></span>',Ve("arcTip").firstChild.textContent=Dt.name,Ve("arcTip").lastChild.textContent=Dt.tip,Ve("arcN").textContent="0",Ve("arcX").hidden=!1,q0(),X0(),rd(0)}}function $0(){Ln.pending=null;let t=od(Ln,Dt.id,Mt.score);return nn(Ln),ad(),t}function od(t,e,n){let i=pr.find(l=>l.id===e);if(!i)return null;let s=t.arcade[e]?.best||0,r=n>s,a=Math.max(0,Pi(n,i.good)-Pi(s,i.good)),o=Jm(n,i.good,r&&s>0)+a*Zm;return t.arcade[i.id]={best:Math.max(s,n),plays:(t.arcade[i.id]?.plays||0)+1},t.bucks+=o,{had:s,won:r,bucks:o,fresh:a}}function x1(){let t=$0(),e=t.had-Mt.score;Ve("arcEnd").hidden=!1,Ve("arcX").hidden=!0,Ve("arcEnd").classList.toggle("rec",t.won),Ve("arcEndN").textContent=br(Mt.score),Ve("arcEndUnit").textContent=Dt.unit,Ve("arcEndMsg").textContent=t.won?t.had?"New personal record!":"Your first record!":e===0&&t.had?"You tied your record!":t.had?`Your record is ${br(t.had)}`:"Give it another go!",Ve("arcStars").innerHTML=id(Pi(Math.max(t.had,Mt.score),Dt.good)),Ve("arcStars").setAttribute("aria-label",`${Pi(Math.max(t.had,Mt.score),Dt.good)} of 3 stars`),Ve("arcEndWhy").textContent=Mt.why,Ve("arcEarn").hidden=!t.bucks,Ve("arcEarn").innerHTML=`<span class="coin">B</span>+${t.bucks} buck${t.bucks===1?"":"s"}${t.fresh?t.fresh>1?` for ${t.fresh} new stars!`:" for a new star!":""}`,t.won&&We.record()}function Y0(){Io(),Ln.pending={id:Dt.id,score:Mt.score},Ln.owe=!0,nn(Ln)}function Z0(){Ho(`Answer ${Fi} to keep playing!`,()=>{Ln.pending=null,nn(Ln),h0(Dt,Mt),Pt=Do(),di=null,vr={},da=ma=_r=0,rn.clear(),rn.word("Go!",200,260,"#ffd34d",44),Th=!1,Ve("arcTip").hidden=!1,Ve("arcTip").firstChild.textContent="You saved it!",Ve("arcTip").lastChild.textContent=`Your score is still ${br(Mt.score)}.`},x1)}function sd(){if(Mt?.over&&Ve("arcEnd").hidden)return ma||Y0(),Z0();Mt&&!Mt.over&&Mt.score&&($0(),Io()),Mt=null,Ah()}function v1(t){let e=t.n||1;t.k==="point"?(t.quiet?We.tick(.4):We.perfect(e),rn.burst(t.x,t.y,t.quiet?5:9),t.quiet||tn("light")):t.k==="big"?(We.glue(),tn("medium"),rn.burst(t.x,t.y,30,1.3)):t.k==="hit"?t.quiet?We.tick(0):We.land(.3):t.k==="tap"?We.tap():t.k==="note"?We.perfect(e*2+1):t.k==="bad"?(We.miss(),tn("heavy"),_r=.25):t.k==="no"||t.k==="wave"?We.tick(.6):t.k==="dead"&&(We.crash(),tn("heavy"),_r=.5,rn.burst(t.x,t.y,40,1.7)),t.text&&rn.word(t.text,t.x,t.y-14,t.k==="bad"||t.k==="no"?"#ff9a9e":"#ffd34d",t.k==="big"?31:25)}function rd(t){let{d:e,k:n,x:i,y:s}=pa;Is.setTransform(1,0,0,1,0,0),rn.use(Is,Dt),rn.back(Oi.width,Oi.height,Mt.t);let r=H0?0:_r*16;Is.setTransform(e*n,0,0,e*n,e*(i+(Math.random()-.5)*r),e*(s+(Math.random()-.5)*r)),Is.save(),Is.beginPath(),Is.rect(-1,-400,Gn+2,Li+800),Is.clip(),Dt.draw(Mt,rn),rn.after(t),Is.restore()}function ld(t){if(!(Ve("arc").hidden||!Mt||yr()||!Ve("prem").hidden)){if(_r=Math.max(0,_r-t),!Th)if(Pt.tap||Pt.swipe)Th=!0,Ve("arcTip").hidden=!0;else return rd(0);for((vr.ArrowLeft||vr.ArrowRight)&&(Pt.x=Math.max(0,Math.min(Gn,Pt.x+((vr.ArrowRight?1:0)-(vr.ArrowLeft?1:0))*460*t))),da=Math.min(da+t,.1);da>=or;)da-=or,Mt.over||(Nf(Dt,Mt,Pt),Mt.ev.splice(0).forEach(v1));if(Mt.score!==Xo){let e=Pi(Math.max(jn(Dt.id),Xo),Dt.good),n=Pi(Math.max(jn(Dt.id),Mt.score),Dt.good);n>e&&!Mt.over&&(We.record(),tn("medium"),rn.word(n===3?"Third star!":n===2?"Second star!":"First star!",200,240,"#ffd34d",38),rn.burst(200,240,36,1.4)),Xo=Mt.score,Ve("arcN").textContent=br(Xo),Ve("arcN").classList.remove("bump"),Ve("arcN").offsetWidth,Ve("arcN").classList.add("bump"),X0()}if(!td&&jn(Dt.id)&&Mt.score>jn(Dt.id)&&(td=!0,We.record(),rn.word("New record!",200,200,"#ffd34d",40),rn.burst(200,200,50,1.6)),Mt.over&&Ve("arcEnd").hidden&&(ma||Y0(),ma+=t,ma>1.1))return Z0();rd(t)}}function cd(t,e){if(Ve("arc").hidden||yr()||!Ve("prem").hidden)return!1;if(t.key==="Escape"&&e)return sd(),!0;if(!Ve("arcEnd").hidden||!Mt)return!0;let n=t.code==="Space"||t.code==="Enter";return n&&document.activeElement?.tagName==="BUTTON"&&document.activeElement.id==="arcX"||((n||ed[t.key])&&t.preventDefault(),vr[t.key]=e,t.repeat)||(n&&(Pt.down=e,e?Pt.tap=!0:Pt.up=Pt.click=!0),ed[t.key]&&e&&(Pt.swipe=ed[t.key])),!0}function K0(t,e,n,i){Ln=t,ad=e,V0=n,H0=matchMedia("(prefers-reduced-motion:reduce)").matches;let s=o=>{Pt.x=(o.clientX-pa.x)/pa.k,Pt.y=(o.clientY-pa.y)/pa.k};Oi.addEventListener("pointerdown",o=>{if(o.preventDefault(),Vn(),!(!o.isPrimary||!Ve("arcEnd").hidden)){try{Oi.setPointerCapture(o.pointerId)}catch{}s(o),Pt.down=Pt.tap=!0,di={x:Pt.x,y:Pt.y,dir:""}}}),Oi.addEventListener("pointermove",o=>{if(!o.isPrimary)return;if(!di){o.pointerType==="mouse"&&s(o);return}s(o);let l=Pt.x-di.x,h=Pt.y-di.y;if(Math.hypot(l,h)<24)return;let u=Math.abs(l)>Math.abs(h)?l>0?"r":"l":h>0?"d":"u";u!==di.dir&&(Pt.swipe=u),di={x:Pt.x,y:Pt.y,dir:u}});let r=o=>{!o.isPrimary||!di||(Pt.down=!1,Pt.up=!0,!di.dir&&o.type==="pointerup"&&(Pt.click=!0),di=null)};Oi.addEventListener("pointerup",r),Oi.addEventListener("pointercancel",r),addEventListener("resize",()=>{Ve("arc").hidden||q0()});let a=(o,l)=>Ve(o).addEventListener("click",()=>{Vn(),We.tap(),document.activeElement?.blur(),l()});a("arcX",sd),a("arcAgain",()=>Eh(Dt.id)),a("arcBack",sd),a("arcShop",()=>{Mt=null,i()}),a("premGo",S0)}var Ve,rn,Oi,Is,Ln,ad,V0,Dt,Mt,Pt,da,ma,_r,Th,td,H0,di,vr,pa,wh,G0,nd,Xo,jn,br,id,X0,g1,J0,ed,j0,Q0=kt(()=>{_0();No();M0();ch();Ao();Co();Lo();Xf();Wo();Qf();Ve=t=>document.getElementById(t),rn=b0(hn),Oi=Ve("ac"),Is=Oi.getContext("2d"),Dt=null,Mt=null,Pt=Do(),da=0,ma=0,_r=0,Th=!1,td=!1,H0=!1,di=null,vr={},pa={k:1,x:0,y:0},wh={},G0="",nd=0,Xo=0,jn=t=>Ln.arcade[t]?.best||0,br=t=>t.toLocaleString("en-US"),id=t=>[0,1,2].map(e=>`<svg class="star${e<t?" on":""}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.2 6.7.8-5 4.6 1.4 6.7L12 17.400l-6 3.400 1.400-6.700-5-4.600 6.700-.8z"/></svg>`).join(""),X0=()=>{let t=xf(Dt.good)[Pi(Math.max(jn(Dt.id),Mt.score),Dt.good)];Ve("arcGoal").textContent=t?`Next star: ${br(t)}`:"All 3 stars!"};g1={golf:0,train:9,guard:26,stars:6,fit:4.5,drop:14,double:9,copy:1.5,slice:5,storm:5,smash:7,hop:5,gate:4,roofs:7.5,squeeze:7};J0=()=>!Ve("arc").hidden&&!!Mt&&!Mt.over,ed={ArrowLeft:"l",ArrowRight:"r",ArrowUp:"u",ArrowDown:"d"};j0={get s(){return Mt},get io(){return Pt},get game(){return Dt},get best(){return jn},games:pr,play:Eh,frame:ld,bot(){Dt.bot(Mt,Pt,or)}}});var C1={};function Ph(t){Qn=t,Ue("home").hidden=t!=="home",Ue("hud").hidden=t!=="play",Ue("end").hidden=t!=="end"}function _1(){return+ar().replaceAll("-","")}function Yo(t=Bi){Bi=t,At=new xa(Bi?_1():Math.random()*2**31|0),Xt.reset(),Bi&&we.daily.date!==ar()&&(we.daily={date:ar(),best:0}),Ch=Bi?we.daily.best:we.best,Xt.setFlag(Ch),fd=!1,zi=0,$o={},Ls=null,Ph("play"),Rh(),Sr(we.games<2?"Tap to drop the block":"")}function wr(t=0){document.querySelectorAll(".purse:not(#got)").forEach(e=>{e.innerHTML=`<span class="coin">B</span>${we.bucks+t}`})}function Zo(){let t=[0,1,2,3,4,5].map(s=>3.1-s*.27),e=[0,.14,-.1,.08,.12,-.04],n=-.1;At=new xa(7),Xt.reset(),Xt.flag.visible=!1,At.floors=t.map((s,r)=>({w:s,x:n+=e[r],id:r})),At.block.state="gone",Xt.homeTower(t),Ph("home"),wr(),Ue("bestTag").hidden=!we.best,Ue("bestTag").textContent=`Your record: ${we.best} floor${we.best===1?"":"s"}`;let i=we.daily.date===ar()?we.daily.best:0;Ue("dayTag").hidden=!i,Ue("dayTag").textContent=i,Ue("packTag").hidden=!vs(we)}function Sr(t){Ue("tip").hidden=!t,Ue("tip").textContent=t}function Rh(t){Ue("n").textContent=At.n,t&&(Ue("n").classList.remove("pop"),Ue("n").offsetWidth,Ue("n").classList.add("pop"));let e=At.streak&&At.streak%5===0?5:At.streak%5;[...Ue("glue").children].forEach((n,i)=>n.classList.toggle("on",i<e))}function qo(t,e,n,i="#fff"){let s=document.createElement("div"),r=document.createElement("span");s.className="word big",r.textContent=t,s.append(r);let[a,o]=Xt.screen(e,n);s.style.left=Math.max(110,Math.min(innerWidth-110,a))+"px",s.style.top=Math.max(190,o)+"px",s.style.color=i,Ue("ui").append(s),setTimeout(()=>s.remove(),960)}function M1(t){let e=At.topX(),n=At.n*1.15;t.type==="drop"&&We.drop(),t.type==="land"&&(Xt.placed(At,t),Rh(!0),At.n===1?Sr(we.games<2?"Now land the next one right on top":""):At.n===3&&!$o.lean&&Sr(""),t.perfect?(We.perfect(t.streak),tn("medium"),qo(b1[t.streak-1]||`Perfect x${t.streak}`,e,n+.6,hn[(At.n-1)%hn.length]),Xt.cheer(e,n,12+Math.min(20,t.streak*2))):(We.land(Math.min(1,Math.abs(t.off))),tn("light")),Ch>=3&&!fd&&At.n>Ch&&(fd=!0,We.record(),tn("heavy"),qo(Bi?"Best today!":"New record!",e,n+2.4,"#ffd34d"),Xt.cheer(e,n+1,90,{speed:10,up:6,life:1.8}),Xt.flag.visible=!1)),t.type==="glue"&&(We.glue(),qo("Super glue!",e,n-1.6,"#ffd34d"),Rh(),Xt.burst(e,n-1,40,{colors:["#ffd34d","#ffffff"],wide:1.8})),t.type==="miss"&&(Xt.missed(At,t),We.miss(),tn("heavy"),qo("Missed!",e,n+1,"#ff8a8e")),t.type==="wind"&&(We.wind(),qo("Wind!",e-t.dir*1.5,n+1.8,"#d6f3ff")),t.type==="collapse"&&(Xt.collapse(At,t),We.crash(),tn("heavy"),Sr(""),S1(t))}function S1(t){zi=1e-4,Ls={...t},we.pending={run:tg(),daily:Bi},we.owe=!0,nn(we),Io()}function w1(){Ho(`Answer ${Fi} to save your tower!`,()=>{At.revive(),Xt.rebuild(At),we.pending=null,nn(we),zi=0,Ls=null,Ph("play"),Rh()},()=>{we.pending=null,Ls.r=Lf(we,tg(),Bi),nn(we),T1()})}function T1(){let t=Ls.r,e=At.n,n=t.best||t.daily,i=Bi?we.daily.best:we.best,s=i-e;Ue("endN").textContent=`${e} floor${e===1?"":"s"}`,Ue("end").classList.toggle("rec",n),Ue("endMsg").textContent=t.best?"New personal record!":t.daily?"Your best today!":s===0?"You tied your record!":s<=5?`So close! ${s+1} more to beat your record`:`Your ${Bi?"best today":"record"} is ${i}`,Ue("endWhy").textContent=t.streak?`New best streak: ${we.bestStreak} perfects in a row.`:Ls.why==="tipped"?`It leaned too far ${Ls.dir>0?"right":"left"}. Next time, drop a few to the ${Ls.dir>0?"left":"right"}.`:"That one missed the tower. One life, one miss!",Ue("earn").innerHTML=t.bucks?`<span class="coin">B</span>+${t.bucks} buck${t.bucks===1?"":"s"}`:`<span class="coin">B</span>${xs-we.total%xs} more floor${xs-we.total%xs===1?"":"s"} to earn a buck`,Ue("endShop").textContent=vs(we)?"Open a pack!":"Packs",wr(),Ph("end"),n&&We.record()}function gd(){Vn(),Qn==="play"&&!At.over?At.drop()&&!$o.lean&&At.n>1&&Sr(""):Qn==="end"&&zi>2.5&&ng()}function Ih(){Rf(),sg.forEach(t=>{Ue(t).hidden=!0}),wr(),Ue("packTag").hidden=!vs(we),Ue("endShop").textContent=vs(we)?"Open a pack!":"Packs"}function A1(){let t=we.daily.date===ar()?we.daily.best:0;Ue("recList").innerHTML=[["Tallest tower",we.best],["Longest perfect streak",we.bestStreak],["Most perfects in one tower",we.mostPerfects],["Today's daily tower",t||"-"],["Floors built ever",we.total],["Towers built",we.games],...Object.entries(D0).filter(([n])=>we.learn[n]).map(([n,i])=>[`${i} questions right`,`${we.learn[n][0]} of ${we.learn[n][1]}`])].map(([n,i])=>`<dt>${n}</dt><dd>${i}</dd>`).join("");let e=Math.max(1,...we.last);Ue("bars").innerHTML=we.last.length?we.last.map((n,i)=>`<i style="height:${n/e*100}%;background:${hn[i%hn.length]}"><b>${n}</b></i>`).join(""):"Build one and it shows up here.",Ue("warn").hidden=ha,Ue("records").hidden=!1}function rg(t){we[oa[t.kind].slot]=t.id,eg(),nn(we),Qn==="home"&&Zo()}function pd(){let t=_s.filter(n=>n.kind===Mr),e=oa[Mr];Ue("got").textContent=`${we.owned.length} of ${_s.length}`,Ue("tabs").replaceChildren(...Object.entries(oa).map(([n,i])=>{let s=document.createElement("button"),r=_s.filter(a=>a.kind===n);return s.dataset.page=n,s.setAttribute("aria-pressed",String(n===Mr)),s.innerHTML=`${i.name}<small>${r.filter(a=>we.owned.includes(a.id)).length} of ${r.length}</small>`,s.onclick=()=>{We.tap(),Mr=n,pd(),Ue("who").scrollTop=0},s})),Ue("wrapList").className=Mr,Ue("wrapList").replaceChildren(...[e.first,...t].map((n,i)=>{let s=!i||we.owned.includes(n.id),r=document.createElement("button"),a=document.createElement("span");r.className="wr",r.dataset.item=n.id,r.disabled=!s,r.style.setProperty("--r",n.rarity?Nn[n.rarity].color:"#fff"),r.setAttribute("aria-pressed",String(we[e.slot]===n.id)),a.textContent=s?n.name:Nn[n.rarity].name;let o=s?E1[n.id]||=oh(n,hn[i*3%hn.length],hn):Ri("plain","#3a3a46");if(!s){let l=o.getContext("2d");Mr!=="wrap"&&(o.height=300,l.fillStyle="#3a3a46",l.fillRect(0,0,480,300)),l.fillStyle="#fff",l.font='120px "Lilita One"',l.textAlign="center",l.fillText("?",240,o.height/2+42)}return r.append(o,a),r.onclick=()=>{We.tap(),rg(n),pd()},r})),Ue("who").hidden=!1}function ga(){wr(),Ue("odds").innerHTML=["common","uncommon","rare","legendary","bonus"].map(t=>`<span style="background:${Nn[t].color}"><b>${Nn[t].pct}%</b>${Nn[t].name}</span>`).join(""),Ue("kinds").textContent=`What's inside: a wrap ${hh(tr[0],"wrap").toFixed(1)}%, a background ${hh(tr[0],"bg").toFixed(1)}%, an effect ${hh(tr[0],"fx").toFixed(1)}%, or bonus bucks ${Nn.bonus.pct}%.`,Ue("packs").replaceChildren(...tr.map(t=>{let e=document.createElement("button");return e.className="buy",e.dataset.pack=t.id,e.disabled=!vs(we),e.innerHTML=`${Af(t)}<span class="price big"><span class="coin">B</span>${To}</span><small>${t.items.filter(n=>we.owned.includes(n.id)).length} of ${t.items.length}</small>`,e.onclick=()=>{Vn(),ag(t.id)},e})),Ue("shop").hidden=!1}function ag(t){let e=Ym(we,t);e&&(nn(we),We.tap(),i0(e,n=>{wr(n),Ue("more").disabled=!vs(we),Ue("more").textContent=`Another pack (${To} bucks)`}))}function og(t){if(Qn==="play"){for(let i=t;i>0;i-=1/120)At.step(Math.min(i,1/120));At.take().forEach(M1);let{lean:e,danger:n}=At.balance;ud+=(Math.max(-1,Math.min(1,e))-ud)*Math.min(1,t*9),Ue("bubble").style.transform=`translateX(${ud*(Ue("level").clientWidth/2-13)}px)`,Ue("bubble").style.background=n>.8?"#ff5a5f":n>.55?"#ffd34d":"#fff",!At.over&&n>.6&&(hd-=t,hd<0&&(hd=.9-n*.5,We.creak(n),n>.8&&tn("light")),we.games<6&&!$o.lean&&($o.lean=1,Sr(`Leaning ${e>0?"right":"left"}! Drop one a bit to the ${e>0?"left":"right"}`),setTimeout(()=>Sr(""),3200)))}zi&&(zi+=t,Qn==="play"&&zi>1.7&&!yr()&&w1()),Xt.update(At,t,{slow:zi&&zi<.6?.35:1,home:Qn==="home",end:Qn==="end"})}function cg(t){requestAnimationFrame(cg);let e=Math.min(.05,(t-md)/1e3||0);md=t,jm(J0()?0:Ue("open").hidden?Qn==="home"||dd()?1:0:.4),lg||(dd()?ld(e):og(e))}var Ue,we,Xt,eg,At,Qn,Bi,Ch,fd,zi,hd,$o,Ls,b1,tg,Wi,ng,ig,sg,dd,Mr,E1,ud,md,lg,hg=kt(()=>{Us();ch();sa();Mo();Ao();r0();_f();Co();Lo();Q0();Xf();Wo();Qf();Wo();Ue=t=>document.getElementById(t),we=l0(),Xt=new lh(Ue("c")),eg=()=>{Xt.setSkin(we.skin),Xt.setBg(we.bg),Xt.setFx(we.fx)};eg();Xt.calm=matchMedia("(prefers-reduced-motion:reduce)").matches;Xt.onBump=t=>We.bump(t*.4);Sf(we.sound);Qn="home",Bi=!1,Ch=0,fd=!1,zi=0,hd=0,$o={},Ls=null;b1=["Perfect!","Perfect x2","Perfect x3","Perfect x4"];tg=()=>({floors:At.n,bestStreak:At.bestStreak,perfects:At.perfects});Ue("c").addEventListener("pointerdown",t=>{t.preventDefault(),gd()});addEventListener("keyup",t=>cd(t,!1));addEventListener("keydown",t=>{if(!yr()&&!cd(t,!0)){if(t.repeat||dd()){t.key==="Escape"&&Ih(),t.target.id==="rip"&&!t.repeat&&(t.code==="Space"||t.code==="Enter")&&(t.preventDefault(),Cf());return}(t.code==="Space"||t.code==="Enter")&&!(document.activeElement?.tagName==="BUTTON"&&Qn!=="play")&&(t.preventDefault(),Qn==="home"?(Vn(),xr(()=>Yo(!1))):gd())}});Wi=(t,e)=>Ue(t).addEventListener("click",()=>{Vn(),We.tap(),document.activeElement?.blur(),e()}),ng=()=>xr(()=>Yo());Wi("play",()=>xr(()=>Yo(!1)));Wi("daily",()=>xr(()=>Yo(!0)));Wi("again",ng);Wi("toHome",Zo);Wi("more15",Ah);Wi("recs",A1);Wi("endShop",ga);Wi("shopGo",ga);Wi("chars",pd);Wi("snd",()=>{we.sound=!we.sound,Sf(we.sound),nn(we),ig()});Ue("homePurse").addEventListener("click",()=>{Vn(),We.tap(),ga()});ig=()=>{Ue("snd").setAttribute("aria-label",we.sound?"Sound is on":"Sound is off"),Ue("snd").classList.toggle("off",!we.sound)};ig();sg=["records","who","shop","open","games","arc","prem","quiz"],dd=()=>sg.some(t=>!Ue(t).hidden);document.querySelectorAll(".close").forEach(t=>t.addEventListener("click",()=>{We.tap(),Ih()}));Mr="wrap",E1={};Ue("rip").addEventListener("pointerdown",t=>{t.preventDefault(),Vn(),Cf()});Ue("spinGo").addEventListener("click",()=>{Vn(),s0()});Ue("more").addEventListener("click",()=>ag(Po().pack.id));Ue("done").addEventListener("click",()=>{We.tap(),Rf(),ga()});Ue("wear").addEventListener("click",()=>{We.perfect(3),rg(Po().item),Mr=Po().item.kind,Ih()});Ue("gift")?.addEventListener("click",()=>{we.bucks+=500,nn(we),We.glue(),ga()});z0(we);w0(we,()=>{We.glue(),tn("medium"),Ue("games").hidden||Ah()});if(we.pending){let t=we.pending;we.pending=null,t.id?od(we,t.id,t.score):Lf(we,t.run,!!t.daily),nn(we)}K0(we,()=>wr(),Zo,()=>{Ih(),ga()});ud=0;md=0,lg=!1;addEventListener("pointerdown",Vn,{capture:!0});addEventListener("resize",()=>Xt.resize());addEventListener("contextmenu",t=>t.preventDefault());document.addEventListener("visibilitychange",()=>{md=performance.now(),e0(document.hidden)});Zo();requestAnimationFrame(cg);document.fonts?.load('46px "Lilita One"').then(()=>Xt.setFlag(0)).catch(()=>{});window.__omf={quiz:W0,items:_s,arcade:j0,renderLoop:fh,musicLevel:Qm,get sim(){return At},get mode(){return Qn},get overT(){return zi},prize:Po,purse:wr,rec:we,view:Xt,start:Yo,tap:gd,home:Zo,hold:t=>{lg=t},run:t=>{for(let e=0;e<t*60;e++)og(1/60)}}});var ug=globalThis.Marshellis?.init({game:"one-more-floor"});Promise.resolve(ug?.load()).catch(()=>null).then(t=>(globalThis.OMF_SITE={saved:t,save:e=>ug.save(e)},Promise.resolve().then(()=>(hg(),C1))));})();
