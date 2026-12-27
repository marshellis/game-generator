(()=>{var Cd=0,Ph=1,Rd=2;var Ro=1,Id=2,mr=3,Di=0,bn=1,me=2,Ls=0,gr=1,Io=2,Lh=3,Nh=4,Pd=5;var Ns=100,Ld=101,Nd=102,Dd=103,Ud=104,Fd=200,Od=201,zd=202,kd=203,Dh=204,Uh=205,Bd=206,Vd=207,Gd=208,Hd=209,Wd=210,Xd=211,qd=212,Yd=213,Zd=214,Va=0,Ga=1,Ha=2,rr=3,Wa=4,Xa=5,qa=6,Ya=7,Fh=0,Jd=1,$d=2,Ui=0,Oh=1,zh=2,kh=3,Bh=4,Vh=5,Gh=6,Hh=7;var Wh=300,Qi=301,xs=302,Po=303,Lo=304,Za=1e3,$n=1001,Ja=1002,Ge=1003,Sl=1004;var Xh=1005;var nn=1006,Kd=1007;var Gn=1008;var sn=1009,qh=1010,Yh=1011,xr=1012,wl=1013,ti=1014,Fn=1015,ei=1016,Tl=1017,Al=1018,Ds=1020,Zh=35902,Jh=35899,$h=1021,Kh=1022,hn=1023,Pi=1026,Fi=1027,Us=1028,El=1029,Oi=1030,Cl=1031;var Rl=1033,No=33776,Do=33777,Uo=33778,Fo=33779,Il=35840,Pl=35841,Ll=35842,Nl=35843,Dl=36196,Ul=37492,Fl=37496,Ol=37488,zl=37489,Oo=37490,kl=37491,Bl=37808,Vl=37809,Gl=37810,Hl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,Zl=37816,Jl=37817,$l=37818,Kl=37819,jl=37820,Ql=37821,tc=36492,ec=36494,nc=36495,ic=36283,sc=36284,zo=36285,rc=36286;var to=2300,$a=2301,ka=2302,Mh=2303,bh=2400,Sh=2401,wh=2402;var jd=3200;var jh=0,Qd=1,ts="",Cn="srgb",Cs="srgb-linear",eo="linear",ze="srgb";var Ba=7680;var tf=519,ef=512,nf=513,sf=514,Qh=515,rf=516,of=517,tu=518,eu=519,af=35044,Mi=35048;var Ee="300 es",ai=2e3,no=2001;function Zp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Jp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jp.Float16Array=Float16Array);function $p(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function io(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lf(){let s=io("canvas");return s.style.display="block",s}var Zu={},or=null;function nu(...s){let t="THREE."+s.shift();or?or("log",t,...s):console.log(t,...s)}function cf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ue(...s){s=cf(s);let t="THREE."+s.shift();if(or)or("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ce(...s){s=cf(s);let t="THREE."+s.shift();if(or)or("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ii(...s){let t=s.join(" ");t in Zu||(Zu[t]=!0,ue(...s))}function hf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var uf={[Va]:Va,[Ha]:qa,[Wa]:Wa,[rr]:Xa,[Ga]:Ga,[qa]:Ha,[Ya]:Ya,[Xa]:rr},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jc=Math.PI/180,Ka=180/Math.PI;function vr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[s&255]+An[s>>8&255]+An[s>>16&255]+An[s>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Te(s,t,e){return Math.max(t,Math.min(e,s))}function Kp(s,t){return(s%t+t)%t}function $c(s,t,e){return(1-e)*s+e*t}function oc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function iu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Qp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},De=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=r[o+0],f=r[o+1],d=r[o+2],v=r[o+3];if(u!==v||l!==p||c!==f||h!==d){let m=l*p+c*f+h*d+u*v;m<0&&(p=-p,f=-f,d=-d,v=-v,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),_=Math.sin(x);g=Math.sin(g*x)/_,a=Math.sin(a*x)/_,l=l*g+p*a,c=c*g+f*a,h=h*g+d*a,u=u*g+v*a}else{l=l*g+p*a,c=c*g+f*a,h=h*g+d*a,u=u*g+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],p=r[o+1],f=r[o+2],d=r[o+3];return t[e]=a*d+h*u+l*f-c*p,t[e+1]=l*d+h*p+c*u-a*f,t[e+2]=c*d+h*f+a*p-l*u,t[e+3]=h*d-a*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),p=l(n/2),f=l(i/2),d=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"YXZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"ZXY":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"ZYX":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"YZX":this._x=p*h*u+c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u-p*f*d;break;case"XZY":this._x=p*h*u-c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u+p*f*d;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kc.copy(this).projectOnVector(t),this.sub(Kc)}reflect(t){return this.sub(Kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kc=new G,Ju=new De,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],d=n[8],v=i[0],m=i[3],g=i[6],x=i[1],_=i[4],M=i[7],b=i[2],S=i[5],y=i[8];return r[0]=o*v+a*x+l*b,r[3]=o*m+a*_+l*S,r[6]=o*g+a*M+l*y,r[1]=c*v+h*x+u*b,r[4]=c*m+h*_+u*S,r[7]=c*g+h*M+u*y,r[2]=p*v+f*x+d*b,r[5]=p*m+f*_+d*S,r[8]=p*g+f*M+d*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,d=e*u+n*p+i*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=p*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(t,e)),this}rotate(t){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-t)),this}translate(t,e){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jc=new de,$u=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let s={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(i.r=sr(i.r),i.g=sr(i.g),i.b=sr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ts?eo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Cs]:{primaries:t,whitePoint:n,transfer:eo,toXYZ:$u,fromXYZ:Ku,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:$u,fromXYZ:Ku,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),s}var Ie=tm();function $i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function sr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ws,ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ws===void 0&&(Ws=io("canvas")),Ws.width=t.width,Ws.height=t.height;let i=Ws.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($i(e[n]/255)*255):e[n]=$i(e[n]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},em=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Qc(i[o].image)):r.push(Qc(i[o]))}else r=Qc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ja.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var nm=0,th=new G,Un=class s extends Li{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=$n,i=$n,r=nn,o=Gn,a=hn,l=sn,c=s.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=vr(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Za:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Za:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Wh;Un.DEFAULT_ANISOTROPY=1;var We=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],d=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(f+1)/2,b=(g+1)/2,S=(h+p)/4,y=(u+v)/4,w=(d+m)/4;return _>M&&_>b?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=y/n):M>b?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=w/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=y/r,i=w/r),this.set(n,i,r,e),this}let x=Math.sqrt((m-d)*(m-d)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(m-d)/x,this.y=(u-v)/x,this.z=(p-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},so=class extends Un{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends Un{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,o,a,l,c,h,u,p,f,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,p,f,d,v,m)}set(t,e,n,i,r,o,a,l,c,h,u,p,f,d,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=p,g[3]=f,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),o=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*u,d=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+d*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=d+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,d=c*h,v=c*u;e[0]=p+v*a,e[4]=d*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-d,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,d=c*h,v=c*u;e[0]=p-v*a,e[4]=-o*u,e[8]=d+f*a,e[1]=f+d*a,e[5]=o*h,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,f=o*u,d=a*h,v=a*u;e[0]=l*h,e[4]=d*c-f,e[8]=p*c+v,e[1]=l*u,e[5]=v*c+p,e[9]=f*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,d=a*l,v=a*c;e[0]=l*h,e[4]=v-p*u,e[8]=d*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+d,e[10]=p-v*u}else if(t.order==="XZY"){let p=o*l,f=o*c,d=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+v,e[5]=o*h,e[9]=f*u-d,e[2]=d*u-f,e[6]=a*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,sm)}lookAt(t,e,n){let i=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),os.crossVectors(n,Zn),os.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),os.crossVectors(n,Zn)),os.normalize(),ca.crossVectors(Zn,os),i[0]=os.x,i[4]=ca.x,i[8]=Zn.x,i[1]=os.y,i[5]=ca.y,i[9]=Zn.y,i[2]=os.z,i[6]=ca.z,i[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],d=n[2],v=n[6],m=n[10],g=n[14],x=n[3],_=n[7],M=n[11],b=n[15],S=i[0],y=i[4],w=i[8],E=i[12],A=i[1],P=i[5],L=i[9],I=i[13],O=i[2],z=i[6],B=i[10],k=i[14],T=i[3],F=i[7],N=i[11],X=i[15];return r[0]=o*S+a*A+l*O+c*T,r[4]=o*y+a*P+l*z+c*F,r[8]=o*w+a*L+l*B+c*N,r[12]=o*E+a*I+l*k+c*X,r[1]=h*S+u*A+p*O+f*T,r[5]=h*y+u*P+p*z+f*F,r[9]=h*w+u*L+p*B+f*N,r[13]=h*E+u*I+p*k+f*X,r[2]=d*S+v*A+m*O+g*T,r[6]=d*y+v*P+m*z+g*F,r[10]=d*w+v*L+m*B+g*N,r[14]=d*E+v*I+m*k+g*X,r[3]=x*S+_*A+M*O+b*T,r[7]=x*y+_*P+M*z+b*F,r[11]=x*w+_*L+M*B+b*N,r[15]=x*E+_*I+M*k+b*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],d=t[3],v=t[7],m=t[11],g=t[15],x=l*f-c*p,_=a*f-c*u,M=a*p-l*u,b=o*f-c*h,S=o*p-l*h,y=o*u-a*h;return e*(v*x-m*_+g*M)-n*(d*x-m*b+g*S)+i*(d*_-v*b+g*y)-r*(d*M-v*S+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],d=t[12],v=t[13],m=t[14],g=t[15],x=e*a-n*o,_=e*l-i*o,M=e*c-r*o,b=n*l-i*a,S=n*c-r*a,y=i*c-r*l,w=h*v-u*d,E=h*m-p*d,A=h*g-f*d,P=u*m-p*v,L=u*g-f*v,I=p*g-f*m,O=x*I-_*L+M*P+b*A-S*E+y*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return t[0]=(a*I-l*L+c*P)*z,t[1]=(i*L-n*I-r*P)*z,t[2]=(v*y-m*S+g*b)*z,t[3]=(p*S-u*y-f*b)*z,t[4]=(l*A-o*I-c*E)*z,t[5]=(e*I-i*A+r*E)*z,t[6]=(m*M-d*y-g*_)*z,t[7]=(h*y-p*M+f*_)*z,t[8]=(o*L-a*A+c*w)*z,t[9]=(n*A-e*L-r*w)*z,t[10]=(d*S-v*M+g*x)*z,t[11]=(u*M-h*S-f*x)*z,t[12]=(a*E-o*P-l*w)*z,t[13]=(e*P-n*E+i*w)*z,t[14]=(v*_-d*b-m*x)*z,t[15]=(h*b-u*_+p*x)*z,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,d=r*u,v=o*h,m=o*u,g=a*u,x=l*c,_=l*h,M=l*u,b=n.x,S=n.y,y=n.z;return i[0]=(1-(v+g))*b,i[1]=(f+M)*b,i[2]=(d-_)*b,i[3]=0,i[4]=(f-M)*S,i[5]=(1-(p+g))*S,i[6]=(m+x)*S,i[7]=0,i[8]=(d+_)*y,i[9]=(m-x)*y,i[10]=(1-(p+v))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Xs.set(i[0],i[1],i[2]).length(),a=Xs.set(i[4],i[5],i[6]).length(),l=Xs.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ui.copy(this);let c=1/o,h=1/a,u=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=ai,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),p=(e+t)/(e-t),f=(n+i)/(n-i),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===ai)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===no)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ai,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),p=-(e+t)/(e-t),f=-(n+i)/(n-i),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===ai)d=-2/(o-r),v=-(o+r)/(o-r);else if(a===no)d=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xs=new G,ui=new re,im=new G(0,0,0),sm=new G(1,1,1),os=new G,ca=new G,Zn=new G,ju=new re,Qu=new De,an=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ju,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qu.setFromEuler(this),this.setFromQuaternion(Qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rm=0,td=new G,qs=new De,Xi=new re,ha=new G,Xr=new G,om=new G,am=new De,ed=new G(1,0,0),nd=new G(0,1,0),id=new G(0,0,1),sd={type:"added"},lm={type:"removed"},Ys={type:"childadded",child:null},eh={type:"childremoved",child:null},nh=!0,ih=!0,gi=class s extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new G,e=new an,n=new De,i=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new de}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=nh,this.matrixWorldAutoUpdate=ih,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(ed,t)}rotateY(t){return this.rotateOnAxis(nd,t)}rotateZ(t){return this.rotateOnAxis(id,t)}translateOnAxis(t,e){return td.copy(t).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ed,t)}translateY(t){return this.translateOnAxis(nd,t)}translateZ(t){return this.translateOnAxis(id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ha.copy(t):ha.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Xr,ha,this.up):Xi.lookAt(ha,Xr,this.up),this.quaternion.setFromRotationMatrix(Xi),i&&(Xi.extractRotation(i.matrixWorld),qs.setFromRotationMatrix(Xi),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sd),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lm),eh.child=t,this.dispatchEvent(eh),eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sd),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ih}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ih=t}};gi.DEFAULT_UP=new G(0,1,0);var Je=class extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,d=.005;c.inputState.pinching&&p>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function sh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ie.workingColorSpace){if(t=Kp(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sh(o,r,t+1/3),this.g=sh(o,r,t),this.b=sh(o,r,t-1/3)}return Ie.colorSpaceToWorking(this,i),this}setStyle(t,e=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let n=df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return Ie.workingToColorSpace(En.copy(this),t),Math.round(Te(En.r*255,0,255))*65536+Math.round(Te(En.g*255,0,255))*256+Math.round(Te(En.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(En.copy(this),e);let n=En.r,i=En.g,r=En.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Cn){Ie.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,i=En.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Ss),di.s===0&&(di.h=Ss.h),Ss.s===0&&(Ss.h=di.h);let n=$c(di.h,Ss.h,e),i=$c(di.s,Ss.s,e),r=$c(di.l,Ss.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Me;Me.NAMES=df;var hs=class extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fi=new G,qi=new G,rh=new G,Yi=new G,Zs=new G,Js=new G,rd=new G,oh=new G,ah=new G,lh=new G,ch=new We,hh=new We,uh=new We,oo=class s{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),fi.subVectors(t,e),i.cross(fi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){fi.subVectors(i,e),qi.subVectors(n,e),rh.subVectors(t,e);let o=fi.dot(fi),a=fi.dot(qi),l=fi.dot(rh),c=qi.dot(qi),h=qi.dot(rh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,d=(o*h-a*l)*p;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(o,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return ch.setScalar(0),hh.setScalar(0),uh.setScalar(0),ch.fromBufferAttribute(t,e),hh.fromBufferAttribute(t,n),uh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ch,r.x),o.addScaledVector(hh,r.y),o.addScaledVector(uh,r.z),o}static isFrontFacing(t,e,n,i){return fi.subVectors(n,e),qi.subVectors(t,e),fi.cross(qi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),fi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Zs.subVectors(i,n),Js.subVectors(r,n),oh.subVectors(t,n);let l=Zs.dot(oh),c=Js.dot(oh);if(l<=0&&c<=0)return e.copy(n);ah.subVectors(t,i);let h=Zs.dot(ah),u=Js.dot(ah);if(h>=0&&u<=h)return e.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Zs,o);lh.subVectors(t,r);let f=Zs.dot(lh),d=Js.dot(lh);if(d>=0&&f<=d)return e.copy(r);let v=f*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Js,a);let m=h*d-f*u;if(m<=0&&u-h>=0&&f-d>=0)return rd.subVectors(r,i),a=(u-h)/(u-h+(f-d)),e.copy(i).addScaledVector(rd,a);let g=1/(m+v+p);return o=v*g,a=p*g,e.copy(n).addScaledVector(Zs,o).addScaledVector(Js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qr),da.subVectors(this.max,qr),$s.subVectors(t.a,qr),Ks.subVectors(t.b,qr),js.subVectors(t.c,qr),!dh(hm,$s,Ks,js,da)))return!1;as.subVectors(Ks,$s),ls.subVectors(js,Ks),ws.subVectors($s,js);let e=[0,-as.z,as.y,0,-ls.z,ls.y,0,-ws.z,ws.y,as.z,0,-as.x,ls.z,0,-ls.x,ws.z,0,-ws.x,-as.y,as.x,0,-ls.y,ls.x,0,-ws.y,ws.x,0];return dh(e,$s,Ks,js,da)?(fa.crossVectors(as,ls),e=[fa.x,fa.y,fa.z],dh(e,$s,Ks,js,da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new G,new G,new G,new G,new G,new G,new G,new G],pi=new G,ua=new Vn,$s=new G,Ks=new G,js=new G,as=new G,ls=new G,ws=new G,qr=new G,da=new G,fa=new G,Ts=new G,hm=[1,0,0,0,1,0,0,0,1];function dh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ts.fromArray(s,r);let a=i.x*Math.abs(Ts.x)+i.y*Math.abs(Ts.y)+i.z*Math.abs(Ts.z),l=t.dot(Ts),c=e.dot(Ts),h=n.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var cn=new G,pa=new Rt,um=0,je=class extends Li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:um++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=af,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?iu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qp(t,this.array)}};var ao=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var lo=class extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}},dm=new Vn,Yr=new G,fh=new G,Kn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Yr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(fh)),this.expandByPoint(Yr.copy(t.center).sub(fh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fm=0,oi=new re,ph=new gi,Qs=new G,Jn=new Vn,Zr=new Vn,Ci=new G,ma=new G,ga=new G,Ae=class s extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zp(t)?lo:ao)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return ph.lookAt(t),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,Jn.min),ga.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(ma.addVectors(Jn.min,Zr.min),ga.addVectors(Jn.max,Zr.max),Jn.expandByPoint(ma),Jn.expandByPoint(ga)):(Jn.expandByPoint(Zr.min),Jn.expandByPoint(Zr.max))}Jn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ci.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ci));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ci.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(t,c),Ci.add(Qs)),i=Math.max(i,n.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new G,l[E]=new G;let h=new G,u=new G,p=new G,f=new Rt,d=new Rt,v=new Rt,m=new G,g=new G;function x(E,A,P){c[E]=c[A]=c[P]=1,h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,A),p.fromBufferAttribute(n,P),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,A),v.fromBufferAttribute(r,P),u.sub(h),p.sub(h),d.sub(f),v.sub(f);let L=1/(d.x*v.y-v.x*d.y);isFinite(L)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(p,-d.y).multiplyScalar(L),g.copy(p).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(L),a[E].add(m),a[A].add(m),a[P].add(m),l[E].add(g),l[A].add(g),l[P].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,A=_.length;E<A;++E){let P=_[E],L=P.start,I=P.count;for(let O=L,z=Math.min(t.count,L+I);O<z;O+=3)x(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new G,b=new G,S=new G,y=new G;function w(E){S.fromBufferAttribute(i,E),y.copy(S);let A=a[E];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(y.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(y,M).normalize()),b.crossVectors(y,A);let L=b.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,L)}for(let E=0,A=n.count;E<A;++E)c[E]&&w(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let i=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(t)for(let p=0,f=t.count;p<f;p+=3){let d=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ci.fromBufferAttribute(t,e),Ci.normalize(),t.setXYZ(e,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,d=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let g=0;g<h;g++)p[d++]=c[f++]}return new je(p,h,u)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mh=new G,pm=new G,mm=new de,mi=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=mh.subVectors(n,e).cross(pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(mh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mm.getNormalMatrix(t),i=this.coplanarPoint(mh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gm=0,us=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=gr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Uh,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ji=new G,gh=new G,xa=new G,va=new G,co=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){gh.copy(t).add(e).multiplyScalar(.5),xa.copy(e).sub(t).normalize(),va.copy(this.origin).sub(gh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xa),a=va.dot(this.direction),l=-va.dot(xa),c=va.lengthSq(),h=Math.abs(1-o*o),u,p,f,d;if(h>0)if(u=o*l-a,p=o*a-l,d=r*h,u>=0)if(p>=-d)if(p<=d){let v=1/h;u*=v,p*=v,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-d?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=d?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(gh).addScaledVector(xa,p),f}intersectSphere(t,e){if(t.radius<0)return null;Ji.subVectors(t.center,this.origin);let n=Ji.dot(this.direction),i=Ji.dot(Ji)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,p=t.y-o.y,f=t.z-o.z,d=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,x=n.y-o.y,_=n.z-o.z,M=Math.abs(l),b=Math.abs(c),S=Math.abs(h),y,w,E,A,P,L,I,O,z,B,k,T;if(M>=b&&M>=S?(E=l,L=u,z=d,T=g,l>=0?(y=c,w=h,A=p,P=f,I=v,O=m,B=x,k=_):(y=h,w=c,A=f,P=p,I=m,O=v,B=_,k=x)):b>=S?(E=c,L=p,z=v,T=x,c>=0?(y=h,w=l,A=f,P=u,I=m,O=d,B=_,k=g):(y=l,w=h,A=u,P=f,I=d,O=m,B=g,k=_)):(E=h,L=f,z=m,T=_,h>=0?(y=l,w=c,A=u,P=p,I=d,O=v,B=g,k=x):(y=c,w=l,A=p,P=u,I=v,O=d,B=x,k=g)),E===0)return null;let F=y/E,N=w/E,X=1/E,$=A-F*L,Q=P-N*L,W=I-F*z,J=O-N*z,at=B-F*T,ut=k-N*T,ct=at*J-ut*W,ft=$*ut-Q*at,kt=W*Q-J*$;if(i){if(ct<0||ft<0||kt<0)return null}else if((ct<0||ft<0||kt<0)&&(ct>0||ft>0||kt>0))return null;let Tt=ct+ft+kt;if(Tt===0)return null;let Nt=X*(ct*L+ft*z+kt*T);return(Tt>0?Nt<0:Nt>0)?null:this.at(Nt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},el=class extends us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},od=new re,As=new co,ya=new Kn,ad=new G,_a=new G,Ma=new G,ba=new G,ld=new G,cd=new G,hd=new G,Sa=new Rt,wa=new Rt,Ta=new Rt,xh=new We,Aa=new We,ud=new G,Ea=new G,he=class extends gi{constructor(t=new Ae,e=new el){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Aa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(xh.fromBufferAttribute(o[c],e),a?Aa.addScaledVector(xh,u):Aa.addScaledVector(xh.sub(n),u))}n.add(Aa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(ya.containsPoint(As.origin)===!1&&(As.intersectSphere(ya,ad)===null||As.origin.distanceToSquared(ad)>(t.far-t.near)**2))&&(od.copy(r).invert(),As.copy(t.ray).applyMatrix4(od),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=p.length;d<v;d++){let m=p[d],g=o[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,b=_;M<b;M+=3){let S=a.getX(M),y=a.getX(M+1),w=a.getX(M+2);i=Ca(this,g,t,n,c,h,u,S,y,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=d,g=v;m<g;m+=3){let x=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);i=Ca(this,o,t,n,c,h,u,x,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=p.length;d<v;d++){let m=p[d],g=o[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,b=_;M<b;M+=3){let S=M,y=M+1,w=M+2;i=Ca(this,g,t,n,c,h,u,S,y,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=d,g=v;m<g;m+=3){let x=m,_=m+1,M=m+2;i=Ca(this,o,t,n,c,h,u,x,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function xm(s,t,e,n,i,r,o,a){let l;if(t.side===bn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Di,a),l===null)return null;Ea.copy(a),Ea.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ea);return c<e.near||c>e.far?null:{distance:c,point:Ea.clone(),object:s}}function Ca(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,_a),s.getVertexAttribute("position",l,Ma),s.getVertexAttribute("position",c,ba);let h=xm(s,t,e,n,_a,Ma,ba,ud);if(h){let u=new G;oo.getBarycoord(ud,_a,Ma,ba,u),i&&(s.getVertexAttribute("uv",a,Sa),s.getVertexAttribute("uv",l,wa),s.getVertexAttribute("uv",c,Ta),h.uv=new Rt().addScaledVector(Sa,u.x).addScaledVector(wa,u.y).addScaledVector(Ta,u.z)),r&&(s.getVertexAttribute("uv1",a,Sa),s.getVertexAttribute("uv1",l,wa),s.getVertexAttribute("uv1",c,Ta),h.uv1=new Rt().addScaledVector(Sa,u.x).addScaledVector(wa,u.y).addScaledVector(Ta,u.z)),o&&(s.getVertexAttribute("normal",a,ld),s.getVertexAttribute("normal",l,cd),s.getVertexAttribute("normal",c,hd),h.normal=new G().addScaledVector(ld,u.x).addScaledVector(cd,u.y).addScaledVector(hd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new G,materialIndex:0};oo.getNormal(_a,Ma,ba,p.normal),h.face=p,h.barycoord=u}return h}var Ki=class extends Un{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ge,h=Ge,u,p){super(null,o,a,l,c,h,i,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mn=class extends je{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new re,dd=new re,Ra=[],fd=new Vn,vm=new re,Jr=new he,$r=new Kn,Ni=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),fd.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),$r.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),t.ray.intersectsSphere($r)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,tr),dd.multiplyMatrices(n,tr),Jr.matrixWorld=dd,Jr.raycast(t,Ra);for(let o=0,a=Ra.length;o<a;o++){let l=Ra[o];l.instanceId=r,l.object=this,e.push(l)}Ra.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(i*this.count),i,this.count,Us,Fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Es=new Kn,ym=new Rt(.5,.5),Ia=new G,ji=class{constructor(t=new mi,e=new mi,n=new mi,i=new mi,r=new mi,o=new mi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],d=r[8],v=r[9],m=r[10],g=r[11],x=r[12],_=r[13],M=r[14],b=r[15];if(i[0].setComponents(c-o,f-h,g-d,b-x).normalize(),i[1].setComponents(c+o,f+h,g+d,b+x).normalize(),i[2].setComponents(c+a,f+u,g+v,b+_).normalize(),i[3].setComponents(c-a,f-u,g-v,b-_).normalize(),n)i[4].setComponents(l,p,m,M).normalize(),i[5].setComponents(c-l,f-p,g-m,b-M).normalize();else if(i[4].setComponents(c-l,f-p,g-m,b-M).normalize(),e===ai)i[5].setComponents(c+l,f+p,g+m,b+M).normalize();else if(e===no)i[5].setComponents(l,p,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=ym.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ia.x=i.normal.x>0?t.max.x:t.min.x,Ia.y=i.normal.y>0?t.max.y:t.min.y,Ia.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pd=new re,nl=class s{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ji),n[i].setFromProjectionMatrix(pd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ji),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var il=class extends us{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},md=new re,Th=new co,Pa=new Kn,La=new G,ho=class extends gi{constructor(t=new Ae,e=new il){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(i),Pa.radius+=r,t.ray.intersectsSphere(Pa)===!1)return;md.copy(i).invert(),Th.copy(t.ray).applyMatrix4(md);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let d=p,v=f;d<v;d++){let m=c.getX(d);La.fromBufferAttribute(u,m),gd(La,m,l,i,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let d=p,v=f;d<v;d++)La.fromBufferAttribute(u,d),gd(La,d,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gd(s,t,e,n,i,r,o){let a=Th.distanceSqToPoint(s);if(a<e){let l=new G;Th.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var uo=class extends Un{constructor(t=[],e=Qi,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rs=class extends Un{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends Un{constructor(t,e,n=ti,i,r,o,a=Ge,l=Ge,c,h=Pi,u=1){if(h!==Pi&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fo=class extends xi{constructor(t,e=ti,n=Qi,i,r,o=Ge,a=Ge,l,c=Pi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},po=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ds=class s extends Ae{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,i,o,2),d("x","z","y",1,-1,t,n,-e,i,o,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function d(v,m,g,x,_,M,b,S,y,w,E){let A=M/y,P=b/w,L=M/2,I=b/2,O=S/2,z=y+1,B=w+1,k=0,T=0,F=new G;for(let N=0;N<B;N++){let X=N*P-I;for(let $=0;$<z;$++){let Q=$*A-L;F[v]=Q*x,F[m]=X*_,F[g]=O,c.push(F.x,F.y,F.z),F[v]=0,F[m]=0,F[g]=S>0?1:-1,h.push(F.x,F.y,F.z),u.push($/y),u.push(1-N/w),k+=1}}for(let N=0;N<w;N++)for(let X=0;X<y;X++){let $=p+X+z*N,Q=p+X+z*(N+1),W=p+(X+1)+z*(N+1),J=p+(X+1)+z*N;l.push($,Q,J),l.push(Q,W,J),T+=6}a.addGroup(f,T,E),f+=T,p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Is=class s extends Ae{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],p=[],f=[],d=0,v=[],m=n/2,g=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(f,2));function x(){let M=new G,b=new G,S=0,y=(e-t)/n;for(let w=0;w<=r;w++){let E=[],A=w/r,P=A*(e-t)+t;for(let L=0;L<=i;L++){let I=L/i,O=I*l+a,z=Math.sin(O),B=Math.cos(O);b.x=P*z,b.y=-A*n+m,b.z=P*B,u.push(b.x,b.y,b.z),M.set(z,y,B).normalize(),p.push(M.x,M.y,M.z),f.push(I,1-A),E.push(d++)}v.push(E)}for(let w=0;w<i;w++)for(let E=0;E<r;E++){let A=v[E][w],P=v[E+1][w],L=v[E+1][w+1],I=v[E][w+1];(t>0||E!==0)&&(h.push(A,P,I),S+=3),(e>0||E!==r-1)&&(h.push(P,L,I),S+=3)}c.addGroup(g,S,0),g+=S}function _(M){let b=d,S=new Rt,y=new G,w=0,E=M===!0?t:e,A=M===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,m*A,0),p.push(0,A,0),f.push(.5,.5),d++;let P=d;for(let L=0;L<=i;L++){let O=L/i*l+a,z=Math.cos(O),B=Math.sin(O);y.x=E*B,y.y=m*A,y.z=E*z,u.push(y.x,y.y,y.z),p.push(0,A,0),S.x=z*.5+.5,S.y=B*.5*A+.5,f.push(S.x,S.y),d++}for(let L=0;L<i;L++){let I=b+L,O=P+L;M===!0?h.push(O,O+1,I):h.push(O+1,O,I),w+=3}c.addGroup(g,w,M===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],p=n[i+1]-h,f=(o-h)/p;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Rt:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,i=[],r=[],o=[],a=new G,l=new re;for(let f=0;f<=t;f++){let d=f/t;i[f]=this.getTangentAt(d,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Te(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,d))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Te(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],f*d)),o[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},cr=class extends jn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Rt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sl=class extends cr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function su(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,i(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var xd=new G,vd=new G,vh=new su,yh=new su,_h=new su,hr=class extends jn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new G){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(vd.subVectors(i[0],i[1]).add(i[0]),c=vd);let u=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(xd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=xd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),vh.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,d,v,m),yh.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,d,v,m),_h.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,d,v,m)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),yh.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),_h.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(vh.calc(l),yh.calc(l),_h.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new G().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function _m(s,t){let e=1-s;return e*e*t}function Mm(s,t){return 2*(1-s)*s*t}function bm(s,t){return s*s*t}function jr(s,t,e,n){return _m(s,t)+Mm(s,e)+bm(s,n)}function Sm(s,t){let e=1-s;return e*e*e*t}function wm(s,t){let e=1-s;return 3*e*e*s*t}function Tm(s,t){return 3*(1-s)*s*s*t}function Am(s,t){return s*s*s*t}function Qr(s,t,e,n,i){return Sm(s,t)+wm(s,e)+Tm(s,n)+Am(s,i)}var mo=class extends jn{constructor(t=new Rt,e=new Rt,n=new Rt,i=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Rt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,i.x,r.x,o.x,a.x),Qr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rl=class extends jn{constructor(t=new G,e=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,i.x,r.x,o.x,a.x),Qr(t,i.y,r.y,o.y,a.y),Qr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends jn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends jn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends jn{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,i.x,r.x,o.x),jr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends jn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,i.x,r.x,o.x),jr(t,i.y,r.y,o.y),jr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(yd(a,l.x,c.x,h.x,u.x),yd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Rt().fromArray(i))}return this}},al=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:hr,CubicBezierCurve:mo,CubicBezierCurve3:rl,EllipseCurve:cr,LineCurve:go,LineCurve3:ol,QuadraticBezierCurve:xo,QuadraticBezierCurve3:vo,SplineCurve:yo}),ll=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new al[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new al[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},_o=class extends ll{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new go(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new xo(this.currentPoint.clone(),new Rt(t,e),new Rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new mo(this.currentPoint.clone(),new Rt(t,e),new Rt(n,i),new Rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new yo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new cr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vi=class extends _o{constructor(t){super(t),this.uuid=vr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new _o().fromJSON(i))}return this}};function Em(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=ff(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Lm(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let p=e;p<i;p+=e){let f=s[p],d=s[p+1];f<a&&(a=f),d<l&&(l=d),f>h&&(h=f),d>u&&(u=d)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Mo(r,o,e,a,l,c,0),o}function ff(s,t,e,n,i){let r;if(i===Hm(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=_d(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=_d(o/n|0,s[o],s[o+1],r);return r&&ur(r,r.next)&&(So(r),r=r.next),r}function Ps(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ur(e,e.next)||en(e.prev,e,e.next)===0)){if(So(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mo(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Om(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Rm(s,n,i,r):Cm(s)){t.push(l.i,s.i,c.i),So(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Im(Ps(s),t),Mo(s,t,e,n,i,r,2)):o===2&&Pm(s,t,e,n,i,r):Mo(Ps(s),t,e,n,i,r,1);break}}}function Cm(s){let t=s.prev,e=s,n=s.next;if(en(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),p=Math.max(i,r,o),f=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=p&&d.y>=u&&d.y<=f&&Kr(i,a,r,l,o,c,d.x,d.y)&&en(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Rm(s,t,e,n){let i=s.prev,r=s,o=s.next;if(en(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,p=o.y,f=Math.min(a,l,c),d=Math.min(h,u,p),v=Math.max(a,l,c),m=Math.max(h,u,p),g=Ah(f,d,t,e,n),x=Ah(v,m,t,e,n),_=s.prevZ,M=s.nextZ;for(;_&&_.z>=g&&M&&M.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=d&&_.y<=m&&_!==i&&_!==o&&Kr(a,h,l,u,c,p,_.x,_.y)&&en(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=f&&M.x<=v&&M.y>=d&&M.y<=m&&M!==i&&M!==o&&Kr(a,h,l,u,c,p,M.x,M.y)&&en(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=v&&_.y>=d&&_.y<=m&&_!==i&&_!==o&&Kr(a,h,l,u,c,p,_.x,_.y)&&en(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=v&&M.y>=d&&M.y<=m&&M!==i&&M!==o&&Kr(a,h,l,u,c,p,M.x,M.y)&&en(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Im(s,t){let e=s;do{let n=e.prev,i=e.next.next;!ur(n,i)&&mf(n,e,e.next,i)&&bo(n,i)&&bo(i,n)&&(t.push(n.i,e.i,i.i),So(e),So(e.next),e=s=i),e=e.next}while(e!==s);return Ps(e)}function Pm(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bm(o,a)){let l=gf(o,a);o=Ps(o,o.next),l=Ps(l,l.next),Mo(o,t,e,n,i,r,0),Mo(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Lm(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=ff(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(km(c))}i.sort(Nm);for(let r=0;r<i.length;r++)e=Dm(i[r],e);return e}function Nm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Dm(s,t){let e=Um(s,t);if(!e)return t;let n=gf(e,s);return Ps(n,n.next),Ps(e,e.next)}function Um(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(ur(s,e))return e;do{if(ur(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);bo(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Fm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Fm(s,t){return en(s.prev,s,t.prev)<0&&en(t.next,s,s.next)<0}function Om(s,t,e,n){let i=s;do i.z===0&&(i.z=Ah(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,zm(i)}function zm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Ah(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function km(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function pf(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Kr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&pf(s,t,e,n,i,r,o,a)}function Bm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Vm(s,t)&&(bo(s,t)&&bo(t,s)&&Gm(s,t)&&(en(s.prev,s,t.prev)||en(s,t.prev,t))||ur(s,t)&&en(s.prev,s,s.next)>0&&en(t.prev,t,t.next)>0)}function en(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ur(s,t){return s.x===t.x&&s.y===t.y}function mf(s,t,e,n){let i=Da(en(s,t,e)),r=Da(en(s,t,n)),o=Da(en(e,n,s)),a=Da(en(e,n,t));return!!(i!==r&&o!==a||i===0&&Na(s,e,t)||r===0&&Na(s,n,t)||o===0&&Na(e,s,n)||a===0&&Na(e,t,n))}function Na(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Da(s){return s>0?1:s<0?-1:0}function Vm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&mf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function bo(s,t){return en(s.prev,s,s.next)<0?en(s,t,s.next)>=0&&en(s,s.prev,t)>=0:en(s,t,s.prev)<0||en(s,s.next,t)<0}function Gm(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function gf(s,t){let e=Eh(s.i,s.x,s.y),n=Eh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _d(s,t,e,n){let i=Eh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function So(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Eh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ch=class{static triangulate(t,e,n=2){return Em(t,e,n)}},Bn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Md(t),bd(n,t);let o=t.length;e.forEach(Md);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,bd(n,e[l]);let a=Ch.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Md(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function bd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var dr=class s extends Ae{constructor(t=new vi([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Wm,_,M=!1,b,S,y,w;if(g){_=g.getSpacedPoints(h),M=!0,p=!1;let Z=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,Z),S=new G,y=new G,w=new G}p||(m=0,f=0,d=0,v=0);let E=a.extractPoints(c),A=E.shape,P=E.holes;!Bn.isClockWise(A)&&(A=A.reverse());for(let Z=0,st=P.length;Z<st;Z++){let dt=P[Z];Bn.isClockWise(dt)&&(P[Z]=dt.reverse())}function I(Z){let dt=10000000000000001e-36,bt=Z[0];for(let Mt=1;Mt<=Z.length;Mt++){let Kt=Mt%Z.length,Gt=Z[Kt],fe=Gt.x-bt.x,pe=Gt.y-bt.y,ge=fe*fe+pe*pe,q=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(bt.x),Math.abs(bt.y)),Ye=dt*q*q;if(ge<=Ye){Z.splice(Kt,1),Mt--;continue}bt=Gt}}I(A),P.forEach(I);let O=P.length,z=A;for(let Z=0;Z<O;Z++){let st=P[Z];A=A.concat(st)}function B(Z,st,dt){return st||ce("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(st,dt)}let k=A.length;function T(Z,st,dt){let bt,Mt,Kt,Gt=Z.x-st.x,fe=Z.y-st.y,pe=dt.x-Z.x,ge=dt.y-Z.y,q=Gt*Gt+fe*fe,Ye=Gt*ge-fe*pe;if(Math.abs(Ye)>Number.EPSILON){let xe=Math.sqrt(q),Re=Math.sqrt(pe*pe+ge*ge),At=st.x-fe/xe,Ue=st.y+Gt/xe,Ut=dt.x-ge/Re,ie=dt.y+pe/Re,U=((Ut-At)*ge-(ie-Ue)*pe)/(Gt*ge-fe*pe);bt=At+Gt*U-Z.x,Mt=Ue+fe*U-Z.y;let C=bt*bt+Mt*Mt;if(C<=2)return new Rt(bt,Mt);Kt=Math.sqrt(C/2)}else{let xe=!1;Gt>Number.EPSILON?pe>Number.EPSILON&&(xe=!0):Gt<-Number.EPSILON?pe<-Number.EPSILON&&(xe=!0):Math.sign(fe)===Math.sign(ge)&&(xe=!0),xe?(bt=-fe,Mt=Gt,Kt=Math.sqrt(q)):(bt=Gt,Mt=fe,Kt=Math.sqrt(q/2))}return new Rt(bt/Kt,Mt/Kt)}let F=[];for(let Z=0,st=z.length,dt=st-1,bt=Z+1;Z<st;Z++,dt++,bt++)dt===st&&(dt=0),bt===st&&(bt=0),F[Z]=T(z[Z],z[dt],z[bt]);let N=[],X,$=F.concat();for(let Z=0,st=O;Z<st;Z++){let dt=P[Z];X=[];for(let bt=0,Mt=dt.length,Kt=Mt-1,Gt=bt+1;bt<Mt;bt++,Kt++,Gt++)Kt===Mt&&(Kt=0),Gt===Mt&&(Gt=0),X[bt]=T(dt[bt],dt[Kt],dt[Gt]);N.push(X),$=$.concat(X)}let Q;if(m===0)Q=Bn.triangulateShape(z,P);else{let Z=[],st=[];for(let dt=0;dt<m;dt++){let bt=dt/m,Mt=f*Math.cos(bt*Math.PI/2),Kt=d*Math.sin(bt*Math.PI/2)+v;for(let Gt=0,fe=z.length;Gt<fe;Gt++){let pe=B(z[Gt],F[Gt],Kt);ft(pe.x,pe.y,-Mt),bt===0&&Z.push(pe)}for(let Gt=0,fe=O;Gt<fe;Gt++){let pe=P[Gt];X=N[Gt];let ge=[];for(let q=0,Ye=pe.length;q<Ye;q++){let xe=B(pe[q],X[q],Kt);ft(xe.x,xe.y,-Mt),bt===0&&ge.push(xe)}bt===0&&st.push(ge)}}Q=Bn.triangulateShape(Z,st)}let W=Q.length,J=d+v;for(let Z=0;Z<k;Z++){let st=p?B(A[Z],$[Z],J):A[Z];M?(y.copy(b.normals[0]).multiplyScalar(st.x),S.copy(b.binormals[0]).multiplyScalar(st.y),w.copy(_[0]).add(y).add(S),ft(w.x,w.y,w.z)):ft(st.x,st.y,0)}for(let Z=1;Z<=h;Z++)for(let st=0;st<k;st++){let dt=p?B(A[st],$[st],J):A[st];M?(y.copy(b.normals[Z]).multiplyScalar(dt.x),S.copy(b.binormals[Z]).multiplyScalar(dt.y),w.copy(_[Z]).add(y).add(S),ft(w.x,w.y,w.z)):ft(dt.x,dt.y,u/h*Z)}for(let Z=m-1;Z>=0;Z--){let st=Z/m,dt=f*Math.cos(st*Math.PI/2),bt=d*Math.sin(st*Math.PI/2)+v;for(let Mt=0,Kt=z.length;Mt<Kt;Mt++){let Gt=B(z[Mt],F[Mt],bt);ft(Gt.x,Gt.y,u+dt)}for(let Mt=0,Kt=P.length;Mt<Kt;Mt++){let Gt=P[Mt];X=N[Mt];for(let fe=0,pe=Gt.length;fe<pe;fe++){let ge=B(Gt[fe],X[fe],bt);M?ft(ge.x,ge.y+_[h-1].y,_[h-1].x+dt):ft(ge.x,ge.y,u+dt)}}}at(),ut();function at(){let Z=i.length/3;if(p){let st=0,dt=k*st;for(let bt=0;bt<W;bt++){let Mt=Q[bt];kt(Mt[2]+dt,Mt[1]+dt,Mt[0]+dt)}st=h+m*2,dt=k*st;for(let bt=0;bt<W;bt++){let Mt=Q[bt];kt(Mt[0]+dt,Mt[1]+dt,Mt[2]+dt)}}else{for(let st=0;st<W;st++){let dt=Q[st];kt(dt[2],dt[1],dt[0])}for(let st=0;st<W;st++){let dt=Q[st];kt(dt[0]+k*h,dt[1]+k*h,dt[2]+k*h)}}n.addGroup(Z,i.length/3-Z,0)}function ut(){let Z=i.length/3,st=0;ct(z,st),st+=z.length;for(let dt=0,bt=P.length;dt<bt;dt++){let Mt=P[dt];ct(Mt,st),st+=Mt.length}n.addGroup(Z,i.length/3-Z,1)}function ct(Z,st){let dt=Z.length;for(;--dt>=0;){let bt=dt,Mt=dt-1;Mt<0&&(Mt=Z.length-1);for(let Kt=0,Gt=h+m*2;Kt<Gt;Kt++){let fe=k*Kt,pe=k*(Kt+1),ge=st+bt+fe,q=st+Mt+fe,Ye=st+Mt+pe,xe=st+bt+pe;Tt(ge,q,Ye,xe)}}}function ft(Z,st,dt){l.push(Z),l.push(st),l.push(dt)}function kt(Z,st,dt){Nt(Z),Nt(st),Nt(dt);let bt=i.length/3,Mt=x.generateTopUV(n,i,bt-3,bt-2,bt-1);te(Mt[0]),te(Mt[1]),te(Mt[2])}function Tt(Z,st,dt,bt){Nt(Z),Nt(st),Nt(bt),Nt(st),Nt(dt),Nt(bt);let Mt=i.length/3,Kt=x.generateSideWallUV(n,i,Mt-6,Mt-3,Mt-2,Mt-1);te(Kt[0]),te(Kt[1]),te(Kt[3]),te(Kt[1]),te(Kt[2]),te(Kt[3])}function Nt(Z){i.push(l[Z*3+0]),i.push(l[Z*3+1]),i.push(l[Z*3+2])}function te(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new al[i.type]().fromJSON(i)),new s(n,t.options)}},Wm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Rt(r,o),new Rt(a,l),new Rt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[i*3],f=t[i*3+1],d=t[i*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Rt(o,1-l),new Rt(c,1-u),new Rt(p,1-d),new Rt(v,1-g)]:[new Rt(a,1-l),new Rt(h,1-u),new Rt(f,1-d),new Rt(m,1-g)]}};function Xm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var yi=class s extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,p=e/l,f=[],d=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*p-o;for(let _=0;_<c;_++){let M=_*u-r;d.push(M,-x,0),v.push(0,0,1),m.push(_/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let _=x+c*g,M=x+c*(g+1),b=x+1+c*(g+1),S=x+1+c*g;f.push(_,M,S),f.push(M,b,S)}this.setIndex(f),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var fr=class s extends Ae{constructor(t=new vi([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(i,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function c(h){let u=i.length/3,p=h.extractPoints(e),f=p.shape,d=p.holes;Bn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=d.length;m<g;m++){let x=d[m];Bn.isClockWise(x)===!0&&(d[m]=x.reverse())}let v=Bn.triangulateShape(f,d);for(let m=0,g=d.length;m<g;m++){let x=d[m];f=f.concat(x)}for(let m=0,g=f.length;m<g;m++){let x=f[m];i.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],_=x[0]+u,M=x[1]+u,b=x[2]+u;n.push(_,M,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return qm(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function qm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var wo=class s extends Ae{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new G,p=new G,f=[],d=[],v=[],m=[];for(let g=0;g<=n;g++){let x=[],_=g/n,M=o+_*a,b=t*Math.cos(M),S=Math.sqrt(t*t-b*b),y=0;g===0&&o===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let E=w/e,A=i+E*r;u.x=-S*Math.cos(A),u.y=b,u.z=S*Math.sin(A),d.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(E+y,1-_),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let _=h[g][x+1],M=h[g][x],b=h[g+1][x],S=h[g+1][x+1];(g!==0||o>0)&&f.push(_,M,S),(g!==n-1||l<Math.PI)&&f.push(M,b,S)}this.setIndex(f),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var To=class s extends Ae{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],p=new G,f=new G,d=new G;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=i;g++){let x=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),p.x=t*Math.cos(x),p.y=t*Math.sin(x),d.subVectors(f,p).normalize(),h.push(d.x,d.y,d.z),u.push(g/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){let g=(i+1)*v+m-1,x=(i+1)*(v-1)+m-1,_=(i+1)*(v-1)+m,M=(i+1)*v+m;l.push(g,x,M),l.push(x,_,M)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ao=class s extends Ae{constructor(t=new vo(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,l=new G,c=new Rt,h=new G,u=[],p=[],f=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(f,2));function v(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),x(),g()}function m(_){h=t.getPointAt(_/e,h);let M=o.normals[_],b=o.binormals[_];for(let S=0;S<=i;S++){let y=S/i*Math.PI*2,w=Math.sin(y),E=-Math.cos(y);l.x=E*M.x+w*b.x,l.y=E*M.y+w*b.y,l.z=E*M.z+w*b.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let M=1;M<=i;M++){let b=(i+1)*(_-1)+(M-1),S=(i+1)*_+(M-1),y=(i+1)*_+M,w=(i+1)*(_-1)+M;d.push(b,S,w),d.push(S,y,w)}}function x(){for(let _=0;_<=e;_++)for(let M=0;M<=i;M++)c.x=_/e,c.y=M/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new al[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Fs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Sd(i))i.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Sd(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Rn(s){let t={};for(let e=0;e<s.length;e++){let n=Fs(s[e]);for(let i in n)t[i]=n[i]}return t}function Sd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ym(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ru(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var xf={clone:Fs,merge:Rn},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(i.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new We().fromArray(i.value);break;case"m3":this.uniforms[n].value=new de().fromArray(i.value);break;case"m4":this.uniforms[n].value=new re().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cl=class extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var hl=class extends us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ul=class extends us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function er(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ua(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var fs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dl=class extends fs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sh:r=t,a=2*e-n;break;case wh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sh:o=t,l=2*n-e;break;case wh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-e)/(i-e),v=d*d,m=v*d,g=-p*m+2*p*v-p*d,x=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*d+1,_=(-1-f)*m+(1.5+f)*v+.5*d,M=f*m-f*v;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+x*o[c+b]+_*o[l+b]+M*o[u+b];return r}},fl=class extends fs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},pl=class extends fs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ml=class extends fs{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(i-e),v=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*d;return r}let p=a*2,f=t-1;for(let d=0;d!==a;++d){let v=o[c+d],m=o[l+d],g=f*p+d*2,x=u[g],_=u[g+1],M=t*p+d*2,b=h[M],S=h[M+1],y=Km(n,e,x,b,i);r[d]=vf(y,v,_,S,m)}return r}};function vf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function $m(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Km(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=vf(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=$m(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Qn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ua(t.settings)&&(n.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ml(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case to:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case Mh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return Mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ua(this.settings)&&(wd(this.settings.inTangents,t),wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ua(this.settings)&&(Td(this.settings.inTangents,t),Td(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ce("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&$p(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,p=u-n,f=u+n;for(let d=0;d!==n;++d){let v=e[u+d];if(v!==e[p+d]||v!==e[f+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ua(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function wd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Td(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=$a;var ps=class extends Qn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=to;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Qn{constructor(t,e,n,i){super(t,e,n,i)}};gl.prototype.ValueTypeName="color";var xl=class extends Qn{constructor(t,e,n,i){super(t,e,n,i)}};xl.prototype.ValueTypeName="number";var vl=class extends fs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)De.slerpFlat(r,0,o,c-a,o,c,l);return r}},Eo=class extends Qn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Qn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=to;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Qn{constructor(t,e,n,i){super(t,e,n,i)}};yl.prototype.ValueTypeName="vector";var _l=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],d=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yf=new _l,Ml=class{constructor(t){this.manager=t!==void 0?t:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=new G,Oa=new De,Ri=new G,Co=class extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fa,Oa,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,Ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fa,Oa,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,Ri.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},cs=new G,Ad=new Rt,Ed=new Rt,Dn=class extends Co{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,Ad,Ed),e.subVectors(Ed,Ad)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gs=class extends Co{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var _i=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var nr=-90,ir=1,pr=class extends gi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Dn(nr,ir,t,e);i.layers=this.layers,this.add(i);let r=new Dn(nr,ir,t,e);r.layers=this.layers,this.add(r);let o=new Dn(nr,ir,t,e);o.layers=this.layers,this.add(o);let a=new Dn(nr,ir,t,e);a.layers=this.layers,this.add(a);let l=new Dn(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new Dn(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},bl=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ou="\\[\\]\\.:\\/",jm=new RegExp("["+ou+"]","g"),au="[^"+ou+"]",Qm="[^"+ou.replace("\\.","")+"]",t0=/((?:WC+[\/:])*)/.source.replace("WC",au),e0=/(WCOD+)?/.source.replace("WCOD",Qm),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),s0=new RegExp("^"+t0+e0+n0+i0+"$"),r0=["material","materials","bones","map"],za=["__proto__","constructor","prototype"],Rh=class{constructor(t,e,n){let i=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(t){let e=s0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);r0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(za.includes(n)||za.includes(e.objectIndex)||za.includes(i)||za.includes(r)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Rh;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zy=new Float32Array(1);var Ih=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function lu(s,t,e,n){let i=o0(n);switch(e){case $h:return s*t;case Us:return s*t/i.components*i.byteLength;case El:return s*t/i.components*i.byteLength;case Oi:return s*t*2/i.components*i.byteLength;case Cl:return s*t*2/i.components*i.byteLength;case Kh:return s*t*3/i.components*i.byteLength;case hn:return s*t*4/i.components*i.byteLength;case Rl:return s*t*4/i.components*i.byteLength;case No:case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Uo:case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Nl:return Math.max(s,16)*Math.max(t,8)/4;case Il:case Ll:return Math.max(s,8)*Math.max(t,8)/2;case Dl:case Ul:case Ol:case zl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fl:case Oo:case kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ql:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case jl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case tc:case ec:case nc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ic:case sc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case zo:case rc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o0(s){switch(s){case sn:case qh:return{byteLength:1,components:1};case xr:case Yh:case ei:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case ti:case wl:case Fn:return{byteLength:4,components:1};case Zh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vf(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function l0(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let d;if(h instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=s.HALF_FLOAT;else if(h instanceof Uint16Array)d=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=s.SHORT;else if(h instanceof Uint32Array)d=s.UNSIGNED_INT;else if(h instanceof Int32Array)d=s.INT;else if(h instanceof Int8Array)d=s.BYTE;else if(h instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let u=c.array,p=c.updateRanges;if(s.bindBuffer(h,l),p.length===0)s.bufferSubData(h,0,u);else{p.sort(i);let f=0;for(let d=1;d<p.length;d++){let v=p[f],m=p[d];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,p[f]=m)}p.length=f+1;for(let d=0,v=p.length;d<v;d++){let m=p[d];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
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
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,L0=`#define PI 3.141592653589793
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
} // validated`,N0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J0=`#ifdef USE_GRADIENTMAP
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
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tg=`#ifdef USE_ANISOTROPY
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
#endif`,eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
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
#endif`,og=`uniform sampler2D dfgLUT;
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
}`,ag=`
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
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
#endif`,Lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yg=`float getShadowMask() {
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
}`,Zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cx=`uniform sampler2D t2D;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform float backgroundBlurriness;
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`#include <common>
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
}`,mx=`#if DEPTH_PACKING == 3200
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
}`,gx=`#define DISTANCE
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
}`,xx=`#define DISTANCE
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`uniform float scale;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,wx=`#define LAMBERT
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
}`,Tx=`#define LAMBERT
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
}`,Ax=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,Cx=`#define NORMAL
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
}`,Rx=`#define NORMAL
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
}`,Ix=`#define PHONG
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
}`,Px=`#define PHONG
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
}`,Lx=`#define STANDARD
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
}`,Nx=`#define STANDARD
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
}`,Dx=`#define TOON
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
}`,Ux=`#define TOON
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
}`,Fx=`uniform float size;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,kx=`uniform vec3 color;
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
}`,Bx=`uniform float rotation;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:c0,alphahash_pars_fragment:h0,alphamap_fragment:u0,alphamap_pars_fragment:d0,alphatest_fragment:f0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:x0,batching_vertex:v0,begin_vertex:y0,beginnormal_vertex:_0,bsdfs:M0,iridescence_fragment:b0,bumpmap_pars_fragment:S0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:E0,color_fragment:C0,color_pars_fragment:R0,color_pars_vertex:I0,color_vertex:P0,common:L0,defaultnormal_vertex:N0,displacementmap_pars_vertex:D0,displacementmap_vertex:U0,emissivemap_fragment:F0,emissivemap_pars_fragment:O0,colorspace_fragment:z0,colorspace_pars_fragment:k0,envmap_fragment:B0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:tg,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:Z0,gradientmap_pars_fragment:J0,lightmap_pars_fragment:$0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:j0,lights_pars_begin:Q0,lights_toon_fragment:eg,lights_toon_pars_fragment:ng,lights_phong_fragment:ig,lights_phong_pars_fragment:sg,lights_physical_fragment:rg,lights_physical_pars_fragment:og,lights_fragment_begin:ag,lights_fragment_maps:lg,lights_fragment_end:cg,lightprobes_pars_fragment:hg,logdepthbuf_fragment:ug,logdepthbuf_pars_fragment:dg,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:pg,map_fragment:mg,map_pars_fragment:gg,map_particle_fragment:xg,map_particle_pars_fragment:vg,metalnessmap_fragment:yg,metalnessmap_pars_fragment:_g,morphinstance_vertex:Mg,morphcolor_vertex:bg,morphnormal_vertex:Sg,morphtarget_pars_vertex:wg,morphtarget_vertex:Tg,normal_fragment_begin:Ag,normal_fragment_maps:Eg,normal_pars_fragment:Cg,normal_pars_vertex:Rg,normal_vertex:Ig,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Lg,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ug,opaque_fragment:Fg,packing:Og,premultiplied_alpha_fragment:zg,project_vertex:kg,dithering_fragment:Bg,dithering_pars_fragment:Vg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Wg,shadowmap_pars_vertex:Xg,shadowmap_vertex:qg,shadowmask_pars_fragment:Yg,skinbase_vertex:Zg,skinning_pars_vertex:Jg,skinning_vertex:$g,skinnormal_vertex:Kg,specularmap_fragment:jg,specularmap_pars_fragment:Qg,tonemapping_fragment:tx,tonemapping_pars_fragment:ex,transmission_fragment:nx,transmission_pars_fragment:ix,uv_pars_fragment:sx,uv_pars_vertex:rx,uv_vertex:ox,worldpos_vertex:ax,background_vert:lx,background_frag:cx,backgroundCube_vert:hx,backgroundCube_frag:ux,cube_vert:dx,cube_frag:fx,depth_vert:px,depth_frag:mx,distance_vert:gx,distance_frag:xx,equirect_vert:vx,equirect_frag:yx,linedashed_vert:_x,linedashed_frag:Mx,meshbasic_vert:bx,meshbasic_frag:Sx,meshlambert_vert:wx,meshlambert_frag:Tx,meshmatcap_vert:Ax,meshmatcap_frag:Ex,meshnormal_vert:Cx,meshnormal_frag:Rx,meshphong_vert:Ix,meshphong_frag:Px,meshphysical_vert:Lx,meshphysical_frag:Nx,meshtoon_vert:Dx,meshtoon_frag:Ux,points_vert:Fx,points_frag:Ox,shadow_vert:zx,shadow_frag:kx,sprite_vert:Bx,sprite_frag:Vx},Vo=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new uo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ds(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Ls});r.uniforms.tEquirect.value=e;let o=new he(i,r),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=nn),new pr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},cc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new pr(1,10,null),this._boxMesh=new he(new ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Qi||t.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hc(s,t,e){return new Vo(s,{minFilter:Gn,generateMipmaps:t,type:ei,colorSpace:Cs,depthBuffer:e})}function _r(s,t,e){return new ye({name:s,uniforms:t,vertexShader:Se.cube_vert,fragmentShader:e,side:bn,blending:Ls,depthTest:!1,depthWrite:!1})}function _f(s){return _r(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mf(s){return _r(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Gx=256,bf=256,Hx=512,uu=class{constructor(t){this._cubeMapGenerator=new cc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(oc(6/r),16),Gx),a=Math.min(2*o,bf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=hc(o,!1,!1),n.texture.minFilter=nn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Wx());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Qi||t.mapping===xs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(oc(i),bf),Hx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Wx(){return _r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Bt={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ki={basic:{uniforms:Rn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Rn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Rn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Rn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Rn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Me(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Rn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Rn([Bt.points,Bt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Rn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Rn([Bt.common,Bt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Rn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Rn([Bt.sprite,Bt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:Rn([Bt.common,Bt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:Rn([Bt.lights,Bt.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};ki.physical={uniforms:Rn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var ac={r:0,b:0,g:0},Xx=new re,Gf=new de;Gf.set(-1,0,0,0,1,0,0,0,1);function qx(s,t,e,n,i,r){let o=new Me(0),a=i===!0?0:1,l,c,h=null,u=0,p=null,f=new WeakMap,d=null;function v(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let y=S.mapping;(y===Qi||y===xs||y===Po||y===Lo)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(b):S=t.get(S)}return S}function m(b){let S=b.background,y=f.get(b);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(b,y));let w=b.backgroundBlurriness;if(y.texture!==S||y.version!==S.pmremVersion||y.blurriness!==w){let E=S.image;if(!(E&&(S.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;d===null&&(d=new uu(s)),y.renderTarget=d.fromTexture(S,w,y.renderTarget),y.texture!==S&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),S.addEventListener("dispose",y.onTextureDispose),y.texture=S),y.version=S.pmremVersion,y.blurriness=w}return y.renderTarget.texture}function g(b){let S=!1,y=v(b);y===null?_(o,a):y&&y.isColor&&(_(y,1),S=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(b,S){let y=v(S);y&&y.isCubeTexture?(c===void 0&&(c=new he(new ds(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Fs(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gf),c.material.toneMapped=Ie.getTransfer(y.colorSpace)!==ze,(h!==y||u!==y.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,p=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new he(new yi(2,2),new ye({name:"BackgroundMaterial",uniforms:Fs(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(y.colorSpace)!==ze,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,p=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function _(b,S){b.getRGB(ac,ru(s)),e.buffers.color.setClear(ac.r,ac.g,ac.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,_(o,a)},render:g,addToRenderList:x,dispose:M}}function Yx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,o=!1;function a(P,L,I,O,z){let B=!1,k=u(P,O,I,L);r!==k&&(r=k,c(r.object)),B=f(P,O,I,z),B&&d(P,O,I,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,M(P,L,I,O),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,L,I,O){let z=O.wireframe===!0,B=n[L.id];B===void 0&&(B={},n[L.id]=B);let k=P.isInstancedMesh===!0?P.id:0,T=B[k];T===void 0&&(T={},B[k]=T);let F=T[I.id];F===void 0&&(F={},T[I.id]=F);let N=F[z];return N===void 0&&(N=p(l()),F[z]=N),N}function p(P){let L=[],I=[],O=[];for(let z=0;z<e;z++)L[z]=0,I[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:O,object:P,attributes:{},index:null}}function f(P,L,I,O){let z=r.attributes,B=L.attributes,k=0,T=I.getAttributes();for(let F in T)if(T[F].location>=0){let X=z[F],$=B[F];if($===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),X===void 0||X.attribute!==$||$&&X.data!==$.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function d(P,L,I,O){let z={},B=L.attributes,k=0,T=I.getAttributes();for(let F in T)if(T[F].location>=0){let X=B[F];X===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(X=P.instanceColor));let $={};$.attribute=X,X&&X.data&&($.data=X.data),z[F]=$,k++}r.attributes=z,r.attributesNum=k,r.index=O}function v(){let P=r.newAttributes;for(let L=0,I=P.length;L<I;L++)P[L]=0}function m(P){g(P,0)}function g(P,L){let I=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;I[P]=1,O[P]===0&&(s.enableVertexAttribArray(P),O[P]=1),z[P]!==L&&(s.vertexAttribDivisor(P,L),z[P]=L)}function x(){let P=r.newAttributes,L=r.enabledAttributes;for(let I=0,O=L.length;I<O;I++)L[I]!==P[I]&&(s.disableVertexAttribArray(I),L[I]=0)}function _(P,L,I,O,z,B,k){k===!0?s.vertexAttribIPointer(P,L,I,z,B):s.vertexAttribPointer(P,L,I,O,z,B)}function M(P,L,I,O){v();let z=O.attributes,B=I.getAttributes(),k=L.defaultAttributeValues;for(let T in B){let F=B[T];if(F.location>=0){let N=z[T];if(N===void 0&&(T==="instanceMatrix"&&P.instanceMatrix&&(N=P.instanceMatrix),T==="instanceColor"&&P.instanceColor&&(N=P.instanceColor)),N!==void 0){let X=N.normalized,$=N.itemSize,Q=t.get(N);if(Q===void 0)continue;let W=Q.buffer,J=Q.type,at=Q.bytesPerElement,ut=J===s.INT||J===s.UNSIGNED_INT||N.gpuType===wl;if(N.isInterleavedBufferAttribute){let ct=N.data,ft=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,kt=N.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Tt=0;Tt<F.locationSize;Tt++)g(F.location+Tt,ct.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Tt=0;Tt<F.locationSize;Tt++)m(F.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,W);for(let Tt=0;Tt<F.locationSize;Tt++)_(F.location+Tt,$/F.locationSize,J,X,ft*at,(kt+$/F.locationSize*Tt)*at,ut)}else{if(N.isInstancedBufferAttribute){for(let ct=0;ct<F.locationSize;ct++)g(F.location+ct,N.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ct=0;ct<F.locationSize;ct++)m(F.location+ct);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ct=0;ct<F.locationSize;ct++)_(F.location+ct,$/F.locationSize,J,X,$*at,$/F.locationSize*ct*at,ut)}}else if(k!==void 0){let X=k[T];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(F.location,X);break;case 3:s.vertexAttrib3fv(F.location,X);break;case 4:s.vertexAttrib4fv(F.location,X);break;default:s.vertexAttrib1fv(F.location,X)}}}}x()}function b(){E();for(let P in n){let L=n[P];for(let I in L){let O=L[I];for(let z in O){let B=O[z];for(let k in B)h(B[k].object),delete B[k];delete O[z]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let I in L){let O=L[I];for(let z in O){let B=O[z];for(let k in B)h(B[k].object),delete B[k];delete O[z]}}delete n[P.id]}function y(P){for(let L in n){let I=n[L];for(let O in I){let z=I[O];if(z[P.id]===void 0)continue;let B=z[P.id];for(let k in B)h(B[k].object),delete B[k];delete z[P.id]}}}function w(P){for(let L in n){let I=n[L],O=P.isInstancedMesh===!0?P.id:0,z=I[O];if(z!==void 0){for(let B in z){let k=z[B];for(let T in k)h(k[T].object),delete k[T];delete z[B]}delete I[O],Object.keys(I).length===0&&delete n[L]}}}function E(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Zx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Jx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(y){return!(y!==hn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let w=y===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==sn&&y!==Fn&&!w&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,maxSamples:b,samples:S}}function $x(s){let t=this,e=null,n=0,i=!1,r=!1,o=new mi,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||i;return i=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let d=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||d===null||d.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,_=x*4,M=g.clippingState||null;l.value=M,M=h(d,p,_,f);for(let b=0;b!==_;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,d){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,d!==!0||m===null){let g=f+v*4,x=p.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,M=f;_!==v;++_,M+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Sf=256,Kx=3,jx=20,Hf=256,Wf=16,Qx=3,t1=new G,e1=new Me,uc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=t1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(e1));let m=new pr(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=d,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sf,oc(t))}_fromTexture(t,e){t.mapping===Qi||t.mapping===xs?this._setSize(t.image.length===0?Sf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hc(t,!1,!1),n=Math.log2(t)-Kx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=n1(),this._integrationMaterial=i1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wf);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Qx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Hf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=s1());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function n1(){return _r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hf}u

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
	`)}function i1(){return _r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wf}},`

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
	`)}function s1(){return _r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jx}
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
	`)}function r1(s){let t=new WeakMap,e=new WeakMap,n=null;function i(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===Po||f===Lo)if(t.has(p)){let d=t.get(p).texture;return a(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let v=new Vo(d.height);return v.fromEquirectangularTexture(s,p),t.set(p,v),p.addEventListener("dispose",c),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,d=f===Po||f===Lo,v=f===Qi||f===xs;if(d||v){let m=e.get(p),g=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return n===null&&(n=new uc(s)),m=d?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let x=p.image;return d&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new uc(s)),m=d?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function a(p,f){return f===Po?p.mapping=Qi:f===Lo&&(p.mapping=xs),p}function l(p){let f=0,d=6;for(let v=0;v<d;v++)p[v]!==void 0&&f++;return f===d}function c(p){let f=p.target;f.removeEventListener("dispose",c);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function o1(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ii("WebGLRenderer: "+n+" extension not supported."),i}}}function a1(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(d=>delete i[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete i[d.id],o.unregister(d);let v=r.get(d);v&&(t.remove(v),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(d){let v=d.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function u(d){let v=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let x=v!==null?v.count:m.count-1,_=m.count>=65535?lo:ao,M=new _(Math.ceil(x/3)*6,1),b=M.array;if(v!==null){let y=v.array;g=v.version;for(let w=0,E=0;w<x;w+=3){let A=y[w+0],P=y[w+1],L=y[w+2];b[E++]=A,b[E++]=P,b[E++]=P,b[E++]=L,b[E++]=L,b[E++]=A}}else{g=m.version;for(let y=0,w=0;y<x;y+=3){let E=y+0,A=y+1,P=y+2;b[w++]=E,b[w++]=A,b[w++]=A,b[w++]=P,b[w++]=P,b[w++]=E}}M.version=g;let S=r.get(d);S&&t.remove(S),r.set(d,M)}function p(d){let v=r.get(d);if(v){let m=d.index;m!==null&&v.version<m.version&&u(d)}else u(d);return r.get(d)}function f(){for(let d in i){let v=i[d].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function l1(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){s.drawElements(n,p,r,u*o),e.update(p,n,1)}function c(u,p,f){f!==0&&(s.drawElementsInstanced(n,p,r,u*o,f),e.update(p,n,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=p[m];e.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function c1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function h1(s,t,e){let n=new WeakMap,i=new We;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let E=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;f===!0&&(_=1),d===!0&&(_=2),v===!0&&(_=3);let M=a.attributes.position.count*_,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*u),y=new so(S,M,b,u);y.type=Fn,y.needsUpdate=!0;let w=_*4;for(let A=0;A<u;A++){let P=m[A],L=g[A],I=x[A],O=M*b*4*A;for(let z=0;z<P.count;z++){let B=z*w;f===!0&&(i.fromBufferAttribute(P,z),S[O+B+0]=i.x,S[O+B+1]=i.y,S[O+B+2]=i.z,S[O+B+3]=0),d===!0&&(i.fromBufferAttribute(L,z),S[O+B+4]=i.x,S[O+B+5]=i.y,S[O+B+6]=i.z,S[O+B+7]=0),v===!0&&(i.fromBufferAttribute(I,z),S[O+B+8]=i.x,S[O+B+9]=i.y,S[O+B+10]=i.z,S[O+B+11]=I.itemSize===4?i.w:1)}}p={count:u,texture:y,size:new Rt(M,b)},n.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let d=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function u1(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var d1={[Oh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[kh]:"CINEON_TONE_MAPPING",[Bh]:"ACES_FILMIC_TONE_MAPPING",[Gh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function f1(s,t,e,n,i,r){let o=new _n(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ae;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let u=new cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new he(h,u),f=new gs(-1,1,1,-1,0,1),d=null,v=null,m=!1,g,x=null,_=[],M=!1,b=performance.now();this.setSize=function(S,y){o.setSize(S,y),a!==null&&a.setSize(S,y),l!==null&&l.setSize(S,y);for(let w=0;w<_.length;w++){let E=_[w];E.setSize&&E.setSize(S,y)}},this.setEffects=function(S){_=S,M=_.length>0&&_[0].isRenderPass===!0;let y=o.width,w=o.height;_.length>0&&a===null&&(a=new _n(y,w,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new _n(y,w,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&_.some(A=>A.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new xi(y,w),r===!0&&(c.format=Fi,c.type=Ds)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let A=0;A<_.length;A++){let P=_[A];P.setSize&&P.setSize(y,w),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,y){if(m||S.toneMapping===Ui&&_.length===0)return!1;if(x=y,y!==null){let w=y.width,E=y.height;(o.width!==w||o.height!==E)&&this.setSize(w,E)}return M===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Ui,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;let y=performance.now(),w=(y-b)/1e3;b=y;let E=o,A=a;for(let P=0;P<_.length;P++){let L=_[P];L.enabled!==!1&&(L.render(S,A,E,w),L.needsSwap!==!1&&(E=A,A=A===a?l:a))}if(d!==S.outputColorSpace||v!==S.toneMapping){d=S.outputColorSpace,v=S.toneMapping,u.defines={},Ie.getTransfer(d)===ze&&(u.defines.SRGB_TRANSFER="");let P=d1[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(x),S.render(p,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Xf=new Un,qf=new xi(1,1),Yf=new fo(1),Zf=new so,Jf=new tl,$f=new uo,wf=[],Tf=[],Af=new Float32Array(16),Ef=new Float32Array(9),Cf=new Float32Array(4);function Mr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=wf[i];if(r===void 0&&(r=new Float32Array(i),wf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function fn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function pn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function fc(s,t){let e=Tf[t];e===void 0&&(e=new Int32Array(t),Tf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function p1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function m1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;s.uniform2fv(this.addr,t),pn(e,t)}}function g1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;s.uniform3fv(this.addr,t),pn(e,t)}}function x1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;s.uniform4fv(this.addr,t),pn(e,t)}}function v1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Cf.set(n),s.uniformMatrix2fv(this.addr,!1,Cf),pn(e,n)}}function y1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Ef.set(n),s.uniformMatrix3fv(this.addr,!1,Ef),pn(e,n)}}function _1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Af.set(n),s.uniformMatrix4fv(this.addr,!1,Af),pn(e,n)}}function M1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function b1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;s.uniform2iv(this.addr,t),pn(e,t)}}function S1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;s.uniform3iv(this.addr,t),pn(e,t)}}function w1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;s.uniform4iv(this.addr,t),pn(e,t)}}function T1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function A1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;s.uniform2uiv(this.addr,t),pn(e,t)}}function E1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;s.uniform3uiv(this.addr,t),pn(e,t)}}function C1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;s.uniform4uiv(this.addr,t),pn(e,t)}}function pc(s){return s.version===0&&(s.compareFunction=eu,s.needsUpdate=!0),s}function R1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=pc(qf):r=Xf,e.setTexture2D(t||r,i)}function I1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Jf,i)}function P1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=pc(Yf):r=$f,e.setTextureCube(t||r,i)}function L1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Zf,i)}function N1(s){switch(s){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return x1;case 35674:return v1;case 35675:return y1;case 35676:return _1;case 5124:case 35670:return M1;case 35667:case 35671:return b1;case 35668:case 35672:return S1;case 35669:case 35673:return w1;case 5125:return T1;case 36294:return A1;case 36295:return E1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return L1}}function D1(s,t){s.uniform1fv(this.addr,t)}function U1(s,t){let e=Mr(t,this.size,2);s.uniform2fv(this.addr,e)}function F1(s,t){let e=Mr(t,this.size,3);s.uniform3fv(this.addr,e)}function O1(s,t){let e=Mr(t,this.size,4);s.uniform4fv(this.addr,e)}function z1(s,t){let e=Mr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function k1(s,t){let e=Mr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function B1(s,t){let e=Mr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function V1(s,t){s.uniform1iv(this.addr,t)}function G1(s,t){s.uniform2iv(this.addr,t)}function H1(s,t){s.uniform3iv(this.addr,t)}function W1(s,t){s.uniform4iv(this.addr,t)}function X1(s,t){s.uniform1uiv(this.addr,t)}function q1(s,t){s.uniform2uiv(this.addr,t)}function Y1(s,t){s.uniform3uiv(this.addr,t)}function Z1(s,t){s.uniform4uiv(this.addr,t)}function J1(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=pc(qf):o=Xf;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function $1(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Jf,r[o])}function K1(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=pc(Yf):o=$f;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function j1(s,t,e){let n=this.cache,i=t.length,r=fc(e,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Zf,r[o])}function Q1(s){switch(s){case 5126:return D1;case 35664:return U1;case 35665:return F1;case 35666:return O1;case 35674:return z1;case 35675:return k1;case 35676:return B1;case 5124:case 35670:return V1;case 35667:case 35671:return G1;case 35668:case 35672:return H1;case 35669:case 35673:return W1;case 5125:return X1;case 36294:return q1;case 36295:return Y1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return j1}}var du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=N1(e.type)}},fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q1(e.type)}},pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function Rf(s,t){s.seq.push(t),s.map[t.id]=t}function tv(s,t,e){let n=s.name,i=n.length;for(cu.lastIndex=0;;){let r=cu.exec(n),o=cu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Rf(e,c===void 0?new du(a,s,t):new fu(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new pu(a),Rf(e,u)),e=u}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);tv(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function If(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var ev=37297,nv=0;function iv(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Pf=new de;function sv(s){Ie._getMatrix(Pf,Ie.workingColorSpace,s);let t=`mat3( ${Pf.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(s)){case eo:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Lf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+iv(s.getShaderSource(t),a)}else return r}function rv(s,t){let e=sv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ov={[Oh]:"Linear",[zh]:"Reinhard",[kh]:"Cineon",[Bh]:"ACESFilmic",[Gh]:"AgX",[Hh]:"Neutral",[Vh]:"Custom"};function av(s,t){let e=ov[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lc=new G;function lv(){Ie.getLuminanceCoefficients(lc);let s=lc.x.toFixed(4),t=lc.y.toFixed(4),e=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function hv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function uv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Bo(s){return s!==""}function Nf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Df(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(s){return s.replace(dv,fv)}function fv(s,t){let e=Se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mu(e)}var pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(s){return s.replace(pv,mv)}function mv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ff(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var gv={[Ro]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function xv(s){return gv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vv={[xs]:"ENVMAP_MODE_REFRACTION"};function yv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":vv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _v={[Fh]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[$d]:"ENVMAP_BLENDING_ADD"};function Mv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":_v[s.combine]||"ENVMAP_BLENDING_NONE"}function bv(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=xv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=yv(e),u=Mv(e),p=cv(e),f=hv(r),d=i.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Bo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Bo).join(`
`),m.length>0&&(m+=`
`)):(v=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),m=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Se.tonemapping_pars_fragment:"",e.toneMapping!==Ui?av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,rv("linearToOutputTexel",e.outputColorSpace),lv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bo).join(`
`)),o=mu(o),o=Nf(o,e),o=Df(o,e),a=mu(a),a=Nf(a,e),a=Df(a,e),o=Uf(o),a=Uf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Ee?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ee?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+o,_=g+m+a,M=If(i,i.VERTEX_SHADER,x),b=If(i,i.FRAGMENT_SHADER,_);i.attachShader(d,M),i.attachShader(d,b),e.index0AttributeName!==void 0?i.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function S(A){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(d)||"",L=i.getShaderInfoLog(M)||"",I=i.getShaderInfoLog(b)||"",O=P.trim(),z=L.trim(),B=I.trim(),k=!0,T=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,M,b);else{let F=Lf(i,M,"vertex"),N=Lf(i,b,"fragment");ce("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+F+`
`+N)}else O!==""?ue("WebGLProgram: Program Info Log:",O):(z===""||B==="")&&(T=!1);T&&(A.diagnostics={runnable:k,programLog:O,vertexShader:{log:z,prefix:v},fragmentShader:{log:B,prefix:m}})}i.deleteShader(M),i.deleteShader(b),y=new yr(i,d),w=uv(i,d)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(d,ev)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nv++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=b,this}var Sv=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xu(t),e.set(t,n)),n}},xu=class{constructor(t){this.id=Sv++,this.code=t,this.usedTimes=0}};function wv(s){return s===Oi||s===Oo||s===zo}function Tv(s,t,e,n,i,r){let o=new ro,a=new gu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function d(y,w,E,A,P,L){let I=A.fog,O=P.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=t.get(y.envMap||z,B),T=p[y.type],F=n.precision;y.precision!==null&&(F=n.getMaxPrecision(y.precision),F!==y.precision&&ue("WebGLProgram.getParameters:",y.precision,"not supported, using",F,"instead."));let N=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,X=N!==void 0?N.length:0,$=0;O.morphAttributes.position!==void 0&&($=1),O.morphAttributes.normal!==void 0&&($=2),O.morphAttributes.color!==void 0&&($=3);let Q,W,J,at;if(T){let Ft=ki[T];Q=Ft.vertexShader,W=Ft.fragmentShader}else{Q=y.vertexShader,W=y.fragmentShader;let Ft=a.getVertexShaderStage(y),ae=a.getFragmentShaderStage(y);a.update(y,Ft,ae),J=Ft.id,at=ae.id}let ut=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),ft=P.isInstancedMesh===!0,kt=P.isBatchedMesh===!0,Tt=!!y.map,Nt=!!y.matcap,te=!!k,Z=te&&k.isPMREMTexture===!0,st=!!y.aoMap,dt=!!y.lightMap,bt=!!y.bumpMap&&y.wireframe===!1,Mt=!!y.normalMap,Kt=!!y.displacementMap,Gt=!!y.emissiveMap,fe=!!y.metalnessMap,pe=!!y.roughnessMap,ge=y.anisotropy>0,q=y.clearcoat>0,Ye=y.diffuseRoughness>0,xe=y.dispersion>0,Re=y.retroreflectivity>0,At=y.iridescence>0,Ue=y.sheen>0,Ut=y.transmission>0,ie=ge&&!!y.anisotropyMap,U=q&&!!y.clearcoatMap,C=q&&!!y.clearcoatNormalMap,j=q&&!!y.clearcoatRoughnessMap,vt=Ye&&!!y.diffuseRoughnessMap,pt=At&&!!y.iridescenceMap,It=At&&!!y.iridescenceThicknessMap,mt=Ue&&!!y.sheenColorMap,lt=Ue&&!!y.sheenRoughnessMap,ht=!!y.specularMap,Et=!!y.specularColorMap,Wt=!!y.specularIntensityMap,H=Ut&&!!y.transmissionMap,it=Ut&&!!y.thicknessMap,_t=!!y.gradientMap,Ct=!!y.alphaMap,Pt=y.alphaTest>0,Ot=!!y.alphaHash,ne=!!y.extensions,yt=Ui;y.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(yt=s.toneMapping);let ve=Z?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,qt={shaderID:T,shaderType:y.type,shaderName:y.name,vertexShader:Q,fragmentShader:W,defines:y.defines,customVertexShaderID:J,customFragmentShaderID:at,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:F,batching:kt,batchingColor:kt&&P._colorsTexture!==null,instancing:ft,instancingColor:ft&&P.instanceColor!==null,instancingMorph:ft&&P.morphTexture!==null,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Tt,matcap:Nt,envMap:te,envMapMode:te&&k.mapping,envMapPMREM:Z,envMapMaxLod:Z?ve.length-1:null,envMapSize:Z?ve[0].width:null,aoMap:st,lightMap:dt,bumpMap:bt,normalMap:Mt,displacementMap:Kt,emissiveMap:Gt,normalMapObjectSpace:Mt&&y.normalMapType===Qd,normalMapTangentSpace:Mt&&y.normalMapType===jh,packedNormalMap:Mt&&y.normalMapType===jh&&wv(y.normalMap.format),metalnessMap:fe,roughnessMap:pe,anisotropy:ge,anisotropyMap:ie,clearcoat:q,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:j,diffuseRoughness:Ye,diffuseRoughnessMap:vt,dispersion:xe,retroreflection:Re,iridescence:At,iridescenceMap:pt,iridescenceThicknessMap:It,sheen:Ue,sheenColorMap:mt,sheenRoughnessMap:lt,specularMap:ht,specularColorMap:Et,specularIntensityMap:Wt,transmission:Ut,transmissionMap:H,thicknessMap:it,gradientMap:_t,opaque:y.transparent===!1&&y.blending===gr&&y.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Pt,alphaHash:Ot,combine:y.combine,mapUv:Tt&&f(y.map.channel),aoMapUv:st&&f(y.aoMap.channel),lightMapUv:dt&&f(y.lightMap.channel),bumpMapUv:bt&&f(y.bumpMap.channel),normalMapUv:Mt&&f(y.normalMap.channel),displacementMapUv:Kt&&f(y.displacementMap.channel),emissiveMapUv:Gt&&f(y.emissiveMap.channel),metalnessMapUv:fe&&f(y.metalnessMap.channel),roughnessMapUv:pe&&f(y.roughnessMap.channel),anisotropyMapUv:ie&&f(y.anisotropyMap.channel),clearcoatMapUv:U&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:It&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:lt&&f(y.sheenRoughnessMap.channel),specularMapUv:ht&&f(y.specularMap.channel),specularColorMapUv:Et&&f(y.specularColorMap.channel),specularIntensityMapUv:Wt&&f(y.specularIntensityMap.channel),transmissionMapUv:H&&f(y.transmissionMap.channel),thicknessMapUv:it&&f(y.thicknessMap.channel),alphaMapUv:Ct&&f(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Mt||ge),vertexNormals:!!O.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(Tt||Ct),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||O.attributes.normal===void 0&&Mt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:$,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:yt,decodeVideoTexture:Tt&&y.map.isVideoTexture===!0&&Ie.getTransfer(y.map.colorSpace)===ze,decodeVideoTextureEmissive:Gt&&y.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(y.emissiveMap.colorSpace)===ze,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===me,flipSided:y.side===bn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ne&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&y.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function v(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)w.push(E),w.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(m(w,y),g(w,y)),w.push(y.customProgramCacheKey),w.join()}function m(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function g(y,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function x(y){let w=p[y.type],E;if(w){let A=ki[w];E=xf.clone(A.uniforms)}else E=y.uniforms;return E}function _(y,w){let E=h.get(w);return E!==void 0?++E.usedTimes:(E=new bv(s,w,y,i),c.push(E),h.set(w,E)),E}function M(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function S(){a.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:x,acquireProgram:_,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:S}}function Av(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Ev(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Of(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function zf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,d,v,m,g){let x=s[t];return x===void 0?(x={id:p.id,object:p,geometry:f,material:d,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:g},s[t]=x):(x.id=p.id,x.object=p,x.geometry=f,x.material=d,x.materialVariant=o(p),x.groupOrder=v,x.renderOrder=p.renderOrder,x.z=m,x.group=g),t++,x}function l(p,f,d,v,m,g,x){x.reversedDepth===!0&&(m=-m);let _=a(p,f,d,v,m,g);d.transmission>0?n.push(_):d.transparent===!0?i.push(_):e.push(_)}function c(p,f,d,v,m,g){let x=a(p,f,d,v,m,g);d.transmission>0?n.unshift(x):d.transparent===!0?i.unshift(x):e.unshift(x)}function h(p,f){e.length>1&&e.sort(p||Ev),n.length>1&&n.sort(f||Of),i.length>1&&i.sort(f||Of)}function u(){for(let p=t,f=s.length;p<f;p++){let d=s[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function Cv(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new zf,s.set(n,[o])):i>=r.length?(o=new zf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Rv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Me};break;case"SpotLight":e={position:new G,direction:new G,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":e={color:new Me,position:new G,halfWidth:new G,halfHeight:new G};break}return s[t.id]=e,e}}}function Iv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Pv=0;function Lv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Nv(s){let t=new Rv,e=Iv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,r=new re,o=new re;function a(c){let h=0,u=0,p=0,f=0,d=0,v=0,m=0,g=0,x=0,_=0,M=0,b=0,S=0,y=0,w=0,E=0;c.sort(Lv);for(let P=0,L=c.length;P<L;P++){let I=c[P],O=I.color,z=I.intensity,B=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Oi?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*z,u+=O.g*z,p+=O.b*z;else if(I.isSunLight){let T=t.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let F=I.shadow,N=e.get(I);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[d]=N,n.sunShadowMap[d]=k;let X=F.getViewportCount();for(let $=0;$<X;$++)n.sunShadowMatrix[v+$]=F.getMatrix($),n.sunShadowCascade[v+$]=F._cascadeData[$];v+=X,d++}n.sun[f]=T,f++}else if(I.isDirectionalLight){let T=t.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let F=I.shadow,N=e.get(I);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.directionalShadow[m]=N,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=I.shadow.matrix,b++}n.directional[m]=T,m++}else if(I.isSpotLight){let T=t.get(I);T.position.setFromMatrixPosition(I.matrixWorld),T.color.copy(O).multiplyScalar(z),T.distance=B,T.coneCos=Math.cos(I.angle),T.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),T.decay=I.decay,n.spot[x]=T;let F=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,F.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=F.matrix,I.castShadow){let N=e.get(I);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=k,y++}x++}else if(I.isRectAreaLight){let T=t.get(I);T.color.copy(O).multiplyScalar(z),T.halfWidth.set(I.width*.5,0,0),T.halfHeight.set(0,I.height*.5,0),n.rectArea[_]=T,_++}else if(I.isPointLight){let T=t.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),T.distance=I.distance,T.decay=I.decay,I.castShadow){let F=I.shadow,N=e.get(I);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,N.shadowCameraNear=F.camera.near,N.shadowCameraFar=F.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=T,g++}else if(I.isHemisphereLight){let T=t.get(I);T.skyColor.copy(I.color).multiplyScalar(z),T.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[M]=T,M++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==_||A.hemiLength!==M||A.numSunShadows!==d||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==y||A.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=_,n.point.length=g,n.hemi.length=M,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=x,A.rectAreaLength=_,A.hemiLength=M,A.numSunShadows=d,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=y,A.numSpotMaps=w,n.version=Pv++)}function l(c,h){let u=0,p=0,f=0,d=0,v=0,m=0,g=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let M=c[x];if(M.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let b=n.directional[p];b.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),p++}else if(M.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function kf(s){let t=new Nv(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Dv(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new kf(s),t.set(i,[a])):r>=o.length?(a=new kf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fv=`uniform sampler2D shadow_pass;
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
}`,Ov=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],zv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Bf=new re,ko=new G,hu=new G;function kv(s,t,e){let n=new ji,i=new Rt,r=new Rt,o=new We,a=new hl,l=new ul,c={},h=e.maxTextureSize,u={[Di]:bn,[bn]:Di,[me]:me},p=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Uv,fragmentShader:Fv}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new Ae;d.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new he(d,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let g=this.type;this.render=function(S,y,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Id&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ro);let E=s.getRenderTarget(),A=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Ls),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=g!==this.type;I&&y.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=S.length;O<z;O++){let B=S[O],k=B.shadow;if(k===void 0){ue("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let T=k.getFrameExtents();i.multiply(T),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/T.x),i.x=r.x*T.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/T.y),i.y=r.y*T.y,k.mapSize.y=r.y));let F=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=F,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===mr){if(B.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new _n(i.x,i.y,{format:Oi,type:ei,minFilter:nn,magFilter:nn,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new xi(i.x,i.y,Fn),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=Pi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ge,k.map.depthTexture.magFilter=Ge}else B.isPointLight?(k.map=new Vo(i.x),k.map.depthTexture=new fo(i.x,ti)):(k.map=new _n(i.x,i.y),k.map.depthTexture=new xi(i.x,i.y,ti)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=Pi,this.type===Ro?(k.map.depthTexture.compareFunction=F?tu:Qh,k.map.depthTexture.minFilter=nn,k.map.depthTexture.magFilter=nn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ge,k.map.depthTexture.magFilter=Ge);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let N=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,w);let X=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let $=0;$<N;$++){let Q=k.getCamera($);if(B.isPointLight){let W=k.camera,J=k.matrix,at=B.distance||W.far;at!==W.far&&(W.far=at,W.updateProjectionMatrix()),ko.setFromMatrixPosition(B.matrixWorld),W.position.copy(ko),hu.copy(W.position),hu.add(Ov[$]),W.up.copy(zv[$]),W.lookAt(hu),W.updateMatrixWorld(),J.makeTranslation(-ko.x,-ko.y,-ko.z),Bf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Bf,W.coordinateSystem,W.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,$),s.clear();else{$===0&&(s.setRenderTarget(k.map),s.clear());let W=k.getViewport($);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),L.viewport(o)}n=k.getFrustum($),M(y,w,Q,B,X,this.type)}k.isPointLightShadow!==!0&&this.type===mr&&x(k,w),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(E,A,P)};function x(S,y){let w=t.update(v);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new _n(i.x,i.y,{format:Oi,type:ei}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(y,null,w,p,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(y,null,w,f,v,null)}function _(S,y,w,E){let A=null,P=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)A=P;else if(A=w.isPointLight===!0?l:a,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let L=A.uuid,I=y.uuid,O=c[L];O===void 0&&(O={},c[L]=O);let z=O[I];z===void 0&&(z=A.clone(),O[I]=z,y.addEventListener("dispose",b)),A=z}if(A.visible=y.visible,A.wireframe=y.wireframe,E===mr?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=s.properties.get(A);L.light=w}return A}function M(S,y,w,E,A,P){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===mr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let O=t.update(S),z=S.material;if(Array.isArray(z)){let B=O.groups;for(let k=0,T=B.length;k<T;k++){let F=B[k],N=z[F.materialIndex];if(N&&N.visible){let X=_(S,N,E,P);S.onBeforeShadow(s,S,y,w,O,X,F),s.renderBufferDirect(w,null,O,X,S,F),S.onAfterShadow(s,S,y,w,O,X,F)}}}else if(z.visible){let B=_(S,z,E,P);S.onBeforeShadow(s,S,y,w,O,B,null),s.renderBufferDirect(w,null,O,B,S,null),S.onAfterShadow(s,S,y,w,O,B,null)}}let I=S.children;for(let O=0,z=I.length;O<z;O++)M(I[O],y,w,E,A,P)}function b(S){S.target.removeEventListener("dispose",b);for(let w in c){let E=c[w],A=S.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function Bv(s,t){function e(){let H=!1,it=new We,_t=null,Ct=new We(0,0,0,0);return{setMask:function(Pt){_t!==Pt&&!H&&(s.colorMask(Pt,Pt,Pt,Pt),_t=Pt)},setLocked:function(Pt){H=Pt},setClear:function(Pt,Ot,ne,yt,ve){ve===!0&&(Pt*=yt,Ot*=yt,ne*=yt),it.set(Pt,Ot,ne,yt),Ct.equals(it)===!1&&(s.clearColor(Pt,Ot,ne,yt),Ct.copy(it))},reset:function(){H=!1,_t=null,Ct.set(-1,0,0,0)}}}function n(){let H=!1,it=!1,_t=null,Ct=null,Pt=null;return{setReversed:function(Ot){if(it!==Ot){let ne=t.get("EXT_clip_control");Ot?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),it=Ot;let yt=Pt;Pt=null,this.setClear(yt)}},getReversed:function(){return it},setTest:function(Ot){Ot?ct(s.DEPTH_TEST):ft(s.DEPTH_TEST)},setMask:function(Ot){_t!==Ot&&!H&&(s.depthMask(Ot),_t=Ot)},setFunc:function(Ot){if(it&&(Ot=uf[Ot]),Ct!==Ot){switch(Ot){case Va:s.depthFunc(s.NEVER);break;case Ga:s.depthFunc(s.ALWAYS);break;case Ha:s.depthFunc(s.LESS);break;case rr:s.depthFunc(s.LEQUAL);break;case Wa:s.depthFunc(s.EQUAL);break;case Xa:s.depthFunc(s.GEQUAL);break;case qa:s.depthFunc(s.GREATER);break;case Ya:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ct=Ot}},setLocked:function(Ot){H=Ot},setClear:function(Ot){Pt!==Ot&&(Pt=Ot,it&&(Ot=1-Ot),s.clearDepth(Ot))},reset:function(){H=!1,_t=null,Ct=null,Pt=null,it=!1}}}function i(){let H=!1,it=null,_t=null,Ct=null,Pt=null,Ot=null,ne=null,yt=null,ve=null;return{setTest:function(qt){H||(qt?ct(s.STENCIL_TEST):ft(s.STENCIL_TEST))},setMask:function(qt){it!==qt&&!H&&(s.stencilMask(qt),it=qt)},setFunc:function(qt,Ft,ae){(_t!==qt||Ct!==Ft||Pt!==ae)&&(s.stencilFunc(qt,Ft,ae),_t=qt,Ct=Ft,Pt=ae)},setOp:function(qt,Ft,ae){(Ot!==qt||ne!==Ft||yt!==ae)&&(s.stencilOp(qt,Ft,ae),Ot=qt,ne=Ft,yt=ae)},setLocked:function(qt){H=qt},setClear:function(qt){ve!==qt&&(s.clearStencil(qt),ve=qt)},reset:function(){H=!1,it=null,_t=null,Ct=null,Pt=null,Ot=null,ne=null,yt=null,ve=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},u={},p={},f=new WeakMap,d=[],v=null,m=!1,g=null,x=null,_=null,M=null,b=null,S=null,y=null,w=new Me(0,0,0),E=0,A=!1,P=null,L=null,I=null,O=null,z=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,T=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(T=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=T>=1):F.indexOf("OpenGL ES")!==-1&&(T=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=T>=2);let N=null,X={},$=s.getParameter(s.SCISSOR_BOX),Q=s.getParameter(s.VIEWPORT),W=new We().fromArray($),J=new We().fromArray(Q);function at(H,it,_t,Ct){let Pt=new Uint8Array(4),Ot=s.createTexture();s.bindTexture(H,Ot),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ne=0;ne<_t;ne++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,Ct,0,s.RGBA,s.UNSIGNED_BYTE,Pt):s.texImage2D(it+ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Pt);return Ot}let ut={};ut[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(s.DEPTH_TEST),o.setFunc(rr),Mt(!1),Kt(Ph),ct(s.CULL_FACE),dt(Ls);function ct(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function ft(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function kt(H,it){return H===s.FRAMEBUFFER?p[s.DRAW_FRAMEBUFFER]===it&&p[s.READ_FRAMEBUFFER]===it?!1:(s.bindFramebuffer(s.FRAMEBUFFER,it),p[s.DRAW_FRAMEBUFFER]=it,p[s.READ_FRAMEBUFFER]=it,!0):p[H]===it?!1:(s.bindFramebuffer(H,it),p[H]=it,!0)}function Tt(H){return H===s.FRAMEBUFFER&&(H=s.DRAW_FRAMEBUFFER),p[H]||null}function Nt(H,it){let _t=d,Ct=!1;if(H){_t=f.get(it),_t===void 0&&(_t=[],f.set(it,_t));let Pt=H.textures;if(_t.length!==Pt.length||_t[0]!==s.COLOR_ATTACHMENT0){for(let Ot=0,ne=Pt.length;Ot<ne;Ot++)_t[Ot]=s.COLOR_ATTACHMENT0+Ot;_t.length=Pt.length,Ct=!0}}else _t[0]!==s.BACK&&(_t[0]=s.BACK,Ct=!0);Ct&&s.drawBuffers(_t)}function te(H){return v!==H?(s.useProgram(H),v=H,!0):!1}let Z={[Ns]:s.FUNC_ADD,[Ld]:s.FUNC_SUBTRACT,[Nd]:s.FUNC_REVERSE_SUBTRACT};Z[Dd]=s.MIN,Z[Ud]=s.MAX;let st={[Fd]:s.ZERO,[Od]:s.ONE,[zd]:s.SRC_COLOR,[Dh]:s.SRC_ALPHA,[Wd]:s.SRC_ALPHA_SATURATE,[Gd]:s.DST_COLOR,[Bd]:s.DST_ALPHA,[kd]:s.ONE_MINUS_SRC_COLOR,[Uh]:s.ONE_MINUS_SRC_ALPHA,[Hd]:s.ONE_MINUS_DST_COLOR,[Vd]:s.ONE_MINUS_DST_ALPHA,[Xd]:s.CONSTANT_COLOR,[qd]:s.ONE_MINUS_CONSTANT_COLOR,[Yd]:s.CONSTANT_ALPHA,[Zd]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(H,it,_t,Ct,Pt,Ot,ne,yt,ve,qt){if(H===Ls){m===!0&&(ft(s.BLEND),m=!1);return}if(m===!1&&(ct(s.BLEND),m=!0),H!==Pd){if(H!==g||qt!==A){if((x!==Ns||b!==Ns)&&(s.blendEquation(s.FUNC_ADD),x=Ns,b=Ns),qt)switch(H){case gr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Io:s.blendFunc(s.ONE,s.ONE);break;case Lh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ce("WebGLState: Invalid blending: ",H);break}else switch(H){case gr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Io:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Lh:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",H);break}_=null,M=null,S=null,y=null,w.set(0,0,0),E=0,g=H,A=qt}return}Pt=Pt||it,Ot=Ot||_t,ne=ne||Ct,(it!==x||Pt!==b)&&(s.blendEquationSeparate(Z[it],Z[Pt]),x=it,b=Pt),(_t!==_||Ct!==M||Ot!==S||ne!==y)&&(s.blendFuncSeparate(st[_t],st[Ct],st[Ot],st[ne]),_=_t,M=Ct,S=Ot,y=ne),(yt.equals(w)===!1||ve!==E)&&(s.blendColor(yt.r,yt.g,yt.b,ve),w.copy(yt),E=ve),g=H,A=!1}function bt(H,it){H.side===me?ft(s.CULL_FACE):ct(s.CULL_FACE);let _t=H.side===bn;it&&(_t=!_t),Mt(_t),H.blending===gr&&H.transparent===!1?dt(Ls):dt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ct=H.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),fe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(H){P!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),P=H)}function Kt(H){H!==Cd?(ct(s.CULL_FACE),H!==L&&(H===Ph?s.cullFace(s.BACK):H===Rd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ft(s.CULL_FACE),L=H}function Gt(H){H!==I&&(k&&s.lineWidth(H),I=H)}function fe(H,it,_t){H?(ct(s.POLYGON_OFFSET_FILL),(O!==it||z!==_t)&&(O=it,z=_t,o.getReversed()&&(it=-it,_t=-_t),s.polygonOffset(it,_t))):ft(s.POLYGON_OFFSET_FILL)}function pe(H){H?ct(s.SCISSOR_TEST):ft(s.SCISSOR_TEST)}function ge(H){H===void 0&&(H=s.TEXTURE0+B-1),N!==H&&(s.activeTexture(H),N=H)}function q(H,it,_t){_t===void 0&&(N===null?_t=s.TEXTURE0+B-1:_t=N);let Ct=X[_t];Ct===void 0&&(Ct={type:void 0,texture:void 0},X[_t]=Ct),(Ct.type!==H||Ct.texture!==it)&&(N!==_t&&(s.activeTexture(_t),N=_t),s.bindTexture(H,it||ut[H]),Ct.type=H,Ct.texture=it)}function Ye(){let H=X[N];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function xe(){try{s.compressedTexImage2D(...arguments)}catch(H){ce("WebGLState:",H)}}function Re(){try{s.compressedTexImage3D(...arguments)}catch(H){ce("WebGLState:",H)}}function At(){try{s.texSubImage2D(...arguments)}catch(H){ce("WebGLState:",H)}}function Ue(){try{s.texSubImage3D(...arguments)}catch(H){ce("WebGLState:",H)}}function Ut(){try{s.compressedTexSubImage2D(...arguments)}catch(H){ce("WebGLState:",H)}}function ie(){try{s.compressedTexSubImage3D(...arguments)}catch(H){ce("WebGLState:",H)}}function U(){try{s.texStorage2D(...arguments)}catch(H){ce("WebGLState:",H)}}function C(){try{s.texStorage3D(...arguments)}catch(H){ce("WebGLState:",H)}}function j(){try{s.texImage2D(...arguments)}catch(H){ce("WebGLState:",H)}}function vt(){try{s.texImage3D(...arguments)}catch(H){ce("WebGLState:",H)}}function pt(H){return u[H]!==void 0?u[H]:s.getParameter(H)}function It(H,it){u[H]!==it&&(s.pixelStorei(H,it),u[H]=it)}function mt(H){W.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),W.copy(H))}function lt(H){J.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),J.copy(H))}function ht(H,it){let _t=c.get(it);_t===void 0&&(_t=new WeakMap,c.set(it,_t));let Ct=_t.get(H);Ct===void 0&&(Ct=s.getUniformBlockIndex(it,H.name),s.uniformBlockBinding(it,Ct,Ct),_t.set(H,Ct))}function Et(H,it,_t){let Pt=c.get(it).get(H);l[Pt]!==_t&&(s.bindBufferBase(s.UNIFORM_BUFFER,Pt,_t),l[Pt]=_t)}function Wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},N=null,X={},p={},l={},f=new WeakMap,d=[],v=null,m=!1,g=null,x=null,_=null,M=null,b=null,S=null,y=null,w=new Me(0,0,0),E=0,A=!1,P=null,L=null,I=null,O=null,z=null,W.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:ft,bindFramebuffer:kt,getBoundFramebuffer:Tt,drawBuffers:Nt,useProgram:te,setBlending:dt,setMaterial:bt,setFlipSided:Mt,setCullFace:Kt,setLineWidth:Gt,setPolygonOffset:fe,setScissorTest:pe,activeTexture:ge,bindTexture:q,unbindTexture:Ye,compressedTexImage2D:xe,compressedTexImage3D:Re,texImage2D:j,texImage3D:vt,pixelStorei:It,getParameter:pt,updateUBOMapping:ht,uniformBlockBinding:Et,texStorage2D:U,texStorage3D:C,texSubImage2D:At,texSubImage3D:Ue,compressedTexSubImage2D:Ut,compressedTexSubImage3D:ie,scissor:mt,viewport:lt,reset:Wt}}function Vv(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,u=new Set,p,f=new WeakMap,d=new Set,v=new FinalizationRegistry(U=>d.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,C){return m?new OffscreenCanvas(U,C):io("canvas")}function x(U,C,j){let vt=1,pt=ie(U);if((pt.width>j||pt.height>j)&&(vt=j/Math.max(pt.width,pt.height)),vt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let It=Math.floor(vt*pt.width),mt=Math.floor(vt*pt.height);p===void 0&&(p=g(It,mt));let lt=C?g(It,mt):p;return lt.width=It,lt.height=mt,lt.getContext("2d").drawImage(U,0,0,It,mt),ue("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+It+"x"+mt+")."),lt}else return"data"in U&&ue("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),U;return U}function _(U){return U.type===Fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function M(U){s.generateMipmap(U)}function b(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(U,C,j,vt,pt,It=!1){if(U!==null){if(s[U]!==void 0)return s[U];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let mt;vt&&(mt=t.get("EXT_texture_norm16"),mt||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=C;if(C===s.RED&&(j===s.FLOAT&&(lt=s.R32F),j===s.HALF_FLOAT&&(lt=s.R16F),j===s.UNSIGNED_BYTE&&(lt=s.R8),j===s.UNSIGNED_SHORT&&mt&&(lt=mt.R16_EXT),j===s.SHORT&&mt&&(lt=mt.R16_SNORM_EXT)),C===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(lt=s.R8UI),j===s.UNSIGNED_SHORT&&(lt=s.R16UI),j===s.UNSIGNED_INT&&(lt=s.R32UI),j===s.BYTE&&(lt=s.R8I),j===s.SHORT&&(lt=s.R16I),j===s.INT&&(lt=s.R32I)),C===s.RG&&(j===s.FLOAT&&(lt=s.RG32F),j===s.HALF_FLOAT&&(lt=s.RG16F),j===s.UNSIGNED_BYTE&&(lt=s.RG8),j===s.UNSIGNED_SHORT&&mt&&(lt=mt.RG16_EXT),j===s.SHORT&&mt&&(lt=mt.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(lt=s.RG8UI),j===s.UNSIGNED_SHORT&&(lt=s.RG16UI),j===s.UNSIGNED_INT&&(lt=s.RG32UI),j===s.BYTE&&(lt=s.RG8I),j===s.SHORT&&(lt=s.RG16I),j===s.INT&&(lt=s.RG32I)),C===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(lt=s.RGB8UI),j===s.UNSIGNED_SHORT&&(lt=s.RGB16UI),j===s.UNSIGNED_INT&&(lt=s.RGB32UI),j===s.BYTE&&(lt=s.RGB8I),j===s.SHORT&&(lt=s.RGB16I),j===s.INT&&(lt=s.RGB32I)),C===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(lt=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(lt=s.RGBA16UI),j===s.UNSIGNED_INT&&(lt=s.RGBA32UI),j===s.BYTE&&(lt=s.RGBA8I),j===s.SHORT&&(lt=s.RGBA16I),j===s.INT&&(lt=s.RGBA32I)),C===s.RGB&&(j===s.UNSIGNED_SHORT&&mt&&(lt=mt.RGB16_EXT),j===s.SHORT&&mt&&(lt=mt.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(lt=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(lt=s.R11F_G11F_B10F)),C===s.RGBA){let ht=It?eo:Ie.getTransfer(pt);j===s.FLOAT&&(lt=s.RGBA32F),j===s.HALF_FLOAT&&(lt=s.RGBA16F),j===s.UNSIGNED_BYTE&&(lt=ht===ze?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&mt&&(lt=mt.RGBA16_EXT),j===s.SHORT&&mt&&(lt=mt.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(lt=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(lt=s.RGB5_A1)}return(lt===s.R16F||lt===s.R32F||lt===s.RG16F||lt===s.RG32F||lt===s.RGBA16F||lt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function y(U,C){let j;return U?C===null||C===ti||C===Ds?j=s.DEPTH24_STENCIL8:C===Fn?j=s.DEPTH32F_STENCIL8:C===xr&&(j=s.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ti||C===Ds?j=s.DEPTH_COMPONENT24:C===Fn?j=s.DEPTH_COMPONENT32F:C===xr&&(j=s.DEPTH_COMPONENT16),j}function w(U,C){return _(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ge&&U.minFilter!==nn?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function E(U){let C=new WeakRef(U);n.get(U).__ref=C,d.add(C),v.register(U,C,C)}function A(U){let C=n.get(U).__ref;C!==void 0&&(d.delete(C),v.unregister(C))}function P(U){I(U.target)}function L(U){O(U.target)}function I(U){U.removeEventListener("dispose",P),A(U),B(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&u.delete(U)}function O(U){U.removeEventListener("dispose",L),A(U),T(U)}function z(){for(let U of d){let C=U.deref();C!==void 0&&(C.isRenderTarget===!0?O(C):I(C))}d.clear(),u.clear()}function B(U){let C=n.get(U);if(C.__webglInit===void 0)return;let j=U.source,vt=f.get(j);if(vt){let pt=vt[C.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&k(U),Object.keys(vt).length===0&&f.delete(j)}n.remove(U)}function k(U){let C=n.get(U);s.deleteTexture(C.__webglTexture);let j=U.source,vt=f.get(j);delete vt[C.__cacheKey],o.memory.textures--}function T(U){let C=n.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();let j=U.depthTexture;if(j&&j.renderTarget===U&&I(j),U.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(C.__webglFramebuffer[pt]))for(let It=0;It<C.__webglFramebuffer[pt].length;It++)s.deleteFramebuffer(C.__webglFramebuffer[pt][It]);else s.deleteFramebuffer(C.__webglFramebuffer[pt]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[pt])}else{if(Array.isArray(C.__webglFramebuffer))for(let pt=0;pt<C.__webglFramebuffer.length;pt++)s.deleteFramebuffer(C.__webglFramebuffer[pt]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let pt=0;pt<C.__webglColorRenderbuffer.length;pt++)C.__webglColorRenderbuffer[pt]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[pt]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let vt=U.textures;for(let pt=0,It=vt.length;pt<It;pt++){let mt=n.get(vt[pt]);mt.__webglTexture&&(s.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove(vt[pt])}n.remove(U)}let F=0;function N(){F=0}function X(){return F}function $(U){F=U}function Q(){let U=F;return U>=i.maxTextures&&ue("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+i.maxTextures),F+=1,U}function W(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function J(U,C){let j=n.get(U);if(U.isVideoTexture&&Ue(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&j.__version!==U.version){let vt=U.image;if(vt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(j,U,C);return}}else U.isExternalTexture&&(j.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+C)}function at(U,C){let j=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){dt(j,U,C);return}else U.isExternalTexture&&(j.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+C)}function ut(U,C){let j=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){dt(j,U,C);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+C)}function ct(U,C){let j=n.get(U);if(U.version>0&&j.__version!==U.version){bt(j,U,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+C)}let ft={[Za]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[Ja]:s.MIRRORED_REPEAT},kt={[Ge]:s.NEAREST,[Sl]:s.NEAREST_MIPMAP_NEAREST,[Xh]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[Kd]:s.LINEAR_MIPMAP_NEAREST,[Gn]:s.LINEAR_MIPMAP_LINEAR},Tt={[ef]:s.NEVER,[eu]:s.ALWAYS,[nf]:s.LESS,[Qh]:s.LEQUAL,[sf]:s.EQUAL,[tu]:s.GEQUAL,[rf]:s.GREATER,[of]:s.NOTEQUAL};function Nt(U,C){let j=C.magFilter,vt=C.minFilter;if(C.type===Fn&&C.format!==Pi&&C.format!==Fi&&t.has("OES_texture_float_linear")===!1&&((j!==Ge||vt!==Ge&&vt!==Sl)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Ge,vt=vt!==Ge&&vt!==nn&&C.mipmaps.length>0?Sl:Ge),s.texParameteri(U,s.TEXTURE_WRAP_S,ft[C.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,ft[C.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,ft[C.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,kt[j]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,kt[vt]),C.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,Tt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ge||C.minFilter!==Xh&&C.minFilter!==Gn||C.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(U,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function te(U,C){let j=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",P),E(C));let vt=C.source,pt=f.get(vt);pt===void 0&&(pt={},f.set(vt,pt));let It=W(C);if(It!==U.__cacheKey){pt[It]===void 0&&(pt[It]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),pt[It].usedTimes++;let mt=pt[U.__cacheKey];mt!==void 0&&(pt[U.__cacheKey].usedTimes--,mt.usedTimes===0&&k(C)),U.__cacheKey=It,U.__webglTexture=pt[It].texture}return j}function Z(U,C,j){return Math.floor(Math.floor(U/j)/C)}function st(U,C,j,vt){let It=U.updateRanges;if(It.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,j,vt,C.data);else{It.sort((Wt,H)=>Wt.start-H.start);let mt=0;for(let Wt=1;Wt<It.length;Wt++){let H=It[mt],it=It[Wt],_t=H.start+H.count,Ct=Z(it.start,C.width,4),Pt=Z(H.start,C.width,4);it.start<=_t+1&&Ct===Pt&&Z(it.start+it.count-1,C.width,4)===Ct?H.count=Math.max(H.count,it.start+it.count-H.start):(++mt,It[mt]=it)}It.length=mt+1;let lt=e.getParameter(s.UNPACK_ROW_LENGTH),ht=e.getParameter(s.UNPACK_SKIP_PIXELS),Et=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let Wt=0,H=It.length;Wt<H;Wt++){let it=It[Wt],_t=Math.floor(it.start/4),Ct=Math.ceil(it.count/4),Pt=_t%C.width,Ot=Math.floor(_t/C.width),ne=Ct,yt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(s.TEXTURE_2D,0,Pt,Ot,ne,yt,j,vt,C.data)}U.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,lt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,Et)}}function dt(U,C,j){let vt=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(vt=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(vt=s.TEXTURE_3D);let pt=te(U,C),It=C.source;e.bindTexture(vt,U.__webglTexture,s.TEXTURE0+j);let mt=n.get(It);if(It.version!==mt.__version||pt===!0){if(e.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let yt=Ie.getPrimaries(Ie.workingColorSpace),ve=C.colorSpace===ts?null:Ie.getPrimaries(C.colorSpace),qt=C.colorSpace===ts||yt===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let ht=x(C.image,!1,i.maxTextureSize);ht=Ut(C,ht);let Et=r.convert(C.format,C.colorSpace),Wt=r.convert(C.type),H=S(C.internalFormat,Et,Wt,C.normalized,C.colorSpace,C.isVideoTexture);Nt(vt,C);let it,_t=C.mipmaps,Ct=C.isVideoTexture!==!0,Pt=mt.__version===void 0||pt===!0,Ot=It.dataReady,ne=w(C,ht);if(C.isDepthTexture)H=y(C.format===Fi,C.type),Pt&&(Ct?e.texStorage2D(s.TEXTURE_2D,1,H,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,H,ht.width,ht.height,0,Et,Wt,null));else if(C.isDataTexture)if(_t.length>0){Ct&&Pt&&e.texStorage2D(s.TEXTURE_2D,ne,H,_t[0].width,_t[0].height);for(let yt=0,ve=_t.length;yt<ve;yt++)it=_t[yt],Ct?Ot&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,it.width,it.height,Et,Wt,it.data):e.texImage2D(s.TEXTURE_2D,yt,H,it.width,it.height,0,Et,Wt,it.data);C.generateMipmaps=!1}else Ct?(Pt&&e.texStorage2D(s.TEXTURE_2D,ne,H,ht.width,ht.height),Ot&&st(C,ht,Et,Wt)):e.texImage2D(s.TEXTURE_2D,0,H,ht.width,ht.height,0,Et,Wt,ht.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ct&&Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,H,_t[0].width,_t[0].height,ht.depth);for(let yt=0,ve=_t.length;yt<ve;yt++)if(it=_t[yt],C.format!==hn)if(Et!==null)if(Ct){if(Ot)if(C.layerUpdates.size>0){let qt=lu(it.width,it.height,C.format,C.type);for(let Ft of C.layerUpdates){let ae=it.data.subarray(Ft*qt/it.data.BYTES_PER_ELEMENT,(Ft+1)*qt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,Ft,it.width,it.height,1,Et,ae)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,it.width,it.height,ht.depth,Et,it.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,yt,H,it.width,it.height,ht.depth,0,it.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Ot&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,it.width,it.height,ht.depth,Et,Wt,it.data):e.texImage3D(s.TEXTURE_2D_ARRAY,yt,H,it.width,it.height,ht.depth,0,Et,Wt,it.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Ct&&Pt&&e.texStorage2D(s.TEXTURE_2D,ne,H,_t[0].width,_t[0].height);for(let yt=0,ve=_t.length;yt<ve;yt++)it=_t[yt],C.format!==hn?Et!==null?Ct?Ot&&e.compressedTexSubImage2D(s.TEXTURE_2D,yt,0,0,it.width,it.height,Et,it.data):e.compressedTexImage2D(s.TEXTURE_2D,yt,H,it.width,it.height,0,it.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Ot&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,it.width,it.height,Et,Wt,it.data):e.texImage2D(s.TEXTURE_2D,yt,H,it.width,it.height,0,Et,Wt,it.data)}else if(C.isDataArrayTexture)if(Ct){if(Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,H,ht.width,ht.height,ht.depth),Ot)if(C.layerUpdates.size>0){let yt=lu(ht.width,ht.height,C.format,C.type);for(let ve of C.layerUpdates){let qt=ht.data.subarray(ve*yt/ht.data.BYTES_PER_ELEMENT,(ve+1)*yt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ve,ht.width,ht.height,1,Et,Wt,qt)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Et,Wt,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,H,ht.width,ht.height,ht.depth,0,Et,Wt,ht.data);else if(C.isData3DTexture)Ct?(Pt&&e.texStorage3D(s.TEXTURE_3D,ne,H,ht.width,ht.height,ht.depth),Ot&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Et,Wt,ht.data)):e.texImage3D(s.TEXTURE_3D,0,H,ht.width,ht.height,ht.depth,0,Et,Wt,ht.data);else if(C.isFramebufferTexture){if(Pt)if(Ct)e.texStorage2D(s.TEXTURE_2D,ne,H,ht.width,ht.height);else{let yt=ht.width,ve=ht.height;for(let qt=0;qt<ne;qt++)e.texImage2D(s.TEXTURE_2D,qt,H,yt,ve,0,Et,Wt,null),yt>>=1,ve>>=1}}else if(C.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let yt=s.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==yt){yt.appendChild(ht),u.add(C),yt.onpaint=ae=>{let Pe=ae.changedElements;for(let wn of u)Pe.includes(wn.image)&&(wn.needsUpdate=!0)},yt.requestPaint();return}let ve;try{ve=yt.getElementImageDefaultSize(ht)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;yt.requestPaint();return}let qt=Math.ceil(ve.width),Ft=Math.ceil(ve.height);if(qt===0||Ft===0)return;(Pt||U.__width!==qt||U.__height!==Ft)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,qt,Ft,0,s.RGBA,s.UNSIGNED_BYTE,null),U.__width=qt,U.__height=Ft),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ht,{width:qt,height:Ft}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(_t.length>0){if(Ct&&Pt){let yt=ie(_t[0]);e.texStorage2D(s.TEXTURE_2D,ne,H,yt.width,yt.height)}for(let yt=0,ve=_t.length;yt<ve;yt++)it=_t[yt],Ct?Ot&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,Et,Wt,it):e.texImage2D(s.TEXTURE_2D,yt,H,Et,Wt,it);C.generateMipmaps=!1}else if(Ct){if(Pt){let yt=ie(ht);e.texStorage2D(s.TEXTURE_2D,ne,H,yt.width,yt.height)}Ot&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,Wt,ht)}else e.texImage2D(s.TEXTURE_2D,0,H,Et,Wt,ht);_(C)&&C.mipmapsAutoUpdate===!0&&M(vt),mt.__version=It.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function bt(U,C,j){if(C.image.length!==6)return;let vt=te(U,C),pt=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+j);let It=n.get(pt);if(pt.version!==It.__version||vt===!0){e.activeTexture(s.TEXTURE0+j);let mt=Ie.getPrimaries(Ie.workingColorSpace),lt=C.colorSpace===ts?null:Ie.getPrimaries(C.colorSpace),ht=C.colorSpace===ts||mt===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Et=C.isCompressedTexture||C.image[0].isCompressedTexture,Wt=C.image[0]&&C.image[0].isDataTexture,H=[];for(let Ft=0;Ft<6;Ft++)!Et&&!Wt?H[Ft]=x(C.image[Ft],!0,i.maxCubemapSize):H[Ft]=Wt?C.image[Ft].image:C.image[Ft],H[Ft]=Ut(C,H[Ft]);let it=H[0],_t=r.convert(C.format,C.colorSpace),Ct=r.convert(C.type),Pt=S(C.internalFormat,_t,Ct,C.normalized,C.colorSpace),Ot=C.isVideoTexture!==!0,ne=It.__version===void 0||vt===!0,yt=pt.dataReady,ve=w(C,it);Nt(s.TEXTURE_CUBE_MAP,C);let qt;if(C.isDepthTexture){if(Pt=y(C.format===Fi,C.type),ne)if(Ot)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Pt,it.width,it.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Pt,it.width,it.height,0,_t,Ct,null)}else if(Et){Ot&&ne&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ve,Pt,it.width,it.height);for(let Ft=0;Ft<6;Ft++){qt=H[Ft].mipmaps;for(let ae=0;ae<qt.length;ae++){let Pe=qt[ae];C.format!==hn?_t!==null?Ot?yt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ae,0,0,Pe.width,Pe.height,_t,Pe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ae,Pt,Pe.width,Pe.height,0,Pe.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ae,0,0,Pe.width,Pe.height,_t,Ct,Pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ae,Pt,Pe.width,Pe.height,0,_t,Ct,Pe.data)}}}else{if(qt=C.mipmaps,Ot&&ne){qt.length>0&&ve++;let Ft=ie(H[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ve,Pt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Wt){Ot?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,H[Ft].width,H[Ft].height,_t,Ct,H[Ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Pt,H[Ft].width,H[Ft].height,0,_t,Ct,H[Ft].data);for(let ae=0;ae<qt.length;ae++){let wn=qt[ae].image[Ft].image;Ot?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ae+1,0,0,wn.width,wn.height,_t,Ct,wn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ae+1,Pt,wn.width,wn.height,0,_t,Ct,wn.data)}}else{Ot?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,_t,Ct,H[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Pt,_t,Ct,H[Ft]);for(let ae=0;ae<qt.length;ae++){let Pe=qt[ae];Ot?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ae+1,0,0,_t,Ct,Pe.image[Ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ae+1,Pt,_t,Ct,Pe.image[Ft])}}}_(C)&&C.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),It.__version=pt.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Mt(U,C,j,vt,pt,It){let mt=r.convert(j.format,j.colorSpace),lt=r.convert(j.type),ht=S(j.internalFormat,mt,lt,j.normalized,j.colorSpace),Et=n.get(C),Wt=n.get(j);if(Wt.__renderTarget=C,!Et.__hasExternalTextures){let H=Math.max(1,C.width>>It),it=Math.max(1,C.height>>It);pt===s.TEXTURE_3D||pt===s.TEXTURE_2D_ARRAY?e.texImage3D(pt,It,ht,H,it,C.depth,0,mt,lt,null):e.texImage2D(pt,It,ht,H,it,0,mt,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,U),At(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,pt,Wt.__webglTexture,0,Re(C)):(pt===s.TEXTURE_2D||pt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,vt,pt,Wt.__webglTexture,It),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Kt(U,C,j){if(s.bindRenderbuffer(s.RENDERBUFFER,U),C.depthBuffer){let vt=C.depthTexture,pt=vt&&vt.isDepthTexture?vt.type:null,It=y(C.stencilBuffer,pt),mt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;At(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re(C),It,C.width,C.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re(C),It,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,It,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,U)}else{let vt=C.textures;for(let pt=0;pt<vt.length;pt++){let It=vt[pt],mt=r.convert(It.format,It.colorSpace),lt=r.convert(It.type),ht=S(It.internalFormat,mt,lt,It.normalized,It.colorSpace);At(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re(C),ht,C.width,C.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re(C),ht,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ht,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Gt(U,C,j){let vt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(C.depthTexture);pt.__renderTarget=C;let It=vt?C.depthTexture.image[0]:C.depthTexture.image;(!pt.__webglTexture||It.width!==C.width||It.height!==C.height)&&(It.width=C.width,It.height=C.height,C.depthTexture.needsUpdate=!0),vt?ct(C.depthTexture,0):J(C.depthTexture,0);let mt=pt.__webglTexture,lt=Re(C),ht=vt?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,Et=C.depthTexture.format===Fi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===Pi)At(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Et,ht,mt,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,Et,ht,mt,0);else if(C.depthTexture.format===Fi)At(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Et,ht,mt,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,Et,ht,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(U){let C=n.get(U),j=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let vt=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),vt){let pt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,vt.removeEventListener("dispose",pt)};vt.addEventListener("dispose",pt),C.__depthDisposeCallback=pt}C.__boundDepthTexture=vt}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(j)for(let vt=0;vt<6;vt++)Gt(C.__webglFramebuffer[vt],U,vt);else U.texture.mipmaps.length>0?Gt(C.__webglFramebuffer[0],U,0):Gt(C.__webglFramebuffer,U,0);else if(j){C.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[vt]),C.__webglDepthbuffer[vt]===void 0)C.__webglDepthbuffer[vt]=s.createRenderbuffer(),Kt(C.__webglDepthbuffer[vt],U,!1);else{let pt=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=C.__webglDepthbuffer[vt];s.bindRenderbuffer(s.RENDERBUFFER,It),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,It)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Kt(C.__webglDepthbuffer,U,!1);else{let pt=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,It),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,It)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(U,C,j){let vt=n.get(U);C!==void 0&&Mt(vt.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&fe(U)}function ge(U){let C=U.texture,j=n.get(U),vt=n.get(C);U.addEventListener("dispose",L),E(U);let pt=U.textures,It=U.isWebGLCubeRenderTarget===!0,mt=pt.length>1;if(mt||(vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture()),vt.__version=C.version,o.memory.textures++),It){j.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(C.mipmaps.length>0){j.__webglFramebuffer[lt]=[];for(let ht=0;ht<C.mipmaps.length;ht++)j.__webglFramebuffer[lt][ht]=s.createFramebuffer()}else j.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(C.mipmaps.length>0){j.__webglFramebuffer=[];for(let lt=0;lt<C.mipmaps.length;lt++)j.__webglFramebuffer[lt]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(mt)for(let lt=0,ht=pt.length;lt<ht;lt++){let Et=n.get(pt[lt]);Et.__webglTexture===void 0&&(Et.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&At(U)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let lt=0;lt<pt.length;lt++){let ht=pt[lt];j.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[lt]);let Et=r.convert(ht.format,ht.colorSpace),Wt=r.convert(ht.type),H=S(ht.internalFormat,Et,Wt,ht.normalized,ht.colorSpace,U.isXRRenderTarget===!0),it=Re(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,H,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,j.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),Kt(j.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(It){e.bindTexture(s.TEXTURE_CUBE_MAP,vt.__webglTexture),Nt(s.TEXTURE_CUBE_MAP,C);for(let lt=0;lt<6;lt++)if(C.mipmaps.length>0)for(let ht=0;ht<C.mipmaps.length;ht++)Mt(j.__webglFramebuffer[lt][ht],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ht);else Mt(j.__webglFramebuffer[lt],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);_(C)?M(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let lt=0,ht=pt.length;lt<ht;lt++){let Et=pt[lt],Wt=n.get(Et),H=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(H=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(H,Wt.__webglTexture),Nt(H,Et),Mt(j.__webglFramebuffer,U,Et,s.COLOR_ATTACHMENT0+lt,H,0),_(Et)&&M(H)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(lt=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,vt.__webglTexture),Nt(lt,C),C.mipmaps.length>0)for(let ht=0;ht<C.mipmaps.length;ht++)Mt(j.__webglFramebuffer[ht],U,C,s.COLOR_ATTACHMENT0,lt,ht);else Mt(j.__webglFramebuffer,U,C,s.COLOR_ATTACHMENT0,lt,0);_(C)?M(lt):C.mipmaps.length>0&&s.texParameteri(lt,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&fe(U)}function q(U){let C=U.textures;for(let j=0,vt=C.length;j<vt;j++){let pt=C[j];if(_(pt)&&pt.mipmapsAutoUpdate===!0){let It=b(U),mt=n.get(pt).__webglTexture;e.bindTexture(It,mt),M(It),e.unbindTexture()}}}let Ye=[];function xe(U){if(U.samples>0){if(At(U)===!1){let C=U.textures,j=U.width,vt=U.height,pt=s.COLOR_BUFFER_BIT,It=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=n.get(U),lt=C.length>1;if(lt)for(let Et=0;Et<C.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Et=0;Et<C.length;Et++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(pt|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(pt|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,mt.__webglColorRenderbuffer[Et]);let Wt=n.get(C[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Wt,0)}s.blitFramebuffer(0,0,j,vt,0,0,j,vt,pt,s.NEAREST),l===!0&&(Ye.length=0,Ye.push(s.COLOR_ATTACHMENT0+Et),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Ye.push(It),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ye))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let Et=0;Et<C.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,mt.__webglColorRenderbuffer[Et]);let Wt=n.get(C[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,Wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let C=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Re(U){return Math.min(i.maxSamples,U.samples)}function At(U){let C=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ue(U){let C=o.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function Ut(U,C){let j=U.colorSpace,vt=U.format,pt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||j!==Cs&&j!==ts&&(Ie.getTransfer(j)===ze?(vt!==hn||pt!==sn)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",j)),C}function ie(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=N,this.getTextureUnits=X,this.setTextureUnits=$,this.setTexture2D=J,this.setTexture2DArray=at,this.setTexture3D=ut,this.setTextureCube=ct,this.rebindTextures=pe,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=At,this.dispose=z}function Gv(s,t){function e(n,i=ts){let r,o=Ie.getTransfer(i);if(n===sn)return s.UNSIGNED_BYTE;if(n===Tl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===qh)return s.BYTE;if(n===Yh)return s.SHORT;if(n===xr)return s.UNSIGNED_SHORT;if(n===wl)return s.INT;if(n===ti)return s.UNSIGNED_INT;if(n===Fn)return s.FLOAT;if(n===ei)return s.HALF_FLOAT;if(n===$h)return s.ALPHA;if(n===Kh)return s.RGB;if(n===hn)return s.RGBA;if(n===Pi)return s.DEPTH_COMPONENT;if(n===Fi)return s.DEPTH_STENCIL;if(n===Us)return s.RED;if(n===El)return s.RED_INTEGER;if(n===Oi)return s.RG;if(n===Cl)return s.RG_INTEGER;if(n===Rl)return s.RGBA_INTEGER;if(n===No||n===Do||n===Uo||n===Fo)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Pl||n===Ll||n===Nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Ul||n===Fl||n===Ol||n===zl||n===Oo||n===kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===Ul)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ol)return r.COMPRESSED_R11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oo)return r.COMPRESSED_RG11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bl||n===Vl||n===Gl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===ec||n===nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===sc||n===zo||n===rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wv=`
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

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ye({vertexShader:Hv,fragmentShader:Wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends Li{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,d=null,v=typeof XRWebGLBinding<"u",m=new vu,g={},x=e.getContextAttributes(),_=null,M=null,b=[],S=[],y=new Rt,w=null,E=null,A=new Dn;A.viewport=new We;let P=new Dn;P.viewport=new We;let L=[A,P],I=new bl,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let J=b[W];return J===void 0&&(J=new lr,b[W]=J),J.getTargetRaySpace()},this.getControllerGrip=function(W){let J=b[W];return J===void 0&&(J=new lr,b[W]=J),J.getGripSpace()},this.getHand=function(W){let J=b[W];return J===void 0&&(J=new lr,b[W]=J),J.getHandSpace()};function B(W){let J=S.indexOf(W.inputSource);if(J===-1)return;let at=b[J];at!==void 0&&(at.update(W.inputSource,W.frame,c||o),at.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",T);for(let W=0;W<b.length;W++){let J=S[W];J!==null&&(S[W]=null,b[W].disconnect(J))}O=null,z=null,m.reset();for(let W in g)delete g[W];if(t.setRenderTarget(_),f=null,p=null,u=null,i=null,M=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(y.width,y.height,!1),E!==null){let W=E.camera;W.fov=E.fov,W.zoom=E.zoom,W.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",k),i.addEventListener("inputsourceschange",T),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,ut=null,ct=null;x.depth&&(ct=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=x.stencil?Fi:Pi,ut=x.stencil?Ds:ti);let ft={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(ft),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new _n(p.textureWidth,p.textureHeight,{format:hn,type:sn,depthTexture:new xi(p.textureWidth,p.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let at={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,at),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new _n(f.framebufferWidth,f.framebufferHeight,{format:hn,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Q.setContext(i),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function T(W){for(let J=0;J<W.removed.length;J++){let at=W.removed[J],ut=S.indexOf(at);ut>=0&&(S[ut]=null,b[ut].disconnect(at))}for(let J=0;J<W.added.length;J++){let at=W.added[J],ut=S.indexOf(at);if(ut===-1){for(let ft=0;ft<b.length;ft++)if(ft>=S.length){S.push(at),ut=ft;break}else if(S[ft]===null){S[ft]=at,ut=ft;break}if(ut===-1)break}let ct=b[ut];ct&&ct.connect(at)}}function F(W,J){J===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(J.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let J=W.near,at=W.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(at=m.depthFar)),I.near=P.near=A.near=J,I.far=P.far=A.far=at,(O!==I.near||z!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,z=I.far),I.layers.mask=W.layers.mask|6,A.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let ut=W.parent,ct=I.cameras;F(I,ut);for(let ft=0;ft<ct.length;ft++)F(ct[ft],ut);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&W.isPerspectiveCamera&&(E={camera:W,fov:W.fov,zoom:W.zoom}),N(W,I,ut)};function N(W,J,at){at===null?W.matrix.copy(J.matrixWorld):(W.matrix.copy(at.matrixWorld),W.matrix.invert(),W.matrix.multiply(J.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ka*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(W){l=W,p!==null&&(p.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(W){return g[W]};let X=null;function $(W,J){if(h=J.getViewerPose(c||o),d=J,h!==null){let at=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ut=!1;at.length!==I.cameras.length&&(I.cameras.length=0,ut=!0);for(let Tt=0;Tt<at.length;Tt++){let Nt=at[Tt],te=null;if(f!==null)te=f.getViewport(Nt);else{let st=u.getViewSubImage(p,Nt);te=st.viewport,Tt===0&&(t.setRenderTargetTextures(M,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(M))}let Z=L[Tt];Z===void 0&&(Z=new Dn,Z.layers.enable(Tt),Z.viewport=new We,L[Tt]=Z),Z.matrix.fromArray(Nt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Nt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(te.x,te.y,te.width,te.height),Tt===0&&(I.matrix.copy(Z.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ut===!0&&I.cameras.push(Z)}let ct=i.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Tt=u.getDepthInformation(at[0]);Tt&&Tt.isValid&&Tt.texture&&m.init(Tt,i.renderState)}if(ct&&ct.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Tt=0;Tt<at.length;Tt++){let Nt=at[Tt].camera;if(Nt){let te=g[Nt];te||(te=new po,g[Nt]=te);let Z=u.getCameraImage(Nt);te.sourceTexture=Z}}}}for(let at=0;at<b.length;at++){let ut=S[at],ct=b[at];ut!==null&&ct!==void 0&&ct.update(ut,J,c||o)}X&&X(W,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),d=null}let Q=new Vf;Q.setAnimationLoop($),this.setAnimationLoop=function(W){X=W},this.dispose=function(){}}},Xv=new re,Kf=new de;Kf.set(-1,0,0,0,1,0,0,0,1);function qv(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ru(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,x,_,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),p(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===bn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===bn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),_=x.envMap,M=x.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Kf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function p(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Yv(s,t,e,n){let i={},r={};function o(x,_){let M=_.program;n.uniformBlockBinding(x,M,i[x.id])}function a(x,_){let M=i[x.id];M===void 0&&(d(x),M=l(x),i[x.id]=M,x.addEventListener("dispose",m));let b=_.program;n.updateUBOMapping(x,b);let S=t.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let _=s.createBuffer(),M=x.__size,b=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,b),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(x){let _=i[x.id],M=x.uniforms,b=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,y=M.length;S<y;S++){let w=M[S];if(Array.isArray(w))for(let E=0,A=w.length;E<A;E++)h(w[E],S,E,b);else h(w,S,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,_,M,b){if(p(x,_,M,b)===!0){let S=x.__offset,y=x.value;if(Array.isArray(y)){let w=0;for(let E=0;E<y.length;E++){let A=y[E],P=v(A,!0);u(A,x.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,x.__data)}}function u(x,_,M){typeof x=="number"||typeof x=="boolean"?_[M]=x:x.isMatrix3?(_[M]=x.elements[0],_[M+1]=x.elements[1],_[M+2]=x.elements[2],_[M+3]=0,_[M+4]=x.elements[3],_[M+5]=x.elements[4],_[M+6]=x.elements[5],_[M+7]=0,_[M+8]=x.elements[6],_[M+9]=x.elements[7],_[M+10]=x.elements[8],_[M+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-M),M):x.toArray(_,M)}function p(x,_,M,b){let S=x.value,y=_+"_"+M;if(Array.isArray(S)){b[y]===void 0&&(b[y]=[]);let w=b[y],E=!1;for(let A=0;A<S.length;A++)f(S[A],w,A)===!0&&(E=!0);return E}return f(S,b,y)}function f(x,_,M){if(_[M]===void 0)return typeof x=="number"||typeof x=="boolean"?_[M]=x:ArrayBuffer.isView(x)?_[M]=x.slice():_[M]=x.clone(),!0;{let b=_[M];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return _[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function d(x){let _=x.uniforms,M=0,b=16;for(let y=0,w=_.length;y<w;y++){let E=Array.isArray(_[y])?_[y]:[_[y]];for(let A=0,P=E.length;A<P;A++){let L=E[A],I=Array.isArray(L.value)?L.value:[L.value],O=Array.isArray(_[y])||Array.isArray(L.value),z=M;for(let k=0,T=I.length;k<T;k++){let F=I[k],N=v(F,O),X=M%b,$=X%N.boundary,Q=X+$;M+=$,Q!==0&&b-Q<N.storage&&(M+=b-Q),k===0&&(z=M),M+=N.storage}let B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((M-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}let S=M%b;return S>0&&(M+=b-S),x.__size=M,x.__cache={},this}function v(x,_){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){let _=x.target;_.removeEventListener("dispose",m),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function g(){for(let x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:o,update:a,dispose:g}}var Zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function Jv(){return zi===null&&(zi=new Ki(Zv,16,16,Oi,ei),zi.name="DFG_LUT",zi.minFilter=nn,zi.magFilter=nn,zi.wrapS=$n,zi.wrapT=$n,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var dc=class{constructor(t={}){let{canvas:e=lf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=sn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=f,m=new Set([Rl,Cl,El]),g=new Set([sn,ti,xr,Ds,Tl,Al]),x=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,y=[],w=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,L=null,I=null,O=null,z=null;this._outputColorSpace=Cn;let B=0,k=0,T=null,F=-1,N=null,X=new We,$=new We,Q=null,W=new Me(0),J=0,at=e.width,ut=e.height,ct=1,ft=null,kt=null,Tt=new We(0,0,at,ut),Nt=new We(0,0,at,ut),te=!1,Z=new ji,st=new nl,dt=!1,bt=!1,Mt=new re,Kt=new G,Gt=new We,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function ge(){return T===null?ct:1}let q=n;function Ye(R,Y){return e.getContext(R,Y)}let xe,Re,At,Ue,Ut,ie,U,C,j,vt,pt,It,mt,lt,ht,Et,Wt,H,it,_t,Ct,Pt,Ot;try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ve,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),q===null){let Y="webgl2";if(q=Ye(Y,R),q===null)throw Ye(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(R){throw e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),ce("WebGLRenderer: "+R.message),R}function ne(){xe=new o1(q),xe.init(),Ct=new Gv(q,xe),Re=new Jx(q,xe,t,Ct),At=new Bv(q,xe),Re.reversedDepthBuffer&&p&&At.buffers.depth.setReversed(!0),I=q.createFramebuffer(),O=q.createFramebuffer(),z=q.createFramebuffer(),Ue=new c1(q),Ut=new Av,ie=new Vv(q,xe,At,Ut,Re,Ct,Ue),U=new r1(A),C=new l0(q),Pt=new Yx(q,C),j=new a1(q,C,Ue,Pt),vt=new u1(q,j,C,Pt,Ue),H=new h1(q,Re,ie),ht=new $x(Ut),pt=new Tv(A,U,xe,Re,Pt,ht),It=new qv(A,Ut),mt=new Cv,lt=new Dv(xe),Wt=new qx(A,U,At,vt,d,l),Et=new kv(A,vt,Re),Ot=new Yv(q,Ue,Re,At),it=new Zx(q,xe,Ue),_t=new l1(q,xe,Ue),Ue.programs=pt.programs,A.capabilities=Re,A.extensions=xe,A.properties=Ut,A.renderLists=mt,A.shadowMap=Et,A.state=At,A.info=Ue}v!==sn&&(E=new f1(v,e.width,e.height,a,i,r));let yt=new yu(A,q);this.xr=yt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let R=xe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=xe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(R){R===void 0||R===ct||(ct=R,this.setSize(at,ut,!1))},this.getSize=function(R){return R.set(at,ut)},this.setSize=function(R,Y,ot=!0){if(yt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}at=R,ut=Y,e.width=Math.floor(R*ct),e.height=Math.floor(Y*ct),ot===!0&&(e.style.width=R+"px",e.style.height=Y+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(at*ct,ut*ct).floor()},this.setDrawingBufferSize=function(R,Y,ot){at=R,ut=Y,ct=ot,e.width=Math.floor(R*ot),e.height=Math.floor(Y*ot),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,Y)},this.setEffects=function(R){if(v===sn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Y=0;Y<R.length;Y++)if(R[Y].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(X)},this.getViewport=function(R){return R.copy(Tt)},this.setViewport=function(R,Y,ot,et){R.isVector4?Tt.set(R.x,R.y,R.z,R.w):Tt.set(R,Y,ot,et),At.viewport(X.copy(Tt).multiplyScalar(ge()).round())},this.getScissor=function(R){return R.copy(Nt)},this.setScissor=function(R,Y,ot,et){R.isVector4?Nt.set(R.x,R.y,R.z,R.w):Nt.set(R,Y,ot,et),At.scissor($.copy(Nt).multiplyScalar(ge()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(R){At.setScissorTest(te=R)},this.setOpaqueSort=function(R){ft=R},this.setTransparentSort=function(R){kt=R},this.getClearColor=function(R){return R.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,ot=!0){let et=0;if(R){let nt=!1;if(T!==null){let Dt=T.texture.format;nt=m.has(Dt)}if(nt){let Dt=T.texture.type,Jt=g.has(Dt),Lt=Wt.getClearColor(),zt=Wt.getClearAlpha(),ee=Lt.r,le=Lt.g,be=Lt.b;Jt?(x[0]=ee,x[1]=le,x[2]=be,x[3]=zt,q.clearBufferuiv(q.COLOR,0,x)):(_[0]=ee,_[1]=le,_[2]=be,_[3]=zt,q.clearBufferiv(q.COLOR,0,_))}else et|=q.COLOR_BUFFER_BIT}Y&&(et|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(et|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&q.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),E!==null&&E.dispose(),Wt.dispose(),mt.dispose(),lt.dispose(),ie.dispose(),Ut.dispose(),U.dispose(),vt.dispose(),j.dispose(),Pt.dispose(),Ot.dispose(),pt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Br),yt.removeEventListener("sessionend",ri),hi.stop()};function ve(R){R.preventDefault(),nu("WebGLRenderer: Context Lost."),P=!0}function qt(){nu("WebGLRenderer: Context Restored."),P=!1;let R=Ue.autoReset,Y=Et.enabled,ot=Et.autoUpdate,et=Et.needsUpdate,nt=Et.type;ne(),Ue.autoReset=R,Et.enabled=Y,Et.autoUpdate=ot,Et.needsUpdate=et,Et.type=nt}function Ft(R){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ae(R){let Y=R.target;Y.removeEventListener("dispose",ae),Pe(Y)}function Pe(R){wn(R),Ut.remove(R)}function wn(R){let Y=Ut.get(R).programs;Y!==void 0&&(Y.forEach(function(ot){pt.releaseProgram(ot)}),(R.isShaderMaterial||R.isNodeMaterial)&&pt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,ot,et,nt,Dt){Y===null&&(Y=fe);let Jt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Lt=Gr(R,Y,ot,et,nt);At.setMaterial(et,Jt);let zt=ot.index,ee=1;if(et.wireframe===!0){if(zt=j.getWireframeAttribute(ot),zt===void 0)return;ee=2}let le=ot.drawRange,be=ot.attributes.position,$t=le.start*ee,_e=(le.start+le.count)*ee;Dt!==null&&($t=Math.max($t,Dt.start*ee),_e=Math.min(_e,(Dt.start+Dt.count)*ee)),zt!==null?($t=Math.max($t,0),_e=Math.min(_e,zt.count)):be!=null&&($t=Math.max($t,0),_e=Math.min(_e,be.count));let Ke=_e-$t;if(Ke<0||Ke===1/0)return;Pt.setup(nt,et,Lt,ot,zt);let Le,Oe=it;if(zt!==null&&(Le=C.get(zt),Oe=_t,Oe.setIndex(Le)),nt.isMesh)et.wireframe===!0?(At.setLineWidth(et.wireframeLinewidth*ge()),Oe.setMode(q.LINES)):Oe.setMode(q.TRIANGLES);else if(nt.isLine){let gn=et.linewidth;gn===void 0&&(gn=1),At.setLineWidth(gn*ge()),nt.isLineSegments?Oe.setMode(q.LINES):nt.isLineLoop?Oe.setMode(q.LINE_LOOP):Oe.setMode(q.LINE_STRIP)}else nt.isPoints?Oe.setMode(q.POINTS):nt.isSprite&&Oe.setMode(q.TRIANGLES);if(nt.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Oe.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let gn=nt._multiDrawStarts,Zt=nt._multiDrawCounts,ln=nt._multiDrawCount,D=zt?C.get(zt).bytesPerElement:1,V=Ut.get(et).currentProgram.getUniforms();for(let K=0;K<ln;K++)V.setValue(q,"_gl_DrawID",K),Oe.render(gn[K]/D,Zt[K])}else if(nt.isInstancedMesh)Oe.renderInstances($t,Ke,nt.count);else if(ot.isInstancedBufferGeometry){let gn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Zt=Math.min(ot.instanceCount,gn);Oe.renderInstances($t,Ke,Zt)}else Oe.render($t,Ke)};function kr(R,Y,ot,et){L!==null&&R.isNodeMaterial&&L.setObject(et,R),dt===!0&&ht.setState(R,ot,!1),R.transparent===!0&&R.side===me&&R.forceSinglePass===!1?(R.side=bn,R.needsUpdate=!0,Wi(R,Y,et),R.side=Di,R.needsUpdate=!0,Wi(R,Y,et),R.side=me):Wi(R,Y,et)}this.compile=function(R,Y,ot=null){ot===null&&(ot=R),L!==null&&L.renderStart(R,Y,ot),S=lt.get(ot),S.init(Y),w.push(S),ot.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Y.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),R!==ot&&R.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Y.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),bt=this.localClippingEnabled,dt=ht.init(this.clippingPlanes,bt),dt===!0&&ht.setGlobalState(this.clippingPlanes,Y),L!==null&&Et.render(S.state.shadowsArray,ot,Y);let et=new Set;return R.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Dt=nt.material;if(Dt)if(Array.isArray(Dt))for(let Jt=0;Jt<Dt.length;Jt++){let Lt=Dt[Jt];kr(Lt,ot,Y,nt),et.add(Lt)}else kr(Dt,ot,Y,nt),et.add(Dt)}),S=w.pop(),L!==null&&L.renderEnd(),et},this.compileAsync=function(R,Y,ot=null){let et=this.compile(R,Y,ot);return new Promise(nt=>{function Dt(){if(et.forEach(function(Jt){let zt=Ut.get(Jt).currentProgram;(zt===void 0||zt.isReady())&&et.delete(Jt)}),et.size===0){nt(R);return}setTimeout(Dt,10)}xe.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let bs=null;function Fe(R){bs&&bs(R)}function Br(){hi.stop()}function ri(){hi.start()}let hi=new Vf;hi.setAnimationLoop(Fe),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(R){bs=R,yt.setAnimationLoop(R),R===null?hi.stop():hi.start()},yt.addEventListener("sessionstart",Br),yt.addEventListener("sessionend",ri),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(R,Y);let ot=yt.enabled===!0&&yt.isPresenting===!0,et=E!==null&&(T===null||ot)&&E.begin(A,T);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(Y),Y=yt.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,Y,T),S=lt.get(R,w.length),S.init(Y),S.state.textureUnits=ie.getTextureUnits(),w.push(S),Mt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?st.setFromArrayCamera(Y):Z.setFromProjectionMatrix(Mt,ai,Y.reversedDepth),bt=this.localClippingEnabled,dt=ht.init(this.clippingPlanes,bt),b=mt.get(R,y.length),b.init(),y.push(b),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Jt=A.xr.getDepthSensingMesh();Jt!==null&&Vr(Jt,Y,-1/0,A.sortObjects)}Vr(R,Y,0,A.sortObjects),b.finish(),L!==null&&L.updateLights(S.state.lightsArray),A.sortObjects===!0&&b.sort(ft,kt),pe=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,pe&&Wt.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),dt===!0&&ht.beginShadows();let nt=S.state.shadowsArray;if(Et.render(nt,R,Y),dt===!0&&ht.endShadows(),(et&&E.hasRenderPass())===!1){let Jt=b.opaque,Lt=b.transmissive;if(S.setupLights(),Y.isArrayCamera){let zt=Y.cameras;if(Lt.length>0)for(let ee=0,le=zt.length;ee<le;ee++){let be=zt[ee];ra(Jt,Lt,R,be)}pe&&Wt.render(R);for(let ee=0,le=zt.length;ee<le;ee++){let be=zt[ee];sa(b,R,be,be.viewport)}}else Lt.length>0&&ra(Jt,Lt,R,Y),pe&&Wt.render(R),sa(b,R,Y)}T!==null&&k===0&&(ie.updateMultisampleRenderTarget(T),ie.updateRenderTargetMipmap(T)),et&&E.end(A),R.isScene===!0&&R.onAfterRender(A,R,Y),Pt.resetDefaultState(),F=-1,N=null,w.pop(),w.length>0?(S=w[w.length-1],ie.setTextureUnits(S.state.textureUnits),dt===!0&&ht.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,L!==null&&L.renderEnd()};function Vr(R,Y,ot,et){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Jt=Y.isArrayCamera?st:Z;if(!R.frustumCulled||R.intersectsFrustum(Jt)){et&&Gt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Mt);let Lt=vt.update(R),zt=R.material;zt.visible&&b.push(R,Lt,zt,ot,Gt.z,null,Y)}}else if(R.isMesh||R.isLine||R.isPoints){let Jt=Y.isArrayCamera?st:Z;if(!R.frustumCulled||R.intersectsFrustum(Jt)){let Lt=vt.update(R),zt=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Gt.copy(R.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Gt.copy(Lt.boundingSphere.center)),Gt.applyMatrix4(R.matrixWorld).applyMatrix4(Mt)),Array.isArray(zt)){let ee=Lt.groups;for(let le=0,be=ee.length;le<be;le++){let $t=ee[le],_e=zt[$t.materialIndex];_e&&_e.visible&&b.push(R,Lt,_e,ot,Gt.z,$t,Y)}}else zt.visible&&b.push(R,Lt,zt,ot,Gt.z,null,Y)}}}let Dt=R.children;for(let Jt=0,Lt=Dt.length;Jt<Lt;Jt++)Vr(Dt[Jt],Y,ot,et)}function sa(R,Y,ot,et){let{opaque:nt,transmissive:Dt,transparent:Jt}=R;S.setupLightsView(ot),dt===!0&&ht.setGlobalState(A.clippingPlanes,ot),et&&At.viewport(X.copy(et)),nt.length>0&&Hs(nt,Y,ot),Dt.length>0&&Hs(Dt,Y,ot),Jt.length>0&&Hs(Jt,Y,ot),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function ra(R,Y,ot,et){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[et.id]===void 0){let $t=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[et.id]=new _n(1,1,{generateMipmaps:!0,type:$t?ei:sn,minFilter:Gn,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let Dt=S.state.transmissionRenderTarget[et.id],Jt=et.viewport||X;Dt.setSize(Jt.z*A.transmissionResolutionScale,Jt.w*A.transmissionResolutionScale);let Lt=A.getRenderTarget(),zt=A.getActiveCubeFace(),ee=A.getActiveMipmapLevel();A.setRenderTarget(Dt),A.getClearColor(W),J=A.getClearAlpha(),J<1&&A.setClearColor(16777215,.5),A.clear(),pe&&Wt.render(ot);let le=A.toneMapping;A.toneMapping=Ui;let be=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),S.setupLightsView(et),dt===!0&&ht.setGlobalState(A.clippingPlanes,et),Hs(R,ot,et),ie.updateMultisampleRenderTarget(Dt),ie.updateRenderTargetMipmap(Dt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let _e=0,Ke=Y.length;_e<Ke;_e++){let Le=Y[_e],{object:Oe,geometry:gn,material:Zt,group:ln}=Le;if(Zt.side===me&&Oe.layers.test(et.layers)){let D=Zt.side;Zt.side=bn,Zt.needsUpdate=!0,mn(Oe,ot,et,gn,Zt,ln),Zt.side=D,Zt.needsUpdate=!0,$t=!0}}$t===!0&&(ie.updateMultisampleRenderTarget(Dt),ie.updateRenderTargetMipmap(Dt))}A.setRenderTarget(Lt,zt,ee),A.setClearColor(W,J),be!==void 0&&(et.viewport=be),A.toneMapping=le}function Hs(R,Y,ot){let et=Y.isScene===!0?Y.overrideMaterial:null;for(let nt=0,Dt=R.length;nt<Dt;nt++){let Jt=R[nt],{object:Lt,geometry:zt,group:ee}=Jt,le=Jt.material;le.allowOverride===!0&&et!==null&&(le=et),Lt.layers.test(ot.layers)&&mn(Lt,Y,ot,zt,le,ee)}}function mn(R,Y,ot,et,nt,Dt){L!==null&&nt.isNodeMaterial&&L.setObject(R,nt),R.onBeforeRender(A,Y,ot,et,nt,Dt),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),nt.onBeforeRender(A,Y,ot,et,R,Dt),nt.transparent===!0&&nt.side===me&&nt.forceSinglePass===!1?(nt.side=bn,nt.needsUpdate=!0,A.renderBufferDirect(ot,Y,et,nt,R,Dt),nt.side=Di,nt.needsUpdate=!0,A.renderBufferDirect(ot,Y,et,nt,R,Dt),nt.side=me):A.renderBufferDirect(ot,Y,et,nt,R,Dt),R.onAfterRender(A,Y,ot,et,nt,Dt)}function oa(R){let Y=0;for(let ot of R)ot.texture!==null&&Y++;return Y}function Wi(R,Y,ot){Y.isScene!==!0&&(Y=fe);let et=Ut.get(R),nt=S.state.lights,Dt=S.state.shadowsArray,Jt=nt.state.version,Lt=pt.getParameters(R,nt.state,Dt,Y,ot,S.state.lightProbeGridArray),zt=pt.getProgramCacheKey(Lt),ee=et.programs;et.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Y.environment:null,et.fog=Y.fog;let le=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;et.envMap=U.get(R.envMap||et.environment,le),et.envMapRotation=et.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,ee===void 0&&(R.addEventListener("dispose",ae),ee=new Map,et.programs=ee,et.programVariants=new Map);let be=ee.get(zt);if(be!==void 0){if(et.currentProgram===be&&et.lightsStateVersion===Jt)return tn(R,Lt),be}else Lt.uniforms=pt.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,ot,Lt),R.onBeforeCompile(Lt,A),be=pt.acquireProgram(Lt,zt),ee.set(zt,be),et.uniforms=Lt.uniforms;let $t=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($t.clippingPlanes=ht.uniform),tn(R,Lt),et.needsLights=Xc(R),et.lightsStateVersion=Jt,et.needsLights&&($t.ambientLightColor.value=nt.state.ambient,$t.sunLights.value=nt.state.sun,$t.sunLightShadows.value=nt.state.sunShadow,$t.directionalLights.value=nt.state.directional,$t.directionalLightShadows.value=nt.state.directionalShadow,$t.spotLights.value=nt.state.spot,$t.spotLightShadows.value=nt.state.spotShadow,$t.rectAreaLights.value=nt.state.rectArea,$t.ltc_1.value=nt.state.rectAreaLTC1,$t.ltc_2.value=nt.state.rectAreaLTC2,$t.pointLights.value=nt.state.point,$t.pointLightShadows.value=nt.state.pointShadow,$t.hemisphereLights.value=nt.state.hemi,$t.sunShadowMatrix.value=nt.state.sunShadowMatrix,$t.sunShadowCascade.value=nt.state.sunShadowCascade,$t.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,$t.spotLightMatrix.value=nt.state.spotLightMatrix,$t.spotLightMap.value=nt.state.spotLightMap,$t.pointShadowMatrix.value=nt.state.pointShadowMatrix),et.numLightProbeGrids=oa(S.state.lightProbeGridArray),et.currentProgram=be,et.uniformsList=null,be}function Wc(R,Y,ot,et,nt){let Dt=Ut.get(R),Jt=Dt.currentProgram.id+","+et+","+nt,Lt=Dt.programVariants.get(Jt);return Lt===void 0?(Lt=Wi(R,Y,ot),Dt.programVariants.set(Jt,Lt)):(Dt.currentProgram=Lt,Dt.uniformsList=null,Dt.outputColorSpace=et,Dt.toneMapping=nt),Lt}function aa(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=yr.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function tn(R,Y){let ot=Ut.get(R);ot.outputColorSpace=Y.outputColorSpace,ot.batching=Y.batching,ot.batchingColor=Y.batchingColor,ot.instancing=Y.instancing,ot.instancingColor=Y.instancingColor,ot.instancingMorph=Y.instancingMorph,ot.skinning=Y.skinning,ot.morphTargets=Y.morphTargets,ot.morphNormals=Y.morphNormals,ot.morphColors=Y.morphColors,ot.morphTargetsCount=Y.morphTargetsCount,ot.numClippingPlanes=Y.numClippingPlanes,ot.numIntersection=Y.numClipIntersection,ot.vertexAlphas=Y.vertexAlphas,ot.vertexTangents=Y.vertexTangents,ot.toneMapping=Y.toneMapping}function Gr(R,Y,ot,et,nt){Y.isScene!==!0&&(Y=fe),ie.resetTextureUnits();let Dt=Y.fog,Jt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?Y.environment:null,Lt=T===null?A.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ie.workingColorSpace,zt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,ee=U.get(et.envMap||Jt,zt),le=et.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,be=!!ot.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),$t=!!ot.morphAttributes.position,_e=!!ot.morphAttributes.normal,Ke=!!ot.morphAttributes.color,Le=Ui;et.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Le=A.toneMapping);let Oe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,gn=Oe!==void 0?Oe.length:0,Zt=Ut.get(et),ln=S.state.lights;if(dt===!0&&(bt===!0||R!==N)){let Yt=R===N&&et.id===F;ht.setState(et,R,Yt)}let D=!1,V=!1;et.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==ln.state.version||nt.isBatchedMesh&&Zt.batching===!1||!nt.isBatchedMesh&&Zt.batching===!0||nt.isBatchedMesh&&Zt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Zt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Zt.instancing===!1||!nt.isInstancedMesh&&Zt.instancing===!0||nt.isSkinnedMesh&&Zt.skinning===!1||!nt.isSkinnedMesh&&Zt.skinning===!0||nt.isInstancedMesh&&Zt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Zt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Zt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Zt.instancingMorph===!1&&nt.morphTexture!==null||Zt.envMap!==ee||et.fog===!0&&Zt.fog!==Dt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==ht.numPlanes||Zt.numIntersection!==ht.numIntersection)||Zt.vertexAlphas!==le||Zt.vertexTangents!==be||Zt.morphTargets!==$t||Zt.morphNormals!==_e||Zt.morphColors!==Ke||Zt.morphTargetsCount!==gn||Zt.numLightProbeGrids!==oa(S.state.lightProbeGridArray)?D=!0:(Zt.outputColorSpace!==Lt||Zt.toneMapping!==Le)&&(V=!0):(D=!0,Zt.__version=et.version);let K=Zt.currentProgram;(D===!0||V===!0)&&(K=V===!0?Wc(et,Y,nt,Lt,Le):Wi(et,Y,nt),L&&et.isNodeMaterial&&L.onUpdateProgram(et,K,Zt));let rt=!1,St=!1,Xt=!1,xt=K.getUniforms(),Ht=Zt.uniforms;if(At.useProgram(K.program)&&(rt=!0,St=!0,Xt=!0),et.id!==F&&(F=et.id,St=!0),rt||N!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),xt.setValue(q,"projectionMatrix",R.projectionMatrix),xt.setValue(q,"viewMatrix",R.matrixWorldInverse);let Ne=xt.map.cameraPosition;Ne!==void 0&&Ne.setValue(q,Kt.setFromMatrixPosition(R.matrixWorld)),Re.logarithmicDepthBuffer&&xt.setValue(q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&xt.setValue(q,"isOrthographic",R.isOrthographicCamera===!0),N!==R&&(N=R,St=!0,Xt=!0)}if(Zt.needsLights&&(ln.state.sunShadowMap.length>0&&xt.setValue(q,"sunShadowMap",ln.state.sunShadowMap,ie),ln.state.directionalShadowMap.length>0&&xt.setValue(q,"directionalShadowMap",ln.state.directionalShadowMap,ie),ln.state.spotShadowMap.length>0&&xt.setValue(q,"spotShadowMap",ln.state.spotShadowMap,ie),ln.state.pointShadowMap.length>0&&xt.setValue(q,"pointShadowMap",ln.state.pointShadowMap,ie)),nt.isSkinnedMesh){xt.setOptional(q,nt,"bindMatrix"),xt.setOptional(q,nt,"bindMatrixInverse");let Yt=nt.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),xt.setValue(q,"boneTexture",Yt.boneTexture,ie))}nt.isBatchedMesh&&(xt.setOptional(q,nt,"batchingTexture"),xt.setValue(q,"batchingTexture",nt._matricesTexture,ie),xt.setOptional(q,nt,"batchingIdTexture"),xt.setValue(q,"batchingIdTexture",nt._indirectTexture,ie),xt.setOptional(q,nt,"batchingColorTexture"),nt._colorsTexture!==null&&xt.setValue(q,"batchingColorTexture",nt._colorsTexture,ie));let se=ot.morphAttributes;if((se.position!==void 0||se.normal!==void 0||se.color!==void 0)&&H.update(nt,ot,K),(St||Zt.receiveShadow!==nt.receiveShadow)&&(Zt.receiveShadow=nt.receiveShadow,xt.setValue(q,"receiveShadow",nt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&Y.environment!==null&&(Ht.envMapIntensity.value=Y.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=Jv()),St){if(xt.setValue(q,"toneMappingExposure",A.toneMappingExposure),Zt.needsLights&&Hr(Ht,Xt),Dt&&et.fog===!0&&It.refreshFogUniforms(Ht,Dt),It.refreshMaterialUniforms(Ht,et,ct,ut,S.state.transmissionRenderTarget[R.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let Yt=M,Ne=0;for(let jt of S.state.lightProbeGridArray)jt.texture!==null&&(Yt.textures[Ne]=jt.texture,Yt.min[Ne]=jt.boundingBox.min,Yt.max[Ne]=jt.boundingBox.max,Yt.resolution[Ne]=jt.resolution,Yt.intensity[Ne]=jt.intensity,Ne++);for(let jt in Yt)Yt[jt].length=Ne;Ht.probesSH.value=Yt.textures,Ht.probesMin.value=Yt.min,Ht.probesMax.value=Yt.max,Ht.probesResolution.value=Yt.resolution,Ht.probesIntensity.value=Yt.intensity}yr.upload(q,aa(Zt),Ht,ie)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(yr.upload(q,aa(Zt),Ht,ie),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&xt.setValue(q,"center",nt.center),xt.setValue(q,"modelViewMatrix",nt.modelViewMatrix),xt.setValue(q,"normalMatrix",nt.normalMatrix),xt.setValue(q,"modelMatrix",nt.matrixWorld),et.uniformsGroups!==void 0){let Yt=et.uniformsGroups;for(let Ne=0,jt=Yt.length;Ne<jt;Ne++){let we=Yt[Ne];Ot.update(we,K),Ot.bind(we,K)}}return K}function Hr(R,Y){R.ambientLightColor.needsUpdate=Y,R.sunLights.needsUpdate=Y,R.sunLightShadows.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Xc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,Y,ot){let et=Ut.get(R);et.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Ut.get(R.texture).__webglTexture=Y,Ut.get(R.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:ot,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){let ot=Ut.get(R);ot.__webglFramebuffer=Y,ot.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,ot=0){T=R,B=Y,k=ot;let et=null,nt=!1,Dt=!1;if(R){let Lt=Ut.get(R);if(Lt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(q.FRAMEBUFFER,Lt.__webglFramebuffer),X.copy(R.viewport),$.copy(R.scissor),Q=R.scissorTest,At.viewport(X),At.scissor($),At.setScissorTest(Q),F=-1;return}else if(Lt.__webglFramebuffer===void 0)ie.setupRenderTarget(R);else if(Lt.__hasExternalTextures)ie.rebindTextures(R,Ut.get(R.texture).__webglTexture,Ut.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let le=R.depthTexture;if(Lt.__boundDepthTexture!==le){if(le!==null&&Ut.has(le)&&(R.width!==le.image.width||R.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(R)}}let zt=R.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Dt=!0);let ee=Ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ee[Y])?et=ee[Y][ot]:et=ee[Y],nt=!0):R.samples>0&&ie.useMultisampledRTT(R)===!1?et=Ut.get(R).__webglMultisampledFramebuffer:Array.isArray(ee)?et=ee[ot]:et=ee,X.copy(R.viewport),$.copy(R.scissor),Q=R.scissorTest}else X.copy(Tt).multiplyScalar(ct).round(),$.copy(Nt).multiplyScalar(ct).round(),Q=te;if(ot!==0&&(et=I),At.bindFramebuffer(q.FRAMEBUFFER,et)&&At.drawBuffers(R,et),At.viewport(X),At.scissor($),At.setScissorTest(Q),nt){let Lt=Ut.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Lt.__webglTexture,ot)}else if(Dt){let Lt=Y;for(let zt=0;zt<R.textures.length;zt++){let ee=Ut.get(R.textures[zt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+zt,ee.__webglTexture,ot,Lt)}}else if(R!==null&&ot!==0){let Lt=Ut.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Lt.__webglTexture,ot)}F=-1};function Wr(R){let Y=Ut.get(R);return(Y.__readFormat!==R.format||Y.__readType!==R.type)&&(Y.__readFormat=R.format,Y.__readType=R.type,Y.__formatReadable=Re.textureFormatReadable(R.format),Y.__typeReadable=Re.textureTypeReadable(R.type)),Y}this.readRenderTargetPixels=function(R,Y,ot,et,nt,Dt,Jt,Lt=0){if(!(R&&R.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Jt!==void 0&&(zt=zt[Jt]),Array.isArray(zt)&&(zt=zt[0]),zt){let ee=At.getBoundFramebuffer(q.READ_FRAMEBUFFER);At.bindFramebuffer(q.READ_FRAMEBUFFER,zt);try{let le=R.textures[Lt],be=le.format,$t=le.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Lt);let _e=Wr(le);if(_e.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-et&&ot>=0&&ot<=R.height-nt&&q.readPixels(Y,ot,et,nt,Ct.convert(be),Ct.convert($t),Dt)}finally{At.bindFramebuffer(q.READ_FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(R,Y,ot,et,nt,Dt,Jt,Lt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Jt!==void 0&&(zt=zt[Jt]),Array.isArray(zt)&&(zt=zt[0]),zt)if(Y>=0&&Y<=R.width-et&&ot>=0&&ot<=R.height-nt){let ee=At.getBoundFramebuffer(q.READ_FRAMEBUFFER);At.bindFramebuffer(q.READ_FRAMEBUFFER,zt);let le=R.textures[Lt],be=le.format,$t=le.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Lt);let _e=Wr(le);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ke),q.bufferData(q.PIXEL_PACK_BUFFER,Dt.byteLength,q.STREAM_READ),q.readPixels(Y,ot,et,nt,Ct.convert(be),Ct.convert($t),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(q.READ_FRAMEBUFFER,ee);let Le=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await hf(q,Le,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ke),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Dt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ke),q.deleteSync(Le),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,ot=0){let et=Math.pow(2,-ot),nt=Math.floor(R.image.width*et),Dt=Math.floor(R.image.height*et),Jt=Y!==null?Y.x:0,Lt=Y!==null?Y.y:0;ie.setTexture2D(R,0),At.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ot,0,0,Jt,Lt,nt,Dt),At.unbindTexture()},this.copyTextureToTexture=function(R,Y,ot=null,et=null,nt=0,Dt=0){let Jt,Lt,zt,ee,le,be,$t,_e,Ke,Le=R.isCompressedTexture?R.mipmaps[Dt]:R.image;if(ot!==null)Jt=ot.max.x-ot.min.x,Lt=ot.max.y-ot.min.y,zt=ot.isBox3?ot.max.z-ot.min.z:1,ee=ot.min.x,le=ot.min.y,be=ot.isBox3?ot.min.z:0;else{let xt=Math.pow(2,-nt);Jt=Math.floor(R.width*xt),Lt=Math.floor(R.height*xt),R.isDataArrayTexture?zt=Le.depth:R.isData3DTexture?zt=Math.floor(Le.depth*xt):zt=1,ee=0,le=0,be=0}et!==null?($t=et.x,_e=et.y,Ke=et.z):($t=0,_e=0,Ke=0);let Oe=Ct.convert(Y.format),gn=Ct.convert(Y.type),Zt;Y.isData3DTexture?(ie.setTexture3D(Y,0),Zt=q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ie.setTexture2DArray(Y,0),Zt=q.TEXTURE_2D_ARRAY):(ie.setTexture2D(Y,0),Zt=q.TEXTURE_2D),At.activeTexture(q.TEXTURE0),At.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Y.flipY),At.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),At.pixelStorei(q.UNPACK_ALIGNMENT,Y.unpackAlignment);let ln=At.getParameter(q.UNPACK_ROW_LENGTH),D=At.getParameter(q.UNPACK_IMAGE_HEIGHT),V=At.getParameter(q.UNPACK_SKIP_PIXELS),K=At.getParameter(q.UNPACK_SKIP_ROWS),rt=At.getParameter(q.UNPACK_SKIP_IMAGES);At.pixelStorei(q.UNPACK_ROW_LENGTH,Le.width),At.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Le.height),At.pixelStorei(q.UNPACK_SKIP_PIXELS,ee),At.pixelStorei(q.UNPACK_SKIP_ROWS,le),At.pixelStorei(q.UNPACK_SKIP_IMAGES,be);let St=R.isDataArrayTexture||R.isData3DTexture,Xt=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let xt=Ut.get(R),Ht=Ut.get(Y),se=Ut.get(xt.__renderTarget),Yt=Ut.get(Ht.__renderTarget);At.bindFramebuffer(q.READ_FRAMEBUFFER,se.__webglFramebuffer),At.bindFramebuffer(q.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Ne=0;Ne<zt;Ne++)St&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ut.get(R).__webglTexture,nt,be+Ne),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ut.get(Y).__webglTexture,Dt,Ke+Ne)),q.blitFramebuffer(ee,le,ee+Jt,le+Lt,$t,_e,$t+Jt,_e+Lt,q.DEPTH_BUFFER_BIT,q.NEAREST);At.bindFramebuffer(q.READ_FRAMEBUFFER,null),At.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(nt!==0||R.isRenderTargetTexture||Ut.has(R)){let xt=Ut.get(R),Ht=Ut.get(Y);At.bindFramebuffer(q.READ_FRAMEBUFFER,O),At.bindFramebuffer(q.DRAW_FRAMEBUFFER,z);for(let se=0;se<zt;se++)St?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,xt.__webglTexture,nt,be+se):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,xt.__webglTexture,nt),Xt?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ht.__webglTexture,Dt,Ke+se):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ht.__webglTexture,Dt),nt!==0?q.blitFramebuffer(ee,le,ee+Jt,le+Lt,$t,_e,$t+Jt,_e+Lt,q.COLOR_BUFFER_BIT,q.NEAREST):Xt?q.copyTexSubImage3D(Zt,Dt,$t,_e,Ke+se,ee,le,Jt,Lt):q.copyTexSubImage2D(Zt,Dt,$t,_e,ee,le,Jt,Lt);At.bindFramebuffer(q.READ_FRAMEBUFFER,null),At.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Xt?R.isDataTexture||R.isData3DTexture?q.texSubImage3D(Zt,Dt,$t,_e,Ke,Jt,Lt,zt,Oe,gn,Le.data):Y.isCompressedArrayTexture?q.compressedTexSubImage3D(Zt,Dt,$t,_e,Ke,Le.width,Le.height,zt,Oe,Le.data):q.texSubImage3D(Zt,Dt,$t,_e,Ke,Jt,Lt,zt,Oe,gn,Le):R.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Dt,$t,_e,Jt,Lt,Oe,gn,Le.data):R.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Dt,$t,_e,Le.width,Le.height,Oe,Le.data):q.texSubImage2D(q.TEXTURE_2D,Dt,$t,_e,Jt,Lt,Oe,gn,Le);At.pixelStorei(q.UNPACK_ROW_LENGTH,ln),At.pixelStorei(q.UNPACK_IMAGE_HEIGHT,D),At.pixelStorei(q.UNPACK_SKIP_PIXELS,V),At.pixelStorei(q.UNPACK_SKIP_ROWS,K),At.pixelStorei(q.UNPACK_SKIP_IMAGES,rt),Dt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&q.generateMipmap(Zt),At.unbindTexture()},this.initRenderTarget=function(R){Ut.get(R).__webglFramebuffer===void 0&&ie.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ie.setTextureCube(R,0):R.isData3DTexture?ie.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ie.setTexture2DArray(R,0):ie.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){B=0,k=0,T=null,At.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var br={abasin:{name:"Arapahoe Basin",short:"A-Basin",size:4096,data:"data",start:"Lenawee",blurb:"Ski the real Arapahoe Basin, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado.",box:[250,180,3250,3780],fly:{x:2250,y:3830,z:900,dx:900,dz:320,at:[2150,3580,2500]},lodges:{"Arapahoe Basin Base Lodge":"Base Lodge","Black Mountain Lodge":"Black Mountain Lodge","il Rifugio":"il Rifugio","Steilhang Hut":"Steilhang Hut"},parks:[{name:"High Divide",run:"High Noon",from:120,to:520,lines:[["small",13],["medium",-14]]},{name:"Treeline",run:"Dercum's Gulch",from:60,to:470,lines:[["medium",-14],["large",14]]}],jumps:[["Lenawee Face",[.3,.6]],["Ramrod",[.35,.65]],["Sundance",[.4,.7]],["Norway Face",[.35,.7]],["Independence",[.4,.7]],["West Wall",[.45]],["Cornice Run",[.6]],["Davis",[.4,.7]]]},copper:{name:"Copper Mountain",short:"Copper",size:6144,data:"copper",start:"American Flyer",blurb:"Ski the real Copper Mountain, built from a laser survey of the mountain. Every run, lift and tree is where it stands in Colorado, from the villages to Copper Bowl.",box:[650,560,5450,5800],fly:{x:3700,y:3560,z:500,dx:1100,dz:300,at:[3e3,3330,3300]},village:1,lodges:{Aerie:"Aerie","Flyer's":"Flyer's","Koko's Hut":"Koko's Hut","T-Rex Grill":"T-Rex Grill","Union Creek":"Union Creek"},parks:[{name:"Central Park",run:"Central Park",from:110,to:660,wide:40,lines:[["small",-26],["medium",9.5],["large",31]]}],jumps:[["American Flyer",[.2,.4,.6]],["Main Vein",[.3,.6]],["Bittersweet",[.3,.5,.7]],["Copperopolis",[.35,.65]],["Collage",[.4,.7]],["Andy's Encore",[.3,.6]],["Rhapsody",[.35,.65]],["Ptarmigan",[.4]],["Bouncer",[.4,.7]],["Timber Ridge",[.4]],["Windsong",[.5]],["Main Vein",[.8]]]},breck:{name:"Breckenridge",short:"Breck",size:6144,data:"breck",start:"Colorado SuperChair",blurb:"Ski the real Breckenridge, built from a laser survey of the mountain. Peaks 6 to 10, with the runs, chairlifts and trees where they stand in Colorado, up to the top of the Imperial.",box:[150,300,6e3,6e3],fly:{x:3300,y:3950,z:700,dx:1100,dz:300,at:[2600,3450,3300]},village:1,lodges:{"Vista House":"Vista Haus","The Overlook":"The Overlook","TenMile Station":"TenMile Station","Pioneer Crossing":"Pioneer Crossing"},parks:[{name:"Freeway",run:"Freeway",d:"intermediate",line:[[3820,3305],[3836,3286],[3928,3169],[3989,3094],[4031,3043],[4040,3031],[4097,2957],[4147,2788],[4167,2698]],from:60,to:640,wide:28,lines:[["medium",-13],["large",13]]},{name:"Eldorado",run:"Eldorado Park",d:"easy",line:[[5012,3979],[5030,3947],[5144,3836],[5187,3808]],from:34,to:210,wide:12,lines:[["small",0]]}],jumps:[["Cashier",[.3,.6]],["Bonanza",[.35,.65]],["Springmeier",[.3,.6]],["Duke's Run",[.4,.7]],["Crystal",[.3,.6]],["Columbia",[.4,.7]],["Monte Cristo",[.35,.65]],["Pioneer",[.4,.7]],["Wirepatch",[.4]],["Angels Rest",[.4]],["Cimarron",[.4,.7]],["Centennial",[.35,.65]]]},keystone:{name:"Keystone",short:"Keystone",size:8192,data:"keystone",start:"River Run Gondola",blurb:"Ski the real Keystone, built from a laser survey of the mountain. Dercum Mountain, North Peak, the Outback and Bergman Bowl, with two gondolas to ride and the runs, lifts and trees where they stand in Colorado.",box:[1650,150,6650,8050],fly:{x:3500,y:3900,z:700,dx:1100,dz:300,at:[3300,3420,3300]},village:1,lodges:{"Summit House":"Summit House","Timber Ridge Lodge":"The Outpost","Labonte's Smokehouse BBQ":"LaBonte's Smokehouse","Mountain House Lodge":"Mountain House"},parks:[{name:"A51",run:"Park Lane",from:70,to:600,wide:24,lines:[["medium",-12],["large",12]]},{name:"Easy Street",run:"Easy Street",from:60,to:480,wide:12,lines:[["small",0]]}],jumps:[["Paymaster",[.3,.6]],["Frenchman",[.35,.65]],["Wild Irishman",[.3,.6]],["Flying Dutchman",[.35,.65]],["Spring Dipper",[.3,.6]],["Jackwhacker",[.4,.7]],["Mozart",[.35,.65]],["Anticipation",[.4,.7]],["Elk Run",[.3,.6]],["Porcupine",[.45]],["Foxtrot",[.4]],["Wichita",[.4,.7]],["Schoolmarm",[.3]],["Last Alamo",[.5]]]}},jf=globalThis.location?new URLSearchParams(location.search).get("m"):globalThis.process?.env?.MTN,es=Object.hasOwn(br,jf||"")?jf:"abasin",xn=br[es];var He=xn.size,ke=He/2;function bu(s){return new Promise((t,e)=>{let n=document.createElement("script"),i=s.replace(".","-");n.src=`./${xn.data}/${i}.js`,n.onerror=()=>e(new Error(s+" did not arrive")),n.onload=()=>{let r=window.SKI[i];delete window.SKI[i];let o=atob(r),a=new Uint8Array(o.length);for(let l=0;l<a.length;l++)a[l]=o.charCodeAt(l);n.remove(),t(a)},document.head.append(n)})}async function _u(s){let t=new Blob([await bu(s)]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}function Qf(s,t,e,n,i){let r=t*t,o=new Float32Array(r),a=new Int32Array(t),l=0;for(let c=0;c<t;c++){let h=0;for(let u=0;u<t;u++){let p=c*t+u,f=s[p]|s[p+r]<<8,d=f>>>1^-(f&1);u===0?(l+=d,h=l):h+=i?a[u]+=d:d,o[p]=e+h*n}}return o}async function Go(s){let t=await createImageBitmap(new Blob([await bu(s)]),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),e=document.createElement("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d",{willReadFrequently:!0});return n.drawImage(t,0,0),{w:t.width,data:n.getImageData(0,0,e.width,e.height).data}}var Su={small:{name:"Small",h:[.9,1.3],gap:40,bg:"#1f8f4d"},medium:{name:"Medium",h:[1.9,2.5],gap:56,bg:"#2272dc"},large:{name:"Large",h:[3,3.8],gap:74,bg:"#16181b"}};async function tp(s=()=>{}){let t=0,e=f=>f.then(d=>(s(++t/9),d)),n=await e(bu("world.json").then(f=>JSON.parse(new TextDecoder().decode(f)))),[i,r,o,a,l,c,h,u]=await Promise.all([e(_u("height.bin")),e(_u("far.bin")),e(_u("trees.bin")),e(Go("mask.png")),e(Go("light.webp")),e(Go("photo.webp")),e(Go("paved.png")),e(Go("lane.png"))]),p=new Mu(n,Qf(i,ke,n.base,n.q,n.rows),a.data);return p.light=l.data,p.photo=c,p.paved=h,p.lane=u,p.far=Qf(r,n.far.n,n.far.base,n.far.q),p.readTrees(o),p.placeJumps(),p}var ep=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e));function $v(s){let t=[],e=s.lifts.flatMap(({line:n})=>[[n[0],n[1]],[n.at(-1),n.at(-2)]].flatMap(([i,r])=>{let o=Math.hypot(r[0]-i[0],r[1]-i[1])||1,a=(r[0]-i[0])/o,l=(r[1]-i[1])/o,c=[];for(let h=-3;h<=13;h+=2)for(let u of[-4,-2,0,2,4])c.push([i[0]+a*h-l*u,i[1]+l*h+a*u]);return c}));return s.buildings=s.buildings.filter(n=>{if(xn.lodges[n.name])return!0;let i=n.p,r=0;i.forEach((h,u)=>{let p=i[(u+1)%i.length];r+=h[0]*p[1]-p[0]*h[1]});let o=i.map(h=>h[0]),a=i.map(h=>h[1]),l=[Math.min(...o),Math.max(...o),Math.min(...a),Math.max(...a)],c=e.some(([h,u])=>{if(h<l[0]||h>l[1]||u<l[2]||u>l[3])return!1;let p=!1;for(let f=0,d=i.length-1;f<i.length;d=f++)i[f][1]>u!=i[d][1]>u&&h<(i[d][0]-i[f][0])*(u-i[f][1])/(i[d][1]-i[f][1])+i[f][0]&&(p=!p);return p});return c&&t.push([n.name,Math.round(Math.abs(r)/2)]),!c}),t}var Mu=class{constructor(t,e,n){this.info=t,$v(t),this.height=e,this.mask=n,this.jumps=[],this.parks=[],this.near=new Map,this.rand=new Uint8Array(256*256*4);let i=12345;for(let r=0;r<this.rand.length;r++)i=Math.imul(i,1103515245)+12345&2147483647,this.rand[r]=i>>>16}readTrees(t){let e=this.info.trees,n=256,i=He/n,r=this.info.treeq||16,o=this.tx=new Float32Array(e),a=this.tz=new Float32Array(e),l=this.th=new Float32Array(e),c=this.tdead=new Uint8Array(e),h=this.tstart=new Uint32Array(n*n+1),u=new Uint32Array(e);for(let d=0;d<e;d++)o[d]=(t[d]|t[d+e]<<8)/r,a[d]=(t[d+2*e]|t[d+3*e]<<8)/r,l[d]=(t[d+4*e]&127)/4,c[d]=t[d+4*e]>>7,u[d]=Math.min(n-1,a[d]/i|0)*n+Math.min(n-1,o[d]/i|0),h[u[d]+1]++;for(let d=0;d<n*n;d++)h[d+1]+=h[d];let p=h.slice(),f=this.tlist=new Uint32Array(e);for(let d=0;d<e;d++)f[p[u[d]]++]=d}eachTree(t,e,n,i){let r=He/256,o=Math.max(0,(t-n)/r|0),a=Math.min(255,(t+n)/r|0),l=Math.max(0,(e-n)/r|0),c=Math.min(255,(e+n)/r|0);for(let h=l;h<=c;h++)for(let u=o;u<=a;u++){let p=h*256+u;for(let f=this.tstart[p];f<this.tstart[p+1];f++)i(this.tlist[f])}}base(t,e){let n=t/2-.5,i=e/2-.5,r=Math.floor(n),o=Math.floor(i),a=n-r,l=i-o,c=this.height,h=(1-a)**3/6,u=(3*a*a*a-6*a*a+4)/6,p=a*a*a/6,f=1-h-u-p,d=(1-l)**3/6,v=(3*l*l*l-6*l*l+4)/6,m=l*l*l/6,g=1-d-v-m,x=w=>w<0?0:w>ke-1?ke-1:w,_=x(r-1),M=x(r),b=x(r+1),S=x(r+2),y=w=>(w=x(w)*ke,c[w+_]*h+c[w+M]*u+c[w+b]*f+c[w+S]*p);return y(o-1)*d+y(o)*v+y(o+1)*g+y(o+2)*m}surface(t,e,n){let i=Math.min(ke-2,Math.max(0,t/2-.5)),r=Math.min(ke-2,Math.max(0,e/2-.5)),o=i|0,a=r|0,l=i-o,c=r-a,h=this.mask,u=(a*ke+o)*4+n;return((h[u]*(1-l)+h[u+4]*l)*(1-c)+(h[u+ke*4]*(1-l)+h[u+ke*4+4]*l)*c)/255}rnd(t,e,n){return this.rand[(((e&255)<<8)+(t&255))*4+n]/255}detail(t,e){let n=0,i=this.surface(t,e,1);i>.01&&(n+=i*this.mogul(t,e));let r=(1-this.surface(t,e,2))*(1-i);n+=r*(.1*this.noise(t*.23,e*.23)+.035*this.noise(t*.9,e*.9));let o=this.near.get((t>>5)*1024+(e>>5));if(o)for(let a of o)n+=Kv(a,t,e);return n}noise(t,e){let n=Math.floor(t),i=Math.floor(e),r=t-n,o=e-i;r=r*r*(3-2*r),o=o*o*(3-2*o);let a=this.rnd(n,i,2),l=this.rnd(n+1,i,2),c=this.rnd(n,i+1,2),h=this.rnd(n+1,i+1,2);return(a+(l-a)*r+(c-a)*o+(a-l-c+h)*r*o)*2-1}mogul(t,e){let i=t/4.1,r=e/4.1*1.1547,o=Math.floor(r+.5),a=9,l=9;for(let u=o-1;u<=o+1;u++){let p=(u&1)*.5,f=Math.floor(i-p+.5);for(let d=f-1;d<=f+1;d++){let v=d+p+(this.rnd(d,u,0)-.5)*.42,m=u+(this.rnd(d,u,1)-.5)*.42,g=i-v,x=(r-m)*.866,_=Math.sqrt(g*g+x*x);_<a?(l=a,a=_):_<l&&(l=_)}}let c=Math.min(1,(l-a)*1.25);return .78*(c*c*(3-2*c)-.5)+.12*(1-Math.min(1,a*1.8))}y(t,e){return this.base(t,e)+this.detail(t,e)}normal(t,e,n=.5,i=[0,1,0]){let r=(this.y(t-n,e)-this.y(t+n,e))/(2*n),o=(this.y(t,e-n)-this.y(t,e+n))/(2*n),a=1/Math.sqrt(r*r+o*o+1);return i[0]=r*a,i[1]=a,i[2]=o*a,i}slope(t,e,n=6){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}run(t){return this.info.runs.find(e=>e.name===t)}nearestRun(t,e,n=32){let i=null,r=n*n;for(let o of this.info.runs){let a=o.box||(o.box=o.line.reduce((l,c)=>[Math.min(l[0],c[0]),Math.min(l[1],c[1]),Math.max(l[2],c[0]),Math.max(l[3],c[1])],[1e9,1e9,-1e9,-1e9]));if(!(t<a[0]-n||t>a[2]+n||e<a[1]-n||e>a[3]+n))for(let l=1;l<o.line.length;l++){let c=jv(t,e,o.line[l-1],o.line[l]);c<r&&(r=c,i=o)}}return i}addJump(t,e){Object.assign(t,{h:e,up:e*3.1,flat:e*2.2,down:e*5,w:4.5+e*.6}),this.jumps.push(t);let n=Math.hypot(t.flat+t.down,t.w+2);for(let i=t.x-n>>5;i<=t.x+n>>5;i++)for(let r=t.z-n>>5;r<=t.z+n>>5;r++){let o=i*1024+r;this.near.has(o)||this.near.set(o,[]),this.near.get(o).push(t)}}placePark(t){t.line&&!this.run(t.run)&&this.info.runs.push({name:t.run,d:t.d,m:0,line:t.line});let e=this.run(t.run);if(!e)return;let n=e.line;this.base(...n[0])<this.base(...n.at(-1))&&(n=[...n].reverse());let i=d=>{let v=$e(n,d-8),m=$e(n,d+8),g=Math.hypot(m[0]-v[0],m[1]-v[1])||1;return[(m[0]-v[0])/g,(m[1]-v[1])/g]},r=(d,v)=>{let m=$e(n,d),g=i(d);return[m[0]-g[1]*v,m[1]+g[0]*v]},o=this.mask,a=t.wide||26;for(let d=Math.max(9,t.from-40);d<t.to+40;d+=1.5)for(let v=-a-4;v<=a+4;v+=1.5){let[m,g]=r(d,v),x=((g>>1)*ke+(m>>1))*4,_=1-ep(a-2,a+4,Math.abs(v));o[x+2]=Math.max(o[x+2],255*_*(1-o[x]/255)),o[x+1]*=1-_}let l=t.lines.map(([d,v])=>{let{h:m,gap:g}=Su[d],x=[];for(let _=t.from;_<t.to;){let M=m[0]+(m[1]-m[0])*(_-t.from)/(t.to-t.from),[b,S]=r(_,v),y=r(_-M*3.1,v),w=r(_+M*7.2,v),E=Math.hypot(w[0]-y[0],w[1]-y[1]),A=(w[0]-y[0])/E,P=(w[1]-y[1])/E,L=B=>{let k=this.slope(B[0],B[1],6);return-(k[0]*A+k[1]*P)},I=B=>{let k=this.slope(B[0],B[1],6);return Math.abs(k[0]*P-k[1]*A)},O=[b+A*M*5,S+P*M*5],z=L(y)>.08&&L([b,S])>.1&&L([b,S])<.4&&L(O)>.13&&L(O)<.42&&I([b,S])<.16&&I(O)<.16&&this.surface(b,S,2)>.7;for(let B=-M*3.1-14;B<M*7.2+14&&z;B+=4){let k=b+A*B,T=S+P*B,F=6.5+M*.6;this.eachTree(k,T,F,N=>{Math.hypot(this.tx[N]-k,this.tz[N]-T)<F&&(z=!1)})}if(z){let B={x:b,z:S,dx:A,dz:P,run:t.run,park:t.name,size:d};this.addJump(B,M),x.push(B),_+=g}else _+=4}return{size:d,off:v,jumps:x}}).filter(d=>d.jumps.length);if(!l.length)return;let c=Math.max(4,t.from-34),h=$e(n,c),u=i(c),p=d=>[h[0]-u[1]*d,h[1]+u[0]*d],f=[h];for(let d=c+15;d<t.to+30;d+=15)f.push($e(n,d));this.parks.push({...t,lines:l,line:f,at:c,dir:u,posts:[p(-7),p(7)],start:$e(n,Math.max(1,c-14))})}housesNear(t,e){if(!this.houses){this.houses=new Map;for(let n of this.info.buildings){let i=[n.p.reduce((r,o)=>r+o[0],0)/n.p.length,n.p.reduce((r,o)=>r+o[1],0)/n.p.length];for(let r=i[0]-60>>7;r<=i[0]+60>>7;r++)for(let o=i[1]-60>>7;o<=i[1]+60>>7;o++){let a=r*1024+o;this.houses.has(a)||this.houses.set(a,[]),this.houses.get(a).push(n)}}}return this.houses.get((t>>7)*1024+(e>>7))||[]}postHit(t,e,n=0){for(let i of this.parks)for(let r of i.posts){let o=Math.hypot(t-r[0],e-r[1]);if(o<.4+n)return[r[0],r[1],.4+n,o]}return null}placeJumps(){for(let e of xn.parks)this.placePark(e);let t=xn.jumps;for(let[e,n]of t){let i=this.run(e);if(!i)continue;let r=bi(i.line);n.forEach((o,a)=>{let l=null;for(let c=-40;c<=40;c+=4){let h=$e(i.line,o*r+c),[u,p]=this.slope(h[0],h[1],8),f=Math.hypot(u,p);if(f<.14||f>.5)continue;let d=-u/f,v=-p/f,m=h[0]+v*7,g=h[1]-d*7,x=!0;for(let M=-20;M<45&&x;M+=6)this.eachTree(m+d*M,g+v*M,5,b=>{Math.hypot(this.tx[b]-m-d*M,this.tz[b]-g-v*M)<5&&(x=!1)});this.jumps.some(M=>Math.hypot(M.x-m,M.z-g)<60)&&(x=!1);let _=this.surface(m,g,2)-Math.abs(f-.3)*2;x&&(!l||_>l.score)&&(l={x:m,z:g,dx:d,dz:v,score:_,run:e})}l&&this.addJump(l,[1.7,2.6,3.4,2.2,4][a%5])})}}};function Kv(s,t,e){let n=t-s.x,i=e-s.z,r=n*s.dx+i*s.dz,o=Math.abs(n*-s.dz+i*s.dx);if(r<-s.up||r>s.flat+s.down||o>s.w+1.6)return 0;let a;if(r<=0){let l=1+r/s.up;a=s.h*l*l}else if(r<.5)a=s.h*(1-r*.5);else if(r<s.flat)a=s.h*.75;else{let l=(r-s.flat)/s.down;a=s.h*.75*(1-l*l*(3-2*l))}return a*(1-ep(s.w,s.w+1.6,o))}function jv(s,t,e,n){let i=n[0]-e[0],r=n[1]-e[1],o=i*i+r*r,a=o?((s-e[0])*i+(t-e[1])*r)/o:0;return a=Math.min(1,Math.max(0,a)),(s-e[0]-i*a)**2+(t-e[1]-r*a)**2}var bi=s=>{let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t};function $e(s,t){for(let e=1;e<s.length;e++){let n=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);if(t<=n||e===s.length-1){let i=n?Math.min(1,Math.max(0,t/n)):0;return[s[e-1][0]+(s[e][0]-s[e-1][0])*i,s[e-1][1]+(s[e][1]-s[e-1][1])*i]}t-=n}return s[0]}var qe=`
precision highp float; precision highp int; precision highp sampler2D;
uniform vec3 uSun, uEye; uniform float uTime; uniform vec4 uWx; // weather: cloud, thickness of the air, blowing snow, fresh snow
#define SUNC (mix(vec3(1.0, .92, .79) * 3.9, vec3(.16, .17, .18), uWx.x))
#define SKYC (mix(vec3(.264, .424, .76), vec3(1.02, 1.10, 1.21), uWx.x))
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h12(i), h12(i+vec2(1,0)), f.x), mix(h12(i+vec2(0,1)), h12(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0., s = .5; for(int i=0;i<5;i++){ a += s*vn(p); p = mat2(1.6,1.2,-1.2,1.6)*p; s *= .5; } return a; }
vec3 skyBase(vec3 d){
  float up = max(d.y, 0.), s = max(dot(d, uSun), 0.);
  vec3 c = mix(vec3(.62,.76,.95), vec3(.085,.22,.62), pow(up, .48));
  c = c * 1.25 + vec3(1.,.82,.55) * (.32*pow(s, 8.) + .5*pow(s, 90.)); float storm = smoothstep(.002, .015, uWx.y);
  return mix(c, mix(vec3(.80,.86,.94) - .16*up, vec3(.90,.94,.99), storm) + .10*pow(s, 4.), uWx.x);
}
vec3 haze(vec3 c, vec3 p){
  vec3 v = p - uEye; float d = length(v); v /= max(d, 1e-3);
  float f = 1. - exp(-d * 4.6e-5 - pow(d * 2.4e-5, 2.) - max(d - 6., 0.) * uWx.y);
  return mix(c, skyBase(vec3(v.x, max(v.y, .03), v.z)) * mix(vec3(.80,.90,1.), vec3(1.), uWx.x), f);
}
vec3 film(vec3 x){ x *= .55; x = (x*(2.51*x+.03))/(x*(2.43*x+.59)+.14); return pow(clamp(x,0.,1.), vec3(1./2.2)); }
`,Bi=`
uniform sampler2D tShadow; uniform mat4 uShadowM; uniform float uShadowOn;
float dynShadow(vec3 p, float bias){
  vec4 q = uShadowM * vec4(p, 1.); vec3 s = q.xyz * .5 + .5; vec2 e = abs(q.xy); if (max(e.x, e.y) > .985 || uShadowOn < .5) return 1.;
  vec2 px = 1. / vec2(textureSize(tShadow, 0)); float a = 0., r = h12(gl_FragCoord.xy) * 6.283; mat2 m = mat2(cos(r), sin(r), -sin(r), cos(r));
  for (int i = 0; i < 6; i++) { float k = (float(i) + .5) / 6., t = float(i) * 2.4; a += step(s.z - bias, texture(tShadow, s.xy + m * vec2(cos(t), sin(t)) * sqrt(k) * px * 2.2).r); }
  return a / 6.;
}
float shadowEdge(vec3 p){ vec4 q = uShadowM * vec4(p, 1.); vec2 e = abs(q.xy); return uShadowOn < .5 ? 1. : smoothstep(.78, .97, max(e.x, e.y)); }
`,np=`
uniform sampler2D tMask, tRand;
float rnd(ivec2 p, int c){ return texelFetch(tRand, p & 255, 0)[c]; }
float rn(vec2 p){ ivec2 i = ivec2(floor(p)); vec2 f = fract(p); f = f*f*(3.-2.*f);
  float a = rnd(i,2), b = rnd(i+ivec2(1,0),2), c = rnd(i+ivec2(0,1),2), d = rnd(i+ivec2(1,1),2);
  return (a+(b-a)*f.x+(c-a)*f.y+(a-b-c+d)*f.x*f.y)*2.-1.; }
float mogul(vec2 p){
  float u = p.x/4.1, v = p.y/4.1*1.1547; int j0 = int(floor(v+.5)); float n1 = 9., n2 = 9.;
  for (int j = j0-1; j <= j0+1; j++) { float off = float(j & 1)*.5; int i0 = int(floor(u-off+.5));
    for (int i = i0-1; i <= i0+1; i++) { vec2 q = vec2(float(i)+off+(rnd(ivec2(i,j),0)-.5)*.42, float(j)+(rnd(ivec2(i,j),1)-.5)*.42);
      float d = length(vec2(u-q.x, (v-q.y)*.866)); if (d < n1) { n2 = n1; n1 = d; } else if (d < n2) n2 = d; } }
  float e = min(1.,(n2-n1)*1.25), t = e*e*(3.-2.*e); return .78*(t-.5)+.12*(1.-min(1.,n1*1.8)); }
float jump(vec2 p, vec4 A, vec4 B){ vec2 a = p-A.xy, d = A.zw; float h = B.x, up = B.y, fl = B.z, w = B.w, dn = h*5., s = dot(a,d), t = abs(dot(a,vec2(-d.y,d.x)));
    if (h == 0. || s < -up || s > fl+dn || t > w+1.6) return 0.; float q, f;
    if (s <= 0.) { f = 1.+s/up; q = h*f*f; } else if (s < .5) q = h*(1.-s*.5); else if (s < fl) q = h*.75; else { f = (s-fl)/dn; q = h*.75*(1.-f*f*(3.-2.*f)); }
    return q*(1.-smoothstep(w,w+1.6,t)); }
float detail(vec2 p){ vec3 m = textureLod(tMask, p/${He}., 0.).rgb; float y = 0.; if (m.g > .01) y += m.g*mogul(p);
  y += (1.-m.b)*(1.-m.g)*(.10*rn(p*.23)+.035*rn(p*.9)); return y; }
`;var Sr="#f3f6fb",mc="#22384a",vs={"Arapahoe Basin Base Lodge":{wall:"#e6e3dc",trim:"#1f5a48",deck:"#26695a",roof:"#7d858b",aframe:{from:[2292.4,253.7],to:[2297.6,282.4],wide:18.4,back:9,rise:13.5},doors:"#1f5a48"},"Black Mountain Lodge":{wall:"#4b382a",trim:"#2c2119",roof:"#6a4a36",pitch:.4,bare:.5,front:"Black Mountain Lodge",stone:1,doors:"#6d2f1c"},"il Rifugio":{wall:"#33503c",trim:"#592b2b",roof:"#5b4034",pitch:.62,skirt:"#a3a5a2",gableGlass:1,bare:.35,doors:"#592b2b",deck:"#3d6148"},"Steilhang Hut":{wall:"#343c35",trim:"#2a2320",roof:"#4a3d35",pitch:.42,skirt:"#a7a49b",stone:1,bare:.3,doors:"#18a0cc"},"Guest Services":{wall:"#e8e5de",trim:"#6b2a1c",roof:"#5d6266",pitch:.5,porch:"#7a2f1f",board:"TICKETS"},"Kids Center":{wall:"#e9e6df",trim:"#a4572a",roof:"#5d6266",pitch:.55,middle:"#b0602f"},"Vista House":{wall:"#5f574a",trim:"#3d5f80",roof:"#2b5a88",seam:"#234c75",doors:"#5a4a3c",gableGlass:1,lower:1,parts:[{at:[3,12,-16.8,-2],along:"v",rise:4.1},{at:[6,17.1,-11,-2],along:"u",rise:3.9},{at:[-14.9,-6,-16.8,-3],along:"v",rise:4.1},{at:[-5.5,5.5,5,16.8],along:"v",rise:4.3}]},"Pioneer Crossing":{wall:"#8a4a2c",trim:"#4c2a20",roof:"#54524f",doors:"#7c2f22",stone:1,tight:1,tall:1,parts:[{at:[-23,22.7,-18.8,18.8],hi:"+v",rise:5.2,struts:1},{at:[-28.5,-23,-18.8,5.6],hi:"+u",rise:1.3},{at:[22.7,28.5,-18.8,5.2],hi:"-u",rise:1.3}]},Aerie:{wall:"#c5852f",trim:"#2d2e31",roof:"#3a3b3e",rafter:"#d79a3e",doors:"#a93a24",tight:1,tall:1,lower:1,parts:[{at:[-24,19.6,-17.7,0],hi:"-v",rise:3.2},{at:[-23.2,-6,.2,16.4],hi:"+v",rise:3}]},"The Overlook":{wall:"#6a4c33",trim:"#33402f",roof:"#4d5a50",doors:"#6d2f1c",stone:1,bare:.25,lower:1,parts:[{at:[-16.3,16.3,-14.1,1.7],along:"u",rise:3.7},{at:[-11.3,-4.8,-6,9.6],along:"v",rise:2.4},{at:[-4.8,2.7,-6,14.1],along:"v",rise:3,glass:1},{at:[5,15,-6,8.9],along:"v",rise:3.2}]},"TenMile Station":{wall:"#59402b",trim:"#2a1d14",roof:"#6b4433",doors:"#6d2f1c",stone:1,bare:.3,lower:1,parts:[{at:[-16,16,-14.7,14.7],along:"u",rise:5.4},{at:[1,12,-14.9,14.9],along:"v",rise:4.3,glass:1}]},"Flyer's":{wall:"#6e4d31",trim:"#2f3b30",roof:"#4b5148",pitch:.62,stone:1,bare:.2,doors:"#7a2f1f"},"Koko's Hut":{wall:"#5c4630",trim:"#2b2119",roof:"#5a4a3e",pitch:.46,stone:1,bare:.3,front:1,doors:"#6d2f1c",lower:1},"T-Rex Grill":{wall:"#4f5a43",trim:"#33271d",roof:"#5a4638",pitch:.7,bare:.3,doors:"#b5622a"},"Summit House":{wall:"#6b4b32",trim:"#2c2a22",roof:"#4a5550",doors:"#7a2f1f",stone:1,bare:.2,lower:1,parts:[{at:[-15.8,25.5,3,21.2],along:"u",rise:4.8},{at:[-15.9,-5.4,-12,12],along:"v",rise:3.3},{at:[-25.5,-2.6,-21,-12],along:"u",rise:2.8},{at:[5.8,14.9,-7.1,9],along:"v",rise:3.2,glass:1}]},"Timber Ridge Lodge":{wall:"#7d5230",trim:"#3a2616",roof:"#5b4034",doors:"#274a35",stone:1,bare:.25,lower:1,parts:[{at:[-2.7,33.5,14.2,33.4],along:"u",rise:5.2},{at:[-.7,15.8,-5,17],along:"v",rise:4.2},{at:[-12,11,-20,-5],along:"u",rise:4,glass:1},{at:[-30,-10,-31,-18],along:"u",rise:3.4,glass:1}]},"Labonte's Smokehouse BBQ":{wall:"#7b3324",trim:"#2b211b",roof:"#4c4a48",pitch:.6,stone:1,bare:.25,front:1,doors:"#d9a441"},"Mountain House Lodge":{wall:"#80694c",trim:"#33291f",roof:"#48584f",doors:"#6d2f1c",stone:1,bare:.2,parts:[{at:[-33.9,33.9,-18.5,0],along:"u",rise:5},{at:[-6.3,6.3,-31.4,-5],along:"v",rise:3.8,glass:1},{at:[-17.5,-9.2,7,31.4],along:"v",rise:2.6}]},"Union Creek":{wall:"#8b7455",trim:"#3d3024",roof:"#56604f",pitch:.4,stone:1,cross:1,bare:.2,doors:"#6d2f1c",lower:1},"Lessons & Rental Shop":{wall:"#e8e6e0",trim:"#54493f",roof:"#5d6266",pitch:.55,cross:1}},wr={wall:"#5d4a3a",trim:"#33281f",roof:"#4b4a49",pitch:.45},ip=[["#6b4a30","#33261b","#4e5a50"],["#8a6b48","#3b2c20","#5b5753"],["#59493a","#2c2520","#6a4433"],["#7d3f2b","#33241c","#4f4d4b"],["#6f7466","#38352c","#4d5358"],["#a08a68","#4a3827","#5b5f58"]].map(([s,t,e])=>({...wr,wall:s,trim:t,roof:e,town:1,pitch:.7})),Qv=(s,t,e)=>{let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++)s[i][1]>e!=s[r][1]>e&&t<(s[r][0]-s[i][0])*(e-s[i][1])/(s[r][1]-s[i][1])+s[i][0]&&(n=!n);return n};function ty(s){let t=0,e=1,n=0;s.forEach((f,d)=>{let v=s[(d+1)%s.length],m=Math.hypot(v[0]-f[0],v[1]-f[1]);m>t&&(t=m,e=(v[0]-f[0])/m,n=(v[1]-f[1])/m)});let i=s.map(f=>f[0]*e+f[1]*n),r=s.map(f=>-f[0]*n+f[1]*e),o=[Math.min(...i),Math.max(...i)],a=[Math.min(...r),Math.max(...r)],l=o[1]-o[0],c=a[1]-a[0],h=(o[0]+o[1])/2,u=(a[0]+a[1])/2,p=[h*e-u*n,h*n+u*e];return c>l&&([l,c]=[c,l],[e,n]=[-n,e]),{c:p,dx:e,dz:n,l,w:c}}var sp=(s,t)=>{let e=new vi;return e.moveTo(-s/2,0),e.lineTo(s/2,0),e.lineTo(0,t),e.closePath(),new fr(e)};function Ho(s,t,e,n,i={}){let r=[],o=gt(s.c[0],t,s.c[1],0,Math.atan2(-s.dz,s.dx)),a=(v,m,...g)=>r.push([v,m,o.clone().multiply(gt(...g))]),l=i.over??.9,c=s.w/2,h=Math.atan2(e,c),u=Math.hypot(c,e)+l,p=s.l+(i.end??1)*2,f=u/2,d=n.bare??.12;for(let v of[-1,1]){let m=(g,x,_,M,b=0)=>a(g,x,b,e-Math.sin(h)*_+Math.cos(h)*M,v*(Math.cos(h)*_+Math.sin(h)*M),v*h,0,0);m(tt(p,.16,u),n.roof,f,.08),m(tt(p+.1,.26,.14),n.trim,u,.02);for(let g of[-1,1])m(tt(.12,.34,u),n.trim,f,.02,g*p/2);if(n.seam){for(let g=-p/2+.3;g<p/2;g+=.55)m(tt(.05,.08,u),n.seam,f,.18,g);m(tt(p*.5,.12,u*.2),Sr,u*.88,.2,v*p*.16)}else if(i.metal){for(let g=-p/2+.5;g<p/2;g+=.62)m(tt(.05,.07,u),"#8f979d",f,.18,g);m(tt(p*.96,.16,u*.16),Sr,u*.09,.22),m(tt(p*.5,.13,u*.3),Sr,u*.82,.2,v*p*.18);for(let g=-p/2+4;g<p/2-3;g+=4.4)m(tt(1.5,.9,1.5),"#6f777d",u*.62,.35,g),m(tt(1.15,.1,1),mc,u*.62,.83,g)}else if(m(tt(p*.98,.26,u*(1-d)),Sr,u*(1-d)/2,.26),d>.2)for(let g=0;g<3;g++)m(tt(p*.16,.2,u*d*.8),Sr,u*(1-d*.55),.24,(g-1+(v>0?.25:-.2))*p*.3)}for(let v of[-1,1]){let m=v*(s.l/2+.02),g=sp(s.w,e);a(g,n.wall,m,0,0,0,Math.PI/2,0);let x=Math.max(2,Math.floor(e/.42));for(let _=1;_<x;_++){let M=s.w*(1-_/x);a(tt(.05,.035,M),n.trim,m+v*.02,e*_/x,0)}if(i.glass||n.gableGlass){let _=s.w*.62,M=e*.72;a(sp(_,M),mc,m+v*.07,e*.08,0,0,Math.PI/2,0);for(let b=-2;b<=2;b++){let S=b*_/5,y=M*(1-Math.abs(S)/(_/2));y>.2&&a(tt(.1,y,.1),n.trim,m+v*.1,e*.08+y/2,S)}a(tt(.1,.12,_),n.trim,m+v*.1,e*.08,0),a(tt(.1,.1,_*.55),n.trim,m+v*.1,e*.08+M*.45,0)}else e>1.7&&(a(tt(.08,.8,1.1),mc,m+v*.05,e*.34,0),a(tt(.06,1,1.3),n.trim,m+v*.02,e*.34,0))}return r}function ey(s,t,{at:[e,n,i,r],hi:o,rise:a,struts:l},c){let h=[],u={"+v":[s.dx,s.dz],"-v":[-s.dx,-s.dz],"+u":[s.dz,-s.dx],"-u":[-s.dz,s.dx]}[o],p=(e+n)/2,f=(i+r)/2,d=o[1]==="v",v=d?n-e:r-i,m=d?r-i:n-e,g=gt(s.c[0]+p*s.dx-f*s.dz,t,s.c[1]+p*s.dz+f*s.dx,0,Math.atan2(-u[1],u[0])),x=(E,A,...P)=>h.push([E,A,g.clone().multiply(gt(...P))]),_=Math.atan2(a,m),M=l?3:a>2?1.6:.5,b=.8,S=Math.hypot(m,a)+M+b,y=(E,A,P,L=0,I=0)=>{let O=(M-b)/2+L;x(E,A,I,a/2+Math.sin(_)*O+Math.cos(_)*P,Math.cos(_)*O-Math.sin(_)*P,-_)},w=c.rafter||c.trim;y(tt(v+1.6,.2,S),c.roof,.3),y(tt(v+1.4,.26,S-.5),Sr,.5,-.2),y(tt(v+1.7,.5,.16),c.trim,.22,S/2);for(let E of[-1,1])y(tt(.16,.5,S),c.trim,.22,0,E*(v/2+.8));if(x(tt(v,a,.16),c.wall,0,a/2,m/2),a>2){let E=Math.max(2,Math.round(v/3.2)),A=v/E;for(let P=0;P<E;P++){let L=-v/2+(P+.5)*A;x(tt(A-.7,a-.75,.1),mc,L,a/2-.05,m/2+.1);for(let I of[-.5,0,.5])x(tt(.1,a-.75,.14),c.trim,L+I*(A-.7),a/2-.05,m/2+.14);for(let I of[.33,a/2,a-.43])x(tt(A-.6,.1,.14),c.trim,L,I,m/2+.14)}for(let P=0;P<=E;P++){let L=-v/2+P*A;if(y(tt(.2,.3,M+1.2),w,.02,S/2-(M+1.2)/2,L),l){let I=M-.7,O=a+I*Math.tan(_)-.1,z=O+2.4;x(tt(.26,Math.hypot(z,I),.26),c.trim,L,O-z/2,m/2+.1+I/2,Math.atan2(I,z))}}}for(let E of[-1,1]){let A=new vi;A.moveTo(-m/2,0),A.lineTo(m/2,0),A.lineTo(m/2,a),A.closePath(),x(new fr(A),c.wall,E*v/2,0,0,0,-Math.PI/2);for(let P=.4;P<a;P+=.42){let L=-m/2+m*P/a;x(tt(.05,.035,m/2-L),c.trim,E*(v/2+.02),P,(L+m/2)/2)}}return h}function ny(s,t,e,n,i){let r=t>0?1:-1;s.forEach((o,a)=>{let l=s[(a+1)%s.length],c=Math.hypot(l[0]-o[0],l[1]-o[1]);if(c<13)return;let h=(l[0]-o[0])/c,u=(l[1]-o[1])/c,p=u*r,f=-h*r,d=Math.max(1,Math.round(c/24)),v=Math.min(14,c/d*.62),m=8;for(let g=0;g<d;g++){let x=(g+.5)*c/d,_=o[0]+h*x,M=o[1]+u*x;Qv(s,_-p*(m+1),M-f*(m+1))&&i.push(...Ho({c:[_-p*(m/2-.3),M-f*(m/2-.3)],dx:p,dz:f,l:m,w:v},e,v/2*.95,n,{over:.6,end:.5}))}})}var iy=(s,t,e,n)=>{if(e.hi)return ey(s,t,e,n);let[i,r,o,a]=e.at,l=(i+r)/2,c=(o+a)/2,h=[s.c[0]+l*s.dx-c*s.dz,s.c[1]+l*s.dz+c*s.dx],u=e.along==="v";return Ho({c:h,dx:u?-s.dz:s.dx,dz:u?s.dx:s.dz,l:u?a-o:r-i,w:u?r-i:a-o},t,e.rise,n,{glass:e.glass,over:.8,end:.9})};function gc(s,t,e){let n=!vs[s]&&xn.village,i=vs[s]||(n?ip[Math.abs(Math.round(t[0][0]*7+t[0][1]*13))%ip.length]:wr),r=ty(t),o=[];if(i.parts){for(let c of i.parts)o.push(...iy(r,e,c,i));return{k:i,f:r,out:o,flat:!0}}if(i.aframe){let c=i.aframe,h=c.to[0]-c.from[0],u=c.to[1]-c.from[1],p=Math.hypot(h,u),f=h/p,d=u/p,v=p+c.back,m=(p-c.back)/2,g=[c.from[0]+f*m-d*-c.wide/2*1,c.from[1]+d*m+f*-c.wide/2*1];return o.push(...Ho({c:g,dx:f,dz:d,l:v,w:c.wide},e-.1,c.rise,i,{metal:1,glass:1,over:.5,end:.7})),{k:i,f:r,out:o,flat:!0}}if(!vs[s]){let c=0;if(t.forEach((h,u)=>{let p=t[(u+1)%t.length];c+=h[0]*p[1]-p[0]*h[1]}),Math.abs(c)/2<r.l*r.w*.8||r.w>22)return n&&ny(t,c,e,i,o),{k:i,f:r,out:o,flat:!0,plain:!0}}let a=r.w/2*i.pitch;o.push(...Ho(r,e,a,i));let l=gt(r.c[0],e,r.c[1],0,Math.atan2(-r.dz,r.dx));if(i.cross||i.middle||i.front){let c=i.front?r.l*.34:i.cross?r.l*.42:6.4,h=Math.min(a*.95,c/2*(i.front?.42:.8)),u={c:r.c,dx:-r.dz,dz:r.dx,l:r.w+1.6,w:c};o.push(...Ho(u,e,h,{...i,wall:i.middle||i.wall,bare:.1},{over:.6,end:.9}))}return{k:i,f:r,out:o,flat:!1,rise:a,R:l}}function In(s,t,e={}){return new ye({glslVersion:Ee,side:e.side??Di,uniforms:{...s,tLight:t,uGloss:{value:e.gloss??.15}},vertexColors:!0,vertexShader:`precision highp sampler2D; out vec3 vP, vN, vC; out float vV; uniform sampler2D tLight;
    void main(){ mat4 m = modelMatrix; 
    #ifdef USE_INSTANCING
      m = m*instanceMatrix;
    #endif
      vec4 p = m*vec4(position,1.); vP = p.xyz; vN = mat3(m)*normal; vC = pow(color,vec3(2.2)); vec3 l = textureLod(tLight,p.xz/${He}.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = projectionMatrix*viewMatrix*p; }`,fragmentShader:`${qe}${Bi} in vec3 vP, vN, vC; in float vV; out vec4 o; uniform float uGloss; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N;
    float vis = vV*mix(dynShadow(vP+N*.02,.0012),1.,shadowEdge(vP));
    vec3 c = vC*(SUNC*vis*max(dot(N,uSun),0.)*.8 + SKYC*(.55+.35*N.y) + vec3(.55,.62,.72)*max(0.,.55-.45*N.y)*.6); vec3 R = reflect(-V,N); float fr = .04+.96*pow(1.-max(dot(N,V),0.),5.);
    c += uGloss*(skyBase(R)*fr*1.6+SUNC*vis*pow(max(dot(R,uSun),0.),60.)*2.2); o = vec4(film(haze(c,vP)),1.); }`})}var sy=(s,t)=>{let e=new Me(t).getRGB({},Cn),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i.set([e.r,e.g,e.b],r*3);return s.setAttribute("color",new je(i,3)),s};function Be(s){let t=[],e=[],n=[],i=[];for(let[o,a,l]of s){o=o.clone(),l&&o.applyMatrix4(l),sy(o,a);let c=t.length/3;t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array),n.push(...o.attributes.color.array);let h=o.attributes.position.count;if(o.index)for(let u of o.index.array)i.push(u+c);else for(let u=0;u<h;u++)i.push(u+c)}let r=new Ae;return r.setAttribute("position",new Qt(t,3)),r.setAttribute("normal",new Qt(e,3)),r.setAttribute("color",new Qt(n,3)),r.setIndex(i),r}var gt=(s,t,e,n=0,i=0,r=0)=>new re().compose(new G(s,t,e),new De().setFromEuler(new an(n,i,r)),new G(1,1,1)),tt=(s,t,e)=>new ds(s,t,e),Ce=(s,t,e,n=10)=>new Is(s,t,e,n);function rp(s,t,e,n={}){let r=new Set;for(let x of[...s.info.runs,...s.info.lifts])for(let _=1;_<x.line.length;_++){let M=x.line[_-1],b=x.line[_],S=Math.ceil(Math.hypot(b[0]-M[0],b[1]-M[1])/60)||1;for(let y=0;y<=S;y++){let w=(M[0]+(b[0]-M[0])*y/S)/60|0,E=(M[1]+(b[1]-M[1])*y/S)/60|0;for(let A=-1;A<=1;A++)for(let P=-1;P<=1;P++)r.add((w+A)*1e3+E+P)}}let o=[],a=[],l=(x,_,M,b)=>{o.push(...x,..._,...M);for(let S=0;S<3;S++)a.push(...b)},c=(x,_,M,b,S)=>{l(x,_,M,S),l(x,M,b,S)},h=[.45,.43,.41],u=[.16,.22,.28],p=x=>new Me(x).getRGB({},Cn),f=x=>{let _=p(x);return[_.r,_.g,_.b]},d=[];for(let x of s.info.buildings){if(n[x.name])continue;let _=x.p,M=_.length,b=x.y-3,S=x.y+x.h,y=0;for(let L=0;L<M;L++)y+=_[L][0]*_[(L+1)%M][1]-_[(L+1)%M][0]*_[L][1];let w=y<0?_:[..._].reverse(),E=vs[x.name]||_.some(L=>r.has((L[0]/60|0)*1e3+(L[1]/60|0))),A=E?gc(x.name,_,S):{k:wr,out:[],plain:!0},P=f(A.k.wall);if(d.push(...A.out),A.plain){let L=w.reduce((k,T)=>k+T[0],0)/M,I=w.reduce((k,T)=>k+T[1],0)/M,O=w.map(k=>{let T=Math.hypot(k[0]-L,k[1]-I);return[k[0]+(k[0]-L)/T*.9,k[1]+(k[1]-I)/T*.9]}),z=[.95,.96,.98],B=Bn.triangulateShape(O.map(k=>new Rt(k[0],k[1])),[]);for(let k of B)l(...k.map(T=>[O[T][0],S+.5,O[T][1]]),z);O.forEach((k,T)=>{let F=O[(T+1)%M];c([k[0],S-.15,k[1]],[k[0],S+.5,k[1]],[F[0],S+.5,F[1]],[F[0],S-.15,F[1]],z)})}w.forEach((L,I)=>{let O=w[(I+1)%M],z=Math.hypot(O[0]-L[0],O[1]-L[1]),B=(O[0]-L[0])/z,k=(O[1]-L[1])/z,T=k*.16,F=-B*.16,N=A.k.town&&x.h>9?4.2:1.1,X=($,Q,W=0)=>[L[0]+B*$+T*W,Q,L[1]+k*$+F*W];if(c(X(0,b),X(0,x.y+N),X(z,x.y+N),X(z,b),A.k.town?[.52,.46,.38]:h),c(X(0,x.y+N),X(0,S),X(z,S),X(z,x.y+N),P),A.k.town){let $=Math.atan2(-k,B);for(let Q=x.y+N;Q<S-1;Q+=3)d.push([tt(z,.24,.3),A.k.trim,gt((L[0]+O[0])/2,Q,(L[1]+O[1])/2,0,$)])}for(let $=x.y+1.5;$+1.5<S;$+=3)for(let Q=1.2;Q+1.6<z;Q+=2.8)for(let W of[-1,1]){let J=[X(Q,$,W),X(Q,$+1.4,W),X(Q+1.7,$+1.4,W),X(Q+1.7,$,W)];c(...J,u);let at=Q+.85,ut=L[0]+B*at+T*W,ct=L[1]+k*at+F*W,ft=Math.atan2(-k,B);if(W>0&&E)for(let[kt,Tt,Nt,te]of[[1.96,.13,0,0],[1.96,.13,0,1.4],[.13,1.5,-.9,.7],[.13,1.5,.9,.7],[.06,1.4,0,.7]])d.push([tt(kt,Tt,.14),A.k.trim,gt(ut+B*Nt,$+te,ct+k*Nt,0,ft)])}if(E&&d.push([tt(.22,S-x.y+.4,.22),A.k.trim,gt(L[0],(S+x.y)/2,L[1])]),A.k.middle&&z>15){let $=z/2,Q=Math.atan2(-k,B),W=(J,at)=>gt(L[0]+B*$+k*.06*J,at,L[1]+k*$-B*.06*J,0,Q);for(let J of[-1,1]){d.push([tt(6.2,S-x.y,.3),A.k.middle,W(J*3,(S+x.y)/2)],[tt(4.4,S-x.y-2.2,.36),"#22384a",W(J*3.4,(S+x.y)/2+.6)]);for(let at of[-1.5,0,1.5])d.push([tt(.16,S-x.y-2.2,.46),A.k.trim,W(J*3.4,(S+x.y)/2+.6).multiply(gt(at,0,0))])}}if(A.k.porch&&z>14){let $=z/2,Q=Math.atan2(-k,B),W=(J,at,ut)=>gt(L[0]+B*($+J)-k*-at,ut,L[1]+k*($+J)+B*-at,0,Q);for(let J of[-1,1]){for(let at of[-5,-1.7,1.7,5])d.push([tt(.34,3.1,.34),A.k.porch,W(at,J*2.2,x.y+1.55)]);d.push([tt(11,.3,2.6),A.k.porch,W(0,J*1.1,x.y+3.2)],[tt(11.4,.22,2.9),"#f3f6fb",W(0,J*1.15,x.y+3.46)],[tt(10.6,.12,.12),A.k.porch,W(0,J*2.2,x.y+1.05)])}}})}let v=new Ae;v.setAttribute("position",new Qt(o,3)),v.setAttribute("color",new Qt(a,3)),v.computeVertexNormals();let m=new Je;if(m.add(new he(v,In(t,e,{side:me}))),m.children[0].frustumCulled=!1,d.length){let x=new he(Be(d),In(t,e,{side:me}));x.frustumCulled=!1,m.add(x)}let g=[];for(let x of s.jumps)for(let _ of[-1,1])for(let[M,b]of[[0,"#e8581c"],[-x.up,"#1c62e8"]]){let S=x.x+x.dx*M-x.dz*_*(x.w+1.2),y=x.z+x.dz*M+x.dx*_*(x.w+1.2);g.push([Ce(.035,.035,2,6),b,gt(S,s.y(S,y)+.8,y)])}if(g.length){let x=new he(Be(g),In(t,e));x.frustumCulled=!1,m.add(x)}return m}var Si=.54,Tr=3.12,Rr=3.55,Qe=2.9,ni=3.72,Ar=(s,t,e)=>new G(s,t,e),Xo=(s,t,e=14,n=7)=>new Ao(new hr(s.map(i=>Ar(...i)),!1,"catmullrom",.35),e,t,n),Er=(s,t,e,n=.03)=>{let i=new vi,r=s/2-n,o=t/2-n;i.moveTo(-r,-o-n),i.lineTo(r,-o-n),i.quadraticCurveTo(r+n,-o-n,r+n,-o),i.lineTo(r+n,o),i.quadraticCurveTo(r+n,o+n,r,o+n),i.lineTo(-r,o+n),i.quadraticCurveTo(-r-n,o+n,-r-n,o),i.lineTo(-r-n,-o),i.quadraticCurveTo(-r-n,-o-n,-r,-o-n);let a=new dr(i,{depth:e-n,bevelEnabled:!0,bevelSize:n*.5,bevelThickness:n*.5,bevelSegments:1,curveSegments:3});return a.translate(0,0,-(e-n)/2),a},Xe="#a3abb0",Vi="#2a2e32",Cr="#23272c",wu="#e2b117";function ry(s,t){let e=s*Si,n=e/2+.05,i=-Tr,r=[];if(r.push([tt(.13,.15,t?.62:.34),Vi,gt(0,-.02,0)],[Ce(.05,.05,.3,8),Xe,gt(.09,-.06,0,0,0,Math.PI/2)]),t)for(let o of[-.22,.22])r.push([Ce(.07,.07,.05,10),"#111",gt(.12,.06,o,0,0,Math.PI/2)]);r.push([Xo([[.12,-.06,0],[.3,-.22,0],[.33,-.7,.02],[.24,-1.25,.1],[.05,-1.62,.2],[0,-1.8,.24]],.042,18,8),Xe]),r.push([Xo([[-n,i+.02,-.12],[-n,i+.05,.2],[-n,i+.55,.28],[-n,-2,.27],[-n+.14,-1.82,.25],[0,-1.8,.24],[n-.14,-1.82,.25],[n,-2,.27],[n,i+.55,.28],[n,i+.05,.2],[n,i+.02,-.12]],.032,60,7),Xe]),r.push([tt(e+.1,.05,.05),Xe,gt(0,i-.1,.12)],[tt(e+.1,.05,.05),Xe,gt(0,i-.1,-.22)],[tt(e+.06,.05,.04),Xe,gt(0,i+.62,.32)]);for(let o=0;o<s;o++){let a=(o-(s-1)/2)*Si;r.push([Er(Si-.05,.09,.46),Cr,gt(a,i-.045,-.1,.05)],[Er(Si-.05,.56,.08),Cr,gt(a,i+.34,.27,-.16)],[Er(Si-.16,.1,.02,.02),s===6?"#b3261e":"#3b4249",gt(a,i+.53,.245,-.16)])}return Be(r)}var oy=s=>{let t=s*Si,e=-Tr;return Be([[tt(.07,1.8,.07),Xe,gt(.12,-.9,.1)],[tt(t+.1,.05,.05),Xe,gt(0,-1.82,.25)],...[-1,1].map(n=>[tt(.05,1.35,.05),Xe,gt(n*(t/2+.05),e+.66,.25)]),[tt(t,.09,.46),Cr,gt(0,e-.04,-.1)],[tt(t,.56,.08),Cr,gt(0,e+.34,.27,-.16)]])},Au={w:4*Si+.22,z0:-1.86,z1:.52,y0:-3.66,y1:-1.46},Wo="#1f4a78";function op(s){let{w:t,z0:e,z1:n,y0:i,y1:r}=Au,o=n-e,a=(e+n)/2,l=t/2,c=i+.84,h=[[Xo([[.12,-.06,0],[.3,-.22,0],[.33,-.7,-.1],[.2,-1.1,a*.7],[0,r+.05,a]],.05,18,8),Xe],[tt(.13,.15,.62),Vi,gt(0,-.02,0)]];if(h.push([Er(t+.06,.2,o+.06,.09),"#dfe5e9",gt(0,r+.04,a)],[tt(t,.1,o),Vi,gt(0,i+.05,a)]),s)return h.push([tt(t,c-i,o),Wo,gt(0,(i+c)/2,a)],[tt(t-.05,r-c,o-.05),"#16222c",gt(0,(r+c)/2,a)]),Be(h);let u=(i+c)/2,p=c-i;for(let d of[e,n])h.push([tt(t,p,.05),Wo,gt(0,u,d)],[tt(t,.05,.07),Xe,gt(0,c,d)]);h.push([tt(.05,p,o),Wo,gt(-l,u,a)],[tt(.07,.05,o),Xe,gt(-l,c,a)]);let f=(o-Os)/2;for(let d of[-1,1]){let v=a+d*(Os+f)/2;h.push([tt(.05,p,f),Wo,gt(l,u,v)],[tt(.07,.05,f),Xe,gt(l,c,v)],[tt(.07,r-i,.07),Xe,gt(l,(i+r)/2,a+d*Os/2)]);for(let m of[-l,l])h.push([tt(.08,r-i,.08),Xe,gt(m,(i+r)/2,a+d*o/2)])}for(let[d,v]of[[-.1,1],[a*2+.1,-1]])h.push([tt(t-.12,.09,.46),Cr,gt(0,-Tr-.045,d)],[tt(t-.12,.5,.07),Cr,gt(0,-Tr+.3,d+v*.36,v*-.12)],[tt(t-.12,.4,.05),"#59636b",gt(0,-Tr-.28,d+v*.16)]);for(let d of[i+.25,c+.1])h.push([tt(.16,.05,.62),Vi,gt(-l-.1,d,a)]);for(let[d,v]of["#d9431e","#2a75c9","#f1b62c","#3aa06b"].entries())h.push([tt(.03,1.75,.09),v,gt(-l-.12,i+1.05,a-.24+d*.16)]);return Be(h)}var Os=.92,ay=()=>{let{w:s,z0:t,z1:e,y0:n,y1:i}=Au,r=(t+e)/2,o=s/2+.05;return Be([[tt(.04,.82,Os),Wo,gt(o,n+.42,r)],[tt(.05,.06,Os),Xe,gt(o,i-.05,r)],...[-1,1].map(a=>[tt(.05,i-n-.06,.06),Xe,gt(o,(n+i)/2,r+a*(Os/2-.03))])])},ly=()=>{let{w:s,z0:t,z1:e,y0:n,y1:i}=Au,r=n+.84,o=i-r,a=(r+i)/2,l=(t+e)/2;return Be([[tt(s,o,.01),"#fff",gt(0,a,t)],[tt(s,o,.01),"#fff",gt(0,a,e)],[tt(.01,o,e-t),"#fff",gt(-s/2,a,l)],[tt(.01,o,e-t),"#fff",gt(s/2,a,l)]])},ap=s=>s.kind==="gondola"?"g":[2,4,6].includes(s.seats)?s.seats:4;function cy(s){let t=s*Si,e=t/2-.02,n=[[Xo([[-e,0,0],[-e,-.12,-.3],[-e+.02,-.3,-.55],[-e+.1,-.33,-.6],[e-.1,-.33,-.6],[e-.02,-.3,-.55],[e,-.12,-.3],[e,0,0]],.02,44,6),Vi]];for(let i=0;i<s;i+=2){let r=(i-(s-1)/2)*Si+Si/2,o=s===2?0:r;n.push([Xo([[o,-.33,-.6],[o,-.7,-.62],[o,-1,-.6]],.017,8,5),Vi],[Ce(.02,.02,s===2?.8:.86,6),Vi,gt(o,-1,-.6,0,0,Math.PI/2)])}return Be(n)}function lp(s){let t=[[tt(Qe*2+.5,.34,.36),Xe,gt(0,-.86,0)]];if(s){for(let e of[-1,1])t.push([tt(.16,.5,3.2),Vi,gt(e*(Qe-.1),-.45,0)]);return Be(t)}for(let e of[-1,1]){let n=e*Qe;t.push([tt(.1,.16,3),"#7d868c",gt(n-e*.13,-.52,0)],[tt(.12,.42,.5),Xe,gt(n-e*.13,-.7,0)]);for(let i of[-1,1])t.push([tt(.08,.12,1.25),"#6b747a",gt(n-e*.11,-.36,i*.82)]);for(let i=0;i<6;i++){let r=(i-2.5)*.53;t.push([Ce(.215,.215,.07,18),"#17191b",gt(n,-.24,r,0,0,Math.PI/2)],[Ce(.15,.15,.09,12),"#9aa3a9",gt(n,-.24,r,0,0,Math.PI/2)])}t.push([tt(.42,.03,3.6),"#868f95",gt(n-e*.52,-.92,0)]);for(let i of[-.45,0])t.push([tt(.03,.03,3.6),wu,gt(n-e*.73,i,0)]);for(let i of[-1.78,0,1.78])t.push([tt(.03,.95,.03),wu,gt(n-e*.73,-.45,i)]);t.push([tt(.11,1.75,.11),Xe,gt(n-e*.95,0,0)],[tt(.12,.1,.12),wu,gt(n-e*.3,.86,0)])}return t.push([tt(Qe*2+.6,.13,.13),Xe,gt(0,.88,0)],[Ce(.05,.05,.5,8),Vi,gt(0,1.1,0)]),Be(t)}var hy=Be([[new Is(.27,.43,1,18,1,!0),Xe,gt(0,.5,0)]]),uy=(()=>{let s=[];for(let t of[-.2,.2])s.push([tt(.035,1,.035),"#79828a",gt(t,.5,.62)]);for(let t=0;t<4;t++)s.push([tt(.4,.025,.025),"#79828a",gt(0,(t+.5)/4,.62)]);return s.push([tt(.03,.03,.32),"#79828a",gt(0,.5,.46)]),Be(s)})();function dy(s,t,e,n){let i=new vi;i.moveTo(-t/2,0),i.lineTo(t/2,0),i.lineTo(t/2+.16,e*.45),i.absarc(t/2-n,e-n,n,0,Math.PI/2,!1),i.absarc(-t/2+n,e-n,n,Math.PI/2,Math.PI,!1),i.lineTo(-t/2-.16,e*.45),i.lineTo(-t/2,0);let r=new dr(i,{depth:s-1.2,bevelEnabled:!0,bevelSize:.55,bevelOffset:-.55,bevelThickness:.6,bevelSegments:5,curveSegments:9});return r.translate(0,0,-(s-1.2)/2),r}var Tu=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),xc=class{constructor(t,e,n){this.group=new Je,this.lifts=[];let i=In(e,n,{gloss:.35}),r=In(e,n,{gloss:.7,side:me}),o=In(e,n,{gloss:2.4,side:me}),a=[],l=[],c=[],h=[],u=[];this.world=t,this.booths=[],this.lines=[];for(let x of t.info.lifts){let _=x.line;!x.oneway&&t.base(..._[0])>t.base(..._.at(-1))&&(_=[..._].reverse());let M=bi(_);if(M<60)continue;let b=_[0],S=_.at(-1),y=Math.hypot(S[0]-b[0],S[1]-b[1]),w=(S[0]-b[0])/y,E=(S[1]-b[1])/y,A=Math.atan2(-w,-E),P=!!x.fast,L=P?5:2.4,I=t.info.pylons.map(F=>{let N=(F[0]-b[0])*w+(F[1]-b[1])*E;return Math.abs((F[0]-b[0])*-E+(F[1]-b[1])*w)<9&&N>12&&N<M-12?N:-1}).filter(F=>F>0).sort((F,N)=>F-N);if(I=I.filter((F,N)=>!N||F-I[N-1]>8),I.length<2){let F=Math.round(M/85);I=Array.from({length:F-1},(N,X)=>(X+1)*M/F)}let O=F=>{let N=-1e9;for(let X of[-1,1])for(let $ of[-4,0,4])N=Math.max(N,t.base(F[0]-E*X*Qe+w*$,F[1]+w*X*Qe+E*$));return N},z=[{s:0,y:O(b)+ni},...I.map(F=>{let N=$e(_,F);return{s:F,y:t.base(...N)+9.6,p:N,tower:!0}}),{s:M,y:O(S)+ni}],B={...x,line:_,len:M,dx:w,dz:E,yaw:A,pts:z,gap:Qe,v:L,fast:P,arc:Math.PI*Qe,rate:1,phase:0};B.total=2*(M+B.arc),this.lifts.push(B);for(let F=0;F<60;F++){let N=0;for(let X=5;X<M-5;X+=4)for(let $ of[-1,1]){let Q=this.at(B,X,$),W=t.y(Q[0],Q[2])+ni+Math.min(2.2,Math.min(X,M-X)*.06)-Q[1];if(W<=.01)continue;N++;let J=1;for(;J<z.length-1&&z[J].s<X;)J++;((X-z[J-1].s)/(z[J].s-z[J-1].s)>.5||J===1)&&J<z.length-1?z[J].y+=W*.6:J>1&&(z[J-1].y+=W*.6)}if(!N)break}let k=F=>{if(!P)return L;let N=(F+B.arc/2)%(B.total/2),X=Math.abs(N>B.total/4?N-B.total/2:N)-B.arc/2;return .95+(L-.95)*Tu((X-3)/11)};B.T=[0];for(let F=0;F<B.total;F+=.5)B.T.push(B.T.at(-1)+.5/k(F+.25));B.time=B.T.at(-1),B.n=Math.round(B.time/(x.kind==="gondola"?12:{6:8.5,4:7.5,2:6.2}[x.seats]||7)),B.gapT=B.time/B.n,B.booth=[],z.forEach((F,N)=>{if(F.tower){let X=t.base(...F.p)-1.2;h.push({x:F.p[0],z:F.p[1],y:F.y,g:X,yaw:A}),c.push([String(N),F.p[0]-w*.46,Math.min(F.y-2,X+5.2),F.p[1]-E*.46,A,.62])}}),[[b,z[0].y,1],[S,z.at(-1).y,-1]].forEach(([F,N,X])=>{let $=N-ni,Q=gt(F[0],N,F[1],0,A),W=(Nt,te,...Z)=>a.push([Nt,te,Q.clone().multiply(gt(...Z))]),J=-X;if(P){l.push(["shell",Q.clone().multiply(gt(0,-.32,J*3.4))]),W(tt(1.3,ni+4,1.6),"#b9c0c4",0,-ni/2-2,J*-.6),W(tt(.8,ni+4,1.1),"#b9c0c4",0,-ni/2-2,J*6.6),W(tt(5,.25,14.4),"#50585e",0,-.3,J*3.4);for(let Nt of[-1,1]){W(tt(.12,.14,13.4),"#7f888e",Nt*Qe,.22,J*3.4);for(let te=0;te<16;te++)W(Ce(.16,.16,.1,10),"#16181a",Nt*Qe,.42,J*(3.4+(te-7.5)*.8),0,0,Math.PI/2)}W(Ce(2.7,2.7,.16,36),"#6b7379",0,.1,-J*.2)}else{W(Ce(Qe,Qe,.1,40),"#8b9399",0,0,0),W(new To(Qe-.02,.09,8,48),"#1b1d1f",0,0,0,Math.PI/2);for(let Nt=0;Nt<6;Nt++)W(tt(Qe*1.9,.16,.14),"#666f75",0,.1,0,0,Nt*Math.PI/6);W(Ce(.34,.34,.7,14),Vi,0,.1,0),W(Ce(.36,.5,ni+4,18),Xe,0,-ni/2-2.1,0),W(tt(.5,.42,5.6),Xe,0,.72,J*1.9),W(tt(.6,ni+5,.6),Xe,0,-ni/2-1.6,J*4.4);for(let Nt of[-1.5,1.5])W(tt(.1,2.5,.1),Xe,Nt,1.9,-J*.13);W(tt(3.1,.1,.1),Xe,0,.72,-J*.13),W(tt(3.62,.74,.05),"#3a4046",0,2.75,-J*.165),X>0&&(W(Er(1.7,1.25,3,.18),"#2f5d8c",0,1.55,J*1.3),W(tt(1.74,.14,3.04),"#e8ecef",0,1.25,J*1.3))}let at=Qe+3.1,ut=J*1.5,ct=F[0]-E*at+-w*ut,ft=F[1]+w*at-E*ut,kt=Math.max(t.base(ct,ft),$-.6)-N,Tt=(Nt,te,Z,st,dt,...bt)=>W(Nt,te,at+Z,kt+st,ut+dt,...bt);this.booths.push([ct,ft]),B.booth.push([ct,ft]),Tt(tt(2.3,3.2,2.7),"#6d5139",0,-.6,0);for(let[Nt,te]of[[-1.1,-1.3],[1.1,-1.3],[-1.1,1.3],[1.1,1.3]])Tt(tt(.14,1.4,.14),"#4d3826",Nt,1.65,te);if(Tt(tt(3.1,.14,3.5),"#3b2c20",0,2.38,0),Tt(Er(3,.34,3.4,.14),"#f2f5fa",0,2.6,0),l.push(["glass",tt(2.16,1.3,2.56),Q.clone().multiply(gt(at,kt+1.62,ut))]),Tt(tt(.07,2,.9),"#8b3a22",-1.17,.1+.9,.4),Tt(tt(.5,.06,.06),"#d9d9d9",-1.4,1.1,-.9),Tt(Ce(.05,.05,.3,8),"#c81e1e",-1.6,1.15,-.9),c.push([x.name,F[0]+w*J*(P?-4.36:-.2)*-1*(X>0,1),N+(P?.95:2.75),F[1]+E*J*(P?-4.36:-.2)*-1,X>0?A+Math.PI:A,3.6,1]),X>0){let Nt=Math.min(4,Math.max(2,x.seats/2+1)),te=-ni+.1;for(let Z=0;Z<=Nt;Z++)for(let st=0;st<5;st++){let dt=Qe+(Z-Nt/2)*1.35,bt=3.5+st*2.4,Mt=F[0]-E*dt-w*bt,Kt=F[1]+w*dt-E*bt,Gt=t.y(Mt,Kt)-N;if(!this.blocked(ct,ft,Mt,Kt)&&(W(Ce(.028,.028,1.3,7),"#e8641c",dt,Gt+.5,bt),st)){let fe=F[0]-E*dt-w*(bt-2.4),pe=F[1]+w*dt-E*(bt-2.4),ge=t.y(fe,pe)-N,q=Math.hypot(2.4,Gt-ge);W(tt(.022,.022,q),"#1c3f8f",dt,(Gt+ge)/2+1,bt-1.2,Math.atan2(-(Gt-ge),2.4))}}for(let Z=0;Z<Nt;Z++)for(let st=0;st<4;st++){let dt=Qe+(Z+.5-Nt/2)*1.35,bt=4.2+st*2+(Z*7+st*3)%5*.1;this.lines.push([F[0]-E*dt-w*bt,F[1]+w*dt-E*bt,A+((Z*5+st*3)%7-3)*.07,B])}W(tt(2.6,.05,.16),"#c81e1e",Qe,te-.02,1.4)}});let T=[];for(let F=0;F<B.total;){let N=this.loop(B,F);T.push([N[0],N[1]+0,N[2]]),F+=F>M&&F<M+B.arc||F>2*M+B.arc?.6:5}u.push(T)}let p=(x,_,M=!0)=>{let b=new he(x,_);return b.frustumCulled=!1,this.group.add(b),M&&this.solid.push(b),b};this.solid=[],p(Be(a),i);let f=dy(15.4,6.5,2.35,.85),d=[],v=[];for(let x of l)if(x[0]==="glass")v.push([x[1],"#1d2a33",x[2]]);else{let _=x[1];d.push([f,"#dfe5e9",_]);for(let M of[-1,1])v.push([tt(.05,.72,12.6),"#101820",_.clone().multiply(gt(M*3.4,1.12,0))]),d.push([tt(.06,.16,13.2),"#b3261e",_.clone().multiply(gt(M*3.36,.42,0,0,0,M*-.1))]);for(let M of[-1,1])v.push([tt(4.6,.85,.05),"#101820",_.clone().multiply(gt(0,1.2,M*7.7))])}p(Be(d),r),p(Be(v),o);let m=(x,_,M=!0)=>{let b=new Ni(x,i,_);return b.frustumCulled=!1,b.count=0,this.group.add(b),M&&this.solid.push(b),b};this.towers=h,this.tube=m(hy,h.length),this.heads=m(lp(!1),24),this.ladders=m(uy,24),this.headF=m(lp(!0),h.length,!1),this.kinds={};let g=new Set(this.lifts.map(ap));for(let x of[2,4,6])this.kinds[x]={near:m(ry(x,x===6),14),far:m(oy(x),320,!1),bar:m(cy(x),14)};if(g.has("g")){this.kinds.g={near:m(op(!1),14),far:m(op(!0),320),bar:m(ay(),14)};let x=new ye({glslVersion:Ee,side:me,transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"out vec3 vP; void main(){ vec4 p = modelMatrix*instanceMatrix*vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`${qe} in vec3 vP; out vec4 o; void main(){ o = vec4(film(haze(SKYC*.22,vP)),.26); }`}),_=this.kinds.g.glass=new Ni(ly(),x,14);_.frustumCulled=!1,_.count=0,_.renderOrder=3,this.group.add(_)}this.ribbon=Eu(u,e,.021,[.03,.033,.036]),this.group.add(this.ribbon),this.group.add(zs(c,e,n)),this.cx=this.cz=1e9,this.m=new re,this.riders=null}blocked(t,e,n,i){return Math.hypot(t-n,e-i)<1.9}at(t,e,n){let i=1;for(;i<t.pts.length-1&&t.pts[i].s<e;)i++;let r=t.pts[i-1],o=t.pts[i],a=Math.min(1,Math.max(0,(e-r.s)/(o.s-r.s))),l=r.y+(o.y-r.y)*a-4*a*(1-a)*(o.s-r.s)*.016,c=$e(t.line,e);return[c[0]-t.dz*n*Qe,l,c[1]+t.dx*n*Qe]}loop(t,e){if(e=(e%t.total+t.total)%t.total,e<=t.len)return[...this.at(t,e,1),t.yaw];let n=e<t.len+t.arc;if(!n&&e<=2*t.len+t.arc)return[...this.at(t,2*t.len+t.arc-e,-1),t.yaw+Math.PI];let i=n?(e-t.len)/Qe:(e-2*t.len-t.arc)/Qe,r=n?t.line.at(-1):t.line[0],o=(n?t.pts.at(-1):t.pts[0]).y,a=n?1:-1,l=a*Qe*Math.cos(i),c=a*Qe*Math.sin(i);return[r[0]-t.dz*l+t.dx*c,o,r[1]+t.dx*l+t.dz*c,t.yaw+i+(n?0:Math.PI)]}u(t,e){e=(e%t.time+t.time)%t.time;let n=0,i=t.T.length-1;for(;i-n>1;){let r=n+i>>1;t.T[r]<=e?n=r:i=r}return Math.min(t.total,(n+(e-t.T[n])/(t.T[i]-t.T[n]))*.5)}chairU(t,e){return this.u(t,t.phase+e*t.gapT)}bring(t,e,n){let i=Math.min(t.T.length-2,Math.max(0,n/.5)),r=i|0,o=t.T[r]+(t.T[r+1]-t.T[r])*(i-r)-e*t.gapT;t.phase=(o%t.time+t.time)%t.time}pickChair(t,e){let n=0,i=1e9;for(let r=0;r<t.n;r++){let o=this.chairU(t,r),a=o>=e?o-e:1e6+e-o;a<i&&(i=a,n=r)}return n}seat(t,e,n){return(n-(t.seats-1)/2)*Si}taken(t,e,n){if(t.kind==="gondola"||this.held&&this.held.has(this.lifts.indexOf(t)+":"+e+":"+n))return!1;let i=Math.imul(e*31+n*7+t.seats*101+(t.len|0),2654435761)>>>0;return i=(i^i>>>13)%100,(Math.imul(e+3,40503)>>>4)%100>22&&i<62}step(t){for(let e of this.lifts)e.phase=(e.phase+t*e.rate)%e.time}update(t,e){let n=new an(0,0,0,"YXZ"),i=new De,r=Ar(0,0,0),o=Ar(1,1,1),a=this.m,l=new re,c={2:[0,0],4:[0,0],6:[0,0],g:[0,0]},h=this.riders;h&&h.begin();for(let u of this.lifts){let p=ap(u),f=this.kinds[p],d=c[p];for(let v=0;v<u.n;v++){let m=this.chairU(u,v),g=this.loop(u,m),x=Math.hypot(g[0]-t.x,g[1]-t.y,g[2]-t.z);if(x>1500)continue;let _=e&&e.L===u&&e.i===v,M=_?0:Math.sin(u.phase*1.3+v*2.1)*.018;if(i.setFromEuler(n.set(M,- -g[3],0)),a.compose(r.set(g[0],g[1],g[2]),i,o),x<42&&d[0]<14){f.near.setMatrixAt(d[0],a);let b=m<u.len,S=b?1-Tu((m-14)/8)+Tu((m-u.len+26)/8):1;f.glass&&f.glass.setMatrixAt(d[0],a),f.bar.setMatrixAt(d[0]++,l.copy(a).multiply(f.glass?gt(0,0,S*Os*.9):gt(0,-Tr+.64,.22,S*1.75)))}else d[1]<320&&f.far.setMatrixAt(d[1]++,a);if(h&&x<420&&m>1.5&&m<u.len-2)for(let b=0;b<u.seats;b++)this.taken(u,v,b)&&!(_&&b===e.k)&&h.add(l.copy(a).multiply(gt(this.seat(u,v,b),-Rr,0)),v*7+b*3+u.seats,x)}}for(let u in this.kinds){let p=this.kinds[u],f=[p.near,p.bar,p.far];p.glass&&(p.glass.count=c[u][0],f.push(p.glass)),p.near.count=p.bar.count=c[u][0],p.far.count=c[u][1];for(let d of f)d.instanceMatrix.needsUpdate=!0}if(h&&h.end(),Math.hypot(t.x-this.cx,t.z-this.cz)>12){this.cx=t.x,this.cz=t.z;let u=0,p=0,f=0;for(let d of this.towers){let v=d.y-.7-d.g,m=Math.hypot(d.x-t.x,d.z-t.z);i.setFromEuler(n.set(0,d.yaw,0)),this.tube.setMatrixAt(f++,a.compose(r.set(d.x,d.g,d.z),i,Ar(1,v,1))),m<170&&u<24?(this.ladders.setMatrixAt(u,a),this.heads.setMatrixAt(u++,a.compose(r.set(d.x,d.y,d.z),i,o))):this.headF.setMatrixAt(p++,a.compose(r.set(d.x,d.y,d.z),i,o))}this.tube.count=f,this.heads.count=this.ladders.count=u,this.headF.count=p;for(let d of[this.tube,this.heads,this.ladders,this.headF])d.instanceMatrix.needsUpdate=!0}}near(t,e,n=24){return this.lifts.find(i=>Math.hypot(i.line[0][0]-t,i.line[0][1]-e)<n)}hit(t,e,n=.3){for(let i of this.towers){let r=Math.hypot(t-i.x,e-i.z);if(r<.43+n)return[i.x,i.z,.43+n,r]}for(let i of this.lifts)for(let r of[0,1]){let o=r?i.line.at(-1):i.line[0],a=Math.hypot(t-o[0],e-o[1]);if(a<.75+n)return[o[0],o[1],.75+n,a];let l=i.booth[r],c=Math.hypot(t-l[0],e-l[1]);if(c<1.5+n)return[l[0],l[1],1.5+n,c]}return null}};function Eu(s,t,e,n,i=0){let r=[],o=[],a=[],l=[];for(let p of s)for(let f=0;f<p.length;f++){let d=p[Math.max(0,f-1)],v=p[Math.min(p.length-1,f+1)],m=Ar(v[0]-d[0],v[1]-d[1],v[2]-d[2]).normalize(),g=r.length/3;for(let x of[-1,1])r.push(...p[f]),o.push(m.x,m.y,m.z),a.push(x);f&&l.push(g-2,g-1,g,g-1,g+1,g)}let c=new Ae,h=(p,f)=>new Qt(p,f);c.setAttribute("position",h(r,3)),c.setAttribute("aD",h(o,3)),c.setAttribute("aS",h(a,1)),c.setIndex(l);let u=new he(c,new ye({glslVersion:Ee,side:me,uniforms:{...t,uR:{value:e},uCol:{value:Ar(...n)},uPxl:{value:1/900}},vertexShader:"uniform vec3 uEye; uniform float uR, uPxl; in vec3 aD; in float aS; out vec3 vP, vS; out float vK; void main(){ vec3 e = uEye-position; float d = length(e), w = max(uR,d*uPxl*.75*tan(.5)); vK = uR/w; vec3 s = normalize(cross(aD,e)); vS = vec3(aS); vP = position+s*aS*w; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${qe} in vec3 vP, vS; in float vK; out vec4 o; uniform vec3 uCol; void main(){ float r = sqrt(max(0.,1.-vS.x*vS.x)); o = vec4(film(haze(uCol*(SKYC*.6+SUNC*(.25+.45*r)+${i.toFixed(2)}),vP)),clamp(vK*1.6,.25,1.)); }`,transparent:!0}));return u.frustumCulled=!1,u.renderOrder=2,u}function zs(s,t,e,n={}){let i=[...new Set(s.map(b=>b[0]))],r=b=>b.length>3,o=document.createElement("canvas"),a=128,l=[],c=0;for(let b of i)l.push([b,c]),c+=a;let h=Math.ceil(c/2048),u=640;o.width=u*h,o.height=Math.min(2048,c||1);let p=o.getContext("2d"),f={};p.textAlign="center",p.textBaseline="middle";for(let[b,S]of l){let y=Math.floor(S/2048)*u,w=S%2048,E=n[b]||{},A=E.w||(r(b)?u:128);p.fillStyle=E.bg||(r(b)?"#163a5c":"#f4f4f0"),p.fillRect(y,w,A,a),p.strokeStyle=E.fg||(r(b)?"#ffffff":"#16181b"),p.lineWidth=6,p.strokeRect(y+7,w+7,A-14,a-14),p.fillStyle=E.fg||(r(b)?"#fff":"#111");let P=b.split("|");P.forEach((L,I)=>{let O=E.f||(r(b)?P.length>1?50:66:84);do p.font=`800 ${O}px system-ui,sans-serif`;while(p.measureText(L).width>A-44&&(O-=3)>14);p.fillText(L,y+A/2,w+a*(I+.5)/P.length*(P.length>1?.84:1)+(P.length>1?a*.08:4))}),f[b]=[y/o.width,w/o.height,A/o.width,a/o.height,A/a]}let d=[],v=[],m=[],g=[];for(let[b,S,y,w,E,A]of s){let[P,L,I,O,z]=f[b],B=A/z,k=Math.cos(E),T=Math.sin(E),F=d.length/3;for(let[N,X]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])d.push(S+k*N*A,y+X*B,w-T*N*A),m.push(T,0,k),v.push(P+I*(N+.5),L+O*(.5-X));g.push(F,F+1,F+2,F,F+2,F+3)}let x=new Rs(o);x.flipY=!1,x.anisotropy=8,x.generateMipmaps=!0,x.minFilter=Gn;let _=new Ae;_.setAttribute("position",new Qt(d,3)),_.setAttribute("normal",new Qt(m,3)),_.setAttribute("uv",new Qt(v,2)),_.setIndex(g);let M=new he(_,new ye({glslVersion:Ee,side:me,uniforms:{...t,tLight:e,tS:{value:x}},vertexShader:"out vec2 u; out vec3 vP, vN; void main(){ u = uv; vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${qe} uniform sampler2D tS; in vec2 u; in vec3 vP, vN; out vec4 o; void main(){ vec3 n = normalize(vN); bool back = dot(n,uEye-vP) < 0.; if (back) n = -n; vec3 c = back ? vec3(.35) : pow(texture(tS,u).rgb,vec3(2.2)); o = vec4(film(haze(c*(SUNC*max(dot(n,uSun),0.)*.7+SKYC*.7+.35),vP)),1.); }`}));return M.frustumCulled=!1,M}var fy="#2a63d8";function cp(s,t,e){let n=new Je,i=[],r=[],o={},a=f=>Math.atan2(-f[0],-f[1]);for(let f of s.parks){let[d,v]=f.posts,m=[(d[0]+v[0])/2,(d[1]+v[1])/2],g=a(f.dir),x=Math.max(s.y(...d),s.y(...v))+4.6,_=`${f.name.toUpperCase()}|TERRAIN PARK`;o[_]={bg:"#e0471c",fg:"#fff"};for(let[b,S]of[d,v]){let y=s.y(b,S),w=x-y+.9;i.push([Ce(.16,.19,w,12),"#20262d",gt(b,y+w/2-.5,S)])}let M=Math.hypot(d[0]-v[0],d[1]-v[1]);for(let b of[-.85,.85])i.push([tt(M,.12,.12),"#20262d",gt(m[0],x-.6+b,m[1],0,g)]);for(let b of[0,Math.PI])r.push([_,m[0]+Math.sin(g+b)*.07,x-.6,m[1]+Math.cos(g+b)*.07,g+b,7.6]);for(let b of f.lines){let S=b.jumps[0],y=Su[b.size],w=[S.dx,S.dz],E=`${y.name.toUpperCase()}|JUMPS`,A=S.x-S.dx*(S.up+9)-S.dz*(S.w+2.2),P=S.z-S.dz*(S.up+9)+S.dx*(S.w+2.2),L=s.y(A,P);o[E]={bg:y.bg,fg:"#fff"},i.push([Ce(.05,.05,2.6,8),"#20262d",gt(A,L+1,P)]);for(let I of[0,Math.PI])r.push([E,A+Math.sin(a(w)+I)*.07,L+2.1,P+Math.cos(a(w)+I)*.07,a(w)+I,2.3])}}if(i.length){let f=new he(Be(i),In(t,e));f.frustumCulled=!1,n.add(f),n.solid=[f],n.add(zs(r,t,e,o))}let l=[],c=[],h=new Me(fy),u=(f,d,v)=>{let m=f.x+f.dx*d-f.dz*v,g=f.z+f.dz*d+f.dx*v;return[m,s.y(m,g)+.045,g]},p=(f,d,v,m,g,x,_)=>{for(let M=0;M<x;M++)for(let b=0;b<_;b++){let S=E=>d+(v-d)*E/x,y=E=>m+(g-m)*E/_,w=[u(f,S(M),y(b)),u(f,S(M+1),y(b)),u(f,S(M+1),y(b+1)),u(f,S(M),y(b+1))];for(let E of[0,1,2,0,2,3])l.push(...w[E]),c.push(h.r,h.g,h.b)}};for(let f of s.jumps)if(f.park){p(f,-.38,-.04,-f.w+.1,f.w-.1,1,10);for(let d of[-1,1])p(f,-f.up*.8,-.38,d*(f.w-.1),d*(f.w-.32),8,1)}if(l.length){let f=new Ae;f.setAttribute("position",new Qt(l,3)),f.setAttribute("color",new Qt(c,3)),f.computeVertexNormals();let d=new he(f,In(t,e,{side:me,gloss:0}));d.frustumCulled=!1,n.add(d)}return n}var Gi=9.81,hp=78,up=.86,Pr=1/120,Cu=.98,dp=.5,fp=1.16,Hn=(s,t,e)=>Math.min(e,Math.max(t,s)),ys=s=>Math.atan2(Math.sin(s),Math.cos(s)),qo=s=>(s=Hn(s,0,1),s*s*(3-2*s)),pp=.95,py={},Ir=class{constructor(t){this.w=t,this.n=[0,1,0],this.events=[],this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,vx:0,vy:0,vz:0,yaw:n,edge:0,air:!1,airT:0,leg:Cu,legV:0,crouch:0,jumpLoad:0,lastG:0,wasJump:!1,brakeSide:0,spin:0,flip:0,spinV:0,flipV:0,airYaw:n,down:0,slip:0,downT:0,rise:0,hard:0,load:1,lean:0,grabT:0,speed:0,carve:0,skating:!1}),this.y=this.w.y(t,e),this.w.normal(t,e,.5,this.n),this.events.length=0}emit(t,e={}){this.events.push({type:t,...e})}crash(t,e){this.down>0||(this.down=this.easy?1:1.5+Math.min(1.5,e*.1),this.downT=0,this.hard=e,this.rise=0,this.emit("crash",{why:t,hard:e}),this.spinV=this.flipV=0)}clearWay(){let t=this.w.slope(this.x,this.z),e=Math.atan2(-t[0],t[1]);for(let n of[0,.5,-.5,1,-1,1.45,-1.45]){let i=!0;for(let r=1.5;r<14&&i;r+=1.5){let o=this.x+Math.sin(e+n)*r,a=this.z-Math.cos(e+n)*r;this.w.eachTree(o,a,1.3,l=>{Math.hypot(this.w.tx[l]-o,this.w.tz[l]-a)<1.3&&(i=!1)})}if(i)return ys(e+n)}return e}help(t){if((this.helpN=(this.helpN||0)+1)%6===1){let e=Math.hypot(this.vx,this.vz),n=this.w;if(this.away=0,e<3||this.air)return t;let i=Math.atan2(this.vx,-this.vz),r=Hn(e*1.7,9,30),o=t*.5,a=c=>{let h=i+c,u=Math.sin(h),p=-Math.cos(h),f=r;return n.eachTree(this.x+u*r/2,this.z+p*r/2,r/2+2,d=>{let v=n.tx[d]-this.x,m=n.tz[d]-this.z,g=v*u+m*p;g>0&&g<f&&Math.abs(v*p-m*u)<1.5&&(f=g)}),f},l=a(o);if(l<r){let c=-1e9;for(let h of[-1.1,-.8,-.55,-.35,-.18,.18,.35,.55,.8,1.1]){let u=a(h)-Math.abs(h-o)*r*.35;u>c&&(c=u,this.away=h)}c<=l?this.away=0:this.away=Hn((this.away-o)*(1.2+1.6*(1-l/r)),-1.3,1.3)}}return Hn(t+this.away,-1,1)}step(t,e=Pr){let n=this.x,i=this.z,r=this.w;this.rise=Math.max(0,this.rise-e),this.rise&&(t=py);let o=this.down>0?0:Hn(t.steer||0,-1,1);this.easy&&!this.down&&!this.air&&(o=this.help(o)),this.speed=Math.hypot(this.vx,this.vy,this.vz),this.down>0&&(this.down-=e,this.downT+=e,this.down<=0&&(this.down=this.speed>1.8&&this.downT<6||this.air?.15:0,this.down||(this.flip=this.spin=0,this.yaw=this.clearWay(),this.rise=pp,this.edge=this.lean=0,this.emit("up")))),this.air?this.fly(t,o,e):this.ski(t,o,e),this.x=Hn(this.x,12,He-12),this.z=Hn(this.z,12,He-12),r.ropes&&this.hitRopes(n,i),this.hitTrees(this.down>0)}ski(t,e,n){let i=this.w,r=this.n,o=this.down>0,a=Math.min(.42,this.speed*.1)/Math.max(1,Math.hypot(this.vx,this.vz));i.normal(this.x-this.vx*a,this.z-this.vz*a,.42,r);let l=Math.sin(this.yaw),c=-Math.cos(this.yaw),h=-(l*r[0]+c*r[2])/r[1],u=Math.hypot(l,h,c);l/=u,h/=u,c/=u;let p=h*r[2]-c*r[1],f=c*r[0]-l*r[2],d=l*r[1]-h*r[0],v=this.vx*r[0]+this.vy*r[1]+this.vz*r[2];this.vx-=v*r[0],this.vy-=v*r[1],this.vz-=v*r[2];let m=this.vx*l+this.vy*h+this.vz*c,g=this.vx*p+this.vy*f+this.vz*d,x=Math.hypot(m,g),_=i.surface(this.x,this.z,0),M=i.surface(this.x,this.z,2);this.edge+=(e-this.edge)*Math.min(1,n*(5+2*M));let b=t.tuck&&!o,S=t.brake&&!o,y=Math.abs(this.edge),w=15*Math.cos(y*1.02)/(b?.62:1),E=0;if(!o){let Nt=x/w*Math.sign(this.edge)*qo(y/.25),te=(1.25+.35*M-.5*_)*Gi/Math.max(x,2.5),Z=this.edge*(this.easy?3.2/(1+(x/11)**2):2.5/(1+(x/7)**2));if(E=Hn(Nt+Z,-te-.5,te+.5),S&&x>.4){let st=Math.atan2(this.vx,-this.vz);this.brakeSide||(this.brakeSide=(e||ys(this.yaw-st)||1)>0?1:-1),E=Hn(ys(st+this.brakeSide*1.25-this.yaw)*6,-4.5,4.5)}else this.brakeSide=0;this.yaw=ys(this.yaw+E*n)}let A=Gi*r[1],P=this.load,L=-Gi*h,I=-Gi*f,O=o?.7:b?.2:.52,z=.5*up*O*x/hp+(this.easy&&!o?Math.max(0,x-(b?17:11))*.045:0),B=(o?.45:.032+.012*(this.fresh||0)+.035*(1-M)+_*.4)*A*P;m+=(L-z*m)*n,g+=(I-z*g)*n,m-=Math.sign(m)*Math.min(Math.abs(m),B*n);let k=(o?.3:S?this.easy?.95:.62:(1.05+.5*M)*(.55+.45*qo(y*1.6)+.35*qo(1-x/4)))*A*Math.max(.15,P),T=Math.abs(g),F=Math.min(T,k*n);if(g-=Math.sign(g)*F,!o&&!S&&(m+=Math.sign(m)*F*.32*Math.min(1,Math.abs(m)/6)),this.slip=T,this.carve=Math.abs(E)*x/Gi,o){let Nt=Math.hypot(m,g),te=Math.max(0,Math.min(Nt,x)-(3.5+1.1*x)*n),Z=Nt?te/Nt:0;m*=Z,g*=Z}if(this.vx=l*m+p*g,this.vy=h*m+f*g,this.vz=c*m+d*g,this.lean+=(Hn(Math.atan2(E*x,Gi),-1.05,1.05)-this.lean)*Math.min(1,n*9),this.rise>0){let Nt=Math.exp(-7*n);this.vx*=Nt,this.vy*=Nt,this.vz*=Nt}this.skating=!!b&&x<4.2&&L<1.2,this.skating&&(this.vx+=l*2.6*n,this.vy+=h*2.6*n,this.vz+=c*2.6*n);let N=this.y,X=N+this.leg;this.x+=this.vx*n,this.z+=this.vz*n;let $=i.y(this.x,this.z),Q=($-N)/n,W=t.jump&&!o;this.crouch=Hn(this.crouch+(W?n*3.2:-n*7),0,1);let J=0;this.wasJump&&!W&&!o&&(J=1.7+2.5*this.jumpLoad),W&&(this.jumpLoad=this.crouch),this.wasJump=W;let at=!o&&this.speed>4&&this.lastG-Q>1.6&&this.lastG>this.vy-1,ut=this.lastG;this.lastG=at?0:Q;let ct=(o?.3:this.rise>0?.56+(Cu-.56)*qo(1-this.rise/pp):b?.68:Cu)-(W?.28*this.crouch:0),ft=this.legV,kt=Hn(95*(ct-this.leg)+15*(Q-ft)+Gi,0,62);ft+=(kt-Gi)*n;let Tt=X+ft*n-$;this.load+=(kt/Gi-this.load)*.2,Tt<dp&&!o&&(ft=Math.max(ft,Q),Tt=dp),o&&(Tt=Hn(Tt,.25,.45),ft=Q),this.leg=Tt,this.legV=ft,this.y=$,!o&&(at||J||this.rise<=0&&Tt>fp||kt<=0&&Tt>ct+.16)&&(this.air=!0,this.airT=0,this.spin=this.flip=0,this.airYaw=this.yaw,this.tx=this.x,this.tz=this.z,this.grabT=0,this.vy=J||at?Math.max(this.vy,at?ut:Q*.92)+(J||(W?1.7+2.5*this.jumpLoad:0)):Math.max(this.vy,Math.min(ft,this.vy+3)),this.y=$+.02,this.jumped=!!J||at&&!!W,this.spinV=this.jumped?e*2.6:0,this.flipV=0,this.leg=Math.min(Tt,fp),(J||at&&W)&&this.emit("pop"))}fly(t,e,n){let i=.5*up*(t.tuck?.3:.55)*this.speed/hp;if(this.vx-=this.vx*i*n,this.vy-=(Gi+this.vy*i)*n,this.vz-=this.vz*i*n,this.x+=this.vx*n,this.y+=this.vy*n,this.z+=this.vz*n,this.airT+=n,this.down<=0){let o=this.jumped?1:qo((this.airT-.4)/.3);e*=o,this.spinV+=(e*6.4-this.spinV)*Math.min(1,n*(e?3.2:5));let a=Hn(t.flip||0,-1,1);this.flipV+=(a*6.6-this.flipV)*Math.min(1,n*(a?4:6)),this.spin+=this.spinV*n,this.flip+=this.flipV*n,this.yaw=ys(this.airYaw+this.spin),t.grab&&(this.grabT+=n)}else this.flip+=n*1.5;this.leg+=((t.grab?.6:.92)-this.leg)*n*6,this.lean*=1-n*3,this.edge*=1-n*4,this.crouch=Math.max(0,this.crouch-n*4),this.wasJump=!1;let r=this.w.y(this.x,this.z);this.y<=r&&this.land(r)}land(t){let e=this.w.normal(this.x,this.z,.6,this.n);this.y=t,this.air=!1,this.load=2;let n=-(this.vx*e[0]+this.vy*e[1]+this.vz*e[2]),i=Math.atan2(this.vx,-this.vz),r=Math.hypot(this.vx,this.vz),o=Math.abs(ys(this.yaw-i)),a=!1;o>Math.PI/2&&(o=Math.PI-o,a=!0);let l=Math.abs(ys(this.flip)),c=this.airT,h=Math.hypot(this.x-this.tx,this.z-this.tz);this.legV=Math.max(this.vy,-7);let u=Math.round(Math.abs(this.spin)/Math.PI)*180,p=Math.round(Math.abs(this.flip)/(2*Math.PI)),f=this.flip<0;if(this.down>0)this.vx*=.85,this.vz*=.85;else if(n>11.5+3.5*(this.sure||0)+(this.easy?6:0))this.crash("Too big, too flat",n);else if(l>(this.easy?1.5:.85))this.crash("Flip not finished",n);else if(o>.95+.35*(this.sure||0)+(this.easy?.5:0)&&r>5&&c>.35)this.crash("Landed sideways",n);else{let v=1-Math.max(0,n-5)*.018;this.vx*=v,this.vz*=v,this.easy&&!a&&r>2&&(this.yaw=i),a&&r>1&&(this.yaw=ys(this.yaw+Math.PI)),c>.3&&this.emit("land",{air:c,dist:h,hit:n,spin:u,flips:p,back:f,grab:this.grabT,clean:o<.4&&l<.4,switch:a})}this.spin=this.flip=0,this.spinV=this.flipV=0;let d=this.vx*e[0]+this.vy*e[1]+this.vz*e[2];d<0&&(this.vx-=d*e[0],this.vy-=d*e[1],this.vz-=d*e[2]),this.lastG=this.vy}hitRopes(t,e){if(this.y>this.w.y(this.x,this.z)+1.15)return;let n=this.w.ropes.cross(t,e,this.x,this.z);if(!n)return;let i=this.speed;if(n.kind==="rope"&&i<5&&this.down<=0){this.emit("duck");return}this.x=t+n.nx*.06,this.z=e+n.nz*.06;let r=-(this.vx*n.nx+this.vz*n.nz);r>0&&(this.vx=(this.vx+n.nx*r*1.2)*.45,this.vz=(this.vz+n.nz*r*1.2)*.45),i>5&&r>2&&this.down<=0&&this.crash(n.kind==="rope"?"Caught the rope":"Hit the fence",i*.6)}hitTrees(t){let e=this.w;{let n=e.postHit(this.x,this.z),i=n||e.liftHit&&e.liftHit(this.x,this.z);if(i&&this.y<e.y(this.x,this.z)+6){let[r,o,a,l]=i,c=l?(this.x-r)/l:1,h=l?(this.z-o)/l:0,u=-(this.vx*c+this.vz*h);this.x=r+c*(a+.02),this.z=o+h*(a+.02),u>0&&(this.vx=(this.vx+c*u*1.25)*.55,this.vz=(this.vz+h*u*1.25)*.55),u>3.5&&!t&&this.crash(n?"Hit the park sign":"Hit a lift tower",u)}}e.eachTree(this.x,this.z,1.2,n=>{let i=e.th[n],r=this.x-e.tx[n],o=this.z-e.tz[n],a=.32+i*.012,l=Math.hypot(r,o);if(l>a+.22||this.y>e.base(e.tx[n],e.tz[n])+i*.85)return;let c=l?r/l:1,h=l?o/l:0,u=-(this.vx*c+this.vz*h);this.x=e.tx[n]+c*(a+.24),this.z=e.tz[n]+h*(a+.24),u>0&&(this.vx=(this.vx+c*u*1.25)*.55,this.vz=(this.vz+h*u*1.25)*.55),u>(this.easy?7:3.5)&&!t&&this.crash("Hit a tree",u)});for(let n of e.housesNear(this.x,this.z)){let i=n.c||(n.c=[n.p.reduce((c,h)=>c+h[0],0)/n.p.length,n.p.reduce((c,h)=>c+h[1],0)/n.p.length]);if(Math.abs(this.x-i[0])>60||Math.abs(this.z-i[1])>60||this.y>n.y+n.h||!ks(this.x,this.z,n.p))continue;let r=Math.hypot(this.vx,this.vz),o=this.x-i[0],a=this.z-i[1],l=Math.hypot(o,a)||1;o/=l,a/=l,this.x+=o*.4,this.z+=a*.4,this.vx=o*1.5,this.vz=a*1.5,r>4&&!t&&this.crash("Hit a building",r)}}};function ks(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++)e[i][1]>t!=e[r][1]>t&&s<(e[r][0]-e[i][0])*(t-e[i][1])/(e[r][1]-e[i][1])+e[i][0]&&(n=!n);return n}var mp="out vec4 o; in vec2 vUv;",my="out vec2 vUv; void main(){ vUv = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",Bs=(s,t,e,n,i,r={})=>{let o=new Ki(s,t,e,n,i);return Object.assign(o,{magFilter:nn,minFilter:nn,wrapS:$n,wrapT:$n},r),o.needsUpdate=!0,o},vc=s=>new Uint8Array(s.buffer,s.byteOffset,s.length),yc=class{constructor(t,e,n,i,r){this.r=t,this.w=e,this.shared=n;let o={generateMipmaps:!0,minFilter:Gn,anisotropy:8},a={magFilter:Ge,minFilter:Ge},l=Bs(e.height,ke,ke,Us,Fn,a),c=Bs(vc(e.mask),ke,ke,hn,sn,o),h=Bs(vc(e.light),ke,ke,hn,sn,o),u=e.photo,p=Bs(vc(u.data),u.w,u.w,hn,sn,o),f=Bs(e.rand,256,256,hn,sn,a);this.quadCam=new gs(-1,1,1,-1,0,1),this.quad=new he(new yi(2,2)),this.quad.frustumCulled=!1,this.qs=new hs,this.qs.add(this.quad);let d=(b,S,y=hn)=>new _n(b,b,{type:ei,format:y,depthBuffer:!1,generateMipmaps:!!S,minFilter:S?Gn:nn,magFilter:nn,anisotropy:S?8:1}),v=d(ke,!0,Oi);this.pass(new ye({glslVersion:Ee,uniforms:{tH:{value:l}},vertexShader:my,fragmentShader:`precision highp float; precision highp sampler2D; uniform sampler2D tH; ${mp}
      float h(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${ke-1})), 0).r; }
      void main(){ ivec2 p = ivec2(gl_FragCoord.xy); vec2 g = vec2(0.); for (int k=-1;k<=1;k++){ float w = k==0 ? .5 : .25; g += w*vec2(h(p+ivec2(1,k))-h(p-ivec2(1,-k)), h(p+ivec2(k,1))-h(p+ivec2(k,-1))); } o = vec4(g/4., 0., 1.); }`}),v);let m=new _i,g=[null,...e.jumps],x=b=>new Mn(new Float32Array(g.flatMap(S=>S?b(S):[0,0,0,0])),4);m.setAttribute("position",new Qt([0,0,0,1,0,0,1,1,0,0,1,0],3)),m.setIndex([0,1,2,0,2,3]),m.setAttribute("aJA",x(b=>[b.x,b.z,b.dx,b.dz])),m.setAttribute("aJB",x(b=>[b.h,b.up,b.flat,b.w])),m.instanceCount=g.length,this.plain=this.quad.geometry,this.patches=m,this.levels=[[i?1024:512,200,14],[i?2048:1024,1400,160]].map(([b,S,y])=>({rt:d(b,!0),n:b,size:S,step:y,c:new Rt(-1e6,0)})),this.dm=new ye({glslVersion:Ee,uniforms:{tMask:{value:c},tRand:{value:f},uC:{value:new Rt},uS:{value:1},uE:{value:.1}},side:me,vertexShader:`in vec4 aJA, aJB; out vec2 vUv; flat out vec4 vA, vB; uniform vec2 uC; uniform float uS; void main(){ vA = aJA; vB = aJB; vec2 q = position.xy*2.-1.;
        if (aJB.x > 0.) { vec2 d = aJA.zw; q = (aJA.xy + d*mix(-aJB.y-1.,aJB.z+aJB.x*5.+1.,position.x) + vec2(-d.y,d.x)*q.y*(aJB.w+2.6) - uC)/uS*2.; } vUv = q*.5+.5; gl_Position = vec4(q,0.,1.); }`,fragmentShader:`precision highp float; precision highp int; precision highp sampler2D; ${np} uniform vec2 uC; uniform float uS, uE; flat in vec4 vA, vB; ${mp} float h(vec2 p){ return detail(p)+jump(p,vA,vB); } void main(){ vec2 p = uC+(vUv-.5)*uS; float a = h(p); o = vec4(a, (h(p+vec2(uE,0.))-a)/uE, (h(p+vec2(0.,uE))-a)/uE, 1.); }`});let _=new Uint8Array(ke*ke);for(let b=0;b<_.length;b++)_[b]=e.lane.data[b*4];e.lane=null;let M=this.uniforms={...n,tH:{value:l},tG:{value:v.texture},tMask:{value:c},tLight:{value:h},tPhoto:{value:p},tPaved:{value:Bs(vc(e.paved.data),e.paved.w,e.paved.w,hn,sn,o)},tLane:{value:Bs(_,ke,ke,Us,sn,o)},tD0:{value:this.levels[0].rt.texture},tD1:{value:this.levels[1].rt.texture},uD0:{value:new G},uD1:{value:new G}};this.mesh=this.build(i?64:r?10:40),this.pyramid(),this.far=this.buildFar()}pass(t,e){this.quad.material=t;let n=this.r.getRenderTarget();this.r.setRenderTarget(e),this.r.render(this.qs,this.quadCam),this.r.setRenderTarget(n)}build(t){let e=[],n=[],i=t+3,r=c=>Math.min(1,Math.max(0,(c-1)/t));for(let c=0;c<i;c++)for(let h=0;h<i;h++)e.push(r(h),h===0||c===0||h===i-1||c===i-1?1:0,r(c));for(let c=0;c<i-1;c++)for(let h=0;h<i-1;h++){let u=c*i+h;n.push(u,u+i,u+1,u+1,u+i,u+i+1)}let o=new _i;o.setAttribute("position",new Qt(e,3)),o.setIndex(n),this.inst=new Mn(new Float32Array(3*600),3).setUsage(Mi),o.setAttribute("aNode",this.inst);let a=new ye({glslVersion:Ee,uniforms:this.uniforms,vertexShader:`precision highp float; precision highp sampler2D; in vec3 aNode; out vec3 vP; uniform sampler2D tH, tD0, tD1; uniform vec3 uD0, uD1;
      float hh(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${ke-1})), 0).r; }
      vec4 bw(float f){ float a=1.-f; vec4 w; w.x=a*a*a/6.; w.y=(3.*f*f*f-6.*f*f+4.)/6.; w.w=f*f*f/6.; w.z=1.-w.x-w.y-w.w; return w; }
      float base(vec2 p){ vec2 u=p*.5-.5; ivec2 i=ivec2(floor(u)); vec2 f=fract(u); vec4 a=bw(f.x), b=bw(f.y); float s=0.; for(int j=0;j<4;j++){ float r=0.; for(int k=0;k<4;k++) r+=a[k]*hh(i+ivec2(k-1,j-1)); s+=b[j]*r; } return s; }
      void main(){ vec2 p = aNode.xy + position.xz*aNode.z; float y = base(p);
        vec2 a = (p-uD0.xy)/uD0.z, b = (p-uD1.xy)/uD1.z; float fa = 1.-smoothstep(.40,.48,max(abs(a.x),abs(a.y))), fb = 1.-smoothstep(.40,.48,max(abs(b.x),abs(b.y)));
        float lod = max(0., log2(aNode.z/64.)); y += mix(textureLod(tD1,b+.5,lod).r*fb, textureLod(tD0,a+.5,lod).r, fa);
        y -= position.y*(.6+aNode.z*.05); vP = vec3(p.x,y,p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${qe}${Bi} in vec3 vP; out vec4 o; uniform sampler2D tG,tMask,tLight,tPhoto,tD0,tD1,tPaved,tLane; uniform vec3 uD0,uD1;
      void main(){
        vec2 uv = vP.xz/${He}.; vec3 V = uEye-vP; float dist = length(V); V /= dist;
        vec2 g = texture(tG,uv).xy, a = (vP.xz-uD0.xy)/uD0.z, b = (vP.xz-uD1.xy)/uD1.z;
        float fa = 1.-smoothstep(.40,.48,max(abs(a.x),abs(a.y))), fb = 1.-smoothstep(.40,.48,max(abs(b.x),abs(b.y)));
        vec4 d0 = texture(tD0,a+.5), d1 = texture(tD1,b+.5); vec4 D = mix(d1*fb, d0, fa); g += D.yz;
        vec3 m = texture(tMask,uv).rgb, L = texture(tLight,uv).rgb;
        float px = length(fwidth(vP.xz));                                      // metres of snow in one pixel
        // corduroy: ridges the groomer leaves, following the run
        float fine = 1.-smoothstep(.02,.11,px);
        if (m.b > .02 && fine > 0.) { float ln = texture(tLane,uv).r*25.5; vec2 gl = vec2(dFdx(ln),dFdy(ln)); vec2 dx = dFdx(vP.xz), dy = dFdy(vP.xz); float det = dx.x*dy.y-dx.y*dy.x;
          vec2 dl = abs(det) > 1e-9 ? vec2(gl.x*dy.y-gl.y*dx.y, gl.y*dx.x-gl.x*dy.x)/det : vec2(0.); if (length(dl) < 1.6 && ln < 24.) g += dl*cos(ln*6.2832/.16)*.12*fine*smoothstep(.3,.8,m.b); }
        // loose, wind-packed snow everywhere else
        float fine2 = 1.-smoothstep(.05,.5,px); if (fine2 > 0.) { vec2 q = vP.xz*vec2(1.7,2.9); float e=.12; float n0=vn(q)+.5*vn(q*3.1); g += fine2*(1.-m.b*.9)*.085*vec2(vn(q+vec2(e,0.))+.5*vn((q+vec2(e,0.))*3.1)-n0, vn(q+vec2(0.,e))+.5*vn((q+vec2(0.,e))*3.1)-n0)/e; }
        vec3 Nn = normalize(vec3(-g.x,1.,-g.y));
        float steep = length(texture(tG,uv).xy);
        float rn = m.r > .01 || dist < 220. ? fbm(vP.xz*.35+vP.y*.2)*.65+vn(vP.xz*2.3+vP.y)*.35 : .5;
        float rock = smoothstep(.34,.50,m.r+(rn-.5)*.62*smoothstep(.02,.35,m.r)-.10*D.x-.07*uWx.w);
        float NL = dot(Nn,uSun), base = max(dot(normalize(vec3(-texture(tG,uv).x,1.,-texture(tG,uv).y)),uSun),0.);
        float tree = mix(dynShadow(vP+Nn*.01,.00006), L.g, shadowEdge(vP));
        float vis = smoothstep(.12,.88,L.r)*tree;
        float rut = clamp(.5+D.x*.9,0.,1.);                                    // the bottom of a rut sees less sky
        float sky = L.b*mix(1.,.62+.38*rut,smoothstep(.0,.3,m.g))*(.5+.5*Nn.y);
        // snow: bright, slightly blue in shade, light bleeding round the bumps
        float wrap = max(0.,(NL+.10)/1.10);
        vec3 alb = vec3(.93,.95,.975)*(.965+.035*rn);
        vec3 H2 = normalize(V+uSun); float gz = pow(1.-max(dot(Nn,V),0.),4.);
        vec3 c = alb*(SUNC*vis*wrap*.60 + SKYC*sky*(.62+.18*gz) + vec3(.20,.21,.23)*sky*max(0.,1.-Nn.y+.35));
        c += SUNC*vis*(pow(max(dot(Nn,H2),0.),28.)*.10 + pow(max(dot(reflect(-uSun,Nn),V),0.),6.)*.05);
        // ice crystals catching the sun one at a time
        float gl = 1.-smoothstep(5.,46.,dist); if (gl > 0. && vis > .1) { vec2 q = vP.xz*46.; vec2 i = floor(q); float r = h12(i); vec3 mn = normalize(vec3(h12(i+7.1)-.5,.75,h12(i+3.7)-.5)); float s = pow(max(dot(normalize(mn+Nn*.4),H2),0.),240.); c += SUNC*s*step(.80,r)*gl*vis*5.; }
        if (rock > .003) { vec3 ph = pow(texture(tPhoto,uv).rgb,vec3(2.2)); float l = dot(ph,vec3(.33)); vec3 rc = mix(vec3(l),ph,.75)*1.15+.018; rc *= .45+.95*rn;
          float e = .25; vec2 q = vec2(vP.x+vP.z*.4,vP.y*1.3+vP.z*.6); vec2 rg = vec2(fbm(q*.9+vec2(e,0.))-fbm(q*.9),fbm(q*.9+vec2(0.,e))-fbm(q*.9))/e; vec3 rnl = normalize(vec3(-g.x-rg.x*1.5,1.-rg.y,-g.y-rg.y*1.3));
          c = mix(c, rc*(SUNC*vis*max(dot(rnl,uSun),0.)+SKYC*sky*.8), rock); }
        float pv = texture(tPaved,uv).r; if (pv > .01) c = mix(c, (vec3(.13,.135,.15)+.22*rn)*(SUNC*vis*max(base,.2)*.6+SKYC*sky*.7), smoothstep(.25,.7,pv+(rn-.5)*.5)*.85);
        // snow snaking over the ground when it blows
        if (uWx.z > .01 && dist < 160.) { vec2 w = vec2(dot(vP.xz,vec2(.94,.34)),dot(vP.xz,vec2(-.34,.94))); float bend = vn(w*.05)*5.; float sn = vn(vec2(w.x*.10-uTime*1.7,w.y*.75+bend))*.6+vn(vec2(w.x*.33-uTime*4.6,w.y*2.1+bend*2.))*.4; c = mix(c, vec3(.97,.98,1.)*(SUNC*.3+SKYC*.92), smoothstep(.50,.80,sn)*uWx.z*.75*(1.-smoothstep(60.,160.,dist))); }
        o = vec4(film(haze(c,vP)),1.); }`}),l=new he(o,a);return l.frustumCulled=!1,l}pyramid(){let t=this.w.height,e=ke>>4,n=new Float32Array(e*e).fill(1e9),i=new Float32Array(e*e).fill(-1e9);for(let r=0;r<ke;r++)for(let o=0;o<ke;o++){let a=(r>>4)*e+(o>>4),l=t[r*ke+o];l<n[a]&&(n[a]=l),l>i[a]&&(i[a]=l)}for(this.pyr=[{n:e,lo:n,hi:i}];e>1&&!(e&1);){let r=this.pyr.at(-1),o=e/2,a=new Float32Array(o*o),l=new Float32Array(o*o);for(let c=0;c<o;c++)for(let h=0;h<o;h++){let u=2*c*e+2*h;a[c*o+h]=Math.min(r.lo[u],r.lo[u+1],r.lo[u+e],r.lo[u+e+1]),l[c*o+h]=Math.max(r.hi[u],r.hi[u+1],r.hi[u+e],r.hi[u+e+1])}e=o,this.pyr.push({n:e,lo:a,hi:l})}}update(t,e,n){this.levels.forEach((h,u)=>{if(Math.max(Math.abs(e.x-h.c.x),Math.abs(e.z-h.c.y))<h.step)return;let p=h.size/h.n*8;h.c.set(Math.round(e.x/p)*p,Math.round(e.z/p)*p),this.dm.uniforms.uC.value.copy(h.c),this.dm.uniforms.uS.value=h.size,this.dm.uniforms.uE.value=h.size/h.n,this.quad.geometry=this.patches,this.pass(this.dm,h.rt),this.quad.geometry=this.plain,this.uniforms["uD"+u].value.set(h.c.x,h.c.y,h.size)});let i=0,r=this.inst.array,o=new Vn,a=(h,u,p)=>{let f=32<<h,d=this.pyr[h],v=p*d.n+u,m=u*f,g=p*f,x=d.lo[v]-4,_=d.hi[v]+4;if(o.min.set(m,x,g),o.max.set(m+f,_,g+f),!n.intersectsBox(o))return;let M=Math.hypot(Math.max(m-t.x,0,t.x-m-f),Math.max(x-t.y,0,t.y-_),Math.max(g-t.z,0,t.z-g-f));if(h&&M<f*1.7){for(let b=0;b<4;b++)a(h-1,2*u+(b&1),2*p+(b>>1));return}i<600&&(r[i*3]=m,r[i*3+1]=g,r[i*3+2]=f,i++)},l=this.pyr.length-1,c=this.pyr[l].n;for(let h=0;h<c;h++)for(let u=0;u<c;u++)a(l,u,h);this.mesh.geometry.instanceCount=i,this.inst.needsUpdate=!0}buildFar(){let t=this.w.info.far,e=t.n,n=this.w.far,i=e/2,r=new Float32Array(i*i*3),o=new Float32Array(i*i*3),a=[],l=(u,p)=>n[Math.min(e-1,Math.max(0,p))*e+Math.min(e-1,Math.max(0,u))];for(let u=0;u<i;u++)for(let p=0;p<i;p++){let f=(u*i+p)*3,d=2*p,v=2*u;r[f]=t.x+(d+.5)*t.cell,r[f+1]=l(d,v),r[f+2]=t.z+(v+.5)*t.cell;let m=(l(d+1,v)-l(d-1,v))/80,g=(l(d,v+1)-l(d,v-1))/80,x=Math.hypot(m,1,g);o[f]=-m/x,o[f+1]=1/x,o[f+2]=-g/x}for(let u=0;u<i-1;u++)for(let p=0;p<i-1;p++){let f=u*i+p,d=r[f*3],v=r[f*3+2];d>90&&d<He-170&&v>90&&v<He-170||a.push(f,f+i,f+1,f+1,f+i,f+i+1)}let c=new Ae;c.setAttribute("position",new je(r,3)),c.setAttribute("normal",new je(o,3)),c.setIndex(a);let h=new he(c,new ye({glslVersion:Ee,uniforms:this.shared,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${qe} in vec3 vP, vN; out vec4 o; void main(){
      if (vP.x>8.&&vP.x<${He-8}.&&vP.z>8.&&vP.z<${He-8}.) discard; float n = fbm(vP.xz*.012), n2 = fbm(vP.xz*.05+9.); vec3 N = normalize(vN+vec3(n2-.5,0.,n-.5)*.35); float NL = max(dot(N,uSun),0.), st = 1.-vN.y;
      float forest = (1.-smoothstep(3380.,3560.,vP.y+(n-.5)*340.))*smoothstep(.16,.34,n2+.14), rock = smoothstep(.20,.36,st+(n2-.5)*.32);
      vec3 a = mix(vec3(.93,.95,.97),vec3(.17,.155,.14),rock); a = mix(a,mix(vec3(.028,.05,.04),vec3(.35,.4,.42),smoothstep(.55,.75,n2)),forest*.94);
      o = vec4(film(haze(a*(SUNC*NL*.6+SKYC*.62),vP)),1.); }`}));return h.frustumCulled=!1,h}};function gp(s){let t=new he(new wo(1,48,24),new ye({glslVersion:Ee,side:bn,depthWrite:!1,depthTest:!1,uniforms:s,vertexShader:"out vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:`${qe} in vec3 vD; out vec4 o; void main(){
    vec3 d = normalize(vD); vec3 c = skyBase(d); if (d.y > .02) { vec2 p = d.xz/(d.y+.12)*1.5+uTime*.0012; float w = fbm(p*vec2(1.,2.3)+fbm(p*1.7)*1.4), k = smoothstep(.50,.92,w)*smoothstep(.02,.22,d.y); c = mix(c, mix(vec3(1.32,1.34,1.4)+.5*pow(max(dot(d,uSun),0.),12.),c*(.72+.4*w),uWx.x), max(k*.62,uWx.x)*(1.-smoothstep(.002,.012,uWx.y)*.85)); }
    float s = dot(d,uSun); c += vec3(1.,.93,.8)*(smoothstep(.99985,.99994,s)*60.+pow(max(s,0.),1400.)*7.)*pow(1.-uWx.x,3.); o = vec4(film(c),1.); }`}));return t.frustumCulled=!1,t.renderOrder=-10,t}function gy(){let e=document.createElement("canvas");e.width=512,e.height=1024;let n=e.getContext("2d"),i=5,r=()=>(i=i*16807%2147483647)/2147483647,o=(u,p)=>{n.strokeStyle=p?"#6d6660":"#3a2c22",n.lineCap="round";for(let d=1022;d>24;d-=8)n.lineWidth=2+11*(d/1024),n.beginPath(),n.moveTo(u,d),n.lineTo(u,d-9),n.stroke();let f=p?34:74;for(let d=0;d<f;d++){let v=d/f,m=14+v*(1024*(p?.8:.93)),g=(p?60*r():6+104*Math.pow(v,.72)*(.72+.38*r()))+3;for(let x=0;x<(p?2:7);x++){let _=x%2?1:-1,M=g*(x<2?1:.35+.6*r()),b=M*(p?.1:.34+.2*r()),S=m+(r()-.5)*12;if(p){n.lineWidth=2.2,n.strokeStyle="#77706a",n.beginPath(),n.moveTo(u,S),n.quadraticCurveTo(u+_*M*.5,S-4,u+_*M,S+b),n.stroke();continue}let y=Math.max(3,M/3.2|0);for(let w=0;w<=y;w++){let E=w/y,A=u+_*M*E,P=S+b*E*E,L=11*(1-E*.55)+3,I=18+30*r()*(.5+E*.5);n.strokeStyle=`rgb(${I*.72|0},${I*1.22|0},${I*.88|0})`,n.lineWidth=1.9;for(let O=0;O<3;O++)n.beginPath(),n.moveTo(A,P),n.lineTo(A+_*L*(.3+.5*r()),P+L*(r()*1.25-.15)),n.stroke()}if(r()<.3)for(let w=1;w<=y;w++){let E=w/y;r()<.45||(n.fillStyle=`rgba(${225+25*r()|0},${233+20*r()|0},250,.95)`,n.beginPath(),n.ellipse(u+_*M*E,S+b*E*E-2,3.4+2.6*r(),1.8+1.7*r(),_*.35*E,0,7),n.fill())}}}};o(128,!1),o(384,!0);let a=n.getImageData(0,0,512,1024),l=a.data,c=new Uint8Array(l);for(let u=0;u<l.length;u+=4)if(!c[u+3]){let p=u/4%512;l[u]=p<256?38:110,l[u+1]=p<256?56:104,l[u+2]=p<256?48:98,l[u+3]=0}let h=new Ki(new Uint8Array(l.buffer),512,1024,hn,sn);return h.generateMipmaps=!0,h.minFilter=Gn,h.magFilter=nn,h.anisotropy=4,h.needsUpdate=!0,h}var xp=s=>`${qe}${s?Bi:""} in vec2 vU; in vec3 vP, vN; in float vH, vV, vSeed; out vec4 o; uniform sampler2D tTree;
  void main(){ vec4 t = texture(tTree, vU); float a = t.a; ${s?"":"vec2 dt = fwidth(vU)*vec2(512.,1024.); a *= 1.+min(1.6,max(dt.x,dt.y)*.10);"} if (a < .36) discard;
  ${s?"float fd = length(vP-uEye); if (fd < 2.6 && h12(gl_FragCoord.xy) > fd/2.6) discard;":""}
  vec3 c = pow(t.rgb, vec3(2.2)); c *= .82+.36*vSeed; float snow = smoothstep(.35,.6,c.b); { float f = uWx.w*smoothstep(.25,.75,vn(vU*vec2(60.,90.)+vSeed*9.)+.25*vH); c = mix(c, vec3(.80,.84,.90), f*.62); snow = max(snow,f); }
  float nl = dot(normalize(vN),uSun), self = mix(.38,1.,smoothstep(0.,.75,vH)); float vis = vV*${s?"mix(dynShadow(vP,.0035), 1., shadowEdge(vP))":"1."};
  vec3 lit = SUNC*vis*max(0.,nl*.62+.38)*self*mix(.95,.6,snow) + SKYC*(.42+.45*vH);
  float rim = pow(max(dot(normalize(vP-uEye),uSun),0.),6.); lit += SUNC*vis*rim*.35*(1.-snow);
  o = vec4(film(haze(c*lit,vP)),1.); }`,_c=class{constructor(t,e,n,i){this.w=t,this.group=new Je,this.near=i?120:75,this.max=i?2600:1100;let r=this.u={...e,tTree:{value:gy()},uNear:{value:this.near},tLight:n},o=t.info.trees,a=this.ty=new Float32Array(o);for(let y=0;y<o;y++)a[y]=t.base(t.tx[y],t.tz[y])-.25;let l=new Ae;l.setAttribute("position",new Qt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),l.setIndex([0,1,2,0,2,3]);let c=new ye({glslVersion:Ee,side:me,uniforms:r,vertexShader:`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear; uniform sampler2D tLight;
      void main(){ float h = aT.w, d = distance(uEye.xz, aT.xz); vec2 f = normalize(uEye.xz-aT.xz+1e-3); vec2 r = vec2(f.y,-f.x); vSeed = fract(aT.x*7.31+aT.z*3.17); float fl = vSeed > .5 ? 1. : -1.;
        vec3 p = vec3(aT.x,aT.y,aT.z); float w = h*(.40+.12*vSeed)+.5; p.xz += r*position.x*w; p.y += position.y*h; vP = p; vN = normalize(vec3(r.x*position.x*1.6+f.x*.7,.45,r.y*position.x*1.6+f.y*.7)); vH = position.y;
        vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${He}.,0.).r); vU = vec2((position.x*fl*.98+.5)*.5+aK*.5, 1.-position.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); if (d < uNear) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:xp(!1)}),h=256,u=He/h,p=Array.from({length:u*u},()=>[]);for(let y=0;y<o;y++)p[Math.min(u-1,t.tz[y]/h|0)*u+Math.min(u-1,t.tx[y]/h|0)].push(y);let f=o>7e5;if(this.keep=i?[[2200,.5]]:f?[[2600,.25],[1100,.5]]:[[1500,.5]],this.thin=f||!i&&o>3e5,this.thin)for(let y of p)y.sort((w,E)=>(Math.imul(w,2654435761)>>>0)-(Math.imul(E,2654435761)>>>0));for(let y of p){if(!y.length)continue;let w=new Float32Array(y.length*4),E=new Float32Array(y.length),A=new Vn;y.forEach((I,O)=>{w.set([t.tx[I],a[I],t.tz[I],t.th[I]],O*4),E[O]=t.tdead[I],A.expandByPoint(new G(t.tx[I],a[I],t.tz[I])),A.expandByPoint(new G(t.tx[I],a[I]+t.th[I],t.tz[I]))});let P=new _i;P.index=l.index,P.setAttribute("position",l.attributes.position),P.setAttribute("aT",new Mn(w,4)),P.setAttribute("aK",new Mn(E,1)),P.instanceCount=y.length,P.boundingSphere=A.getBoundingSphere(new Kn),P.boundingSphere.radius+=6;let L=new he(P,c);this.group.add(L),(this.cards||=[]).push(L)}let d=[],v=[],m=[],g=[],x=(y,w,E)=>(d.push(...y),v.push(...w),m.push(...E),d.length/3-1);for(let y=0;y<4;y++){let w=y*Math.PI/4,E=Math.cos(w),A=Math.sin(w),P=[[-.5,0],[.5,0],[.5,1],[-.5,1]].map(([L,I])=>x([L*E,I,L*A],[(L*.98+.5)*.5,1-I],[L*E*1.8,.5,L*A*1.8]));g.push(P[0],P[1],P[2],P[0],P[2],P[3])}let _=9,M=()=>(_=_*16807%2147483647)/2147483647;for(let y=0;y<64;y++){let w=Math.pow((y+.5)/64,.8),E=y*2.39996,A=.93-.84*w,P=(.06+.44*Math.pow(w,.75))*(.8+.4*M()),L=P*.38,I=.075+.1*w,O=Math.cos(E),z=Math.sin(E),B=.3+.6*M(),k=(N,X,$)=>[O*N-z*X,A-$,z*N+O*X],T=[O*.7,.75,z*.7],F=[x(k(0,-I*.4,0),[.25,B-.05],T),x(k(0,I*.4,0),[.25,B+.05],T),x(k(P*.6,I*.6,L*.4),[.25+.13,B+.05],T),x(k(P*.6,-I*.6,L*.4),[.25+.13,B-.05],T),x(k(P,I*.35,L),[.25+.205,B+.05],T),x(k(P,-I*.35,L),[.25+.205,B-.05],T)];g.push(F[0],F[1],F[2],F[0],F[2],F[3],F[3],F[2],F[4],F[3],F[4],F[5])}for(let y=0;y<=6;y++){let w=y/6*Math.PI*2,E=Math.cos(w),A=Math.sin(w);if(x([E*.035,-.03,A*.035],[.25,.97],[E,.1,A]),x([E*.012,.7,A*.012],[.25,.97],[E,.1,A]),y){let P=d.length/3-4;g.push(P,P+1,P+3,P,P+3,P+2)}}let b=new _i;b.setAttribute("position",new Qt(d,3)),b.setAttribute("uv",new Qt(v,2)),b.setAttribute("normal",new Qt(m,3)),b.setIndex(g),this.a=new Mn(new Float32Array(this.max*4),4).setUsage(Mi),this.k=new Mn(new Float32Array(this.max),1).setUsage(Mi),b.setAttribute("aT",this.a),b.setAttribute("aK",this.k),b.instanceCount=0;let S=`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear, uTime; uniform sampler2D tLight;
      void main(){ vSeed = fract(aT.x*7.31+aT.z*3.17); float h = aT.w, w = h*(.40+.12*vSeed)+.5, a = vSeed*6.283; mat2 m = mat2(cos(a),sin(a),-sin(a),cos(a)); vec3 q = position; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz;
        vec3 p = vec3(aT.x+q.x*w, aT.y+q.y*h, aT.z+q.z*w); p.xz += q.y*q.y*h*.006*vec2(sin(uTime*1.3+vSeed*9.),cos(uTime*1.1+vSeed*5.)); vP = p; vH = clamp(length(position.xz)*1.6+position.y*.35,0.,1.); vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/${He}.,0.).r); vU = vec2(uv.x+aK*.5,uv.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); `;this.nearMesh=new he(b,new ye({glslVersion:Ee,side:me,uniforms:r,vertexShader:S+"if (distance(uEye.xz, aT.xz) >= uNear) gl_Position = vec4(2.,2.,2.,1.); }",fragmentShader:xp(!0)})),this.nearMesh.frustumCulled=!1,this.group.add(this.nearMesh),this.caster=new he(b,new ye({glslVersion:Ee,side:me,uniforms:{...r,uTime:e.uTime},vertexShader:S+"}",fragmentShader:"precision highp float; in vec2 vU; uniform sampler2D tTree; out vec4 o; void main(){ if (texture(tTree,vU).a < .36) discard; o = vec4(1.); }"})),this.caster.frustumCulled=!1,this.cx=1e9,this.cz=0}update(t){if(this.thin)for(let r of this.cards){let o=r.geometry,a=o.boundingSphere,l=o.attributes.aK.count,c=Math.hypot(a.center.x-t.x,a.center.z-t.z),h=this.keep.find(u=>c>u[0]);o.instanceCount=h?Math.ceil(l*h[1]):l}if(this.reach)for(let r of this.cards){let o=r.geometry.boundingSphere;r.visible=Math.hypot(o.center.x-t.x,o.center.z-t.z)<this.reach+o.radius}if(Math.hypot(t.x-this.cx,t.z-this.cz)<8)return;this.cx=t.x,this.cz=t.z;let e=this.w,n=this.near+9,i=[];e.eachTree(t.x,t.z,n,r=>{let o=(e.tx[r]-t.x)**2+(e.tz[r]-t.z)**2;o<n*n&&i.push([o,r])}),i.length>this.max?(i.sort((r,o)=>r[0]-o[0]),i.length=this.max,this.u.uNear.value=Math.max(30,Math.sqrt(i.at(-1)[0])-9)):this.u.uNear.value=this.near,i.forEach(([,r],o)=>{this.a.array.set([e.tx[r],this.ty[r],e.tz[r],e.th[r]],o*4),this.k.array[o]=e.tdead[r]}),this.a.needsUpdate=this.k.needsUpdate=!0,this.nearMesh.geometry.instanceCount=i.length}};var Ru=(s,t)=>(s>>4)*1024+(t>>4);function yp(s){let t=s.info,e={spans:[],poles:[],signs:[],posts:[],rails:[],gates:[],grid:new Map,m:0},n=(d,v)=>d>6&&v>6&&d<He-6&&v<He-6,i=(d,v,m,g)=>m.some(x=>x.some((_,M)=>M&&xy(d,v,x[M-1],_)<g*g)),r=t.lifts.map(d=>d.line),o=t.buildings.map(d=>[...d.p,d.p[0]]),a=(d,v,m)=>{let g={a:d,b:v,kind:m},x=Math.ceil(Math.hypot(v[0]-d[0],v[1]-d[1])/6);for(let _=0;_<=x;_++){let M=Ru(d[0]+(v[0]-d[0])*_/x,d[1]+(v[1]-d[1])*_/x),b=e.grid.get(M);b||e.grid.set(M,b=[]),b.includes(g)||b.push(g)}return g},l=(d,v)=>{let m=[];for(let g=1;g<d.length;g++){let x=d[g-1],_=d[g],M=Math.max(1,Math.round(Math.hypot(_[0]-x[0],_[1]-x[1])/v));for(let b=g>1?1:0;b<=M;b++)m.push([x[0]+(_[0]-x[0])*b/M,x[1]+(_[1]-x[1])*b/M])}return m},c=(d,v)=>t.runs.some(m=>m.line.some((g,x)=>{if(!x)return!1;let _=m.line[x-1],M=g[0]-_[0],b=g[1]-_[1],S=v[0]-d[0],y=v[1]-d[1],w=M*y-b*S;if(!w)return!1;let E=((d[0]-_[0])*y-(d[1]-_[1])*S)/w,A=((d[0]-_[0])*b-(d[1]-_[1])*M)/w;return E>=0&&E<=1&&A>-.35&&A<1.35})),h=(d,v,m)=>{let g=null,x=0;for(let[_,M]of l(d,8)){if(g&&Math.hypot(_-g[0],M-g[2])<.05)continue;let b=Math.hypot(...s.slope(_,M,3));if(!n(_,M)||b>1.35||i(_,M,o,5)||i(_,M,r,7)||v&&i(_,M,t.roads,12)){g=null;continue}let y=s.y(_,M),w=[_,y,M];if(e.poles.push(w),g&&!c([g[0],g[2]],[_,M])&&(e.spans.push([g,w]),a([g[0],g[2]],[_,M],"rope"),e.m+=Math.hypot(_-g[0],M-g[2]),v&&++x%8===4)){let E=_-g[0],A=M-g[2],P=Math.hypot(E,A),L=(_+g[0])/2,I=(M+g[2])/2,O=-A/P,z=E/P;m(L+O*3,I+z*3)||(O=-O,z=-z),e.signs.push([L,(y+g[1])/2,I,Math.atan2(O,z)])}g=w}},u=t.boundary,p=[...u,u[0]],f=(d,v)=>{let m=!1;for(let g=0,x=u.length-1;g<u.length;x=g++)u[g][1]>v!=u[x][1]>v&&d<(u[x][0]-u[g][0])*(v-u[g][1])/(u[x][1]-u[g][1])+u[g][0]&&(m=!m);return m};e.inside=f,h(p,!0,f);for(let d of t.ropes)h(d,!1);for(let d of t.gates)e.gates.push(d.map(([v,m])=>[v,s.y(v,m),m]));for(let d of t.fences){let v=null;for(let[m,g]of l(d,2.4)){if(!n(m,g)){v=null;continue}let x=[m,s.y(m,g),g];e.posts.push(x),v&&!c([v[0],v[2]],[m,g])&&(e.rails.push([v,x]),a([v[0],v[2]],[m,g],"fence")),v=x}}return e.cross=(d,v,m,g)=>{for(let x of new Set([Ru(d,v),Ru(m,g)]))for(let _ of e.grid.get(x)||[]){let{a:M,b}=_,S=m-d,y=g-v,w=b[0]-M[0],E=b[1]-M[1],A=S*E-y*w;if(Math.abs(A)<1e-9)continue;let P=((M[0]-d)*E-(M[1]-v)*w)/A,L=((M[0]-d)*y-(M[1]-v)*S)/A;if(P>=0&&P<=1&&L>=0&&L<=1){let I=Math.hypot(w,E),O=-E/I,z=w/I;return O*S+z*y>0&&(O=-O,z=-z),{kind:_.kind,nx:O,nz:z}}}return null},e}function xy(s,t,e,n){let i=n[0]-e[0],r=n[1]-e[1],o=Math.min(1,Math.max(0,((s-e[0])*i+(t-e[1])*r)/(i*i+r*r||1)));return(s-e[0]-i*o)**2+(t-e[1]-r*o)**2}var vp=1.12;function _p(s,t,e){let n=s.ropes,i=new Je,r=In(t,e),o=(b,S)=>{let y=new Ni(b,r,Math.max(1,S.length));return y.count=S.length,S.forEach((w,E)=>y.setMatrixAt(E,w)),y.frustumCulled=!1,i.add(y),y},a=Be([[Ce(.017,.021,2.1,6),"#c9a767",gt(0,.55,0)],[Ce(.024,.024,.22,6),"#e4561b",gt(0,1.5,0)],...[.2,.6,1].map(b=>[Ce(.024,.024,.02,6),"#8f7340",gt(0,b,0)])]),l=o(a,n.poles.map((b,S)=>gt(b[0],b[1],b[2],Math.sin(S*12.9)*.06,S,Math.sin(S*7.7)*.06))),c=(b,S,y,w,E=5)=>Array.from({length:E+1},(A,P)=>{let L=P/E;return[b[0]+(S[0]-b[0])*L,b[1]+(S[1]-b[1])*L+y-4*L*(1-L)*w,b[2]+(S[2]-b[2])*L]});i.add(Eu(n.spans.map(([b,S],y)=>c(b,S,vp,.16+y*7%5*.025)),t,.0075,[.85,.3,.02]));let h=[],u=[];n.spans.forEach(([b,S],y)=>{let w=Math.max(2,Math.round(Math.hypot(b[0]-S[0],b[2]-S[2])/1.6)),E=.16+y*7%5*.025,A=Math.hypot(S[0]-b[0],S[2]-b[2])||1,P=(S[0]-b[0])/A*.05,L=(S[2]-b[2])/A*.05;for(let I=0;I<w;I++){let O=(I+.5)/w,z=b[0]+(S[0]-b[0])*O,B=b[1]+(S[1]-b[1])*O+vp-4*O*(1-O)*E,k=b[2]+(S[2]-b[2])*O,T=.26+I*3%4*.03;for(let[F,N]of[[-1,0],[1,0],[.8,1],[-1,0],[.8,1],[-.8,1]])h.push(z+P*F,B-T*N,k+L*F),u.push(N,y*3.7+I*1.3)}});let p=new Ae;p.setAttribute("position",new Qt(h,3)),p.setAttribute("uv",new Qt(u,2));let f=new he(p,new ye({glslVersion:Ee,side:me,uniforms:t,vertexShader:"uniform float uTime; out vec3 vP; void main(){ vP = position; float w = sin(uTime*5.+uv.y*9.)+.6*sin(uTime*8.3+uv.y*5.); vP += vec3(.10+.05*w,.05+.02*w,.07*w)*uv.x; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${qe} in vec3 vP; out vec4 o; void main(){ vec3 n = normalize(cross(dFdx(vP),dFdy(vP))); o = vec4(film(haze(vec3(.95,.24,.02)*(SUNC*(.18+.55*abs(dot(n,uSun)))+SKYC*.7),vP)),1.); }`}));f.frustumCulled=!1,i.add(f);let d=n.signs.map(([b,S,y,w])=>["SKI AREA|BOUNDARY",b+Math.sin(w)*.05,S+1.02,y+Math.cos(w)*.05,w,1.5]),v=[];for(let[b,S]of n.gates){let y=[(b[0]+S[0])/2,(b[1]+S[1])/2,(b[2]+S[2])/2],w=Math.hypot(S[0]-b[0],S[2]-b[2]),E=Math.atan2(-(S[2]-b[2]),S[0]-b[0]);for(let A of[b,S])v.push([Ce(.07,.07,3.4,10),"#5b4630",gt(A[0],A[1]+1.3,A[2])]);v.push([tt(w+.3,.12,.1),"#5b4630",gt(y[0],y[1]+2.95,y[2],0,E)]);for(let A of[0,Math.PI])d.push(["OPEN|ACCESS GATE",y[0]+Math.sin(E+A)*.08,y[1]+2.55,y[2]+Math.cos(E+A)*.08,E+A,Math.min(2.6,w*.8)])}if(v.length){let b=new he(Be(v),r);b.frustumCulled=!1,i.add(b),i.solid2=b}d.length&&i.add(zs(d,t,e,{"SKI AREA|BOUNDARY":{bg:"#d8401a",fg:"#fff"},"OPEN|ACCESS GATE":{bg:"#1d7a45",fg:"#fff"}}));let m=Be([[tt(.11,1.7,.11),"#6d5a45",gt(0,.45,0)]]),g=o(m,n.posts.map((b,S)=>gt(b[0],b[1],b[2],0,S*.3,Math.sin(S*5.1)*.03))),x=Be([.42,.8,1.16].map(b=>[tt(1,.14,.035),"#8a7459",gt(0,b,0)])),_=n.rails.map(([b,S])=>{let y=new G(S[0]-b[0],S[1]-b[1],S[2]-b[2]),w=y.length(),E=Math.atan2(-y.z,y.x);return gt((b[0]+S[0])/2,(b[1]+S[1])/2,(b[2]+S[2])/2,0,E,Math.asin(y.y/w)).scale(new G(w+.1,1,1))}),M=o(x,_);return i.solid=[l,g,M,...i.solid2?[i.solid2]:[]],i}var vy=Math.PI*2,Pu=(s,t,e)=>Math.min(e,Math.max(t,s)),On=(s,t,e)=>s+(t-s)*e,Yo=s=>(s=Pu(s,0,1),s*s*(3-2*s)),yy=.105,_y=-.17,Mp=1.7,bp=3.7,My=s=>.72+.3*Math.abs(s),Lu=(s,t=0)=>Math.max(Math.abs(s)/My(s),.95*Math.min(1,Math.abs(t)))*(s<0?-1:1),Iu=(s,t)=>{let e=t>0?yy:_y;return[Math.sin(t)*e,s+e-Math.cos(t)*e]};function Sp(s,t,e=0){let n=Math.abs(Lu(t,e)),i=Yo((Math.abs(t)-2)/1.4),r=On(.61,.37,i),o=n?r*Math.abs(t)/n/2:0,a=Pu(o/.3,0,1),l=.3*a*(1-i*.75),c=-On(.56,.74,i)*a;if(s-=Math.floor(s),s<r){let _=s/r,M=_<.16?l*(1-Yo(_/.16)):_>.55?c*Yo((_-.55)/.45)**1.3:0;return[...Iu(On(-o,o,_),M),M]}let h=(s-r)/(1-r),u=Iu(o,c),p=Iu(-o,l),f=n?(1-r)/n*Math.abs(t):0,d=2*h**3-3*h*h+1,v=h**3-2*h*h+h,m=-2*h**3+3*h*h,g=h**3-h*h,x=On(.055+.035*a,.23,i)*Math.sin(Math.PI*h**On(.8,.62,i));return[d*u[0]+m*p[0]+x,d*u[1]+m*p[1]+(v+g)*f*.8,h<.72?On(c,l,Yo(h/.72))-i*.45*Math.sin(Math.PI*Pu(h/.7,0,1)):l]}function wp(s,t,e=0){let n=Yo((Math.abs(t)-2)/1.4),i=Math.min(1,Math.abs(t)/1.2+Math.abs(e)*.4),r=(o,a)=>Math.cos(vy*o*(s-a));return{run:n,drop:On(.018*i,.072,n),bob:On(.018*i*r(2,.3),-.042*r(2,.185),n),sway:-On(.03,.012,n)*i*r(1,.3),yaw:-On(.13,.16,n)*i*r(1,.02),tilt:-On(.05,.06,n)*i*r(1,.3),chest:On(.15,.24,n)*i*r(1,.04),pitch:-On(.05+.02*i,.23,n)-.018*i*r(2,.1),swing:[-1,1].map(o=>o*On(.46*i,.78,n)*r(1,.03)),bend:[-1,1].map(o=>On(.3+.26*i*Math.max(0,o*r(1,.05)),1.55+.22*o*r(1,.05),n))}}var Pn=(s=0,t=0,e=0)=>new G(s,t,e),Lr=Pn(),vn=1/120;var Tp=[.13,.13,.14,.08,.08,.06,.06,.05,.05,.11,.11,.07,.07,.09,.09],Vs=[3,4,1.4,1.4,1.4,.7,.7,.5,.5,2,2,1.2,1.2,1.3,1.3],Ap=[[0,.95,0],[0,1.42,0],[0,1.7,-.01],[-.185,1.43,0],[.185,1.43,0],0,0,0,0,[-.095,.93,0],[.095,.93,0]].map(s=>s&&Pn(...s)),Sy=[[0,1,1],[0,9,1],[0,10,1],[9,10,1],[1,3,1],[1,4,1],[3,4,1],[3,9,.25],[4,10,.25],[3,10,.25],[4,9,.25],[1,2,1],[2,3,.4],[2,4,.4]],wy=[[3,5,.29],[4,6,.29],[5,7,.265],[6,8,.265],[9,11,.41],[10,12,.41],[11,13,.4063],[12,14,.4063]],Ty=[[3,7,.22],[4,8,.22],[9,13,.34],[10,14,.34],[11,12,.17],[13,14,.19],[5,1,.22],[6,1,.22],[7,0,.2],[8,0,.2],[7,1,.2],[8,1,.2],[2,11,.28],[2,12,.28],[2,7,.16],[2,8,.16],[2,9,.5],[2,10,.5],[11,1,.28],[12,1,.28]],Mc=class{constructor(t,e,n,i,r=1,o=null,a=Math.random){this.w=i,this.k=r,this.s=e,this.acc=0,this.t=0,this.p=t.map(f=>f.clone()),this.q=this.p.map(f=>f.clone());let l=Pn(e.vx,e.vy,e.vz),c=l.length(),h=Pn(-e.vz,0,e.vx);h.lengthSq()<.01&&h.set(1,0,0),h.normalize();let u=h.multiplyScalar(-Math.min(3,.8+n*.1+c*.05)).add(Pn((a()-.5)*.8,(a()-.5)*2,(a()-.5)*.8)),p=this.p[13].clone().add(this.p[14]).multiplyScalar(.5).lerp(this.p[0],.45);this.p.forEach((f,d)=>{let v=Pn().crossVectors(u,Lr.copy(f).sub(p)).add(l);d>4&&d<9&&v.add(Pn(a()-.5,a()*.8,a()-.5).multiplyScalar(.9)),this.q[d].addScaledVector(v,-vn)}),this.off=n>8||c>13,this.skis=[0,1].map(f=>{let d=o[f],v=Pn(0,.02,-.8).applyMatrix4(d),m=Pn(0,.02,.9).applyMatrix4(d),g=Pn(0,1,0).transformDirection(d),x=()=>(a()-.5)*2,_=l.clone().multiplyScalar(.75+a()*.35).add(Pn(x()*.4,.3+a()*.5,x()*.4)),M=Pn(x()*.7,x()*.7,x()*.7);return{p:[v,m],q:[v,m].map((b,S)=>b.clone().addScaledVector(_.clone().addScaledVector(M,S?1:-1),-vn)),up:g,len:v.distanceTo(m),at:this.off?.03+f*.16+a()*.12:1e9}}),this.tips=[0,1].map(f=>{let d=this.p[7+f].clone().add(Pn(0,-.7,.6));return{p:d,q:d.clone().addScaledVector(l,-vn)}})}ground(t,e,n,i){let r=this.w.y(t.x,t.z);if(t.y-n>r)return!1;let o=this.w.normal(t.x,t.z,.4),a=(r+n-t.y)*o[1];t.x+=o[0]*a,t.y+=o[1]*a,t.z+=o[2]*a;let l=t.x-e.x,c=t.y-e.y,h=t.z-e.z,u=l*o[0]+c*o[1]+h*o[2];l-=u*o[0],c-=u*o[1],h-=u*o[2];let p=Math.hypot(l,c,h),f=p?Math.min(1,i*Math.max(a,9.8*vn*vn)*1.3/p):0;return e.x+=l*f+o[0]*u*.85,e.y+=c*f+o[1]*u*.85,e.z+=h*f+o[2]*u*.85,!0}stick(t,e,n,i,r=1,o=1){let a=Lr.subVectors(e,t),l=a.length()||1e-6,c=(l-n)/l*i,h=r+o;t.addScaledVector(a,c*r/h),e.addScaledVector(a,-c*o/h)}step(t){for(this.acc=Math.min(.08,this.acc+t);this.acc>=vn;)this.acc-=vn,this.sub()}sub(){let{p:t,q:e,s:n,w:i}=this,r=this.k;this.t+=vn;let o=9.81*vn*vn,a=0,l=Pn(),c=Pn();t.forEach((d,v)=>{a+=Vs[v],l.addScaledVector(d,Vs[v]),c.addScaledVector(Lr.subVectors(d,e[v]),Vs[v])}),l.divideScalar(a),c.divideScalar(a);let h=(n.vx*vn-c.x)*10*vn+(n.x-l.x)*30*vn*vn,u=(n.vz*vn-c.z)*10*vn+(n.z-l.z)*30*vn*vn,p=(.4+.6*Math.min(1,this.t/.8))*.022;t.forEach((d,v)=>{let m=e[v],g=d.x,x=d.y,_=d.z,M=g-m.x,b=x-m.y,S=_-m.z;d.x+=c.x+(M-c.x)*(.997-p)+h,d.y+=c.y+(b-c.y)*(.997-p)-o,d.z+=c.z+(S-c.z)*(.997-p)+u,m.set(g,x,_)});let f=[];i.eachTree(l.x,l.z,2.2,d=>{f.push([i.tx[d],i.tz[d],.16+i.th[d]*.012])});for(let d=0;d<7;d++){if(d<6)for(let[m,g,x]of f){let _=l.x-m,M=l.z-g,b=Math.hypot(_,M)||1;t.forEach((S,y)=>{let w=S.x-m,E=S.z-g,A=Math.hypot(w,E),P=x+Tp[y];A<P&&(S.x+=_/b*(P-A),S.z+=M/b*(P-A))})}for(let[m,g,x]of Sy)this.stick(t[m],t[g],Ap[m].distanceTo(Ap[g])*r,x,1/Vs[m],1/Vs[g]);for(let[m,g,x]of wy)this.stick(t[m],t[g],x*r,1,1/Vs[m],1/Vs[g]);for(let[m,g,x]of Ty)t[m].distanceTo(t[g])<x*r&&this.stick(t[m],t[g],x*r,.5);let v=this.front(9,10);for(let[m,g,x,_]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let M=Lr.copy(t[g]).sub(t[m]).dot(v)-t[x].clone().sub(t[m]).dot(v)*.5;if(M*_<.015){let b=(.015*_-M)*.4;t[g].addScaledVector(v,b),t[m].addScaledVector(v,-b*.3),t[x].addScaledVector(v,-b*.3)}}t.forEach((m,g)=>this.ground(m,e[g],Tp[g]*r,d?0:g>6&&g<9?.5:.75))}for(let d of this.skis)if(!(this.t<d.at)){d.p.forEach((v,m)=>{let g=d.q[m],x=v.x,_=v.y,M=v.z;v.x+=(x-g.x)*.998,v.y+=(_-g.y)*.998-o,v.z+=(M-g.z)*.998,g.set(x,_,M)});for(let v=0;v<3;v++){this.stick(d.p[0],d.p[1],d.len,1);let m=0;if(d.p.forEach((g,x)=>{m+=this.ground(g,d.q[x],.015,v?0:.7)}),m&&!v){let g=i.normal(d.p[0].x,d.p[0].z,.5);d.up.lerp(Lr.set(...g),.05*m).normalize()}}}this.tips.forEach((d,v)=>{let m=d.p.x,g=d.p.y,x=d.p.z;d.p.x+=(m-d.q.x)*.996,d.p.y+=(g-d.q.y)*.996-o,d.p.z+=(x-d.q.z)*.996,d.q.set(m,g,x);for(let _=0;_<2;_++)this.stick(t[7+v],d.p,1*r,1,.1,1),this.ground(d.p,d.q,.01,_?0:.3)})}front(t,e){let n=Lr.subVectors(this.p[e],this.p[t]).clone();return Pn().subVectors(this.p[1],this.p[0]).cross(n).normalize()}};var Vt=(s=0,t=0,e=0)=>new G(s,t,e),wi=(s,t,e)=>Math.min(e,Math.max(t,s)),un=(s,t,e)=>{let n=wi(.5+.5*(t-s)/e,0,1);return t+(s-t)*n-e*n*(1-n)},Ur=Math.hypot,Ln=(s,t,e,n,i,r,o)=>{let a=i[0]-n[0],l=i[1]-n[1],c=i[2]-n[2],h=wi(((s-n[0])*a+(t-n[1])*l+(e-n[2])*c)/(a*a+l*l+c*c),0,1);return Ur(s-n[0]-a*h,t-n[1]-l*h,e-n[2]-c*h)-r-(o-r)*h},Wn=(s,t,e,n,i)=>(Ur((s-n[0])/i[0],(t-n[1])/i[1],(e-n[2])/i[2])-1)*Math.min(...i),Zo=(s,t,e,n,i,r)=>{let o=Math.abs(s-n[0])-i[0]+r,a=Math.abs(t-n[1])-i[1]+r,l=Math.abs(e-n[2])-i[2]+r;return Ur(Math.max(o,0),Math.max(a,0),Math.max(l,0))+Math.min(Math.max(o,a,l),0)-r};function bc(s,t,e,n){let i=[0,1,2].map(v=>Math.ceil((e[v]-t[v])/n)+1),[r,o,a]=i,l=new Float32Array(r*o*a),c=new Int32Array(r*o*a).fill(-1),h=[],u=[],p=[],f=(v,m,g)=>v+r*(m+o*g);for(let v=0;v<a;v++)for(let m=0;m<o;m++)for(let g=0;g<r;g++)l[f(g,m,v)]=s(t[0]+g*n,t[1]+m*n,t[2]+v*n);for(let v=0;v<a-1;v++)for(let m=0;m<o-1;m++)for(let g=0;g<r-1;g++){let x=0,_=0,M=0,b=0,S=0,y=f(g,m,v);for(let I=0;I<8;I++)l[f(g+(I&1),m+(I>>1&1),v+(I>>2))]<0&&(x|=1<<I);if(!x||x===255)continue;for(let I=0;I<8;I++)for(let O=1;O<8;O<<=1){let z=I|O;if(z===I||!((x>>I^x>>z)&1))continue;let B=l[f(g+(I&1),m+(I>>1&1),v+(I>>2))],k=l[f(g+(z&1),m+(z>>1&1),v+(z>>2))],T=B/(B-k);_+=(I&1)+(O===1?T:0),M+=(I>>1&1)+(O===2?T:0),b+=(I>>2)+(O===4?T:0),S++}_=t[0]+(g+_/S)*n,M=t[1]+(m+M/S)*n,b=t[2]+(v+b/S)*n;let w=n*.7,E=s(_+w,M,b)-s(_-w,M,b),A=s(_,M+w,b)-s(_,M-w,b),P=s(_,M,b+w)-s(_,M,b-w),L=Ur(E,A,P)||1;c[y]=h.length/3,h.push(_,M,b),u.push(E/L,A/L,P/L)}let d=[1,r,r*o];for(let v=1;v<a-1;v++)for(let m=1;m<o-1;m++)for(let g=1;g<r-1;g++){let x=f(g,m,v);for(let _=0;_<3;_++){let M=l[x]<0,b=l[x+d[_]]<0;if(M===b)continue;let S=d[(_+1)%3],y=d[(_+2)%3],w=[c[x],c[x-S],c[x-S-y],c[x-y]];w.some(E=>E<0)||(M?p.push(w[0],w[1],w[2],w[0],w[2],w[3]):p.push(w[0],w[2],w[1],w[0],w[3],w[2]))}}return{P:h,Q:u,I:p}}var Gs=.095,Ay=.41,Ey=.4063,Dr=.29,Jo=.265,ii=[.5,-.866,0],Ti=[.185,1.43,0],li=[Ti[0]+Dr*ii[0],Ti[1]+Dr*ii[1],0],Nu=[li[0]+Jo*ii[0],li[1]+Jo*ii[1],0],$o=[0,.115,.03],oe={pelvis:0,chest:1,head:2,th:[3,4],sh:[5,6],foot:[7,8],ua:[9,10],fa:[11,12],pole:[13,14],ski:[15,16]},Du=17,kn=(s,t)=>[s[0]*t,s[1],s[2]],zn={cloth:0,helmet:1,lens:2,skin:3,gaiter:4,glove:5,boot:6,ski:7,pole:8,strap:9,hair:10,beanie:11};function Cy(s,t,e,n=.012){let i=e/.76,r=Math.abs(s),o=Wn(s,t,e,[0,.955,.008],[.172,.135,.135]);o=un(o,Ln(s,t,i,[0,1.03,0],[0,1.33,-.01],.15,.178)*.85,.07),o=un(o,Ln(r,t,e,[0,1.425,.005],[.135,1.425,.005],.088,.078),.06),o=un(o,Ln(s,t,e,[0,1.46,.005],[0,1.555,-.008],.082,.073),.03),o=un(o,Wn(r,t,e,[.075,.925,.075],[.092,.095,.085]),.05),o=un(o,Wn(r,t,e,[.07,1.33,-.075],[.085,.09,.06]),.05),t>.845&&(o-=.013*wi((t-.845)/.008,0,1));let a=Ln(r,t,e,[Gs,.93,0],[.098,.52,-.006],.103,.074);a=un(a,Ln(r,t,e,[.098,.52,-.004],[.1,.3,.028],.074,.078),.03),a=un(a,Ln(r,t,e,[.1,.34,.026],[.102,.185,.034],.078,.09),.03),o=un(o,a,.045);let l=Ln(r,t,e,Ti,li,.076,.062);return l=un(l,Ln(r,t,e,li,[li[0]+.235*ii[0],li[1]+.235*ii[1],0],.062,.05),.025),o=un(o,l,.035),t<.8?Math.max(o,n*wi((.8-t)/.06,0,1)-r):o}var Ry=(s,t,e,n)=>{let i=Zo(s,t,e,[0,-.062,-.004],[.036,.042,.03],.024);for(let r=0;r<4;r++)i=un(i,Ln(s,t,e,[n*-.004,-.036-r*.021,-.036],[n*-.04,-.04-r*.021,-.018],.0145,.0135),.007);return i=un(i,Ln(s,t,e,[n*-.026,-.02,-.02],[n*-.03,-.052,-.046],.015,.013),.01),un(i,Ln(s,t,e,[0,.035,0],[0,-.03,0],.049,.038),.012)};function Iy(s,t,e){let n=t-.1,i=Zo(s,t,e,[0,.082,-.045],[.05,.045,.15],.036);i=un(i,Ln(s,t,e,[0,.11,.028],[0,.31,.008],.066,.074),.03),i=un(i,Wn(s,t,e,[0,.115,-.05],[.047,.05,.11]),.03);for(let[r,o]of[[.075,-.1],[.105,-.045]])i=Math.min(i,Zo(s,t,e,[.02,r+.025,o],[.036,.007,.01],.004));for(let r of[.185,.245])i=Math.min(i,Zo(s,t,e,[.015,r,-.052-(r-.185)*.1],[.05,.008,.018],.004));return Math.max(i,-(t-.036))}function Sc(s=1){let t=[],e=[],n=[],i=[],r=[],o=[],a=(x,_,M,b)=>{let S=t.length/3;for(let y=0;y<x.P.length;y+=3){let w=[x.P[y],x.P[y+1],x.P[y+2]],E=[x.Q[y],x.Q[y+1],x.Q[y+2]];if(b&&(w=b(w,1),E=b(E,0)),t.push(...w),e.push(...E),n.push(_),typeof M=="function"){let A=M(w);i.push(...A[0]),r.push(...A[1])}else i.push(M,0,0,0),r.push(1,0,0,0)}for(let y of x.I)o.push(y+S)},l=[[oe.pelvis,[0,.9,0],[0,.98,0],.13],[oe.chest,[0,1.07,0],[0,1.44,0],.14],...[-1,1].flatMap((x,_)=>[[oe.th[_],kn([Gs,.9,0],x),kn([.098,.53,0],x),.085],[oe.sh[_],kn([.098,.51,0],x),kn([.1,.2,.03],x),.08],[oe.ua[_],kn([Ti[0]+.02,Ti[1]-.02,0],x),kn(li,x),.07],[oe.fa[_],kn(li,x),kn(Nu,x),.055]])],c=([x,_,M])=>{let b=l.map(([E,A,P,L])=>E!==oe.pelvis&&E!==oe.chest&&Math.sign(A[0])!==Math.sign(x)&&Math.abs(x)>.012?[E,9]:[E,Ln(x,_,M,A,P,L,L)]).sort((E,A)=>E[1]-A[1]),S=b[0][1],y=b.slice(0,4).map(E=>Math.max(0,1-(E[1]-S)/.085)**2),w=y.reduce((E,A)=>E+A);return[b.slice(0,4).map(E=>E[0]),y.map(E=>E/w)]};a(bc((x,_,M)=>Cy(x,_,M,.0145*s),[-.6,.06,-.24],[.6,1.68,.25],.021*s),zn.cloth,c);let h=s>2.5,u=h?3:s>1.5?1.7:1,p=.0095*u,f=(x,_,M,b,S=p)=>a(bc(x,_,M,S),b,oe.head);f((x,_,M)=>{let b=Wn(x,_,M,[0,1.655,-.004],[.076,.108,.094]);return b=un(b,Wn(x,_,M,[0,1.595,-.028],[.052,.045,.06]),.03),b=un(b,Ln(x,_,M,[0,1.668,-.09],[0,1.632,-.112],.011,.017),.014),b},[-.1,1.5,-.15],[.1,1.79,.12],zn.skin),f((x,_,M)=>{let b=Ln(x,_,M*1.04,[0,1.49,.006],[0,1.585,-.012],.078,.076);return b=un(b,Wn(x,_,M,[0,1.602,-.045],[.063,.04,.068]),.02),Math.max(b,_-1.634-M*.1)},[-.11,1.4,-.14],[.11,1.66,.12],zn.gaiter),f((x,_,M)=>{let b=Math.abs(x),S=Wn(x,_,M,[0,1.695,.012],[.114,.118,.139]);S=un(S,Wn(b,_,M,[.072,1.655,.02],[.04,.078,.062]),.025);let y=1.722-.02*wi((M+.1)/.1,0,1)-(M>-.02?.11*wi((M+.02)/.05,0,1):0);if(S=Math.max(S,y-_),s<1.5)for(let w of[0,.042])S=Math.max(S,-Zo(b,_,M,[w,1.8,.02+w*.3],[.0075,.035,.045],.006));return S},[-.13,1.53,-.14],[.13,1.83,.17],zn.helmet);let d=(x,_,M,b)=>{let S=Ur(x*.92,M+.012);return Math.max(Math.abs(S-.102)-b,Math.abs(_-1.676-.004*Math.cos(x*40))-.037+.1*Math.max(0,.018-Math.abs(x))*(_<1.66?1:0)*8,M+.022+Math.abs(x)*.1)};h||f((x,_,M)=>d(x,_,M,.01)-.004,[-.14,1.61,-.15],[.14,1.74,.02],zn.strap,.0085*u),f((x,_,M)=>{let b=Ur(x*.92,M+.012);return Math.max(b-.1175-(h?.012:0),(h?.075:.1)-b,Math.abs(_-1.677)-.029+(_<1.665?Math.max(0,.02-Math.abs(x))*.7:0),M+.036)-.002},[-.14,1.62,-.15],[.14,1.73,.02],zn.lens,.0075*u),h||f((x,_,M)=>Math.max(Math.abs(Wn(x,_,M,[0,1.695,.012],[.119,.123,.144]))-.004,Math.abs(_-1.69-M*.16)-.016,-M-.045),[-.14,1.6,-.1],[.14,1.78,.18],zn.strap,.01*u),h||f((x,_,M)=>{let b=.035+.012*Math.sin(_*28);return Ln(x,_,M,[0,1.6,.085],[0,1.36,.125],b,.016)},[-.08,1.32,.02],[.08,1.67,.18],zn.hair,.013*u),f((x,_,M)=>{let b=.0022*Math.sin(Math.atan2(M,x)*26),S=Wn(x,_,M,[0,1.7,.01],[.109,.122,.131]),y=Math.max(Wn(x,_,M,[0,1.7,.01],[.117,.13,.139]),Math.abs(_-1.735+M*.12)-.026),w=1.712-(M>0?.05*wi(M/.06,0,1):0);return Math.min(Math.max(un(S-b,y-b,.012),w-_),Wn(x,_,M,[0,1.843,.012],[.034,.032,.034])+.003*Math.sin(x*260)*Math.sin(_*260)*Math.sin(M*260))},[-.13,1.62,-.14],[.13,1.89,.17],zn.beanie);let v=Vt(...ii);[-1,1].forEach((x,_)=>{let M=new re().compose(Vt(...kn(Nu,x)),new De().setFromUnitVectors(Vt(0,-1,0),Vt(ii[0]*x,ii[1],0)),Vt(1,1,1)),b=(I,O)=>{let z=Vt(...I);return O?z.applyMatrix4(M):z.transformDirection(M),z.toArray()};a(bc(h?(I,O,z)=>Wn(I,O,z,[0,-.045,-.01],[.045,.062,.045]):(I,O,z)=>Ry(I,O,z,x),[-.08,-.14,-.08],[.08,.1,.07],.0085*u),zn.glove,oe.fa[_],b),a(bc(Iy,[-.1,.02,-.22],[.1,.41,.14],.0125*u),zn.boot,I=>{let O=wi((I[1]-.1)/.12,0,1),z=O*O*(3-2*O);return[[oe.foot[_],oe.sh[_],0,0],[1-z,z,0,0]]},(I,O)=>O?[I[0]+x*.1,I[1],I[2]]:I);let S=1.74,y=h?8:s>1.5?16:30,w={P:[],Q:[],I:[]},E=(I,O,z,B)=>{let k=w.P.length/3,T=Vt(...O).sub(Vt(...I)),F=Vt(...z).sub(Vt(...I)),N=T.cross(F).normalize().toArray();for(let X of[I,O,z,B])w.P.push(...X),w.Q.push(...N);w.I.push(k,k+1,k+2,k,k+2,k+3)},A=null;for(let I=0;I<=y;I++){let O=I/y,z=-(.47-O)*S,B=Math.abs(O-.5)*2,k=O<.1?Math.sqrt(Math.max(.02,1-((.1-O)/.1)**2)):O>.975?.8:1,T=(.044+.019*B*B)*k,F=O<.14?((.14-O)/.14)**2*.105:O>.94?((O-.94)/.06)**2*.022:0,N=.006+.009*(1-B),X=[[-T,F,z],[T,F,z],[T,F+.004,z],[T*.82,F+N,z],[-T*.82,F+N,z],[-T,F+.004,z]];if(A)for(let $=0;$<6;$++)E(A[$],X[$],X[($+1)%6],A[($+1)%6]);A=X}let P=(I,O)=>{let[z,B,k]=I,[T,F,N]=O,X=($,Q,W)=>[z+T*$,B+F*Q,k+N*W];E(X(-1,1,1),X(1,1,1),X(1,1,-1),X(-1,1,-1)),E(X(-1,-1,1),X(1,-1,1),X(1,1,1),X(-1,1,1)),E(X(1,-1,-1),X(-1,-1,-1),X(-1,1,-1),X(1,1,-1)),E(X(1,-1,1),X(1,-1,-1),X(1,1,-1),X(1,1,1)),E(X(-1,-1,-1),X(-1,-1,1),X(-1,1,1),X(-1,1,-1))};a(w,zn.ski,oe.ski[_]),w.P=[],w.Q=[],w.I=[],P([0,.027,-.2],[.027,.014,.05]),P([0,.052,-.205],[.026,.016,.026]),P([0,.027,.115],[.027,.014,.06]),P([0,.062,.125],[.024,.026,.022]),P([0,.02,.125],[.066,.004,.012]),a(w,zn.strap,oe.ski[_]);let L=(I,O,z,B)=>{let k=h?3:7;for(let T=0;T<k;T++){let F=(N,X,$)=>[Math.cos(N/k*6.2832)*$,X,Math.sin(N/k*6.2832)*$];E(F(T,I,z),F(T,O,B),F(T+1,O,B),F(T+1,I,z))}};w.P=[],w.Q=[],w.I=[],L(-1.08,-.05,.0055,.008),a(w,zn.pole,oe.pole[_]),w.P=[],w.Q=[],w.I=[],L(-.07,.06,.014,.015),L(.06,.068,.015,.003),L(-1,-.985,.046,.02),L(-.985,-.98,.02,.005),a(w,zn.strap,oe.pole[_])});let m=new Ae,g=(x,_)=>new Qt(x,_);return m.setAttribute("position",g(t,3)),m.setAttribute("normal",g(e,3)),m.setAttribute("aMat",g(n,1)),m.setAttribute("aSk",g(i,4)),m.setAttribute("aSw",g(r,4)),m.setIndex(o),m}var Rp=s=>`precision highp float; precision highp sampler2D; in float aMat; ${s==="skin"?`in vec4 aSk, aSw; uniform mat4 uB[${Du}]; uniform vec3 uSet; uniform float uHat;`:"in vec3 aBind, iA, iB; in float iS;"} out vec3 vP, vN, vB; out float vV; flat out float vM; ${s==="skin"?"":"flat out vec3 vA; flat out vec3 vZ;"} flat out float vTone; uniform sampler2D tLight;
  void main(){ vM = aMat; bool gone = false; ${s==="skin"?`mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; m = modelMatrix*m; vB = position; vTone = uSet.y;
    gone = (uSet.x > 2.5 && !(aMat == 7. || aMat == 8. || (aMat == 9. && vB.y < .2))) || (uSet.x < .5 && ((aMat > 6.5 && aMat < 8.5) || (aMat == 9. && (vB.y < .2)))) || (uSet.z < .5 && aMat == 10.) || (uSet.x > 1.5 && uSet.x < 2.5 && (aMat < 5.5 && !(aMat == 5.) && !(aMat == 0. && abs(vB.x) > .24) && vB.y > .8 || aMat >= 10. || (aMat == 9. && vB.y > 1.4))) || (aMat == 1. && uHat > .5) || (aMat == 11. && uHat < .5);`:"mat4 m = modelMatrix*instanceMatrix; vB = aBind; vA = iA; vZ = iB; vTone = iS; bool hat = fract(iS*3.7) > .8; gone = (iS < .55 && aMat == 10.) || (aMat == 1. && hat) || (aMat == 11. && !hat);"}
    vec4 p = m*vec4(position,1.); vP = p.xyz; vN = normalize(mat3(m)*normal); vec3 l = textureLod(tLight,p.xz/${He}.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = gone ? vec4(2.,2.,2.,1.) : projectionMatrix*viewMatrix*p; }`,Ip=s=>`${qe}${Bi} flat in float vTone; ${s==="skin"?"uniform vec3 uPal[11]; uniform float uPat; const float ONE = 1.; vec3 C(int i){ return uPal[i]; } float PAT(){ return uPat; }":`flat in vec3 vA, vZ; float PAT(){ return floor(fract(vTone*11.3)*7.); }
  vec3 C(int i){ if (i == 0) return vA; if (i == 1 || i == 8) return vZ; if (i == 2) return mix(vZ,vec3(.03,.035,.05),.75); if (i == 3) return fract(vTone*2.9) > .5 ? vZ : vec3(.75); if (i == 4) return vZ*.8+.05; if (i == 5) return mix(vec3(1.,.42,.10),vec3(.25,.65,1.),fract(vTone*5.1)); if (i == 6) return mix(vec3(.62,.36,.25),vec3(.20,.10,.065),smoothstep(.25,.95,fract(vTone*7.3))); if (i == 7) return mix(vec3(.10,.055,.03),vec3(.42,.27,.12),fract(vTone*13.7)); if (i == 9) return vec3(.55); return vec3(.03); }`} in vec3 vP, vN, vB; in float vV; flat in float vM; out vec4 o; uniform float uIndoor;
  float line(float d, float w){ return 1.-smoothstep(w*.5,w,abs(d)); }
  float folds(vec3 b){ float ax = abs(b.x); bool arm = ax > .235; float t, k; if (arm) { t = (b.y-1.43)/-.866; k = .35+1.3*exp(-pow((t-.29)*11.,2.))+.8*exp(-pow((t-.52)*14.,2.)); } else if (b.y > .845) { t = b.y; k = .30+.9*exp(-pow((b.y-.98)*8.,2.))+.5*smoothstep(.12,.2,ax); } else { t = b.y; k = .35+1.3*exp(-pow((b.y-.53)*9.,2.))+1.1*exp(-pow((b.y-.24)*11.,2.))+.7*exp(-pow((b.y-.84)*12.,2.)); }
    vec2 q = vec2(t*26.+vn(b.xz*13.+b.y*5.)*3.2, atan(b.z,ax-(arm ? .3 : .1))*1.7+b.x*3.); return (vn(q)*.75+vn(q*vec2(2.3,1.7)+7.)*.25-.5)*.0135*k; }
  void main(){ int m = int(vM+.5); vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N; float px = length(fwidth(vB)); vec3 b = vB; float ax = abs(b.x), gloss = .04, rough = 20., sheen = 0.; vec3 c = vec3(.1); float h = 0.;
    if (m == 0) { bool jac = b.y > .848; c = jac ? C(0) : C(2); int pt = int(PAT()+.5); float detail = 1.-smoothstep(.002,.02,px); h = folds(b)*(1.-smoothstep(.01,.05,px));
      if (jac) { float yoke = 1.372+.03*cos(b.x*14.); 
        if (pt == 0) { if (b.y > yoke) c = C(1); } else if (pt == 2) { float q = b.y-(ax > .235 ? .0 : 0.); if (abs(q-1.27) < .032 || abs(q-1.18) < .016) c = C(1); } else if (pt == 3) { float n = fbm(b.xy*9.+b.z*7.); c = n > .56 ? C(1) : n < .40 ? C(0)*.35 : C(0); }
        else if (pt == 4) { vec2 q = fract(vec2(b.x+b.z*.6,b.y)*9.); float a = step(.5,q.x), e = step(.5,q.y); c = mix(C(0),C(1),(a+e)*.5); c = mix(c,vec3(.75),(line(q.x-.25,.05)+line(q.y-.25,.05))*.35*detail); } else if (pt == 5) c = mix(C(1),C(0),smoothstep(.95,1.45,b.y)); else if (pt == 6) { float q = b.y-1.2+b.x*.9; if (abs(q) < .05) c = C(1); else if (abs(q-.09) < .018 || abs(q+.09) < .018) c = vec3(.8); }
        float arm = (b.y-1.43)/-.866; if (ax > .23 && ax < .60 && arm > .505) c = C(2)*.7; if (pt == 0) h -= .0016*line(b.y-yoke,.006)*detail; if (b.z < 0. && ax < .2) { c = mix(c,C(2)*.6,line(b.x,.009)); h -= .003*line(ax-.012,.007)*detail; float pk = b.y-1.06-(ax-.10)*.9; if (ax > .055 && ax < .15) c = mix(c,C(2)*.6,line(pk,.006)); } if (b.y < .872) { c *= .8; h += .001; } h -= .0016*line(b.y-.875,.005)*detail; if (b.y > 1.475) c = mix(c,C(2),.75); if (b.z < -.05 && b.x > .06 && b.x < .11 && abs(b.y-1.335) < .009) c = vec3(.85); }
      else { if (b.x*sign(b.x) > .165 || (abs(b.z-.005) < .006 && ax > .1)) c *= .7; if (b.y < .235) c *= .75; h -= .0016*line(b.y-.24,.005)*detail; if (b.z < -.02 && ax > .045 && ax < .15 && abs(b.y-.50) < .10) { c *= .86; } h -= .0012*line(abs(b.y-.50)-.10,.005)*step(b.z,-.02)*detail; }
      c *= .93+.14*fbm(b.xy*31.+b.z*17.); h += .00022*(sin(b.x*2100.)+sin(b.y*2100.))*(1.-smoothstep(.0004,.0012,px)); sheen = .35; gloss = .05; rough = 14.; }
    else if (m == 1) { c = C(3); gloss = .5; rough = 90.; if (b.z > .08 && b.y < 1.66) c *= .4; float s = line(ax-.062-.05*(b.z-.02),.006); c = mix(c,vec3(.05),s*step(1.73,b.y)*.8); }
    else if (m == 2) { gloss = 2.6; rough = 220.; c = vec3(.015); }
    else if (m == 3) { c = C(6); c *= .92+.12*fbm(b.xy*60.); c = mix(c,c*vec3(1.25,.72,.66),smoothstep(.05,.02,length(b.xy-vec2(sign(b.x)*.045,1.632)))*.5); gloss = .10; rough = 22.; }
    else if (m == 4) { c = C(4); h = (vn(vec2(b.y*46.+vn(b.xz*20.)*2.,b.x*9.))-.5)*.006; h += .0006*sin(b.x*900.); sheen = .4; }
    else if (m == 5) { c = C(10); h = (vn(b.xy*70.)-.5)*.0025; gloss = .12; rough = 24.; }
    else if (m == 6) { c = C(9); if (b.y < .062) c = vec3(.04); if (b.y > .205 && b.y < .22) c *= .5; if (b.y > .30) c = vec3(.05); if (b.z < -.035 && abs(fract(b.y*16.+.1)-.5) < .10) c = mix(c,vec3(.55),.7); gloss = .5; rough = 60.; }
    else if (m == 7) { float t = b.z; c = C(8); if (N.y*0.+vB.y < 0.) c = vec3(.1); c = mix(c,C(1),smoothstep(.0,.004,sin(t*5.+b.x*26.)-.35)); c = mix(c,vec3(.93),line(t+.52+b.x*1.6,.03)); if (abs(b.x) > .053) c = vec3(.04); gloss = .8; rough = 120.; }
    else if (m == 8) { c = mix(vec3(.55,.57,.6),C(1),step(b.y,-.12)*step(-.42,b.y)); gloss = .8; rough = 60.; }
    else if (m == 9) { c = vec3(.022); if (b.y > 1.6 && b.z > -.04) c = mix(C(1),c,step(.012,abs(b.y-1.69-b.z*.16))); gloss = .15; }
    else if (m == 11) { c = b.y > 1.815 ? vec3(.8) : abs(b.y-1.735+b.z*.12) < .012 ? C(1) : C(3); h = .0010*sin(atan(b.z,b.x)*120.)+.0006*sin(b.y*700.); sheen = .5; }
    else { c = C(7); h = (vn(vec2(b.x*260.,b.y*14.))-.5)*.004; gloss = .25; rough = 16.; }
    vec3 dx = dFdx(vP), dy = dFdy(vP), r1 = cross(dy,N), r2 = cross(N,dx); float det = dot(dx,r1); if (abs(det) > 1e-12) N = normalize(abs(det)*N-sign(det)*(clamp(dFdx(h),-.01,.01)*r1+clamp(dFdy(h),-.01,.01)*r2));
    float edge = shadowEdge(vP), vis = mix(dynShadow(vP+N*.018,.0010),1.-uIndoor,edge)*mix(vV,1.,uIndoor), nl = dot(N,uSun), f = pow(1.-max(dot(N,V),0.),5.); float occ = m == 0 ? smoothstep(-.012,.004,h)*.35+.65 : 1.;
    vec3 amb = mix(SKYC*(.52+.36*N.y)+vec3(.60,.66,.75)*max(0.,.55-.45*N.y)*.72, vec3(.62,.49,.36)*(.85+.25*N.y), uIndoor); vec3 lit = SUNC*vis*(m == 3 || m == 10 ? max(0.,(nl+.18)/1.18) : max(nl,0.))*.82+amb*occ; vec3 col = c*lit;
    vec3 R = reflect(-V,N), H = normalize(V+uSun), env = R.y > 0. ? skyBase(R) : mix(skyBase(vec3(R.x,.02,R.z)),vec3(.82,.88,.98),smoothstep(0.,-.12,R.y)); env = mix(env,vec3(.35,.24,.15),uIndoor);
    if (m == 2) { vec3 tint = C(5); tint = mix(tint,vec3(.9,.3,.8),.35*smoothstep(1.66,1.70,b.y)); col = env*tint*.85+c; }
    col += env*(gloss*(.05+.95*f))+SUNC*vis*gloss*pow(max(dot(N,H),0.),rough)*1.3+sheen*f*.6*(SKYC+SUNC*vis*.3)*c; o = vec4(film(haze(col,vP)),1.); }`;var Uu=s=>{let t=new Me;return t.setStyle(s),t},_s=[["#c93a14","#14213a","#1b222b","#e9ecef"],["#1f63b5","#e8b21c","#23262b","#15181c"],["#2f7d57","#14181d","#3a3128","#f1f1ee"],["#d8a617","#25282d","#1c2430","#8c1f1a"],["#7a2f8f","#e6e8ec","#15171b","#d9dde2"],["#17191d","#b3261e","#5a4a38","#222"],["#d8dde3","#2a6f8f","#1d3d5c","#e9ecef"],["#b84a6a","#30343b","#e4e2dc","#fafafa"],["#3b4b2f","#b98230","#26231f","#30343b"],["#1b8a9a","#f0f0ec","#30363f","#1b8a9a"]],Ep,Cp,Nr,Pp=!1,Lp=s=>{Pp=s};function Tc(){return Pp?(Nr||=Sc(3.1),[Nr,Nr,Nr]):(Ep||=Sc(1),Cp||=Sc(1.9),Nr||=Sc(3.1),[Ep,Cp,Nr])}var ns=new De,Py=Vt(1,1,1),rn=(s,t)=>{let e=s.clone().negate().normalize(),n=t.clone().negate();return n.addScaledVector(e,-n.dot(e)).normalize(),new De().setFromRotationMatrix(new re().makeBasis(Vt().crossVectors(e,n),e,n))},Ly=[[0,.95,0],[0,1.2,0],[0,1.52,0],...[[Gs,.93,0],[.098,.52,0],[.1,0,0],Ti,li,[0,0,0],[0,0,0]].flatMap(s=>[kn(s,-1),s])],Ny=[[oe.pelvis,[0,.95,0]],[oe.chest,[0,1.42,0]],[oe.head,[0,1.7,-.01]],...[[oe.chest,Ti],[oe.ua,li],[oe.fa,Nu],[oe.pelvis,[Gs,.93,0]],[oe.th,[.098,.52,0]],[oe.foot,[.1,$o[1],$o[2]]]].flatMap(([s,t])=>[-1,1].map((e,n)=>[s.length?s[n]:s,kn(t,e)]))],Dy=Array(11).fill("#888"),Ac=["#f0c9ac","#e2ac88","#c98f6b","#a9714d","#7d4d33","#54331f"],Ec=["#1b1210","#4a2d1a","#8a5a2c","#d2a95c","#a3411c","#8f8f92"],Cc=["#ff8a2a","#5fb4ff","#9be15d","#ff5fa8","#c9a7ff","#ffd447"],Uy=0,Fy=s=>{let t=Uy++;return{c:[s[0],s[1],s[2],s[3],s[1],Cc[t%6],Ac[(t*5+1)%6],Ec[(t*7+1)%6],s[0],t%2?"#e9ecef":"#24272b","#1c1d20"],pat:[0,1,0,2,3,5,6,4][t%8],hat:t%5===4?1:0,hair:t%3===1?1:0,size:1}};var Ai=class{constructor(t,e,n={}){this.root=new Je;let i=n.outfit||_s[0];this.m=Array.from({length:Du},()=>new re),this.set=Vt(1,n.tone??.1,n.hair?1:0);let r=this.u={...t,tLight:e,uB:{value:this.m},uPal:{value:Dy.map(Uu)},uPat:{value:0},uHat:{value:0},uSet:{value:this.set},uIndoor:{value:0}};this.mat=new ye({glslVersion:Ee,uniforms:r,vertexShader:Rp("skin"),fragmentShader:Ip("skin"),side:me});let[o,a]=Tc();this.mesh=new he(n.low?a:o,this.mat),this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.look({...Fy(i),...n.look||{}}),n.scale&&this.root.scale.setScalar(this.scale=n.scale),this.dmat=new ye({glslVersion:Ee,uniforms:{uB:r.uB,uSet:{value:Vt(1,0,0)}},side:me,vertexShader:`in float aMat; in vec4 aSk, aSw; uniform mat4 uB[${Du}]; uniform vec3 uSet; void main(){ mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; gl_Position = projectionMatrix*viewMatrix*modelMatrix*m*vec4(position,1.); if (uSet.x < .5 && aMat > 6.5 && aMat < 8.5 || aMat >= 10.) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),this.shadow=new he(a,this.dmat),this.shadow.frustumCulled=!1,this.shadow.matrixAutoUpdate=!1,this.shadow.layers.set(1),this.pose={},this.eye=Vt(),this.on=1}look(t){t.c.forEach((e,n)=>this.u.uPal.value[n].copy(Uu(e))),this.u.uPat.value=t.pat,this.u.uHat.value=t.hat,this.set.z=t.hair,this.root.scale.setScalar(this.scale=t.size)}gear(t){this.on=t?1:0,this.set.x=this.on,this.dmat.uniforms.uSet.value.x=this.on}firstPerson(t){this.set.x=t?2:this.on}indoor(t){this.u.uIndoor.value=t}sync(){this.root.updateMatrixWorld(),this.shadow.matrix.copy(this.root.matrixWorld),this.shadow.matrixWorld.copy(this.root.matrixWorld),this.shadow.visible=this.root.visible&&this.set.x<2.5}joint(t,e,n,i,r){let o=Vt().subVectors(e,t),a=o.length();a>(n+i)*.999&&(e.copy(t).addScaledVector(o,(n+i)*.999/a),a=(n+i)*.999),o.normalize();let l=(n*n+a*a-i*i)/(2*a),c=Math.sqrt(Math.max(0,n*n-l*l));return t.clone().addScaledVector(o,l).addScaledVector(r.clone().addScaledVector(o,-r.dot(o)).normalize(),c)}update(t,e,n,i){let r=this.pose,o=Math.min(1,n*9),a=(Z,st)=>(r[Z]=(r[Z]||0)+(st-(r[Z]||0))*o,r[Z]),l=!!t.onFoot,c=t.walkAmt||0,h=i==="bench",u=[-1,1],p=a("t",e.tuck&&!t.air&&!t.skating&&!l?1:0),f=a("g",t.air&&e.grab?1:0),d=0,v=a("w",t.air||l||i?0:t.wedge||0),m=a("a",t.air?1:0),g=a("b",e.brake&&!l?1:0)*(t.brakeSide||0),x=a("e",t.edge||0),_=a("i",!l&&!i&&(t.speed||0)<.4?1:0);r.sk=(r.sk||0)+n*(t.skating?5:0),r.time=(r.time||Math.random()*9)+n,Math.sign(t.edge||0)!==r.sg&&Math.abs(t.edge||0)>.06&&(r.sg=Math.sign(t.edge),r.pt=0),r.pt=(r.pt??9)+n;let M=l||i||t.air||v>.4||(t.speed||0)<2.5?0:Math.sin(Math.min(1,r.pt/.42)*Math.PI),b=-(t.lean||0)*(1-m),S=Math.sin(r.time*1.7)*.004;r.foot!==void 0&&r.foot!==l&&(r.dip=1),r.foot=l,r.dip=Math.max(0,(r.dip||0)-n/.95);let y=i?0:Math.sin(Math.PI*r.dip)**2,w=l?wp(t.walk||0,t.walkV||0,t.walkTurn||0):null,E=Math.sin(r.time*.52)+.35*Math.sin(r.time*1.31+2),A=l?1-c:0,P=t.skating?1:0,L=a("sk1",P),I=Math.sin(r.sk),O=l||_>.9?Math.sin(Math.PI*wi((r.time%17-13)/2.2,0,1))**.7*(l?A:1):0,z=u.map(Z=>Vt(Z*(.115+.05*m+.04*Math.abs(x)),0,-Z*x*.13+0)),B=b*.95-g*.42,k=u.map((Z,st)=>new an(f*-.3+m*.06,Z*(.3*v-.34*L),B+f*Z*.12+Z*.1*v));v>.01&&z.forEach((Z,st)=>{Z.x+=u[st]*.13*v}),L>.01&&z.forEach((Z,st)=>{let dt=u[st]*I,bt=Math.max(0,dt),Mt=Math.max(0,-dt);Z.x+=u[st]*(.05+.3*bt*bt)*L,Z.z+=(.24*bt*bt-.1*Mt)*L,Z.y+=.07*Math.max(0,Math.cos(r.sk)*-u[st])*(1-bt)*L});let T=t.soft?.046:.022;l&&z.forEach((Z,st)=>{let[dt,bt,Mt]=Sp((t.walk||0)+st*.5,t.walkV||0,t.walkTurn||0),Kt=c,Gt=Math.abs(t.walkV||0)>2.6?.065:.095;Z.set(u[st]*((.115+.01*E*u[st])*(1-Kt)+Gt*Kt),dt*Kt,bt*Kt+u[st]*.035*(1-Kt)),k[st].set(Mt*Kt,-u[st]*(.16-.09*Kt),0),Z.y-=.036*Math.cos(Mt*Kt)+T,Z.z-=.036*Math.sin(Mt*Kt)});let F=[0,0];if(l&&t.under){let Z=this.root.rotation.setFromQuaternion(this.root.quaternion,"YXZ").y,st=Math.cos(Z),dt=Math.sin(Z);z.forEach((bt,Mt)=>{let Kt=wi((t.under(this.root.position.x+(bt.x*st+bt.z*dt)*this.scale,this.root.position.z+(bt.z*st-bt.x*dt)*this.scale)-t.y)/this.scale,-.34,.34);r["g"+Mt]=(r["g"+Mt]||0)+(Kt-(r["g"+Mt]||0))*Math.min(1,n*16),F[Mt]=r["g"+Mt],bt.y+=F[Mt]})}i&&z.forEach((Z,st)=>{let dt=h?0:Math.sin(r.time*1.25+st*1.9);Z.set(u[st]*.125,h?0:.06+.008*dt,h?-.44:-.47+.035*dt),k[st].set(h?0:.1+.07*dt,-u[st]*.04,0)}),d>.02&&z.forEach((Z,st)=>{Z.x+=u[st]*.2*d,Z.y+=.14*d*st,k[st].y+=(st?-.7:.5)*d,k[st].z+=(st?.3:-.2)*d});let N=i?0:Math.max(.34,t.leg-.085-.05*(1-_)*(l?0:1)-p*.03),X=Vt(-Math.sin(b)*N*.96,N*Math.cos(b),.03+(.98-Math.min(.98,t.leg))*.42+p*.06);i&&X.set(0,h?.565:.56,h?.02:-.03),d>.01&&X.lerp(Vt(.05,.26,.1),d),l&&X.set(w.sway*c+.028*E*A,.906-T-.01*A*Math.abs(E)+(w.bob-w.drop)*c+Math.min(F[0],F[1])*.85,.012-.03*w.run*c),L>.01&&(X.x-=.13*I*L,X.y-=.03*L),X.y-=.27*y,X.z+=.1*y,_&&!l&&(X.x+=.02*E*_);let $=i?h?-.1:.04:l?w.pitch*c-.035*A-.75*y+wi((t.walkUp||0)*-.35,-.22,.16)*c:-.75*y-L*(.12+.16*Math.max(0,Math.sin(r.sk*2)))-(.4-.28*_+p*.82+t.crouch*.35+f*.5+d*.4-m*.1),Q=b*-.42,W=l?w.chest*c:-x*.3+g*.75,J=new De().setFromEuler(l?new an($*.5,w.yaw*c,w.tilt*c-.035*E*A,"YXZ"):new an($*.42,W*.3,b*.5,"YXZ")),at=new De().setFromEuler(new an($,W,l?w.tilt*-.35*c+.02*E*A:b+Q-I*.1*L,"YXZ")),ut=Vt(0,1,0),ct=(...Z)=>this.bone(...Z),ft=ns;ct(oe.pelvis,[0,.95,0],ft,X,J);let kt=Vt(0,.04,0).applyQuaternion(J).add(X);kt.y+=S,ct(oe.chest,[0,.99,0],ft,kt,at);let Tt=(Z,st,dt)=>Vt(Z,st-.99,dt).applyQuaternion(at).add(kt),Nt=Tt(0,1.497,.004),te=new an($*.1+(_?Math.sin(r.time*.31)*.1*_:0)+(l?.02:.03),W*(l?.08:.45)-x*.22+(l?(t.walkTurn||0)*-.3:0)+(_||i||A>.3?(Math.sin(r.time*.43+1)+.5*Math.sin(r.time*.97))*.3*(i?1:l?A:_):0),b*.18,"YXZ");ct(oe.head,[0,1.52,0],ft,Nt,new De().setFromEuler(te)),this.eye.set(0,.16,-.13).applyEuler(te).add(Nt),u.forEach((Z,st)=>{let dt=new De().setFromEuler(k[st]),bt=Vt(...$o).applyQuaternion(dt).add(z[st]),Mt=Vt(Z*Gs,-.02,0).applyQuaternion(J).add(X),Kt=Vt(0,0,-1).applyQuaternion(dt),Gt=Vt(Z*(i?.04:.1)-b*.35,.15,-1),fe=this.joint(Mt,bt,Ay,Ey,Gt),pe=bt.clone().sub(Vt(...$o).applyQuaternion(dt));ct(oe.foot[st],[Z*.1,0,0],ft,pe,dt),ct(oe.ski[st],[0,0,0],ft,pe,dt);let ge=Vt().subVectors(fe,Mt),q=Vt().subVectors(bt,fe),Ye=Vt(Z*.003,-.41,-0),xe=Vt(Z*.002,-.405,.03),Re=Vt(0,0,-1);ct(oe.th[st],[Z*Gs,.93,0],rn(Ye,Re),Mt,rn(ge,Gt.clone().lerp(Vt(0,1,0).applyQuaternion(J),ge.y>-.15?.9:0))),ct(oe.sh[st],[Z*.098,.52,0],rn(xe,Re),fe,rn(q,Kt));let At=Tt(Z*Ti[0],Ti[1],0),Ue=Vt(Z*(.15+.22*m+.05*Math.abs(x)),-.25+.12*m+.03*_,-.36+.1*_),Ut=Ue.lerp(Vt(-Z*.07,-.1,-.42),p);{let mt=Math.sin(r.sk*2);Ut.z+=(.1-.3*mt)*L,Ut.y+=(.1*mt-.04)*L}Ut.y+=Math.max(0,x*Z)*.06,Ut.z+=Math.max(0,-x*Z)*.06;{let mt=M*(r.sg===Z?1:0);Ut.z-=.12*mt,Ut.y-=.05*mt}if(Ut.applyEuler(new an($*.3,W*.6,0)).add(At),l){let mt=w.swing[st]*c+.06*Math.sin(r.time*.9+st)*A,lt=w.bend[st]*c+.34*A,ht=Z*(.24-.1*w.run*c);Ut.set(ht*Dr+Z*.02*A-Z*.1*w.run*c,-Math.cos(mt)*Dr-Math.cos(mt+lt)*Jo,-Math.sin(mt)*Dr-Math.sin(mt+lt)*Jo).multiplyScalar(.985).applyEuler(new an($*.55,W*.7,0)).add(At)}y>.01&&Ut.lerp(z[st].clone().add(Vt(Z*.09,.3,-.02)),y*.9),O>.01&&st===1&&!i&&Ut.lerp(Tt(.075,1.6,-.215),Math.min(1,O*1.15)),h?Ut.set(Z*.14+Math.sin(r.time*.7+st)*.015,.86+(st?Math.max(0,Math.sin(r.time*.45))**6*.34:0),-.4):i&&Ut.set(Z*.17,.66,-.26),f>.01&&st===1&&Ut.lerp(z[1].clone().add(Vt(.1,.14,.12)),f),d>.01&&Ut.lerp(Vt(Z*.6,.34+.22*Z,-.25),d);let ie=l?Vt(Z*(.3+.5*(st?O:0)),-.35,.85):Vt(Z*.75,-.55,.45),U=this.joint(At,Ut,Dr,Jo,ie),C=Vt(Z*ii[0],ii[1],0),j=U.clone().sub(At.clone().add(Ut).multiplyScalar(.5));j.length()<.02&&j.copy(ie),j.normalize().negate(),ct(oe.ua[st],kn(Ti,Z),rn(C,Re),At,rn(Vt().subVectors(U,At),j));let vt=Vt().subVectors(Ut,U).normalize();ct(oe.fa[st],kn(li,Z),rn(C,Re),U,rn(vt,j));let pt=Ut.clone().addScaledVector(vt,.065),It=i?Vt(Z*.06,-.25,-1):Vt(Z*(.15-.1*p),-.8+p*.5+.1*_,.52+p*.4-.35*_-(r.sg===Z?.62*M:0));ct(oe.pole[st],[0,0,0],ft,pt,new De().setFromUnitVectors(ut,It.normalize().negate()))})}bone(t,e,n,i,r){let o=r.clone().multiply(n.clone().invert());this.m[t].compose(i,o,Py).multiply(new re().makeTranslation(-e[0],-e[1],-e[2]))}tumble(t,e,n,i){let r=this.root;if(t.down>0){if(!this.rag){r.updateMatrixWorld(!0);let S=y=>new re().multiplyMatrices(r.matrixWorld,this.m[y]);this.rag=new Mc(Ny.map(([y,w])=>Vt(...w).applyMatrix4(S(y))),t,i??t.hard??6,n,this.scale,oe.ski.map(S)),this.rise=0}let f=this.rag;f.step(e),r.quaternion.identity();let d=1/this.scale,v=f.p.map(S=>S.clone().sub(r.position).multiplyScalar(d)),m=Vt().subVectors(v[1],v[0]).normalize(),g=f.front(9,10),x=f.front(3,4),_=m.clone().negate();this.bone(oe.pelvis,[0,.95,0],ns,v[0],rn(_,g)),this.bone(oe.chest,[0,1.42,0],ns,v[1],rn(_,x));let M=Vt().subVectors(v[1],v[2]).normalize().lerp(_,.35),b=Vt(0,.078,0).applyQuaternion(rn(_,x)).add(v[1]);this.bone(oe.head,[0,1.52,0],ns,b,rn(M,x)),this.eye.copy(v[2]),[-1,1].forEach((S,y)=>{let w=Vt().subVectors(v[11+y],v[9+y]),E=Vt().subVectors(v[13+y],v[11+y]),A=g.clone().addScaledVector(m,.4),P=E.clone().normalize(),L=g.clone().addScaledVector(P,-g.dot(P));L.lengthSq()<.02&&L.copy(m),L.normalize(),this.bone(oe.th[y],[S*Gs,.93,0],rn(Vt(S*.003,-.41,0),Vt(0,0,-1)),v[9+y],rn(w,A)),this.bone(oe.sh[y],[S*.098,.52,0],rn(Vt(S*.002,-.405,.03),Vt(0,0,-1)),v[11+y],rn(E,L));let I=rn(P.clone().addScaledVector(L,-.16),L),O=v[13+y].clone().sub(Vt(...$o).applyQuaternion(I));this.bone(oe.foot[y],[S*.1,0,0],ns,O,I);let z=Vt().subVectors(v[5+y],v[3+y]),B=Vt().subVectors(v[7+y],v[5+y]),k=Vt(S*ii[0],ii[1],0),T=v[3+y].clone().add(v[7+y]).multiplyScalar(.5).sub(v[5+y]);T.lengthSq()<.001&&T.copy(x),this.bone(oe.ua[y],kn(Ti,S),rn(k,Vt(0,0,-1)),v[3+y],rn(z,T)),this.bone(oe.fa[y],kn(li,S),rn(k,Vt(0,0,-1)),v[5+y],rn(B,T));let F=v[7+y].clone().addScaledVector(B.clone().normalize(),.065),N=f.tips[y].p.clone().sub(r.position).multiplyScalar(d).sub(F).normalize();this.bone(oe.pole[y],[0,0,0],ns,F,new De().setFromUnitVectors(Vt(0,-1,0),N));let X=f.skis[y];if(f.t<X.at)this.bone(oe.ski[y],[0,0,0],ns,O,I);else{let $=Vt().subVectors(X.p[0],X.p[1]).normalize(),Q=rn(X.up.clone().negate(),$),W=X.p[1].clone().addScaledVector($,.9*this.scale).sub(r.position).multiplyScalar(d);W.addScaledVector(X.up,-.02);let J=Vt().crossVectors($,X.up).normalize(),at=Vt().crossVectors(J,$);Q.setFromRotationMatrix(new re().makeBasis(J,at,$.clone().negate())),this.bone(oe.ski[y],[0,0,0],ns,W,Q)}}),r.updateMatrixWorld(!0),this.from=this.m.map(S=>new re().multiplyMatrices(r.matrixWorld,S)),this.rise=1;return}if(this.rag&&(this.rag=null),!(this.rise>0)||(this.rise-=e/.95,this.rise<=0))return;r.updateMatrixWorld(!0);let o=r.matrixWorld.clone().invert(),a=this.rise*this.rise*(3-2*this.rise),l=Vt(),c=Vt(),h=Vt(),u=new De,p=new De;this.m.forEach((f,d)=>{let v=Ly[d],m=new re().multiplyMatrices(o,this.from[d]),g=Vt(...v).applyMatrix4(m),x=Vt(...v).applyMatrix4(f);m.decompose(l,u,h),f.decompose(c,p,h),this.bone(d,v,ns,x.lerp(g,a),p.slerp(u,a))})}planted(){this.set.x=3;let t=(e,n,i,r,o,a)=>this.m[e].compose(Vt(n,i,r),new De().setFromEuler(new an(o,0,a)),Vt(1,1,1));t(oe.ski[0],-.08,.7,.05,1.42,.02),t(oe.ski[1],.09,.72,.02,1.44,-.03),t(oe.pole[0],.42,.92,0,.05,.02),t(oe.pole[1],.55,.9,.05,-.04,-.06)}bake(t,e=!0){let n=new Ae,i=t.attributes.position,r=t.attributes.normal,o=t.attributes.aSk.array,a=t.attributes.aSw.array,l=new Float32Array(i.array.length),c=new Float32Array(l.length),h=Vt(),u=Vt(),p=Vt();for(let f=0;f<i.count;f++){u.set(0,0,0),p.set(0,0,0);for(let d=0;d<4;d++){let v=a[f*4+d];if(!v)continue;let m=this.m[o[f*4+d]];u.addScaledVector(h.fromBufferAttribute(i,f).applyMatrix4(m),v),p.addScaledVector(h.fromBufferAttribute(r,f).transformDirection(m),v)}l.set([u.x,u.y,u.z],f*3),p.normalize(),c.set([p.x,p.y,p.z],f*3)}if(n.setAttribute("position",new je(l,3)),n.setAttribute("normal",new je(c,3)),n.setAttribute("aBind",i),n.setAttribute("aMat",t.attributes.aMat),e)n.setIndex(t.index);else{let f=[],d=t.index.array,v=t.attributes.aMat.array;for(let m=0;m<d.length;m+=3){let g=v[d[m]];g!==7&&g!==8&&!(g===9&&i.getY(d[m])<.2)&&f.push(d[m],d[m+1],d[m+2])}n.setIndex(f)}return n}},wc=class{constructor(t,e,n,i){this.max=i;let r=n.clone(),o=a=>new Mn(new Float32Array(i*a),a).setUsage(Mi);r.setAttribute("iA",this.a=o(3)),r.setAttribute("iB",this.b=o(3)),r.setAttribute("iS",this.s=o(1)),this.mesh=new Ni(r,new ye({glslVersion:Ee,side:me,uniforms:{...t,tLight:e,uIndoor:{value:0}},vertexShader:Rp("inst"),fragmentShader:Ip("inst")}),i),this.mesh.frustumCulled=!1,this.mesh.count=0,this.n=0,this.col=_s.map(a=>a.map(Uu))}begin(){this.n=0}add(t,e){if(this.n>=this.max)return;let n=this.n++,i=this.col[e%this.col.length],r=this.col[(e*7+3)%this.col.length];this.mesh.setMatrixAt(n,t),this.a.setXYZ(n,i[0].r,i[0].g,i[0].b),this.b.setXYZ(n,r[1].r,r[1].g,r[1].b),this.s.setX(n,e*.6180339%1)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=this.a.needsUpdate=this.b.needsUpdate=this.s.needsUpdate=!0}};var Xn=(s,t,e)=>Math.min(e,Math.max(t,s)),Rc=s=>Math.atan2(Math.sin(s),Math.cos(s)),Ic=1/60,Oy=[{name:"learner",runs:["easy"],v:[3.2,5.2],swing:[.75,1],turn:17,hands:2.2,wedge:1},{name:"cruiser",runs:["easy","intermediate"],v:[7,10.5],swing:[.6,.9],turn:25,hands:3.4},{name:"carver",runs:["intermediate","advanced","easy"],v:[11,16],swing:[.55,.8],turn:37,hands:5},{name:"expert",runs:["advanced","expert","extreme","intermediate"],v:[7,11.5],swing:[.6,.9],turn:15,hands:7}],Fu=class{constructor(t,e,n=e%4){this.w=t,this.s=new Ir(t),this.seed=e*7919+13,this.level=n,this.k=Oy[n],this.s.sure=[0,.2,.7,1][n],this.live=!1,this.inp={}}r(t=0,e=1){return this.seed=this.seed*16807%2147483647,t+(e-t)*this.seed/2147483647}suits(t){if(!this.k.runs.includes(t.d)||t.m&&this.level<3)return!1;if(t.open===void 0){let e=t.line;this.w.base(...e[0])<this.w.base(...e.at(-1))&&(e=[...e].reverse());let n=bi(e),i=0,r=0,o=1e9,a=0,l=0;for(let c=0;c<n;c+=8,r++){let h=$e(e,c),u=this.w.base(...h),p=!1;this.w.eachTree(h[0],h[1],5,f=>{Math.hypot(this.w.tx[f]-h[0],this.w.tz[f]-h[1])<4.5&&(p=!0)}),p||i++,o-u<.35?l+=8:l=0,o=Math.min(o,u),a=Math.max(a,u-o,l>(t.d==="easy"?90:40)?9:0)}t.open=i/r,t.climb=a}return t.climb<1.5&&t.open>(this.level===3?.88:.94)}start(t,e){let n=t.line;this.w.base(...n[0])<this.w.base(...n.at(-1))&&(n=[...n].reverse()),this.line=n,this.L=bi(n),this.run=t,this.at=e;let i=this.r(-4,4),r=$e(n,e),o=$e(n,Math.min(this.L,e+12)),a=Math.hypot(o[0]-r[0],o[1]-r[1])||1,l=Math.atan2(o[0]-r[0],-(o[1]-r[1]));this.side=i,this.park=null;let c=this.level&&this.w.parks.find(u=>u.run===t.name);if(c&&this.r()<.6){let u=c.lines.length;this.park={from:c.at,to:c.to+40,off:c.lines[Math.min(u-1,this.level-1)].off}}this.s.reset(r[0]-(o[1]-r[1])/a*i,r[1]+(o[0]-r[0])/a*i,l),this.max=this.r(...this.k.v),this.swing=this.r(...this.k.swing),this.turn=this.k.turn*this.r(.8,1.2)*(t.m?.62:1);let h=this.max*this.r(.5,.9);this.s.vx=Math.sin(l)*h,this.s.vz=-Math.cos(l)*h,this.ph=this.r(0,6.28),this.steer=0,this.stop=0,this.next=this.r(15,50),this.stuck=0,this.wedge=0,this.live=!0,this.s.wedge=0}clear(t,e,n,i){let r=Math.sin(n),o=-Math.cos(n),a=this.w,l=t,c=e;for(let h=2;h<=i;h+=2){let u=t+r*h,p=e+o*h,f=!1;if(a.eachTree(u,p,1.7,d=>{Math.hypot(a.tx[d]-u,a.tz[d]-p)<1.9&&(f=!0)}),f||a.ropes&&a.ropes.cross(l,c,u,p)||a.liftHit&&a.liftHit(u,p,1.1)||a.slow&&a.slow.near(u,p)||a.postHit(u,p,.8))return h;l=u,c=p}return i+1}step(t){let e=this.s,n=Ic,i=1e9,r=this.at;for(let B=this.at-6;B<this.at+24;B+=6){let k=$e(this.line,Xn(B,0,this.L)),T=Math.hypot(k[0]-e.x,k[1]-e.z);T<i&&(i=T,r=Xn(B,0,this.L))}if(this.at=r,r>this.L-22){this.live=!1;return}let o=this.park&&r>this.park.from&&r<this.park.to?this.park:null,a=o?o.off:this.side,l=e.speed,c=$e(this.line,Math.min(this.L,r+9+l*1.2)),h=$e(this.line,Math.min(this.L,r+14+l*1.2)),u=Math.hypot(h[0]-c[0],h[1]-c[1])||1,p=c[0]-(h[1]-c[1])/u*a,f=c[1]+(h[0]-c[0])/u*a,d=Math.atan2(p-e.x,-(f-e.z)),v=this.w.slope(e.x,e.z,6),m=Math.hypot(...v);this.ph+=l/this.turn*Math.PI*n*(1+.25*Math.min(1,m));let g=this.max*(m>.5?.8:1),x=Xn((l-g)/(this.max*.35),-1,1),_=Xn((o?.16:this.swing)*(1+.55*x)*Xn(.35+m*2.2,.3,1.15),.12,1.25)*Xn(l/4,0,1),M=Math.sin(this.ph),b=d+(M+.16*Math.sin(this.ph*3))*_,S=Xn(6+l*1.7,8,32),y=this.clear(e.x,e.z,b,S);if(y<=S){let B=b,k=y-0;for(let T of[.3,-.3,.6,-.6,.95,-.95,1.35,-1.35]){let F=this.clear(e.x,e.z,b+T,S),N=F-Math.abs(T)*2.5-Math.abs(Rc(b+T-d))*2;N>k&&(k=N,B=b+T,y=F)}b=B}let w=Math.sin(e.yaw),E=-Math.cos(e.yaw),A=0;for(let B of t){if(B===e)continue;let k=B.x-e.x,T=B.z-e.z,F=Math.hypot(k,T),N=k*w+T*E,X=-k*E+T*w,$=5+l*.8;F<$&&N>0&&(b-=Math.sign(X||1)*(1-F/$)*.9*Xn(1.6-Math.abs(X)/3,0,1),Math.abs(X)<1.6&&F<3+l*.4&&(A=1))}this.next-=n,this.next<0&&l>2&&(this.stop=this.r(4,10),this.next=this.r(30,80)),this.stop-=n;let P=this.stop>0||!!A&&l>2;if(this.stuck=l<.6&&!(this.stop>0)&&e.down<=0?this.stuck+n:0,this.stuck>6&&(this.live=!1),this.stuck>1.2&&(this.free=1.6),(this.free=(this.free||0)-n)>0?b=this.out??=e.clearWay():this.out=void 0,this.stuck>1.8+1.4*(this.pushes||0)&&this.free>0&&!e.air){this.pushes=(this.pushes||0)+1;let B=this.out,k=-1;for(let T of[0,.5,-.5,1,-1]){let F=this.clear(e.x,e.z,this.out+T+(this.pushes>1?.25:0),14)-Math.abs(T)*2;F>k&&(k=F,B=this.out+T+(this.pushes>1?.25:0))}e.vx=Math.sin(B)*2.8,e.vz=-Math.cos(B)*2.8}l>3&&(this.pushes=0);let L=Rc(e.yaw-(this.y0??e.yaw))/n;this.y0=e.yaw;let I=P&&l<1.2||e.air&&e.airT>.3?0:Xn(Rc(b-e.yaw)*1.5-L*.16,-1,1);this.steer+=Xn(I-this.steer,-this.k.hands*n,this.k.hands*n);let O=y<2+l*l/11&&l>3;this.inp={steer:this.steer,brake:P||O||l>g*1.4&&!this.k.wedge,tuck:!P&&l<2.4};let z=this.k.wedge?Xn(.55+(l-this.max)*.4,.35,1)*Xn((l-1.6)/1.6,0,1):0;if(e.wedge+=(z-e.wedge)*Math.min(1,n*3),this.k.wedge&&!e.air&&e.down<=0&&l>.5){let B=Math.exp(-n*e.wedge*(.25+Math.max(0,l-this.max)*.9));e.vx*=B,e.vy*=B,e.vz*=B}e.step(this.inp,n),this.events=e.events.splice(0),this.falls=(this.falls||0)+this.events.filter(B=>B.type==="crash").length}},zy=new re,Np=new G,Dp=new G,Ko=new G,jo=new G,Pc=class{constructor(t,e,n,i,r){this.w=t,this.group=new Je,this.list=[],this.acc=0;for(let p=0;p<r;p++){let f=new Fu(t,p+1,[1,2,3,0,2,1,3][p%7]),d=new Ai(e,n,{outfit:_s[(p+1)%_s.length],low:!0,scale:.9+p*13%9*.018});d.up=new G(0,1,0),d.root.visible=!1,this.group.add(d.root),i.add(d.shadow),this.list.push({r:f,h:d,p:{}})}let[,o,a]=Tc(),l=(p,f,d,v=!0)=>{let m=new Ai(e,n,{});return m.pose.time=2,m.update({leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0,onFoot:f},{},1,p),m.bake(d,v)},c=(p,f)=>{let d=new wc(e,n,p,f);return this.group.add(d.mesh),d},h=l(!0,!1,a),u=l(!1,!1,a);this.sit=[c(l(!0,!1,o),8),c(h,90)],this.stand=[c(l(!1,!1,o),6),c(u,60)],this.dim=[c(h,24),c(u,24)],this.work=c(l(!1,!0,o,!1),3),this.solid=[this.work.mesh],this.shades=this.dim.map(p=>p.mesh),this.riders={begin:()=>[...this.sit,this.dim[0]].forEach(p=>p.begin()),add:(p,f,d)=>{d<60&&this.dim[0].add(p,f),(d<24&&this.sit[0].n<8?this.sit[0]:this.sit[1]).add(p,f)},end:()=>[...this.sit,this.dim[0]].forEach(p=>p.end())}}spawn(t,e,n){let{r:i}=t,r=this.w.info.runs;for(let o=0;o<14;o++){let a=r[i.r(0,r.length)|0],l=a.line[i.r(0,a.line.length)|0];if(Math.hypot(l[0]-e.x,l[1]-e.z)>420||!i.suits(a)||(a.L||=bi(a.line))<120)continue;let h=i.r(0,a.L-60),u=a.line;this.w.base(...u[0])<this.w.base(...u.at(-1))&&(u=[...u].reverse());let p=$e(u,h),f=Math.hypot(p[0]-e.x,p[1]-e.z);if(!(f<22||f>330)&&(jo.set(p[0],this.w.base(...p)+1,p[1]),!(!this.first&&f<130&&n.containsPoint(jo))&&!(this.w.nearestLodge&&this.w.nearestLodge(...p))&&!this.list.some(d=>d!==t&&d.r.live&&Math.hypot(d.r.s.x-p[0],d.r.s.z-p[1])<14))){i.start(a,h),t.h.up.set(...i.s.n);return}}}step(t,e,n){this.acc=Math.min(this.acc+t,.1);let i=[...this.list.filter(r=>r.r.live).map(r=>r.r.s),...this.friends||[],e];for(;this.acc>=Ic;){this.acc-=Ic;for(let r of this.list){let o=r.r.s;if(!r.r.live)continue;r.p.x=o.x,r.p.y=o.y,r.p.z=o.z,r.p.yaw=o.yaw,r.r.step(i);let a=e.x-o.x,l=e.z-o.z,c=Math.hypot(a,l);if(c<.75&&Math.abs(e.y-o.y)<1.5&&!e.riding){let h=Math.hypot(e.vx-o.vx,e.vz-o.vz),u=c?a/c:1,p=c?l/c:0;e.x+=u*(.76-c),e.z+=p*(.76-c),h>4&&!e.onFoot&&(e.down<=0&&n(h),o.crash("",h),o.vx-=u*2,o.vz-=p*2)}}}}update(t,e,n,i,r){for(let o of this.list){let a=o.r.s;if(!o.r.live||Math.hypot(a.x-e.x,a.z-e.z)>460){if(o.r.live=!1,this.spawn(o,e,i),!o.r.live){o.h.root.visible=!1,o.h.sync();continue}Object.assign(o.p,{x:a.x,y:a.y,z:a.z,yaw:a.yaw})}let l=this.acc/Ic,c=o.p,h=o.h,u=c.x+(a.x-c.x)*l,p=c.y+(a.y-c.y)*l,f=c.z+(a.z-c.z)*l,d=c.yaw+Rc(a.yaw-c.yaw)*l,v=Math.hypot(u-n.x,p-n.y,f-n.z);jo.set(u,p+.9,f);let m=i.intersectsSphere(new Kn(jo.clone(),2));if(h.root.visible=m||v<40,!h.root.visible){h.sync();continue}if(Dp.set(...a.air?[0,1,0]:a.n),h.up.lerp(Dp,1-Math.exp(-t*(a.air?2:12))).normalize(),Ko.set(Math.sin(d),0,-Math.cos(d)),Ko.addScaledVector(h.up,-Ko.dot(h.up)).normalize(),Np.crossVectors(Ko,h.up),h.root.quaternion.setFromRotationMatrix(zy.makeBasis(Np,h.up,jo.copy(Ko).negate())),h.root.position.set(u,p+.02,f),(v<260||a.down>0)&&(h.update(a,o.r.inp,t),h.tumble(a,t,this.w)),r&&v<70&&!a.air){let g=a.speed,x=(a.down>0?g*.35:(a.slip*1.5+a.carve*3*Xn((g-5)/9,0,1))*Xn(g/6,0,1))*t*22,_=Math.cos(d),M=Math.sin(d),b=a.slip>.8?Math.sign(a.vx*_+a.vz*M):-Math.sign(a.edge);for(let S=0;S<x+Math.random()-.5;S++){let y=(Math.random()-.7)*1.4;r.add(u+_*b*.2+M*y,p+.05,f+M*b*.2-_*y,a.vx*.45+_*b*(1+Math.random()*2)+Math.random()-.5,a.vy*.4+.7+Math.random()*1.4,a.vz*.45+M*b*(1+Math.random()*2)+Math.random()-.5,.05+Math.random()*.08)}}h.mesh.geometry=Tc()[v<9?0:v<55?1:2],h.mesh.visible=m,h.sync(),h.shadow.visible=v<75}this.first=!1}lines(t,e,n){if(Math.hypot(e.x-(this.lx??1e9),e.z-this.lz)<8)return;this.lx=e.x,this.lz=e.z;let i=new re,r=[...this.stand,this.dim[1]];r.forEach(o=>o.begin()),this.work.begin(),t.lines.forEach(([o,a,l,c],h)=>{if(h%10===3)return;let u=Math.hypot(o-e.x,a-e.z);u>260||(i.makeRotationY(l).setPosition(o,n.y(o,a)+.02,a),u<60&&this.dim[1].add(i,h*5+1),(u<18&&this.stand[0].n<6?this.stand[0]:this.stand[1]).add(i,h*5+1))});for(let o of t.lifts)for(let a of[0,1]){let l=a?o.line.at(-1):o.line[0],c=l[0]-o.dz*4.45,h=l[1]+o.dx*4.45;Math.hypot(c-e.x,h-e.z)<90&&this.work.add(i.copy(new re().makeRotationY(o.yaw+Math.PI/2)).setPosition(c,n.y(c,h),h),1)}r.forEach(o=>o.end()),this.work.end()}};var is=["#c93a14","#8c1f1a","#e8751a","#e8b21c","#5da832","#1f6b4a","#1b8a9a","#1f63b5","#14213a","#6b3fa0","#d6548a","#ece9e2","#8b9299","#5a4330","#17191d"],ky=["Red","Dark red","Orange","Yellow","Lime","Forest green","Teal","Blue","Navy","Purple","Pink","White","Grey","Brown","Black"],Lc={c:["#c93a14","#14213a","#17191d","#ece9e2","#14213a",Cc[0],Ac[1],Ec[1],"#1f63b5","#ece9e2","#17191d"],pat:0,hat:0,hair:0,size:1},Ou=[["Jacket",0,is],["Second colour",1,is],["Pattern","pat",[["Shoulders",0],["Plain",1],["Stripes",2],["Camo",3],["Plaid",4],["Fade",5],["Slash",6]]],["Trousers",2,is],["Hat","hat",[["Helmet",0],["Beanie",1]]],["Hat colour",3,is],["Goggles",5,Cc],["Neck warmer",4,is],["Gloves",10,is],["Boots",9,is],["Skis",8,is],["Skin",6,Ac],["Hair","hair",[["Tucked in",0],["Long",1]]],["Hair colour",7,Ec],["Height","size",[["Small",.82],["Medium",.92],["Tall",1]]]];function Fr(s){let t={...Lc,c:[...Lc.c]};if(!s||typeof s!="object")return t;Array.isArray(s.c)&&s.c.slice(0,11).forEach((e,n)=>{/^#[0-9a-f]{6}$/i.test(e)&&(t.c[n]=e)});for(let[,e,n]of Ou)typeof e=="string"&&n.some(i=>i[1]===s[e])&&(t[e]=s[e]);return t}function Up(s=Math.random){let t={...Lc,c:[...Lc.c]},e=n=>n[s()*n.length|0];for(let[,n,i]of Ou)typeof n=="string"?t[n]=e(i)[1]:t.c[n]=e(i);return t}function Fp(s,t,e){s.replaceChildren();let n=[];for(let[r,o,a]of Ou){let l=document.createElement("fieldset"),c=document.createElement("legend"),h=document.createElement("div");c.textContent=r,l.append(c,h),a.forEach((u,p)=>{let f=document.createElement("button"),d=Array.isArray(u)?u[1]:u;f.type="button",Array.isArray(u)?f.textContent=u[0]:(f.className="sw",f.style.background=u,f.setAttribute("aria-label",`${r}: ${a===is?ky[p]:"choice "+(p+1)}`)),f.onclick=()=>{typeof o=="string"?t[o]=d:t.c[o]=d,i(),e(t)},n.push(()=>f.setAttribute("aria-pressed",String((typeof o=="string"?t[o]:t.c[o])===d))),h.append(f)}),s.append(l)}let i=()=>n.forEach(r=>r());return i(),i}var Qo=xn.lodges,ci=2.4,si=2.6,zu=.4,ku=class{constructor(t,e){this.w=t,this.real=e.name,this.name=Qo[e.name];let n=e.p,i=0;for(let f=0;f<n.length;f++){let d=n[(f+1)%n.length];i+=n[f][0]*d[1]-d[0]*n[f][1]}this.pts=i>0?n:[...n].reverse(),this.area=Math.abs(i)/2;let r=this.pts,o=r.length,a=r.map(f=>f[0]),l=r.map(f=>f[1]);this.box=[Math.min(...a),Math.min(...l),Math.max(...a),Math.max(...l)],this.c=[a.reduce((f,d)=>f+d)/o,l.reduce((f,d)=>f+d)/o];let c=-1e9;for(let f=this.box[0]-1;f<=this.box[2]+1;f++)for(let d=this.box[1]-1;d<=this.box[3]+1;d++)ks(f,d,r)&&(c=Math.max(c,t.y(f,d)));for(let f of r)c=Math.max(c,t.y(...f));this.fy=c+.18,this.H=Math.min(4.4,Math.max(3.5,e.h)),this.roofY=this.fy+this.H+.3,this.edges=r.map((f,d)=>{let v=r[(d+1)%o],m=Math.hypot(v[0]-f[0],v[1]-f[1]),g=(v[0]-f[0])/m,x=(v[1]-f[1])/m;return{a:f,l:m,dx:g,dz:x,ox:x,oz:-g}});let h=null;for(let f of this.edges)if(!(f.l<4.5))for(let d of[.5,.3,.7]){let v=f.l*d;if(v<2||f.l-v<2)continue;let m=0;for(let g=1;g<9;g+=1){let x=this.fy-t.y(f.a[0]+f.dx*v+f.ox*g,f.a[1]+f.dz*v+f.oz*g);m+=x<0?-x*9:x,(this.w.info.buildings.some(_=>_!==e&&ks(f.a[0]+f.dx*v+f.ox*g,f.a[1]+f.dz*v+f.oz*g,_.p))||ks(f.a[0]+f.dx*v+f.ox*g,f.a[1]+f.dz*v+f.oz*g,r))&&(m+=50)}(!h||m<h.bad)&&(h={e:f,u:v,bad:m})}let u=h.e,p=h.u;this.door={e:u,u:p,x:u.a[0]+u.dx*p,z:u.a[1]+u.dz*p},this.rampEnd=si;for(let f=si;f<26&&(this.rampEnd=f,!(this.fy-(f-si)*zu<=t.y(this.door.x+u.ox*f,this.door.z+u.oz*f)+.02));f+=.25);this.solid=[],this.segs=[];for(let f of this.edges)f===u?this.segs.push([f.a[0],f.a[1],f.a[0]+f.dx*(p-ci/2),f.a[1]+f.dz*(p-ci/2)],[f.a[0]+f.dx*(p+ci/2),f.a[1]+f.dz*(p+ci/2),f.a[0]+f.dx*f.l,f.a[1]+f.dz*f.l]):this.segs.push([f.a[0],f.a[1],f.a[0]+f.dx*f.l,f.a[1]+f.dz*f.l]);this.furnish()}in(t,e){return ks(t,e,this.pts)}local(t,e){let n=this.door.e,i=t-this.door.x,r=e-this.door.z;return[i*n.dx+r*n.dz,i*n.ox+r*n.oz]}floor(t,e){if(this.in(t,e))return this.fy;let[n,i]=this.local(t,e);return Math.abs(n)>1.9||i<-.4||i>this.rampEnd?-1e9:i<si?this.fy:this.fy-(i-si)*zu}furnish(){let t=[...this.edges].sort((v,m)=>m.l-v.l),e=this.door.e,n=(v,m,g)=>[v.a[0]+v.dx*m-v.ox*g,v.a[1]+v.dz*m-v.oz*g],i=v=>Math.atan2(-v.dz,v.dx),r=t.find(v=>v!==e&&v.l>4)||t[0],o=t.find(v=>v!==e&&v!==r&&v.l>4)||r;this.items=[];let a=(v,m,g,x,_,M,b)=>{this.items.push({kind:v,x:m,z:g,ry:x,w:_,d:M,...b}),this.solid.push([m,g,Math.cos(x),-Math.sin(x),_/2,M/2])},l=n(r,r.l*(r===o?.28:.5),.75);this.fire=[l[0],this.fy+.55,l[1]],a("fire",l[0],l[1],i(r)+Math.PI,2.6,1.1);let c=Math.min(6,o.l*(r===o?.38:.6)),h=n(o,o.l*(r===o?.72:.5),1.75);this.bar=[h[0],h[1]],a("bar",h[0],h[1],i(o)+Math.PI,c,.75),this.seats=[];let u=i(t[0]),p=t[0].dx,f=t[0].dz,d=60;for(let v=-d;v<=d;v+=3.5)for(let m=-d;m<=d;m+=3.1){let g=this.c[0]+p*v-f*m,x=this.c[1]+f*v+p*m;if(!this.in(g,x))continue;let _=this.edges.every(S=>{let y=(g-S.a[0])*S.dx+(x-S.a[1])*S.dz,w=Math.abs((g-S.a[0])*S.ox+(x-S.a[1])*S.oz);return y<-1||y>S.l+1||w>1.7}),[M,b]=this.local(g,x);if(Math.abs(M)<2.2&&b>-4&&(_=!1),(Math.hypot(g-l[0],x-l[1])<2.9||Math.abs((g-h[0])*o.dx+(x-h[1])*o.dz)<c/2+1&&Math.abs((g-h[0])*o.ox+(x-h[1])*o.oz)<2.4)&&(_=!1),!(!_||this.items.length>44)){a("table",g,x,u,1.9,1.75);for(let S of[-1,1])for(let y of[-.45,.45])this.seats.push([g+p*y-f*S*.72,x+f*y+p*S*.72,Math.atan2(f*S,p*S)])}}}block(t,e,n=.3){for(let i=0;i<2;i++){for(let[r,o,a,l]of this.segs){let c=a-r,h=l-o,u=Math.min(1,Math.max(0,((t-r)*c+(e-o)*h)/(c*c+h*h))),p=t-r-c*u,f=e-o-h*u,d=Math.hypot(p,f),v=n+.16;d<v&&d>1e-6&&(t+=p/d*(v-d),e+=f/d*(v-d))}for(let[r,o,a,l,c,h]of this.solid){let u=t-r,p=e-o,f=u*a+p*l,d=-u*l+p*a,v=c+n-Math.abs(f),m=h+n-Math.abs(d);if(v>0&&m>0)if(v<m){let g=Math.sign(f||1)*v;t+=a*g,e+=l*g}else{let g=Math.sign(d||1)*m;t-=l*g,e+=a*g}}}return[t,e]}},By=(s,t)=>new Rt(s,t),Vy={leg:.5,lean:0,edge:0,crouch:0,down:0},Nc=class{constructor(t,e,n){this.group=new Je,this.list=t.info.buildings.filter(x=>Qo[x.name]).map(x=>new ku(t,x)),this.fireU={value:new G(0,-1e4,0)},this.casters=[];let i=In(e,n,{side:me}),r=this.inner(e,n),o=[],a=[],l=[],c="#352a21",h="#7d7a74",u="#b08d66",p="#86694c",f="#f3f6fb",d="#26282b";for(let x of this.list){let _=vs[x.real]||wr,M=_.wall,b=_.trim,S=_.deck||"#8a6644",y=x.fy,w=y+x.H,E=(N,X,$,Q)=>gt(N.a[0]+N.dx*X+N.ox*$,Q,N.a[1]+N.dz*X+N.oz*$,0,Math.atan2(-N.dz,N.dx));for(let N of x.edges){let X=[];N===x.door.e&&X.push([x.door.u-ci/2,x.door.u+ci/2,0,2.5]);let $=Math.floor((N.l-1)/3.1);for(let ut=0;ut<$;ut++){let ct=(ut+.5)*N.l/$;X.some(ft=>ct+1.3>ft[0]&&ct-1.3<ft[1])||X.push([ct-(_.tall?1.3:1.05),ct+(_.tall?1.3:1.05),_.tall?.35:.95,_.tall?3.7:2.75])}X.sort((ut,ct)=>ut[0]-ct[0]);let Q=(ut,ct,ft,kt)=>{if(ct-ut<.01||kt-ft<.01)return;let Tt=(ut+ct)/2,Nt=(ft+kt)/2;o.push([tt(ct-ut,kt-ft,.14),M,E(N,Tt,.08,Nt)]),a.push([tt(ct-ut,kt-ft,.12),u,E(N,Tt,-.06,Nt)])},W=0;for(let ut of X){Q(W,ut[0],y,w),Q(ut[0],ut[1],y,y+ut[2]),Q(ut[0],ut[1],y+ut[3],w),W=ut[1];let ct=ut[1]-ut[0],ft=(ut[0]+ut[1])/2;if(ut[2]){l.push([new yi(ct,ut[3]-ut[2]),"#ffffff",E(N,ft,.05,y+(ut[2]+ut[3])/2)]);for(let kt of[-1,0,1])o.push([tt(.09,ut[3]-ut[2],.26),b,E(N,ft+kt*ct/2,.03,y+(ut[2]+ut[3])/2)]);for(let kt of[ut[2],ut[3]])o.push([tt(ct+.2,.1,.34),b,E(N,ft,.05,y+kt)])}else for(let kt of[-1,1])o.push([tt(.18,2.6,.36),b,E(N,ft+kt*(ct/2+.05),.02,y+1.25)]),o.push([tt(1.1,2.4,.07),_.doors||"#8b3a22",E(N,ft+kt*(ct/2+.12),.72,y+1.2).multiply(gt(0,0,0,0,kt*1.45))])}Q(W,N.l,y,w);let J=ut=>y-x.w.y(N.a[0]+N.dx*ut+N.ox,N.a[1]+N.dz*ut+N.oz),at=6;for(let ut=0;ut<=N.l;ut+=1.5)at=Math.max(at,J(ut)+1.2);o.push([tt(N.l+.3,at,.3),h,E(N,N.l/2,.02,y-at/2)]),xn.village&&vs[x.real]&&this.base(_,N,y,J,E,o),o.push([tt(N.l+.2,.3,.3),b,E(N,N.l/2,.1,w)]);for(let ut=y+.95+.24;ut<w-.2;ut+=.24){let ct=0;for(let ft of[...X,[N.l,N.l,0,9]])!(ut>y+ft[2]&&ut<y+ft[3])&&ft[0]<N.l||(ft[0]-ct>.05&&o.push([tt(ft[0]-ct,.025,.05),b,E(N,(ct+ft[0])/2,.16,ut)]),ct=ft[1])}{let ut=N===x.door.e?[[0,x.door.u-ci/2-.2],[x.door.u+ci/2+.2,N.l]]:[[0,N.l]];for(let[ct,ft]of ut)if(_.skirt){o.push([tt(ft-ct,.92,.1),_.skirt,E(N,(ct+ft)/2,.17,y+.46)]);for(let kt=ct+.1;kt<ft;kt+=.2)o.push([tt(.06,.92,.05),"#7f807c",E(N,kt,.24,y+.46)])}if(_.stone&&N===x.door.e)for(let ct of[-1,1])o.push([tt(1.3,2.9,.7),"#a58a68",E(N,x.door.u+ct*(ci/2+.85),.3,y+1.45)],...[0,1,2,3,4,5,6].map(ft=>[tt(.34+ft*7%3*.1,.3,.06),["#8d7455","#bfa27c","#6f5e4a"][ft%3],E(N,x.door.u+ct*(ci/2+.5+ft*5%4*.22),.68,y+.3+ft*.37)]));_.stone&&N===x.door.e&&o.push([tt(ci+3.6,.22,1.9),b,E(N,x.door.u,.8,y+3)],[tt(ci+3.4,.16,1.8),f,E(N,x.door.u,.8,y+3.2)])}if(x.roofY-w>.5&&(o.push([tt(N.l+.1,x.roofY-w,.2),M,E(N,N.l/2,.05,(x.roofY+w)/2)]),x.roofY-w>2.4))for(let ut=2;ut<N.l-1;ut+=3.1)o.push([tt(1.7,1.3,.1),"#2c3f54",E(N,ut,.13,w+1.6)]);if(!_.tight)for(let ut=.3;ut<N.l;ut+=1.6)o.push([tt(.18,.2,1),b,E(N,ut,.5,x.roofY-.12)])}let A=Bn.triangulateShape(x.pts.map(N=>By(N[0],N[1])),[]),P=(N,X,$,Q,W)=>{let J=[],at=[];for(let ct of A)for(let ft of ct){let kt=x.pts[ft],Tt=Math.hypot(kt[0]-x.c[0],kt[1]-x.c[1]);J.push(kt[0]+(kt[0]-x.c[0])/Tt*X,N,kt[1]+(kt[1]-x.c[1])/Tt*X),at.push(0,W,0)}let ut=new Ae;ut.setAttribute("position",new Qt(J,3)),ut.setAttribute("normal",new Qt(at,3)),$.push([ut,Q])};P(y,0,a,p,1),P(w,0,a,"#94775a",-1);let L=gc(x.real,x.pts,x.roofY);if(o.push(...L.out),L.flat&&(P(x.roofY,_.tight?.1:1,o,c,-1),P(x.roofY+.55,_.tight?.15:1.05,o,f,1)),L.flat)for(let N=0;N<x.pts.length;N++){let X=J=>{let at=Math.hypot(J[0]-x.c[0],J[1]-x.c[1]);return[J[0]+(J[0]-x.c[0])/at*(_.tight?.12:1.02),J[1]+(J[1]-x.c[1])/at*(_.tight?.12:1.02)]},$=X(x.pts[N]),Q=X(x.pts[(N+1)%x.pts.length]),W=Math.hypot(Q[0]-$[0],Q[1]-$[1]);o.push([tt(W,.56,.1),_.tight?b:f,gt(($[0]+Q[0])/2,x.roofY+.28,($[1]+Q[1])/2,0,Math.atan2(-(Q[1]-$[1]),Q[0]-$[0]))])}let I=[...x.edges].sort((N,X)=>X.l-N.l)[0],O=Math.atan2(-I.dz,I.dx);for(let N of x.items)N.kind==="table"&&a.push([Ce(.02,.02,.9,5),d,gt(N.x,w-.45,N.z)],[Ce(.1,.24,.2,12),"#ffdf9e",gt(N.x,w-.95,N.z)]);let z=x.door,B=z.e,k=x.rampEnd-si,T=(N,X,$,Q,W,J=0)=>o.push([Q,W,E(B,z.u+N,X,$).multiply(gt(0,0,0,J))]);T(0,si/2,y-.1,tt(3.8,.2,si),S);for(let N of[-1.7,1.7])T(N,si-.15,y-1.6,tt(.2,3.1,.2),c);let F=Math.max(1,Math.round(k/.38));for(let N=0;N<F;N++)T(0,si+(N+.5)*k/F,y-(N+.5)*k/F*zu-.1,tt(3.4,.2,k/F+.03),S);for(let N of[-1.85,1.85]){T(N,si/2,y+1,tt(.09,.09,si),b);for(let X=.2;X<=si;X+=1.1)T(N,X,y+.5,tt(.09,1,.09),b)}T(3.4,1.1,x.w.y(z.x+B.dx*3.4+B.ox*1.1,z.z+B.dz*3.4+B.oz*1.1)+1,tt(2.2,.1,.1),c);for(let N=0;N<7;N++)T(2.5+N*.3,1.2,x.w.y(z.x+B.dx*3.4+B.ox*1.1,z.z+B.dz*3.4+B.oz*1.1)+.85,tt(.09,1.75,.025),["#d9431e","#2a75c9","#f1b62c","#2b2e33","#3aa06b","#e7e9ec","#8c3fae"][N],-.12);for(let N of x.items){let X=gt(N.x,y,N.z,0,N.ry),$=(Q,W,...J)=>a.push([Q,W,X.clone().multiply(gt(...J))]);if(N.kind==="table"){$(tt(1.9,.07,.82),"#b98550",0,.76,0);for(let Q of[-.75,.75])$(tt(.1,.74,.6),c,Q,.37,0);for(let Q of[-.72,.72]){$(tt(1.8,.06,.32),"#a87342",0,.46,Q);for(let W of[-.7,.7])$(tt(.08,.44,.26),c,W,.22,Q)}$(Ce(.045,.04,.1,10),"#f2f2ee",.4,.85,.18),$(Ce(.045,.04,.1,10),"#c4452a",-.5,.85,-.2)}if(N.kind==="fire"){$(tt(2.6,1.6,.35),h,0,.8,-1*-.45);for(let W of[-1.02,1.02])$(tt(.56,1.35,.95),h,W,.67,0);$(tt(2.7,.5,1.05),"#837e76",0,1.55,0),$(tt(2.9,.12,1.2),c,0,1.86,0),$(tt(1.9,x.H-1.9,.8),h,0,1.9+(x.H-1.9)/2,0),$(tt(1.5,.1,.9),"#23201e",0,.05,0);for(let W of[-.2,0,.2])$(Ce(.075,.075,.95,8),"#2d1c12",W*.4,.18+Math.abs(W)*.3,W,0,0,Math.PI/2+W);$(tt(3,.02,2),"#7c2620",0,.015,-2)}if(N.kind==="bar"){$(tt(N.w,1.02,.6),"#5c3a22",0,.51,0),$(tt(N.w+.2,.07,.8),"#c08c55",0,1.06,0),$(tt(N.w*.9,.08,.3),"#9a6a40",0,1.7,1.55),$(tt(N.w*.9,.08,.3),"#9a6a40",0,2.15,1.55);for(let Q=-N.w*.4;Q<N.w*.4;Q+=.32)$(Ce(.05,.05,.24,8),["#8c2f1f","#e9d9a8","#2f5b46","#c98a2b"][Math.abs(Math.round(Q*7))%4],Q,1.87,1.55),$(Ce(.06,.05,.11,10),"#f4f1ea",Q,2.25,1.55);$(tt(.5,.42,.4),"#b9bec2",N.w*.28,1.3,.1);for(let Q of[-.3,-.1,.1])$(Ce(.05,.042,.1,10),"#e9e4d8",Q,1.15,-.12);for(let Q=-N.w*.4;Q<=N.w*.4;Q+=.8)$(Ce(.17,.17,.06,12),c,Q,.74,-.85),$(Ce(.03,.03,.72,6),d,Q,.37,-.85)}}this.sign(x,e),this.flame(x,e)}let v=new he(Be(o),i),m=new he(Be(a),r);v.frustumCulled=m.frustumCulled=!1,this.group.add(v,m),this.casters.push(v,m);let g=new he(Be(l),new ye({glslVersion:Ee,side:me,transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${qe} in vec3 vP, vN; out vec4 o; void main(){ vec3 v = normalize(vP-uEye), n = normalize(vN); if (dot(n,v) > 0.) n = -n; float f = .05+.95*pow(1.+dot(v,n),4.); o = vec4(film(skyBase(reflect(v,n))),f*.75+.06); }`}));g.frustumCulled=!1,g.renderOrder=3,this.group.add(g),this.people=[0,1,2,3,4,5].map(x=>{let _=new Ai(e,n,{outfit:_s[(x*3+2)%_s.length],tone:(x*.31+.1)%1,hair:x%2,low:!0});return _.gear(!1),_.indoor(1),_.root.visible=!1,this.group.add(_.root),_}),this.at=null}base(t,e,n,i,r,o){let a=Math.max(1,Math.floor((e.l-.6)/3.1)),l=e.l/a;for(let c=0;c<a;c++){let h=(c+.5)*l,u=Math.min(i(h-l/2+.1),i(h),i(h+l/2-.1));if(t.lower&&u>3.1){o.push([tt(l+.02,2.75,.12),t.wall,r(e,h,.2,n-1.45)]);for(let d=.4;d<2.7;d+=.3)o.push([tt(l,.025,.05),t.trim,r(e,h,.27,n-d)]);o.push([tt(1.9,1.35,.08),"#22384a",r(e,h,.27,n-1.45)]);for(let d of[-1,0,1])o.push([tt(.1,1.45,.14),t.trim,r(e,h+d*.95,.3,n-1.45)]);for(let d of[-.7,.7])o.push([tt(2.05,.11,.16),t.trim,r(e,h,.3,n-1.45+d)]);o.push([tt(l+.02,.2,.2),t.trim,r(e,h,.24,n-2.85)])}let p=t.lower&&u>3.1?3:.1,f=Math.max(i(h-l/2),i(h+l/2))+.2;for(let d=p+.2,v=0;d<f;d+=.42,v++)for(let m=v%2*.45;m<l-.3;m+=.95){let g=Math.abs(Math.sin((e.a[0]+h+m)*12.9+v*78.2)*43758.5)%1,x=.5+g*.42;o.push([tt(x,.36,.08),["#8d8069","#a3947a","#6f6759","#93897c","#7b6a55"][g*5|0],r(e,Math.min(e.l-x/2,h-l/2+m+.47),.18+g*.04,n-d)])}}}inner(t,e){return new ye({glslVersion:Ee,side:me,vertexColors:!0,uniforms:{...t,uFire:this.fireU},vertexShader:"out vec3 vP, vN, vC; void main(){ vP = position; vN = normal; vC = pow(color,vec3(2.2)); gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${qe}${Bi} uniform vec3 uFire; in vec3 vP, vN, vC; out vec4 o; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N; float edge = shadowEdge(vP), vis = dynShadow(vP+N*.02,.0010)*(1.-edge);
      vec3 q = abs(N.y) > .6 ? vP.xzy : (abs(N.x) > abs(N.z) ? vP.zyx : vP.xyz); float gr = fbm(vec2(q.x*1.2,q.y*14.))*.5+.72; float bd = smoothstep(.0,.03,abs(fract(q.y*5.)-.5)-.47+.03); vec3 a = vC*gr*(1.-.35*bd*step(.12,vC.r)*step(vC.b,vC.r*.55));
      vec3 F = uFire-vP; float d2 = dot(F,F), fl = .85+.15*sin(uTime*11.+sin(uTime*7.3)*2.); vec3 l = vec3(1.,.80,.60)*(.66+.25*N.y+.14*dot(N,V)) + vec3(1.,.42,.13)*fl*5.*max(0.,dot(N,normalize(F))*.6+.4)/(1.+d2*.35) + SKYC*.20*(1.-.5*N.y) + SUNC*vis*max(dot(N,uSun),0.)*.8;
      l += vec3(1.,.85,.6)*3.*step(.8,vC.r)*step(vC.b,.5)*step(.6,vC.g); o = vec4(film(haze(a*l,vP)),1.); }`})}sign(t,e){let n=document.createElement("canvas");n.width=1024,n.height=160;let i=n.getContext("2d");i.fillStyle="#33210f",i.fillRect(0,0,1024,160),i.strokeStyle="#d9b27c",i.lineWidth=8,i.strokeRect(10,10,1004,140),i.fillStyle="#f4e3c3",i.font="700 88px Georgia,serif",i.textAlign="center",i.textBaseline="middle",i.fillText(t.name,512,84);let r=new Rs(n);r.anisotropy=8;let o=t.door.e,a=new he(new yi(4.2,.66),new ye({glslVersion:Ee,side:me,uniforms:{...e,tS:{value:r}},vertexShader:"out vec2 u; out vec3 vP; void main(){ u = uv; vec4 p = modelMatrix*vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`${qe} uniform sampler2D tS; in vec2 u; in vec3 vP; out vec4 o; void main(){ o = vec4(film(haze(pow(texture(tS,u).rgb,vec3(2.2))*1.5,vP)),1.); }`}));a.position.set(t.door.x+o.ox*.32,t.fy+3.05,t.door.z+o.oz*.32),a.rotation.y=Math.atan2(o.ox,o.oz),this.group.add(a)}flame(t,e){let n=t.items.find(r=>r.kind==="fire"),i=new he(new yi(1.15,.95),new ye({glslVersion:Ee,side:me,transparent:!0,depthWrite:!1,blending:Io,uniforms:e,vertexShader:"out vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${qe} in vec2 u; out vec4 o; void main(){ vec2 p = vec2(u.x*2.-1.,u.y); float n = fbm(vec2(p.x*2.6,p.y*2.2-uTime*2.1)); float f = smoothstep(.0,.55,(1.-p.y*1.05)*(1.-p.x*p.x)*1.25-(1.-n)*.95*(.35+p.y)); o = vec4(mix(vec3(1.,.22,.03),vec3(1.,.86,.42),f*f)*f,f); }`}));i.position.set(n.x,t.fy+.6,n.z),i.rotation.y=n.ry,i.renderOrder=4,this.group.add(i)}near(t,e,n=22){return this.list.find(i=>t>i.box[0]-n&&t<i.box[2]+n&&e>i.box[1]-n&&e<i.box[3]+n)}live(t){if(this.at)for(let e of this.people)e.root.visible&&e.update(Vy,{},t,"bench")}update(t,e){let n=this.near(t,e,60)||null;n!==this.at&&(this.at=n,this.fireU.value.set(...n?n.fire:[0,-1e4,0]),this.people.forEach((i,r)=>{let o=n&&n.seats[(r*5+1)%n.seats.length];i.root.visible=!!o,o&&(i.root.position.set(o[0],n.fy,o[1]),i.root.rotation.y=o[2],i.update({leg:.5,lean:0,edge:0,crouch:0,down:0},{},1,"bench"))}))}},Dc=class{constructor(t,e){this.w=t,this.l=e}start(t){this.yaw=t.yaw,this.pitch=-.05,this.ph=0,this.v=0,this.y=t.y}ground(t,e,n){let i=this.w.y(t,e),r=this.l.near(t,e,30);if(!r)return i;let o=r.floor(t,e);return r.in(t,e)||o>i?o:i}step(t,e,n){this.tv=(this.tv||0)+((e.steer||0)-(this.tv||0))*Math.min(1,n*12),this.yaw+=this.tv*2.3*n;let i=(e.walk||0)*(e.grab?bp:Mp);this.v+=Math.max(-n*6,Math.min(n*(Math.abs(i)>2?4.5:6),i-this.v));let r=t.x+Math.sin(this.yaw)*this.v*n,o=t.z-Math.cos(this.yaw)*this.v*n,a=this.l.near(r,o,6);a&&([r,o]=a.block(r,o)),this.w.eachTree(r,o,1.4,d=>{let v=r-this.w.tx[d],m=o-this.w.tz[d],g=Math.hypot(v,m),x=.65;g<x&&g&&(r+=v/g*(x-g),o+=m/g*(x-g))});for(let d of this.w.info.buildings)!Qo[d.name]&&ks(r,o,d.p)&&(r=t.x,o=t.z);let l=this.ground(t.x,t.z);this.ground(r,o)-this.y>.9&&a&&!a.in(t.x,t.z)&&a.in(r,o)&&(r=t.x,o=t.z),t.x=Math.min(He-12,Math.max(12,r)),t.z=Math.min(He-12,Math.max(12,o));let u=this.ground(t.x,t.z);this.y+=(u-this.y)*Math.min(1,n*14),t.walkUp=(t.walkUp||0)+((Math.abs(this.v)>.3?(u-l)/(Math.abs(this.v)*n):0)-(t.walkUp||0))*Math.min(1,n*5),t.y=this.y,t.yaw=this.yaw;let p=this.ph;this.ph+=Lu(this.v,this.tv)*n*(Math.abs(this.v)+Math.abs(this.tv)>.04?1:0),this.stepped=Math.floor(this.ph*2)!==Math.floor(p*2)&&t.walkAmt>.3,t.under||=(d,v)=>this.ground(d,v),t.vx=t.vy=t.vz=0,t.speed=Math.abs(this.v),t.slip=t.carve=t.edge=t.lean=t.flip=t.spin=0,t.leg=.98,t.n=[0,1,0],t.air=!1,t.down=0,t.walk=this.ph,t.soft=this.ground(t.x,t.z)<=this.w.y(t.x,t.z)+.02&&!(a&&a.in(t.x,t.z)),t.walkV=this.v,t.walkTurn=this.tv;let f=Math.min(1,Math.max(Math.abs(this.v)/.7,Math.abs(this.tv)*.9));t.walkAmt=(t.walkAmt||0)+(f-(t.walkAmt||0))*Math.min(1,n*10)}};var Uc=class{constructor(t,e=1600){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.l=new Float32Array(e*2);let n=new Ae;n.setAttribute("position",this.pa=new je(this.p,3)),n.setAttribute("aL",this.la=new je(this.l,2)),this.mesh=new ho(n,new ye({glslVersion:Ee,transparent:!0,depthWrite:!1,uniforms:{...t,uPx:{value:800}},vertexShader:"in vec2 aL; out float vA; out vec3 vP; uniform float uPx; void main(){ vP = position; vec4 q = viewMatrix*vec4(position,1.); gl_Position = projectionMatrix*q; float t = 1.-aL.x; vA = aL.x > 0. ? min(1.,aL.x*1.6)*smoothstep(.0,.08,t) : 0.; gl_PointSize = aL.x > 0. ? clamp(aL.y*(1.+t*3.5)*uPx/max(.4,-q.z),1.,190.) : 0.; }",fragmentShader:`${qe} in float vA; in vec3 vP; out vec4 o; void main(){ vec2 q = gl_PointCoord*2.-1.; float r = dot(q,q); if (r > 1.) discard; float a = (1.-r)*(1.-r)*vA*.42; vec3 v = normalize(vP-uEye); vec3 c = vec3(.93,.95,.98)*(SUNC*(.34+.5*pow(max(dot(v,uSun),0.),5.))+SKYC*.75); o = vec4(film(haze(c,vP)),a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(t,e,n,i,r,o,a){let l=this.i=(this.i+1)%this.n;this.p.set([t,e,n],l*3),this.v.set([i,r,o],l*3),this.l[l*2]=.7+.3*Math.random(),this.l[l*2+1]=a}update(t,e){let{p:n,v:i,l:r,n:o}=this;for(let a=0;a<o;a++){if(r[a*2]<=0)continue;let l=a*3;r[a*2]-=t*1.15;let c=1-t*2.4;i[l]=i[l]*c+t*.8,i[l+1]=(i[l+1]-6*t)*c,i[l+2]*=c,n[l]+=i[l]*t,n[l+1]+=i[l+1]*t,n[l+2]+=i[l+2]*t}this.pa.needsUpdate=this.la.needsUpdate=!0}},Fc=class{constructor(t,e,n=1500){this.n=n,this.c=0;let i=this.P=new Float32Array(n*2*4*3),r=this.A=new Float32Array(n*2*4*2),o=[];for(let l=0;l<n*2;l++){let c=l*4;o.push(c,c+1,c+2,c+2,c+1,c+3)}let a=this.g=new Ae;a.setAttribute("position",this.pa=new je(i,3).setUsage(Mi)),a.setAttribute("aA",this.aa=new je(r,2).setUsage(Mi)),a.setIndex(o),this.mesh=new he(a,new ye({glslVersion:Ee,transparent:!0,depthWrite:!1,side:me,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{...t,tLight:e},vertexShader:"in vec2 aA; out vec2 vA; out vec3 vP; void main(){ vP = position; vA = aA; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${qe} in vec2 vA; in vec3 vP; out vec4 o; void main(){ float e = abs(vA.x*2.-1.); float a = vA.y*(1.-smoothstep(.55,1.,e))*(1.-smoothstep(60.,170.,length(vP-uEye))); float wall = smoothstep(.0,1.,vA.x); o = vec4(mix(vec3(.30,.42,.62),vec3(.60,.70,.84),wall),a*.62); }`})),this.mesh.frustumCulled=!1,this.last=[null,null]}lift(){this.last=[null,null]}add(t,e,n,i,r,o,a,l){let c=[e-r*a,n,i-o*a,e+r*a,n,i+o*a],h=this.last[t];if(!(h&&Math.hypot(h.x-e,h.z-i)<.32)){if(h&&Math.hypot(h.x-e,h.z-i)<3){let u=this.c=(this.c+1)%(this.n*2);this.P.set([...h.cur,...c],u*12),this.A.set([0,h.str,1,h.str,0,l,1,l],u*8),this.pa.needsUpdate=this.aa.needsUpdate=!0}this.last[t]={x:e,z:i,cur:c,str:l}}}},Oc=class{start(){if(this.c)return this.c.resume();let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),i=n.getChannelData(0);for(let o=0;o<i.length;o++)i[o]=Math.random()*2-1;this.b=n,this.out=e.createGain(),this.out.gain.value=.8,this.out.connect(e.destination);let r=(o,a,l)=>{let c=e.createBufferSource();c.buffer=n,c.loop=!0;let h=e.createBiquadFilter();h.type=o,h.frequency.value=a,h.Q.value=l;let u=e.createGain();return u.gain.value=0,c.connect(h).connect(u).connect(this.out),c.start(0,Math.random()*3),{l:h,g:u}};this.wind=r("bandpass",300,.5),this.glide=r("bandpass",1400,.6),this.edge=r("highpass",2600,.7)}set(t,e,n){let i=this.c.currentTime;t.g.gain.setTargetAtTime(e,i,.06),n&&t.l.frequency.setTargetAtTime(n,i,.1)}update(t,e,n=0){if(!this.c)return;let i=t.speed,r=e?0:1,o=t.air?0:1;this.set(this.wind,Math.min(.6,r*((i/34)**1.7*.55+.015)+n*.3),220+r*i*26+n*260),this.set(this.glide,r*o*Math.min(.13,i*.006)*Math.min(1.6,t.load),700+i*55),this.set(this.edge,r*o*Math.min(.26,t.slip*.045+(t.carve>.25?t.carve*.05:0)),2100+i*40)}hit(t,e=130){if(!this.c)return;let n=this.c,i=n.createBufferSource(),r=n.createBiquadFilter(),o=n.createGain();i.buffer=this.b,r.type="lowpass",r.frequency.value=e*4,o.gain.setValueAtTime(t,n.currentTime),o.gain.exponentialRampToValueAtTime(.001,n.currentTime+.35),i.connect(r).connect(o).connect(this.out),i.start(0,Math.random()*2,.4)}mute(t){this.c&&(this.out.gain.value=t?0:.8)}};var qn=[["Sunny",80,0,0,0,2],["Cloudy",20,.8,2e-4,0,4],["Snow",65,1,.0035,.4,4],["Blizzard",75,1,.019,1,17],["Snow",40,1,.003,.35,5],["Clearing up",20,.45,2e-4,0,3]],Gy={Snow:["It\u2019s snowing",""],Blizzard:["Blizzard!","Hard to see. Slow down and stay on the run"],"Clearing up":["The storm is over","Fresh snow everywhere"]},Op=[.94,.34],zc=[28,17,28],ta=class{constructor(t="Sunny"){this.i=Math.max(0,qn.findIndex(e=>e[0]===t)),this.t=0,this.fresh=0,this.now=qn[this.i].slice(2),this.clock=0,this.news=null}get name(){return qn[this.i][0]}go(t){let e=this.name;this.i=t%qn.length,this.t=0,this.name!==e&&(this.news=Gy[this.name]||null)}skip(){let t=this.i;do t=(t+1)%qn.length;while(!["Sunny","Snow","Blizzard"].includes(qn[t][0])||qn[t][0]===this.name||this.name==="Blizzard"&&t);this.go(t)}at(t,e){for(t%=qn.length,e=Math.max(0,e)%3e3;e>qn[t][1];)e-=qn[t][1],t=(t+1)%qn.length;t!==this.i&&this.go(t),this.t=e}step(t,e=!0){this.clock+=t,e&&(this.t+=t)>qn[this.i][1]&&this.go(this.i+1);let n=qn[this.i].slice(2),i=1-Math.exp(-t/5);for(let o=0;o<4;o++)this.now[o]+=(n[o]-this.now[o])*i;this.fresh=Math.min(1,Math.max(0,this.fresh+t*(this.now[2]>.1?this.now[2]/45:-1/150)));let r=this.clock;this.gust=.5+.5*Math.sin(r*.71+1.7*Math.sin(r*.23))*Math.sin(r*.37+1)}};ta.CYCLE=qn;var kc=class{constructor(t,e){let n=new _i,i=new Float32Array(e*4),r=7;for(let o=0;o<i.length;o++)i[o]=(r=r*16807%2147483647)/2147483647;n.setAttribute("position",new Qt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("aR",new Mn(i,4)),n.instanceCount=0,this.n=e,this.u={...t,uOff:{value:new G},uVel:{value:new G},uRes:{value:new Rt(1,1)}},this.last=new G(1e9,0,0),this.cv=new G,this.wind=new G,this.mesh=new he(n,new ye({glslVersion:Ee,transparent:!0,depthWrite:!1,side:me,uniforms:this.u,vertexShader:`precision highp float; in vec4 aR; uniform vec3 uEye, uOff, uVel; uniform vec2 uRes; uniform float uTime; out vec2 vQ; out vec3 vP; out float vA;
      void main(){ const vec3 B = vec3(${zc.map(o=>o.toFixed(1))}); vec3 q = fract(aR.xyz+(uOff-uEye)/B)-.5, p = uEye+q*B; p.xz += .22*vec2(sin(uTime*(1.1+aR.w)+aR.x*40.),cos(uTime*(.9+aR.w)+aR.y*40.)); vP = p;
        vec4 a = projectionMatrix*viewMatrix*vec4(p,1.), b = projectionMatrix*viewMatrix*vec4(p-uVel*.016,1.); vQ = vec2(position.x,position.y); vA = 0.; gl_Position = vec4(2.,2.,2.,1.); if (a.w < .35 || b.w < .35) return;
        vec2 A = a.xy/a.w*uRes, C = b.xy/b.w*uRes, d = C-A; float L = length(d); vec2 t = L > .01 ? d/L : vec2(0.,1.), s = vec2(-t.y,t.x); float r = (.011+.022*aR.w*aR.w)*projectionMatrix[1][1]*uRes.y/a.w, w = max(r,.75); L = min(L,uRes.y*.16);
        vA = min(1.,r/.75)*smoothstep(.35,1.4,a.w)*(1.-smoothstep(.36,.5,max(abs(q.x),max(abs(q.y),abs(q.z)))))*mix(1.,.45,min(1.,L/(w*14.))); vec2 P = A+s*position.x*w+t*(position.y*(L+2.*w)-w); gl_Position = vec4(P/uRes*a.w,a.z,a.w); }`,fragmentShader:`${qe} in vec2 vQ; in vec3 vP; in float vA; out vec4 o; void main(){ float e = abs(vQ.y*2.-1.), a = (1.-vQ.x*vQ.x)*(1.-e*e*e)*vA; o = vec4(vec3(.985,.99,1.),min(1.,a*.95)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,n,i,r,o){let a=e.now[2],l=e.now[3]*(.65+.7*e.gust);if(this.mesh.visible=a>.01&&!i,this.mesh.geometry.instanceCount=Math.round(this.n*Math.min(1,a)),this.u.uRes.value.set(r,o),!t)return;this.wind.set(Op[0]*l,-1.5-l*.1,Op[1]*l);let c=this.u.uOff.value;c.addScaledVector(this.wind,t),c.set(c.x%zc[0],c.y%zc[1],c.z%zc[2]),this.last.distanceTo(n)>6?this.cv.set(0,0,0):this.cv.lerp(this.last.subVectors(n,this.last).divideScalar(t),.3),this.last.copy(n),this.u.uVel.value.copy(this.wind).sub(this.cv)}},zp=(s,t,e)=>t.set(s.now[0],s.now[1]*(.75+.6*s.gust)*(e?.4:1),Math.max(0,(s.now[3]-4)/13)*s.now[2]*(.55+.45*s.gust),s.fresh);var kp=[["any","The snow is so good today!",["Best day all year!","Right? I\u2019m never going home."],["It\u2019s a bit icy up top.","Good to know. I\u2019ll use my edges!"],["I like it even deeper.","Then wait for the next storm!"]],["any","Have you skied Pali?",["Yes! The bumps are huge.","My legs are still shaking from it."],["Not yet. Is it hard?","It\u2019s steep. Start with a few laps on Lenawee."],["I ski it every day.","Whoa. Legend!"]],["any","What\u2019s your favorite run here?",["High Noon, for the speed.","Good pick. Watch for the slow signs at the bottom!"],["Anything with moguls.","Your knees must be made of steel."],["I\u2019m still finding out.","Try Dercum\u2019s Gulch. It never gets old."]],["any","Is this your first time at A-Basin?",["Yes, and I love it!","Everybody does. Welcome!"],["No, I\u2019m here all the time.","Then you should be showing me around."],["I built the place.","Ha! Nice work, then."]],["any","Want to race to the bottom?",["You\u2019re on!","Ready\u2026 set\u2026 hey, wait for me!"],["Only if we ski in control.","Deal. Loser buys hot chocolate."],["Maybe next run.","I\u2019ll be waiting at the lift."]],["any","I just did my first black diamond!",["That\u2019s awesome!","I screamed the whole way down."],["Which one?","Exhibition! People on the lift were cheering."],["Now do a double!","Let me catch my breath first!"]],["any","My toes are freezing!",["Go warm up in the lodge.","Great idea. Straight to the fireplace."],["Wiggle them!","I\u2019m wiggling! It\u2019s helping!"],["One more run first.","Okay, okay. One more."]],["any","Do you know the way to the Black Mountain Lodge?",["It\u2019s halfway up the mountain.","Perfect, I\u2019ll look for the brown roof."],["Press M and look at the map.","Oh! I\u2019ve had it upside down all day."],["Follow me!","Right behind you!"]],["any","I love your jacket!",["Thanks! Yours is cool too.","Aw, thank you!"],["I picked the colors myself.","You\u2019ve got style."],["It makes me faster.","I need one of those."]],["any","Have you been over the back to Montezuma Bowl?",["Yes, it\u2019s huge!","And hardly anybody there. Shh."],["How do I get there?","Take Lenawee to the top and go over the other side."],["I\u2019m saving it for last.","Don\u2019t wait too long. It closes early."]],["any","Look at the East Wall. People hike up there!",["I want to try it.","Go with a friend, and only when it\u2019s open."],["No way. Too steep!","Same. I\u2019ll wave from down here."],["I\u2019ve done it.","For real? You\u2019re wild."]],["any","It\u2019s hard to breathe up here!",["We\u2019re above 12,000 feet!","That explains it. Drink lots of water!"],["Take a break.","Good idea. The view is worth it."],["I\u2019m used to it.","Lucky. I came from sea level yesterday."]],["any","Did you see that jump back there?",["See it? I hit it!","Show me next time!"],["It looks scary.","Go slow first and just feel it."],["Where?","On High Noon, look for the blue poles."]],["any","I\u2019ve lost my friends. Again.",["Meet them at the lift.","We always say that, and then we forget which lift."],["Ski with me!","Really? Let\u2019s go!"],["Did you try calling?","My phone froze. It\u2019s that kind of day."]],["any","I could do this forever.",["Same!","See you tomorrow, then."],["Aren\u2019t your legs tired?","They stopped talking to me an hour ago."],["You need a snack.","I have one frozen granola bar. Want half?"]],["any","Did you know this place opened in 1946?",["Wow, that\u2019s old!","It started with just a rope tow."],["I knew that!","A true local."],["Did they have helmets?","Nope. We\u2019re smarter now."]],["any","My goggles keep fogging up!",["Don\u2019t put them on your hat.","Ohh, that\u2019s why. Thanks!"],["Ski faster, it clears them.","Ha! I\u2019ll tell my mom you said so."],["Mine too!","At least we can\u2019t see the cliffs."]],["any","Is anyone sitting with you at lunch?",["Come and join us!","Yes! I\u2019ll bring fries."],["I\u2019m skiing through lunch.","Respect."],["I\u2019ll save you a seat.","You\u2019re the best."]],["any","I saw a fox by the trees this morning!",["So cool!","It looked right at me, then vanished."],["Are you sure it was a fox?","Either that or a very orange dog."],["I saw a goat on the East Wall.","No way! I need binoculars."]],["any","Skiing or snowboarding. Which is harder?",["Skiing.","My tired legs agree."],["Snowboarding.","I fell forty times my first day. So, yes."],["Walking in ski boots.","Okay, you win."]],["copper","Have you been to Copper Bowl?",["Yes! It\u2019s so wide open.","I felt tiny out there."],["Not yet.","Go on a sunny day. You can see everything."],["Is it steep?","Parts of it. Pick your line from the top."]],["copper","Which side of Copper do you like best?",["Over by Union Creek.","Nice and mellow. I like it too."],["The steep side.","Of course you do!"],["All of it!","That\u2019s a lot of skiing. Have a snack."]],["copper","The Flyer is my favorite lift!",["Mine too.","Up in no time, and then it\u2019s all downhill."],["I like the bumps better.","Then you want the other side of the mountain."],["Race you to it!","Go go go!"]],["copper","I\u2019m doing the whole mountain today.",["All of it?!","Every run. Ask me again at three o\u2019clock."],["Can I come?","If you brought snacks, yes."],["Good luck!","I\u2019ll need it."]],["breck","How many peaks have you skied today?",["Just one.","Four more to go!"],["All five!","Your legs must be jelly."],["I lost count.","That\u2019s how you know it\u2019s a good day."]],["breck","Have you been up the Imperial?",["Yes! It\u2019s so high.","I could hardly breathe up there."],["Not yet.","Go when it\u2019s sunny. You can see forever."],["Is it scary?","Only if you look down."]],["breck","Peak 8 or Peak 9?",["Peak 8!","Straight to the park, then."],["Peak 9!","Nice long cruisers. Good pick."],["Peak 10!","Ooh, somebody likes it steep."]],["breck","Did you see the jumps in Freeway?",["I hit one!","And you\u2019re still in one piece!"],["They\u2019re huge.","Start small. Everybody does."],["Just watching.","Best show on the mountain."]],["keystone","Gondola or chairlift?",["Gondola! It\u2019s warm.","And you can take your gloves off to eat a snack."],["Chairlift.","You\u2019re tough. My nose would freeze."],["Whichever has no line.","Smart. Very smart."]],["keystone","Have you skied all three mountains yet?",["Only Dercum so far.","North Peak is next, then. Bring your legs."],["All three!","Even the Outback? That\u2019s a long way back there!"],["There are three?!","One behind the other. Keep going!"]],["keystone","I\u2019m skiing Schoolmarm top to bottom.",["The whole thing?","It goes on for miles. I packed a snack."],["I love that one.","Me too. You can see the whole valley."],["Race you!","No way, I\u2019m enjoying the view."]],["keystone","Did you see the jumps in A51?",["I hit one!","And you landed it? Nice!"],["They\u2019re huge.","Try Easy Street first. Those are small."],["Just watching.","Best show on the mountain."]],["sun","Not a cloud in the sky!",["Perfect ski day.","Bluebird! Get your sunscreen on."],["I can see forever.","That\u2019s Grays and Torreys over there."],["I\u2019d rather have snow.","Give it a few minutes. This is Colorado."]],["sun","You\u2019ll want sunscreen up here.",["Already on!","Smart. The sun is strong this high."],["I forgot!","Here, take some of mine."],["Only my nose sticks out.","Then only your nose gets burned."]],["sun","Look how sparkly the snow is!",["It\u2019s like glitter.","Tiny ice crystals. So pretty."],["I can\u2019t look, it\u2019s so bright!","Goggles down!"],["Let\u2019s mess it up.","First tracks!"]],["sun","Is it going to snow later?",["I hope so!","Fingers crossed."],["Clouds are coming.","I\u2019ll zip up my jacket, then."],["No idea.","Mountain weather. Nobody knows."]],["snow","It\u2019s snowing! Finally!",["Powder day!","I\u2019m skipping everything tomorrow."],["Catch one on your tongue.","Got one! Tastes like mountain."],["It\u2019s getting cold, too.","Zip up and ski faster!"]],["snow","Look at these huge flakes!",["It\u2019s so pretty.","Like being in a snow globe."],["I can\u2019t see a thing!","Stay near the trees. It\u2019s easier to see there."],["More! More!","That\u2019s the spirit!"]],["snow","I heard a big storm is coming.",["Let\u2019s get one more run in.","Quick, before the wind picks up!"],["Should we go inside?","If it gets bad, the lodges are open."],["Bring it on!","You say that now\u2026"]],["blizzard","I can\u2019t see anything!",["Follow the rope line.","Good thinking. Slow and steady."],["Follow me!","Okay! Don\u2019t lose me!"],["Me neither!","Let\u2019s stay together until it clears."]],["blizzard","This wind is crazy!",["Lean into it!","I AM LEANING!"],["Let\u2019s get to the lodge.","Hot chocolate, here I come."],["WHAT?","I SAID, THIS WIND IS CRAZY!"]],["blizzard","Now this is a real storm!",["Tomorrow will be amazing.","So much powder. I can\u2019t wait."],["I want to go home.","Hang in there, it blows over quickly."],["I love it!","You\u2019re my kind of people."]],["blizzard","Is that you, Dad?",["Nope, sorry!","Everybody looks the same in this!"],["Yes. Eat your vegetables.","Ha! You\u2019re not my dad."],["Where did you last see him?","By the lift. I\u2019ll wait for him there."]],["fresh","Fresh powder! Get it before it\u2019s gone!",["I\u2019m on it!","No friends on a powder day!"],["How deep is it?","Up to my knees by the trees!"],["Leave some for me!","You\u2019d better hurry, then."]],["fresh","Look at the trees, all white!",["Like a Christmas card.","I\u2019m taking a picture."],["Don\u2019t ski under them!","Why? Oh. It falls on you. Got it."],["Shake one!","You first!"]],["fresh","My skis feel so slow in this deep stuff.",["Point them more downhill.","Oh wow, that works!"],["You need wax.","And wings."],["Lean back a little.","I\u2019m floating!"]],["lift","Best part of the day: sitting down.",["My legs agree.","Up and up, no work at all."],["No, skiing is!","Fine. Second best."],["Don\u2019t swing the chair!","I would never. Okay, once."]],["lift","Where are you headed at the top?",["Somewhere steep.","Have fun! I\u2019ll be on the blue ones."],["Wherever you\u2019re going.","Then follow me!"],["Straight back down.","Good plan. It\u2019s the only way."]],["lift","See that skier down there? So smooth.",["That\u2019ll be me next.","I\u2019ll be watching!"],["They make it look easy.","I bet they ski every day."],["Uh-oh, they fell.","Ouch. Everyone does. Even them."]],["lift","How many runs have you done today?",["I lost count.","That means it\u2019s a good day."],["This is my first.","Then the whole day is still yours!"],["Not enough.","It\u2019s never enough."]],["lift","I dropped my glove off this lift once.",["Did you find it?","In the spring. A squirrel had moved in."],["Oh no!","I skied all day with a sock on my hand."],["Hold on to your poles!","Always."]],["lift","Want to hear a joke? What do snowmen eat for breakfast?",["Frosted flakes?","You\u2019ve heard it before!"],["I give up.","Snowflakes! I\u2019ll see myself off the lift."],["Please stop.","I have forty more. It\u2019s a long ride."]],["lift","Tips up when we get off!",["Got it!","You\u2019d be surprised how many people forget."],["I always fall here.","Stand up, let the chair push you. Easy."],["Shall we go left or right?","Left. No, right. No\u2026"]],["lift","It\u2019s so quiet up here.",["I love it.","Just the wind and the cable."],["LA LA LA!","Well. It was quiet."],["You can hear the skis.","Shhhh, shhhh. Best sound there is."]],["lodge","This hot chocolate is amazing.",["I need one!","Go up to the counter. They\u2019re fast."],["Extra marshmallows?","Is there any other way?"],["I\u2019m saving my money.","One sip then. Careful, it\u2019s hot."]],["lodge","My feet are so happy out of the wind.",["Sit by the fire.","I may never leave."],["Ski boots are the worst.","Worst shoes, best day."],["Back out in five minutes!","Make it ten."]],["lodge","Did you see who\u2019s winning today?",["Me, obviously.","I like your attitude."],["Is it a race?","Everything\u2019s a race."],["The mountain.","The mountain always wins."]],["lodge","Are these your gloves?",["Yes! Thank you!","They were trying to escape."],["Not mine.","I\u2019ll put them by the fire for someone."],["They are now.","Hey! Nice try."]],["lodge","What did you get for lunch?",["Chili.","The best thing on a cold day."],["Fries. Only fries.","A classic."],["Snow.","Not the yellow kind, I hope."]],["run","On your left!",["Thanks for saying so!","Always!"],["Go ahead!","Have a great run!"],["Whoa, you\u2019re quick.","It\u2019s the wax!"]],["run","Which way is easier from here?",["Look for the green circles.","Green. Got it. Thank you!"],["There is no easy way.","Gulp."],["Follow me, I\u2019ll go slow.","You\u2019re so nice!"]],["run","I love this part!",["Me too! It just drops away.","Wheee!"],["It gets better below.","Really? Let\u2019s go!"],["Take it slow here.","Good call. It\u2019s busy."]],["run","Just stopping for the view.",["It\u2019s worth it.","You don\u2019t get this at home."],["Move to the side a bit!","Oh, right. Thanks for telling me."],["Tired?","No! \u2026Yes."]],["learner","Pizza, french fries. Pizza, french fries\u2026",["You\u2019re doing great!","Really? This is my third day!"],["Now I\u2019m hungry.","My teacher should pick other words."],["Look up, not at your skis.","Whoa, that\u2019s so much easier!"]],["learner","How do I stop?!",["Big pizza!","It works! I\u2019m stopping!"],["Turn uphill!","Oh! That\u2019s smart!"],["Aim for something soft.","That\u2019s not helping!"]],["learner","I only fell twice today!",["That\u2019s really good.","Yesterday it was twenty."],["I fell more than that.","Then we\u2019re both learning."],["The day\u2019s not over.","Hey!"]],["learner","Is this a green run?",["Yes, you\u2019re fine.","Phew!"],["It turns blue soon.","I can do blue. I think. Maybe."],["Check the map.","I would, but I\u2019d have to let go of my poles."]],["learner","My ski lesson was so fun!",["What did you learn?","Turning! Both ways!"],["Keep going!","I\u2019m going to be on Pali next year."],["Can you teach me?","Step one: don\u2019t panic."]],["expert","The bumps on Pali are perfect right now.",["Meet you there!","I\u2019ll be the one with no knees left."],["Too steep for me.","You\u2019ll get there. Everyone starts somewhere."],["What line do you take?","Down the middle. Look two bumps ahead."]],["expert","Want a tip?",["Yes, please!","Hands forward. It fixes everything."],["I\u2019ve got one for you.","Ha! Go on, then."],["No thanks!","Fair enough. Have fun!"]],["expert","I\u2019ve skied here for twenty years.",["What\u2019s changed?","The lifts got faster. The hill got steeper. Or I got older."],["What\u2019s the best run?","Pali Main Street, first thing after a storm."],["You must be tired.","Only on Mondays."]],["expert","Tuck on the flats, or you\u2019ll be walking.",["Good tip!","Learned that the hard way."],["I like walking.","In those boots? You\u2019re brave."],["Can I have a push?","One, two\u2026 go!"]],["crash","Ouch! Are you okay?",["I\u2019m fine!","That was spectacular. I give it a nine."],["Did anybody see that?","Everybody saw that."],["Where are my skis?","One\u2019s here, one\u2019s\u2026 way down there."]],["crash","Yard sale!",["Everything\u2019s half price.","Ha! I\u2019ll take the left ski."],["Not funny!","Sorry! Need a hand?"],["I meant to do that.","Sure you did."]],["crash","Need a hand up?",["Yes, thank you!","There you go. Good as new."],["I\u2019ve got it.","Tough one! Nice."],["I live here now.","I\u2019ll bring you a blanket."]],["air","Whoa! Nice air!",["Thanks!","Do it again! I\u2019ll film it."],["Did you see that?!","The whole lift saw that!"],["I was so scared.","You didn\u2019t look it!"]],["air","That was HUGE!",["Watch the next one.","Now I have to stay and look."],["How far did I go?","Far enough to need a ticket!"],["My heart is pounding.","Mine too, and I only watched!"]],["fast","Hey, slow down! This is a slow zone!",["Sorry!","Thanks. There are little kids here."],["I didn\u2019t see the sign.","It\u2019s the big yellow one!"],["I\u2019m in control!","Maybe, but they aren\u2019t. Easy does it."]],["fast","Easy there, speedy!",["Oops. My bad.","No worries. Have a good one!"],["Where can I go fast?","Up top. Lenawee Face is wide open."],["Slow is boring.","So is losing your pass!"]]],Bp=/Pali|A-Basin|Lenawee|Montezuma|East Wall|High Noon|Dercum|Black Mountain|1946|Exhibition|Grays/,Vp=[["How\u2019s the snow?",["So good!","Soft on top, fast underneath.","Better in the trees.","Bumpy. Very bumpy.","Perfect. Don\u2019t tell anyone."]],["Where are you going?",["Down! Mostly.","To the lodge. I smell fries.","Over to the steep side, if I\u2019m brave.","Wherever the lift takes me.","One more run. That\u2019s what I said an hour ago."]],["Want to ski together?",["Sure! You go first.","Yes! Not too fast, okay?","I\u2019m waiting for my sister, but have fun!","Try to keep up!","I\u2019d love to."]],["Have a great day!",["You too!","Thanks! See you out there.","Best day ever already.","Same to you!","Ski safe!"]]],Or=["Follow me!","Wait for me!","Race you to the bottom!","Let\u2019s take the lift","Lodge break?","Nice one!","Are you okay?","Yes!","No, thanks","That was awesome!","Which way?","Let\u2019s hit a jump","Let\u2019s ski moguls","I\u2019m stuck!","Ha ha ha!","Good run!"];var ea=kp.filter(s=>s[0]===es||!Object.hasOwn(br,s[0])&&(es==="abasin"||!Bp.test(JSON.stringify(s)))).map(s=>s[0]===es?["any",...s.slice(1)]:s),Bu=class{constructor(t=Math.random){this.rnd=t,this.said=[]}pick(t){let e=ea.map((l,c)=>c).filter(l=>t.includes(ea[l][0]));if(!e.length)return null;let n=t.find(l=>["crash","air","fast"].includes(l)),i=e.filter(l=>!n||ea[l][0]===n),r=i.filter(l=>!this.said.includes(l));r.length&&(i=r);let o=i.flatMap(l=>ea[l][0]==="any"?[l]:[l,l,l]),a=o[this.rnd()*o.length|0];return this.said.push(a),this.said.length>40&&this.said.shift(),ea[a]}answer(t){return t[this.rnd()*t.length|0]}},Gp=s=>2.6+s.length*.06,Bc=class{constructor(t,e,n,i){this.root=t,this.panel=e,this.button=n,this.touch=i,this.mouth=new Bu,this.b=[],this.wait=4,this.asked=null,this.open=null,this.event=null,this.v=new G,n.onclick=()=>this.key()}bubble(t,e,n,i){for(this.b=this.b.filter(l=>(l.who.id===t.id&&l.el.remove(),l.who.id!==t.id));this.b.length>5;)this.b.shift().el.remove();let r=document.createElement("div");if(r.className="bub"+(n?" me":i?" pal":""),i){let l=document.createElement("b");l.textContent=i,r.append(l)}let o=document.createElement("span");o.textContent=e,r.append(o),r.style.opacity=0,this.root.append(r);let a={who:t,el:r,t:Gp(e),w:0};return this.b.push(a),a}note(t){this.event={tag:t,t:2.2}}key(){if(this.open)return this.close();if(this.asked)return this.show(this.asked.line[1],this.asked.line.slice(2),this.asked.who);let t=this.near&&this.near();if(!t)return this.none&&this.none();t.hold&&t.hold(),this.show("Say hello",Vp.map(([e,n])=>[e,this.mouth.answer(n)]),t)}show(t,e,n){this.open={replies:e,who:n,t:14};let i=this.panel;i.replaceChildren();let r=document.createElement("p");r.textContent=t,i.append(r),e.forEach(([o],a)=>{let l=document.createElement("button");if(l.type="button",!this.touch){let c=document.createElement("i");c.textContent=a+1,l.append(c)}l.append(o),l.onclick=()=>this.choose(a),i.append(l)}),i.hidden=!1,n.hold&&n.hold()}choose(t){let e=this.open;if(!e||!e.replies[t])return!1;let[n,i]=e.replies[t];return this.close(),this.asked=null,this.said1?(this.said1(t,n),!0):(this.bubble(this.me,n,!0),this.next={who:e.who,text:i,t:1.5},this.wait=9,!0)}close(){this.open=null,this.panel.hidden=!0,this.said1=null}clear(){this.b.forEach(t=>t.el.remove()),this.b=[],this.asked=this.next=null,this.close(),this.button.hidden=!0}step(t,e,n){this.event&&(this.event.t-=t)<-4&&(this.event=null);let i=this.event&&this.event.t<1.4?this.event.tag:null;if(this.next&&(this.next.t-=t)<=0&&(this.bubble(this.next.who,this.next.text),this.next=null),this.open&&(this.open.t-=t)<=0&&this.close(),this.asked&&(this.asked.t-=t)<=0&&!this.open&&(this.asked=null),this.wait-=t,(this.wait<=0||i&&this.wait<60)&&!this.open&&!this.next&&e.length){let r=i?e[0]:e[Math.random()**1.6*e.length|0],o=this.mouth.pick([...n,...r.tags,...i?[i]:[]]);o&&(this.bubble(r,o[1]),this.asked={who:r,line:o,t:Gp(o[1])+5},i&&(this.event=null)),this.wait=5+Math.random()*6}this.button.hidden=!!this.open||!this.asked&&!e.some(r=>r.d<9),this.button.textContent=(this.touch?"":"T  ")+(this.asked?"Answer":"Say hello")}draw(t,e,n,i){let r=[];this.b=this.b.filter(o=>{o.t-=t;let a=o.t>0&&o.who.at();if(!a)return o.el.remove(),!1;let l=this.v.set(a[0],a[1],a[2]),c=l.distanceTo(e.position);l.project(e);let h=l.z<1&&Math.abs(l.x)<1.15&&Math.abs(l.y)<1.4&&c<60;if(o.el.style.opacity=h?Math.min(1,o.t*3):0,!h)return!0;let u=o.w||=o.el.offsetWidth,p=o.h||=o.el.offsetHeight,f=Math.max(.72,Math.min(1,14/c)),d=Math.min(n-u*f/2-8,Math.max(u*f/2+8,(l.x*.5+.5)*n)),v=Math.min(i-60,Math.max(p*f+58,(-l.y*.5+.5)*i));for(let m of r)Math.abs(m[0]-d)<(m[2]+u*f)/2&&Math.abs(m[1]-v)<(m[3]+p*f)/2+6&&(v=m[1]-m[3]/2-p*f/2-12);return r.push([d,v,u*f,p*f]),o.el.style.transform=`translate(${d|0}px,${v|0}px) translate(-50%,-100%) scale(${f.toFixed(2)})`,!0})}};var na=(s,t,e)=>Math.min(e,Math.max(t,s)),Gu=s=>Math.atan2(Math.sin(s),Math.cos(s)),Hy=.2,Yn={air:1,down:2,onFoot:4,skating:8,tuck:16,brake:32,grab:64,ride:128,away:256},Hu=["x","y","z","yaw","vx","vy","vz","leg","lean","edge","crouch","slip","carve","flip","walk","walkV","walkAmt","hard"],Vu=s=>Math.round((s||0)*1e3)/1e3;function Wy(s,t,e,n,i){let r=0;for(let o of["air","onFoot","skating"])s[o]&&(r|=Yn[o]);for(let o of["tuck","brake","grab"])t[o]&&(r|=Yn[o]);return s.down>0&&(r|=Yn.down),n&&(r|=Yn.ride),i&&(r|=Yn.away),[r,Vu(e%9e4),n?n.lift*8+n.k:0,n?Vu(n.s):0,...Hu.map(o=>Vu(o==="walk"?(s.walk||0)%1:o==="yaw"?Gu(s.yaw):o==="flip"?Gu(s.flip||0):s[o]))]}var Wu=class{constructor(){this.q=[],this.off=null,this.s={n:[0,1,0],wedge:0},this.inp={}}add(t,e){if(!Array.isArray(t)||t.length!==4+Hu.length||!t.every(Number.isFinite))return!1;let n=e-t[1];(this.off===null||Math.abs(n-this.off)>5)&&(this.off=this.use=n,this.q=[]),this.off=n<this.off?n:this.off+(n-this.off)*.02;let i=this.q.at(-1);return i&&t[1]<=i[1]?!1:(this.q.push(t),this.q.length>40&&this.q.shift(),this.heard=e,!0)}at(t){let e=this.q;if(!e.length)return null;let n=na(t-(this.saw??t),0,.1)*.08;this.saw=t,this.use+=na(this.off-this.use,-n,n);let i=t-this.use-Hy;for(;e.length>2&&e[1][1]<=i;)e.shift();let r=e[0],o=e.length>1?e[1]:r,a=this.s,l=o[1]-r[1],c=Math.hypot(o[4]-r[4],o[6]-r[6])>6+45*l,h=o===r?0:c?i>=o[1]?1:0:na((i-r[1])/l,0,1),u=h<1?r:o,p=u[0];Hu.forEach((d,v)=>{let m=r[4+v],g=o[4+v];a[d]=d==="yaw"||d==="flip"?m+Gu(g-m)*h:d==="walk"?m+(((g-m)%1+1.5)%1-.5)*h:m+(g-m)*h});let f=na(i-o[1],0,.35);f&&h===(o===r?0:1)&&!(p&Yn.ride)&&(a.x+=a.vx*f,a.y+=a.vy*f,a.z+=a.vz*f),a.air=!!(p&Yn.air),a.onFoot=!!(p&Yn.onFoot),a.skating=!!(p&Yn.skating),a.down=p&Yn.down?1:0;for(let d of["tuck","brake","grab"])this.inp[d]=!!(p&Yn[d]);return a.speed=t-this.heard>1.5?0:Math.hypot(a.vx,a.vy,a.vz),a.brakeSide=Math.sign(a.edge)||1,this.ride=p&Yn.ride?{lift:u[2]>>3,k:u[2]&7,s:r[2]===o[2]&&r[0]&o[0]&Yn.ride?r[3]+(o[3]-r[3])*h:u[3]}:null,this.away=!!(p&Yn.away)||t-this.heard>4,a}},Xu=class{constructor(t,e,n){Object.assign(this,{url:t,getPass:e,on:n,ws:null,code:null,tries:0})}async open(t){let e=this.turn={};clearInterval(this.fresh),this.ws&&(this.ws.onclose=null,this.ws.close(),this.ws=null);let n=null;try{n=await this.getPass()}catch{}if(this.turn!==e)return;if(n&&n.noTime)return this.code=null,this.on.stop("No play time left today");let i;try{i=this.ws=new WebSocket(this.url+"/"+(n&&n.pass?"?pass="+encodeURIComponent(n.pass):""))}catch{return this.lost()}let r=setTimeout(()=>i.close(),15e3);i.onopen=()=>{clearTimeout(r),this.say(t())},i.onmessage=o=>{let a;try{a=JSON.parse(o.data)}catch{return}a.type==="party"&&(this.code=a.code,this.tries=0),a.type==="no"&&(this.code=null,this.close()),a.type==="timeup"&&(this.up=!0),this.on.message(a)},i.onclose=o=>{if(clearTimeout(r),clearInterval(this.fresh),this.ws===i){if(this.ws=null,o.code===4003||this.up)return this.code=null,this.up=!1,this.on.stop("Play time is up for now");this.lost(t)}},n&&n.pass&&(this.fresh=setInterval(async()=>{let o=await this.getPass();o&&o.pass&&this.say({type:"renew",pass:o.pass})},6e5))}lost(t){if(this.code&&this.tries<6){this.on.wait();let e=this.turn;setTimeout(()=>{this.turn===e&&this.code&&this.open(this.again)},800*2**this.tries++)}else this.code=null,this.on.stop(this.tries?"The connection was lost":"Could not connect. Try again in a moment")}say(t){this.ws&&this.ws.readyState===1&&this.ws.bufferedAmount<65536&&this.ws.send(JSON.stringify(t))}close(){this.turn={},this.code=null,clearInterval(this.fresh),this.ws&&(this.ws.onclose=null,this.ws.close(),this.ws=null)}},on=(s,t,e)=>{let n=document.createElement(s);return t!==void 0&&(n.textContent=t),e&&(n.className=e),n},Vc=class{constructor(t){this.g=t,this.pals=new Map,this.busy="",this.sent=0,this.said=0,this.now=()=>performance.now()/1e3;let e=this.link=new Xu(t.url,t.getPass,{message:n=>this.hear(n),stop:n=>{this.end(),this.busy=n,t.toast(n),this.show()},wait:()=>{this.busy="Lost the connection. Trying again\u2026",this.show()}});e.again=()=>({type:"join",code:e.code,look:t.look()}),this.up=new G,this.fw=new G,this.rt=new G,this.m=new re,this.v=new G,this.q=new De,this.show()}get on(){return!!this.link.code}start(){this.link.code=null,this.link.tries=0,this.busy="Starting a party\u2026",this.show(),this.link.open(()=>({type:"make",m:this.g.mountain,look:this.g.look(),wx:this.g.sky.i}))}join(t){if(t=String(t).toUpperCase().replace(/[^A-Z]/g,""),t.length!==5)return this.busy="A code has five letters",this.show();this.link.code=null,this.link.tries=0,this.busy="Joining\u2026",this.show(),this.link.open(()=>({type:"join",code:t,look:this.g.look()}))}leave(){this.link.say({type:"leave"}),this.link.close(),this.end(),this.busy="",this.show()}end(){for(let t of[...this.pals.keys()])this.drop(t);this.wx=null,this.g.lifts.held=null,this.follow=!1}hear(t){let e=this.g;if(t.type==="party"){if(t.m!==e.mountain){let n=t.code;return this.link.close(),e.change(t.m,n)}for(let n of[...this.pals.keys()])this.drop(n);t.who.forEach(n=>this.add(n)),this.wx={i:t.wx.i,at:this.now()-t.wx.t},this.busy="",this.sent=0,this.was||(this.follow=t.who.length>0),this.was=t.code,e.begin(),this.show()}else if(t.type==="no")this.busy=t.why==="full"?"That party is full (8 skiers)":"No party has that code. Check the letters",this.was=null,this.show();else if(t.type==="in")this.drop(t.id),this.add(t),e.toast(t.name+" is here","They joined your party"),this.show();else if(t.type==="wx")this.wx={i:t.i,at:this.now()-t.t};else{let n=this.pals.get(t.id);if(!n)return;t.type==="s"?n.track.add(t.d,this.now()):t.type==="say"&&Or[t.i]?e.talk.bubble(n.who,Or[t.i],!1,n.name):t.type==="look"?n.h.look(Fr(t.look)):t.type==="out"&&(this.drop(t.id),e.toast(n.name+" left",""),this.show())}}add(t){let e=this.g,n=e.make(Fr(t.look)),i={id:t.id,name:String(t.name).slice(0,20),h:n,track:new Wu,tag:on("div","","tag"),up:new G(0,1,0)};n.root.visible=!1,e.scene.add(n.root),e.casters.add(n.shadow),e.tags.append(i.tag),i.who={id:"p"+t.id,at:()=>i.here&&this.pals.has(i.id)?[n.root.position.x,n.root.position.y+(i.track.ride?1.7:2.05),n.root.position.z]:null},this.pals.set(t.id,i)}drop(t){let e=this.pals.get(t);e&&(this.g.scene.remove(e.h.root),this.g.casters.remove(e.h.shadow),e.h.mat.dispose(),e.h.dmat.dispose(),e.tag.remove(),this.pals.delete(t))}say(t){!this.on||!Or[t]||this.now()-this.said<.7||(this.said=this.now(),this.link.say({type:"say",i:t}),this.g.talk.bubble(this.g.talk.me,Or[t],!0))}sky(t){this.on&&(this.wx={i:t,at:this.now()},this.link.say({type:"wx",i:t}))}send(t,e,n,i){if(!this.on)return;let r=this.now(),o=i||!n&&t.speed<.05&&!(t.walkAmt>.02)&&!(t.down>0);r-this.sent<(o?.5:n?.2:1/13)||(this.sent=r,this.link.say({type:"s",d:Wy(t,e,r,n,i)}))}step(t,e,n,i,r){let o=this.g,a=this.now(),l=new Set,c=[];this.wx&&o.sky.at(this.wx.i,a-this.wx.at);for(let h of this.pals.values()){let u=h.track.at(a),p=h.h,f=p.root;if(h.here=!!u,f.visible=!!u,!u){p.sync(),h.tag.style.opacity=0;continue}let d=h.track.ride,v=d&&o.lifts.lifts[d.lift];if(d&&!v)continue;if(v){let E=v.total/v.n;if(h.L!==v||Math.abs(o.lifts.chairU(v,h.i)-d.s)>E*.8){let I=1e9;for(let O=0;O<v.n;O++){let z=Math.abs(o.lifts.chairU(v,O)-d.s);z<I&&(I=z,h.i=O)}h.L=v}h.k=Math.min(d.k,v.seats-1),l.add(o.lifts.lifts.indexOf(v)+":"+h.i+":"+h.k);let A=o.lifts.chairU(v,h.i),P=o.lifts.at(v,A,1),L=o.lifts.seat(v,h.i,h.k);u.x=P[0]-v.dz*L,u.z=P[2]+v.dx*L,u.y=P[1]-Rr-.02+(1-p.scale)*.43,u.yaw=Math.atan2(v.dx,-v.dz),u.n=[0,1,0],u.lean=u.edge=u.flip=0,u.leg=.9}else h.L=null,!u.air&&!u.onFoot?o.world.normal(u.x,u.z,.5,u.n):u.n=[0,1,0];this.up.set(...u.n),h.up.lerp(this.up,1-Math.exp(-t*(u.air?2:12))).normalize();let m=this.fw.set(Math.sin(u.yaw),0,-Math.cos(u.yaw));m.addScaledVector(h.up,-m.dot(h.up)).normalize(),this.rt.crossVectors(m,h.up),f.quaternion.setFromRotationMatrix(this.m.makeBasis(this.rt,h.up,this.v.copy(m).negate())),f.position.set(u.x,u.y+(u.onFoot?0:.02),u.z),u.flip&&!v&&(this.q.setFromAxisAngle(this.v.set(1,0,0),-u.flip),f.quaternion.multiply(this.q),f.position.addScaledVector(h.up,.85).sub(this.v.set(0,.85,0).applyQuaternion(f.quaternion))),p.gear(!u.onFoot&&!(v&&v.kind==="gondola")),p.update(u,h.track.inp,t,!!v),p.tumble(u,t,o.world,Math.max(4,u.hard||6)),p.sync();let g=Math.hypot(u.x-r.x,u.z-r.z);h.d=g,p.shadow.visible=g<75,!v&&!h.track.away&&c.push(u);let x=this.v.set(u.x,u.y+2.25,u.z).project(e),_=x.z>1,M=_||Math.abs(x.x)>.94,b=M?(_?-x.x:x.x)>0?n-14:14:(x.x*.5+.5)*n,S=M?i*.42+[...this.pals.keys()].indexOf(h.id)*26:na((-x.y*.5+.5)*i,92,i-130),y=o.talk.b.some(E=>E.who===h.who),w=(M&&b<n/2?"\u2039 ":"")+h.name+(h.track.away?" (away)":g>25?" "+(g<1e3?Math.round(g/5)*5+" m":(g/1e3).toFixed(1)+" km"):"")+(M&&b>n/2?" \u203A":"");h.text!==w&&(h.tag.textContent=h.text=w),h.tag.style.opacity=y&&!M?0:1,h.tag.style.transform=`translate(${b|0}px,${S|0}px) translate(${M?b>n/2?"-100%":"0":"-50%"},-100%)`}if(o.lifts.held=l.size?l:null,this.spots=c,this.follow){let h=[...this.pals.values()].find(u=>u.here&&!u.track.away);h&&(this.follow=!1,o.goTo(h))}(this.tick=(this.tick||0)-t)<0&&(this.tick=.7,this.far())}seatBy(t){for(let e of this.pals.values())if(e.here&&e.L===t&&this.g.lifts.chairU(t,e.i)<70){let n=this.free(e);if(n>=0)return{i:e.i,k:n,s:e.track.ride.s}}return null}free(t){let e=this.g.lifts.lifts.indexOf(t.L),n=t.L.seats,i=this.g.lifts.held;for(let r of[t.k+1,t.k-1,t.k+2,t.k-2,t.k+3,t.k-3])if(r>=0&&r<n&&!(i&&i.has(e+":"+t.i+":"+r)))return r;return-1}far(){for(let t of this.pals.values())t.row&&(t.row.textContent=t.here?t.track.away?"Away":t.track.ride?"On the lift":t.track.s.onFoot?"On foot":t.d<25?"Right here":t.d<1e3?Math.round(t.d/10)*10+" m away":(t.d/1e3).toFixed(1)+" km away":"Getting ready")}toggle(t=this.g.panel.hidden){this.g.panel.hidden=!t,t&&this.show()}show(){let t=this.g.panel,e=t.querySelector("input"),n=e?e.value:"",i=[],r=on("button","\u2715","shut");if(r.setAttribute("aria-label","Close"),r.onclick=()=>this.toggle(!1),this.on){let o=on("div",void 0,"pals"),a=on("div",void 0,"says"),l=on("button","Leave the party","bye");for(let c of this.pals.values()){let h=on("div"),u=on("div"),p=on("button","Go there");u.append(on("b",c.name),c.row=on("small")),p.onclick=()=>{c.here&&this.g.goTo(c)},h.append(u,p),o.append(h)}Or.forEach((c,h)=>{let u=on("button");!this.g.touch&&h<9&&u.append(on("i",h+1)),u.append(c),u.onclick=()=>{this.say(h),this.g.touch&&this.toggle(!1)},a.append(u)}),l.onclick=()=>{this.was=null,this.leave()},i.push(on("h2","Your party"),on("div",this.link.code,"code"),on("p",this.pals.size?"Friends join with this code.":"Tell your friends this code. They press Ski with friends and type it."),o,a,l)}else{let o=on("button","Start a party","big"),a=on("div",void 0,"type"),l=on("input"),c=on("button","Join");l.maxLength=7,l.placeholder="Code",l.autocomplete="off",l.spellcheck=!1,l.setAttribute("aria-label","Party code"),l.value=n,l.oninput=()=>{l.value=l.value.toUpperCase()},a.append(l,c);let h=()=>{l.blur(),this.was=null,this.join(l.value)};c.onclick=h,l.onkeydown=u=>{u.key==="Enter"&&h()},o.onclick=()=>{this.was=null,this.start()},i.push(on("h2","Ski together"),on("p","Start a party and tell your friends the code. Or type the code a friend gave you."),o,a)}this.busy&&i.splice(1,0,on("p",this.busy,"note")),t.replaceChildren(r,...i),this.far()}};var Xy={"Dercum's Gulch":[.45,1],Wrangler:[0,1],"The Landing Strip":[0,1],Sundance:[0,1],"Chisholm Trail":[0,1],"Molly Hogan":[0,1],"High Noon":[.86,1],Ramrod:[.86,1],Exhibition:[.86,1],"North Fork":[.7,1],Independence:[.8,1],"Shining Light":[.8,1]};function Hp(s){let t={zones:[],signs:[]};for(let e of s.info.runs){let n=Xy[e.name];if(!n)continue;let i=e.line;if(i.length<2)continue;s.base(...i[0])<s.base(...i.at(-1))&&(i=[...i].reverse());let r=bi(i),o=n[0]*r,a=n[1]*r;if(r<40)continue;t.zones.push({name:e.name,l:i,a:o,b:a});let l=(u,p,f)=>{let d=$e(i,u),v=$e(i,Math.min(r,u+8)),m=Math.hypot(v[0]-d[0],v[1]-d[1])||1,g=(v[0]-d[0])/m,x=(v[1]-d[1])/m;for(let _ of[f,f+2.5,f-2.5,f+5]){let M=d[0]-x*_*p,b=d[1]+g*_*p,S=!1;if(s.eachTree(M,b,3,y=>{Math.hypot(s.tx[y]-M,s.tz[y]-b)<2.4&&(S=!0)}),(s.info.lifts.some(y=>[y.line[0],y.line.at(-1)].some(w=>Math.hypot(w[0]-M,w[1]-b)<14))||Math.hypot(...s.slope(M,b,3))>.7||t.signs.some(y=>Math.hypot(y.x-M,y.z-b)<14)||s.nearestLodge&&s.nearestLodge(M,b))&&(S=!0),!S){t.signs.push({x:M,z:b,dx:g,dz:x});return}}},c=Math.min(o+14,a-10);l(c,-1,4.6),l(c+9,1,4.6);let h=-1;for(let u=c+150;u<a-40;u+=150)l(u,h=-h,6.5)}return t.in=(e,n)=>{for(let i of t.zones)for(let r=i.a;r<=i.b;r+=10){let o=$e(i.l,r);if(Math.hypot(o[0]-e,o[1]-n)<16)return i}return null},t.near=(e,n)=>{for(let i of t.signs)if((i.x-e)**2+(i.z-n)**2<4.4)return!0;return!1},t.hit=(e,n,i,r)=>t.signs.find(o=>{let a=(h,u)=>(h-o.x)*o.dx+(u-o.z)*o.dz,l=a(e,n),c=a(i,r);return l*c<=0&&l!==c&&Math.abs(-(i-o.x)*o.dz+(r-o.z)*o.dx)<Gc/2})||null,t}var Gc=2.7;function Wp(s,t,e){let n=new Je,i=[],r=[];for(let a of s.slow.signs){let l=s.y(a.x,a.z),c=Math.atan2(-a.dx,-a.dz);for(let h of[-1,1]){let u=a.x-a.dz*h*Gc/2,p=a.z+a.dx*h*Gc/2,f=s.y(u,p);i.push([Ce(.022,.028,2.7,7),"#c9a767",gt(u,f+.85,p)],[Ce(.045,.045,.3,8),"#e4561b",gt(u,l+2.18,p)])}for(let h of[0,Math.PI])r.push(["SLOW",a.x+Math.sin(c+h)*.03,l+1.42,a.z+Math.cos(c+h)*.03,c+h,Gc])}if(!i.length)return n;let o=new he(Be(i),In(t,e));return o.frustumCulled=!1,n.add(o,zs(r,t,e,{SLOW:{bg:"#f7c600",fg:"#14181d",w:380,f:112}})),n.solid=[o],n}var wt=s=>document.getElementById(s),Hc=3.28084,Xp=2.23694,zr=(s,t,e)=>Math.min(e,Math.max(t,s)),Ms=new URLSearchParams(location.search),Hi=matchMedia("(pointer: coarse)").matches,qy=Ms.get("q")==="low",rs=window.Marshellis?window.Marshellis.init({game:"above-treeline"}):null,ss={points:0,speed:0,air:0,runs:0},Ei=Fr(null),ia=()=>{},qp=()=>{rs&&Promise.resolve(rs.save({best:ss,look:Ei})).catch(()=>{})};rs&&rs.load().then(s=>{s&&s.best&&(ss={...ss,...s.best}),s&&s.look&&(Object.assign(Ei,Fr(s.look)),ia())}).catch(()=>{});wt("blurb").textContent=xn.blurb;wt("area").textContent=xn.name;wt("mtns").replaceChildren(...Object.entries(br).map(([s,t])=>{let e=document.createElement("button");return e.textContent=t.name,e.setAttribute("aria-pressed",s===es),e.onclick=()=>{if(s===es)return;let n=new URL(location.href);n.searchParams.set("m",s),location.replace(n)},e}));async function Yy(){let s=document.createElement("canvas").getContext("webgl2"),t=s&&s.getExtension("WEBGL_debug_renderer_info"),e=Ms.get("q")!=="high"&&!!t&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.getParameter(t.UNMASKED_RENDERER_WEBGL)),n=!Hi&&!qy&&!e;s&&s.getExtension("WEBGL_lose_context")?.loseContext(),Lp(e);let i=new dc({canvas:wt("view"),antialias:!e,powerPreference:"high-performance"});if(i.autoClear=!1,i.outputColorSpace=Cs,!i.extensions.get("EXT_color_buffer_float")&&!i.extensions.get("EXT_color_buffer_half_float"))throw new Error("This device is missing a graphics feature the mountain needs.");let r=await tp(D=>{wt("bar").style.width=D*85+"%"});await new Promise(D=>setTimeout(D,30));let o=new Dn(62,1,.12,26e3),a=new hs,l=new hs,c=n?2048:1024,h=42,u=new _n(c,c,{depthTexture:new xi(c,c,ti),colorBuffer:!0}),p=new gs(-h,h,h,-h,1,260),f=new re;p.layers.set(1),u.depthTexture.minFilter=u.depthTexture.magFilter=Ge;let d=new G(...r.info.sun).normalize(),v={uSun:{value:d},uEye:{value:new G},uTime:{value:0},tShadow:{value:u.depthTexture},uShadowM:{value:f},uShadowOn:{value:1},uWx:{value:new We}},m=new yc(i,r,v,n,e),g=m.uniforms.tLight;wt("bar").style.width="92%",await new Promise(D=>setTimeout(D,30));let x=new _c(r,v,g,n),_=new xc(r,v,g),M=new Ai(v,g,{look:Ei,low:e}),b=new Nc(r,v,g),S=new Dc(r,b),y=new Ai(v,g,{look:Ei,low:!0}),w=new Pc(r,v,g,l,e?3:n?28:13),E=new Uc(v),A=new Fc(v,g),P=new Oc,L=new ta(Ms.get("weather")||"Sunny"),I=new kc(v,e?700:n?9e3:3500),O=!1;r.ropes=yp(r),r.slow=Hp(r),r.liftHit=(D,V)=>_.hit(D,V),_.riders=w.riders,w.first=!0;let z=_p(r,v,g),B=Wp(r,v,g);y.planted(),ia=()=>{M.look(Ei),y.look(Ei),y.planted()},e&&(v.uShadowOn.value=0,x.near=x.u.uNear.value=14,x.reach=520),a.add(z,B,w.group,gp(v),m.far,m.mesh,A.mesh,rp(r,v,g,Qo),cp(r,v,g),b.group,y.root,_.group,x.group,M.root,E.mesh,I.mesh),l.add(x.caster,M.shadow),x.caster.layers.set(1),b.casters.forEach(D=>D.layers.enable(1)),y.root.visible=!1;for(let D of[..._.solid,...z.solid,...w.solid,...B.solid||[]])D.layers.enable(1);a.traverse(D=>D.layers.enable(0)),w.shades.forEach(D=>D.layers.set(1));let k=new ye({glslVersion:Ee,side:me,vertexShader:`void main(){ mat4 m = modelMatrix;
#ifdef USE_INSTANCING
m = m*instanceMatrix;
#endif
gl_Position = projectionMatrix*viewMatrix*m*vec4(position,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),T=new Ir(r),F={},N=new Set,X={x:0,on:!1},$={},Q="menu",W=0,J=null,at=null,ut=!1,ct=0,ft=new G,kt=new G(0,0,-1),Tt=!0,Nt=0,te=null,Z=!1;T.easy=!0;let st=()=>{F.x=T.x,F.y=T.y,F.z=T.z,F.yaw=T.yaw};function dt(D,V,K,rt){T.reset(D,V,K),st(),Tt=!0,J=null,M.gear(!0),T.onFoot&&ge(),A.lift(),at={y0:T.y,t:0,top:0,points:0,air:0,bestTrick:"",trick:0,crashes:0,done:!1,name:rt},Q="ski",Pt(!1),wt("card").hidden=!0}function bt(D){let V=D.line;r.base(...V[0])<r.base(...V.at(-1))&&(V=[...V].reverse());let K=V[0],rt=V[1];for(let St of V)if(Math.hypot(St[0]-K[0],St[1]-K[1])>14){rt=St;break}dt(K[0],K[1],Math.atan2(rt[0]-K[0],-(rt[1]-K[1])),D.name)}function Mt(D){dt(D.start[0],D.start[1],Math.atan2(D.dir[0],-D.dir[1]),D.name)}function Kt(D){let V=D.door.e,K=D.rampEnd+3.5;dt(D.door.x+V.ox*K,D.door.z+V.oz*K,Math.atan2(-V.ox,V.oz),null),at=null,pe()}function Gt(D){let V=D.line.at(-1),K=null;for(let rt of r.info.runs)if(rt.d==="easy"||rt.d==="intermediate"){let St=bi(rt.line);for(let Xt=0;Xt<St;Xt+=5){let xt=$e(rt.line,Xt),Ht=Math.hypot(xt[0]-V[0],xt[1]-V[1]);if(Ht>260||K&&Ht>K.d||Ht<14)continue;let se=r.slope(xt[0],xt[1],9),Yt=Math.hypot(...se);Yt>.17&&Yt<.5&&(K={d:Ht,c:xt,g:se})}}K||(K={c:[V[0]+D.dx*9-D.dz*6,V[1]+D.dz*9+D.dx*6]},K.g=r.slope(K.c[0],K.c[1],14)),dt(K.c[0],K.c[1],Math.atan2(-K.g[0],K.g[1]),null)}let fe=0;function pe(){if(T.air||T.down>0||T.speed>2.5)return;T.onFoot=!0,S.start(T),M.gear(!1);let D=Math.cos(T.yaw),V=Math.sin(T.yaw);y.root.visible=!0,y.root.position.set(T.x+D*.9,T.y,T.z+V*.9),y.root.rotation.y=-T.yaw,A.lift(),Tt=!0}function ge(){T.onFoot=!1,T.walkAmt=0,M.gear(!0),y.root.visible=!1,Tt=!0}function q(){if(Q!=="ski"||J)return;if(!T.onFoot)return pe();let D=b.near(T.x,T.z,1);if(D&&(D.in(T.x,T.z)||D.floor(T.x,T.z)>r.y(T.x,T.z)+.1))return Ut("Skis go on outside","Walk back out to the snow");let V=T.yaw,K=T.x,rt=T.z;ge(),T.reset(K,rt,V),st()}let Ye=()=>{if(!T.onFoot)return null;let D=b.near(T.x,T.z,1);return D&&D.in(T.x,T.z)&&Math.hypot(D.bar[0]-T.x,D.bar[1]-T.z)<3.8?D:null},xe=()=>{let D=(...Xt)=>Xt.some(xt=>N.has(xt))?1:0,V=D("ArrowLeft","KeyA"),K=D("ArrowRight","KeyD"),rt=D("ArrowUp","KeyW")||$.tuck,St=D("ArrowDown","KeyS")||$.brake;return{steer:zr(K-V+X.x,-1,1),tuck:!!rt,brake:!!St&&!T.air,jump:!!(D("Space")||$.jump),grab:!!(D("ShiftLeft","ShiftRight","KeyG")||$.grab),walk:(rt?1:0)-(St?.7:0),flip:T.air?(rt?1:0)-(St?1:0):0}},Re={easy:["\u25CF","#2fae5f"],intermediate:["\u25A0","#2f7fe0"],advanced:["\u25C6","#14181d"],expert:["\u25C6\u25C6","#14181d"],extreme:["\u25C6\u25C6 EX","#c22b2b"]},At=0,Ue=!1,Ut=(D,V="",K)=>{wt("toast").innerHTML="";let rt=document.createElement("b"),St=document.createElement("span");rt.textContent=D,St.textContent=V,wt("toast").append(rt,St),wt("toast").className=K?"on bad":"on",At=2.4};function ie(){for(let D of T.events){if(D.type==="crash"){Ut(D.why,"",!0),P.hit(.6,90),Nt=.18,at&&at.crashes++,mn.note("crash");for(let V=0;V<40;V++)U(2,.11)}if(D.type==="duck"){let V=r.ropes.inside(T.x,T.z);Ut(V?"Under the rope":"Outside the ski area",V?"":"No ski patrol out here. In real life, use a gate")}if(D.type==="pop"&&P.hit(.15,300),D.type==="land"){P.hit(Math.min(.8,.1+D.hit*.07)),Nt=Math.min(.3,D.hit*.03);for(let St=0;St<Math.min(60,D.hit*8);St++)U(1.4+D.hit*.2,.1);let V=[];D.switch&&V.push("switch"),D.spin>=180&&V.push(D.spin),D.flips&&V.push((D.flips>1?"double ":"")+(D.back?"backflip":"front flip")),D.grab>.25&&V.push("grab");let K=Math.round((D.air*100+D.spin*.9+D.flips*450+(D.grab>.25?80+D.grab*90:0))*(D.clean?1.25:1)*(D.switch?1.1:1)*(Ue?1.1:1)/10)*10,rt=V.join(" ").replace(/^./,St=>St.toUpperCase());at&&!at.done&&(at.points+=K,at.air=Math.max(at.air,D.air),K>at.trick&&(at.trick=K,at.bestTrick=rt||"Straight air")),K>=220&&mn.note("air"),(D.air>.55||V.length)&&Ut(rt||(D.dist*Hc|0)+" ft air",`${D.air.toFixed(1)} s \xB7 ${D.dist*Hc|0} ft \xB7 +${K}`)}}T.events.length=0}let U=(D,V)=>E.add(T.x+(Math.random()-.5)*.8,T.y+.1,T.z+(Math.random()-.5)*.8,T.vx*.35+(Math.random()-.5)*D*2,T.vy*.3+Math.random()*D*1.3,T.vz*.35+(Math.random()-.5)*D*2,V);function C(){at.done=!0,Ue=!1;let D=at.y0-T.y,V=at.top*Xp;ss={points:Math.max(ss.points,at.points),speed:Math.max(ss.speed,V),air:Math.max(ss.air,at.air),runs:ss.runs+1},qp(),rs&&at.points>0&&Promise.resolve(rs.submitScore(at.points)).catch(()=>{}),window.MGRounds&&MGRounds.end();let K=[["Vertical",(D*Hc|0).toLocaleString()+" ft"],["Top speed",V.toFixed(0)+" mph"],["Longest air",at.air.toFixed(1)+" s"],["Best trick",at.bestTrick||"None yet"],["Falls",at.crashes],["Points",at.points.toLocaleString()],["Your best",ss.points.toLocaleString()]];wt("rows").replaceChildren(...K.map(([rt,St])=>{let Xt=document.createElement("div"),xt=document.createElement("span"),Ht=document.createElement("b");return xt.textContent=rt,Ht.textContent=St,Xt.append(xt,Ht),Xt})),wt("card").hidden=!1,setTimeout(()=>{wt("card").hidden=!0},9e3)}let j=0;function vt(D){if(At>0&&(At-=D)<=0&&(wt("toast").className=""),(j-=D)>0)return;j=.1,wt("mph").textContent=Math.round(T.speed*Xp),wt("alt").textContent=Math.round(T.y*Hc).toLocaleString()+" ft",wt("pts").textContent=at?at.points.toLocaleString():0;let V=r.nearestRun(T.x,T.z),K=V?Re[V.d]||Re.intermediate:null;wt("run").hidden=!V,V&&(wt("rn").textContent=V.name||"Unnamed run",wt("ri").textContent=K[0],wt("ri").style.color=K[1]);let rt=wt("feet");rt.hidden=!!J||!T.onFoot&&T.speed>2.5||T.air,wt("mine2").hidden=rt.hidden,wt("pb").textContent=(Hi?"":"P  ")+"Party"+(tn.on?" "+(tn.pals.size+1):""),wt("pb").classList.toggle("on",tn.on),rt.textContent=(Hi?"":"F  ")+(T.onFoot?"Skis on":"Skis off"),wt("b-tuck").textContent=T.onFoot?"Walk":"Tuck",wt("b-brake").textContent=T.onFoot?"Back":"Stop",wt("b-jump").hidden=!!T.onFoot,wt("b-grab").textContent=T.onFoot?"Run":"Grab";let St=b.near(T.x,T.z,14);St&&(wt("run").hidden=!1,wt("rn").textContent=St.name,wt("ri").textContent="");let Xt=!J&&!T.onFoot&&Q==="ski"&&T.speed<9&&_.near(T.x,T.z,32);wt("lift").hidden=!Xt&&!J,Xt?wt("lift").textContent=(Hi?"Tap to ride ":"E  Ride ")+Xt.name:J&&(wt("lift").textContent=(Hi?"Tap: skip to the top":"E  Skip to the top")+" of "+J.L.name),Ye()&&!Ue&&(wt("lift").hidden=!1,wt("lift").textContent=(Hi?"Tap for":"E  Order")+" hot chocolate")}function pt(D,V,K=tn.seatBy(D)){let rt=K?K.i:_.pickChair(D,V);D.rate=1,M.gear(D.kind!=="gondola");let St=K?K.k:D.seats/2|0;return K&&K.s!==void 0&&_.bring(D,K.i,K.s),{L:D,i:rt,k:St,s:_.chairU(D,rt)}}function It(){if(Ye()){Ue||(Ue=!0,Ut("Hot chocolate","Warm hands: 10% more points until you finish a run"),P.hit(.06,500));return}if(T.onFoot)return;if(J)return J.L.rate=1,Gt(J.L);if(Q!=="ski")return;let D=_.near(T.x,T.z,32);D&&T.speed<9&&(J=pt(D,3),T.vx=T.vy=T.vz=0,T.air=!1,T.down=0,A.lift())}let mt=xn.box,lt=900,ht=lt*(mt[3]-mt[1])/(mt[2]-mt[0])|0,Et=D=>(mt[2]-D)/(mt[2]-mt[0])*lt,Wt=D=>(mt[3]-D)/(mt[3]-mt[1])*ht;function H(){let D=wt("mapc"),V=D.getContext("2d");if(!te){D.width=lt,D.height=ht;let K=V.createImageData(lt,ht),rt=K.data;for(let jt=0;jt<ht;jt++)for(let we=0;we<lt;we++){let Ve=mt[2]-we/lt*(mt[2]-mt[0]),dn=mt[3]-jt/ht*(mt[3]-mt[1]),Tn=((dn>>1)*ke+(Ve>>1))*4,yn=r.light,[Nn,qu]=r.slope(Ve,dn,4),Yp=zr((-Nn*d.x+d.y-qu*d.z)/Math.hypot(Nn,1,qu),0,1),Yu=yn[Tn+1]/255,qc=118+92*Yp+45*(yn[Tn+2]/255-.5),la=(jt*lt+we)*4,Yc=yn[Tn+2]<165?.62:1,Zc=r.mask[Tn]/255;rt[la]=qc*(.8+.14*Yu)*Yc*(1-.4*Zc),rt[la+1]=qc*(.88+.1*Yu)*(Yc<1?.76:1)*(1-.42*Zc),rt[la+2]=qc*1.05*(Yc<1?.7:1)*(1-.45*Zc),rt[la+3]=255}V.putImageData(K,0,0);let St=jt=>{V.beginPath(),jt.forEach((we,Ve)=>V[Ve?"lineTo":"moveTo"](Et(we[0]),Wt(we[1]))),V.stroke()};V.lineJoin=V.lineCap="round";let Xt={easy:"#21a255",intermediate:"#2272dc",advanced:"#111",expert:"#111",extreme:"#c02626"};V.strokeStyle="rgba(255,214,40,.75)",V.lineWidth=17;for(let jt of r.slow.zones)St(Array.from({length:24},(we,Ve)=>$e(jt.l,jt.a+(jt.b-jt.a)*Ve/23)));for(let jt of r.info.runs)V.strokeStyle="rgba(255,255,255,.75)",V.lineWidth=4.5,St(jt.line),V.strokeStyle=Xt[jt.d],V.lineWidth=2.4,St(jt.line);for(let jt of _.lifts)V.strokeStyle="#fff",V.lineWidth=7,St(jt.line),V.strokeStyle="#e0471c",V.lineWidth=3.5,St(jt.line);let xt=Math.max(1,ht/1080),Ht=[],se=(jt,we,Ve,dn,Tn)=>{for(jt=zr(jt,3,lt-Ve-3);Ht.some(yn=>jt<yn[0]+yn[2]+5&&jt+Ve+5>yn[0]&&we<yn[1]+yn[3]+1&&we+dn+1>yn[1]);)we+=Tn;return Ht.push([jt,we,Ve,dn]),[jt,we]},Yt=(jt,we)=>{V.font=`${jt} ${Math.round(we*xt)}px system-ui`};Yt(600,14);let Ne=b.list.map(jt=>{let we=Et(jt.c[0]),Ve=Wt(jt.c[1]),dn=V.measureText(jt.name).width+10*xt;return Ht.push([we-11*xt,Ve-11*xt,22*xt,20*xt]),[jt,we,Ve,dn,...se(we+14*xt+dn>lt?we-14*xt-dn:we+14*xt,Ve-10*xt,dn,20*xt,4)]});for(let jt of _.lifts){Yt(600,15);let we=jt.line.at(-1),Ve=V.measureText(jt.name).width+12*xt,[dn,Tn]=se(Et(we[0])-Ve/2,Wt(we[1])-34*xt,Ve,21*xt,-4);V.fillStyle="#e0471c",V.fillRect(dn,Tn,Ve,21*xt),V.fillStyle="#fff",V.fillText(jt.name,dn+6*xt,Tn+16*xt)}for(let[jt,we,Ve,dn,Tn,yn]of Ne){Yt(600,14);let Nn=xt;V.fillStyle="#5b3418",V.beginPath(),V.moveTo(we-11*Nn,Ve),V.lineTo(we,Ve-11*Nn),V.lineTo(we+11*Nn,Ve),V.lineTo(we+8*Nn,Ve),V.lineTo(we+8*Nn,Ve+9*Nn),V.lineTo(we-8*Nn,Ve+9*Nn),V.lineTo(we-8*Nn,Ve),V.fill(),V.fillRect(Tn,yn,dn,20*Nn),V.fillStyle="#fff",V.fillText(jt.name,Tn+5*Nn,yn+15*Nn)}for(let jt of r.parks)V.strokeStyle="#fff",V.lineWidth=15,St(jt.line),V.strokeStyle="#f08a00",V.lineWidth=11,St(jt.line);for(let jt of r.parks){Yt(700,15);let we=jt.line[jt.line.length>>1],Ve="\u25B2 "+jt.name,dn=V.measureText(Ve).width+14*xt,[Tn,yn]=se(Et(we[0])+14,Wt(we[1])-12*xt,dn,24*xt,4);jt.tag=[Tn,yn,dn,24*xt],V.fillStyle="#f08a00",V.fillRect(Tn,yn,dn,24*xt),V.fillStyle="#14181d",V.fillText(Ve,Tn+7*xt,yn+17*xt)}te=V.getImageData(0,0,lt,ht)}V.putImageData(te,0,0),it&&!it.lodge&&(V.strokeStyle="#ffcf33",V.lineWidth=7,V.beginPath(),(it.run||it.lift||it.park).line.forEach((K,rt)=>V[rt?"lineTo":"moveTo"](Et(K[0]),Wt(K[1]))),V.stroke());for(let K of tn.pals.values())if(K.here){let rt=Et(K.track.s.x),St=Wt(K.track.s.z);V.font="700 16px system-ui",V.fillStyle="#2fd07a",V.strokeStyle="#111",V.lineWidth=3,V.beginPath(),V.arc(rt,St,8,0,7),V.fill(),V.stroke(),V.strokeStyle="rgba(9,24,48,.85)",V.lineWidth=5,V.strokeText(K.name,rt+13,St+5),V.fillStyle="#fff",V.fillText(K.name,rt+13,St+5)}Q==="ski"&&(V.fillStyle="#ffcf33",V.strokeStyle="#111",V.lineWidth=3,V.beginPath(),V.arc(Et(T.x),Wt(T.z),8,0,7),V.fill(),V.stroke())}let it=null,_t=D=>{let V=wt("mapc").getBoundingClientRect(),K=mt[2]-(D.clientX-V.left)/V.width*(mt[2]-mt[0]),rt=mt[3]-(D.clientY-V.top)/V.height*(mt[3]-mt[1]);{let Xt=Et(K),xt=Wt(rt),Ht=r.parks.find(({tag:[se,Yt,Ne,jt]})=>Xt>se-2&&Xt<se+Ne+2&&xt>Yt-2&&xt<Yt+jt+2)||r.parks.find(se=>se.line.some(Yt=>Math.hypot(Yt[0]-K,Yt[1]-rt)<14));if(Ht)return{park:Ht}}for(let Xt of b.list)if(Math.hypot(Xt.c[0]-K,Xt.c[1]-rt)<42)return{lodge:Xt};for(let Xt of _.lifts)if(Math.hypot(Xt.line.at(-1)[0]-K,Xt.line.at(-1)[1]+45-rt)<80)return{lift:Xt};let St=r.nearestRun(K,rt,45);return St?{run:St}:null},Ct=()=>{wt("pick").textContent=it?it.lodge?it.lodge.name+": start at the front door":it.park?`\u25B2  ${it.park.name} terrain park: ${it.park.lines.map(D=>D.size).join(", ")} jumps`:it.lift?"Top of "+it.lift.name:`${(Re[it.run.d]||[""])[0]}  ${it.run.name||"Unnamed run"}${it.run.m?"  \xB7  moguls":""}`:"Pick a run, a terrain park or the top of a lift to start there"};wt("mapc").addEventListener("pointermove",D=>{it=_t(D),Ct(),H()}),wt("mapc").addEventListener("click",D=>{it=_t(D),it&&(P.start(),it.park?Mt(it.park):it.lodge?Kt(it.lodge):it.lift?Gt(it.lift):bt(it.run))});function Pt(D){wt("map").hidden=!D,ut=D&&Q==="ski",D&&(it=null,Ct(),H())}let Ot=D=>{if(D==="KeyP"&&Q==="ski")tn.toggle();else if(D==="KeyM")Pt(wt("map").hidden);else if(D==="Escape")mn.close(),tn.toggle(!1),Pt(!1);else if(D==="KeyC")W=(W+1)%3,Tt=!0;else if(D==="KeyE")It();else if(D==="KeyF")q();else if(D==="KeyB")Wr();else if(D==="KeyT"&&Q==="ski"&&!ut)mn.key();else if(/^(Digit|Numpad)[1-9]$/.test(D))mn.open||wt("party").hidden?mn.choose(+D.slice(-1)-1):tn.say(+D.slice(-1)-1);else if(D==="KeyN")Z=!Z,P.mute(Z);else if(D==="KeyR"&&Q==="ski"&&!J&&!T.onFoot){let V=r.slope(T.x,T.z);T.reset(T.x,T.z,Math.atan2(-V[0],V[1])),st(),A.lift()}};addEventListener("keydown",D=>{if(D.target instanceof HTMLInputElement){D.code==="Escape"&&(D.target.blur(),tn.toggle(!1));return}if(Q==="menu"&&!wt("party").hidden){D.code==="Escape"&&tn.toggle(!1);return}if(Q!=="dress"&&["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(D.code)&&D.preventDefault(),D.repeat||Q==="dress"){D.code==="Escape"&&Le(!1);return}if(P.start(),N.add(D.code),Q==="menu"&&(D.code==="Enter"||D.code==="Space"))return yt();Ot(D.code)}),addEventListener("keyup",D=>N.delete(D.code));let ne=null;wt("view").addEventListener("pointerdown",D=>{ne=[D.clientX,D.clientY],wt("view").setPointerCapture(D.pointerId)}),wt("view").addEventListener("pointermove",D=>{if(ne&&Q==="dress"){_e+=(D.clientX-ne[0])*.009,ne=[D.clientX,D.clientY];return}!ne||!T.onFoot||(S.yaw-=(D.clientX-ne[0])*.005,S.pitch=zr(S.pitch+(D.clientY-ne[1])*.004,-1.1,1.1),ne=[D.clientX,D.clientY])}),addEventListener("pointerup",()=>{ne=null}),addEventListener("blur",()=>{N.clear();for(let D in $)$[D]=0;X.x=0});let yt=()=>{P.start(),wt("menu").hidden=!0,Gt(_.lifts.find(D=>D.name.startsWith(xn.start))),wt("hud").hidden=!1};wt("park").onclick=()=>{P.start(),wt("menu").hidden=!0,wt("hud").hidden=!1,Mt(r.parks[0])},wt("go").onclick=yt,wt("pickrun").onclick=()=>{P.start(),wt("menu").hidden=!0,wt("hud").hidden=!1,Pt(!0)},wt("lift").onclick=It,wt("feet").onclick=q,wt("mb").onclick=()=>Pt(wt("map").hidden),wt("vb").onclick=()=>Ot("KeyC"),wt("wx").onclick=()=>Wr(),wt("mapx").onclick=()=>{Q==="menu"?yt():Pt(!1)},document.body.classList.toggle("touch",Hi),wt("pad").addEventListener("pointerdown",D=>{wt("pad").setPointerCapture(D.pointerId),X.on=!0,ve(D)});let ve=D=>{if(!X.on)return;let V=wt("pad").getBoundingClientRect(),K=(D.clientX-V.left-V.width/2)/(V.width*.4);X.x=Math.abs(K)<.12?0:zr(K,-1,1),wt("nub").style.transform=`translate(${X.x*V.width*.32}px,0)`};wt("pad").addEventListener("pointermove",ve);for(let D of["pointerup","pointercancel"])wt("pad").addEventListener(D,()=>{X.on=!1,X.x=0,wt("nub").style.transform=""});for(let D of["tuck","brake","jump","grab"]){let V=wt("b-"+D);V.addEventListener("pointerdown",K=>{K.preventDefault(),V.setPointerCapture(K.pointerId),$[D]=1,P.start()});for(let K of["pointerup","pointercancel"])V.addEventListener(K,()=>{$[D]=0})}let qt=e?.34:Math.min(devicePixelRatio,n?2:1.5),Ft=()=>{i.setPixelRatio(qt),i.setSize(innerWidth,innerHeight,!1),o.aspect=innerWidth/innerHeight,E.mesh.material.uniforms.uPx.value=innerHeight*qt*.8};addEventListener("resize",Ft),Ft();let ae=new G,Pe=new G,wn=new G,kr=new re,bs=new De,Fe=new G,Br=new G(0,1,0),ri=new G,hi=new ji,Vr=new re;function sa(D,V,K){let rt=F.x+(T.x-F.x)*D,St=F.y+(T.y-F.y)*D,Xt=F.z+(T.z-F.z)*D,xt=T.yaw-F.yaw;xt=Math.atan2(Math.sin(xt),Math.cos(xt));let Ht=F.yaw+xt*D,se=1-Math.exp(-V*(T.air?2:14));if(Fe.set(...T.air?[0,1,0]:T.n),Br.lerp(Fe,Tt?1:se).normalize(),ae.copy(Br),Pe.set(Math.sin(Ht),0,-Math.cos(Ht)),T.air&&!T.down){let Yt=Math.hypot(T.vx,T.vz);Pe.y=zr(T.vy/Math.max(Yt,4),-.7,.4)*.55}if(Pe.addScaledVector(ae,-Pe.dot(ae)).normalize(),wn.crossVectors(Pe,ae),kr.makeBasis(wn,ae,Fe.copy(Pe).negate()),M.root.quaternion.setFromRotationMatrix(kr),M.root.position.set(rt,St+.02,Xt),T.flip){bs.setFromAxisAngle(Fe.set(1,0,0),-T.flip),M.root.quaternion.multiply(bs);let Yt=.85;M.root.position.addScaledVector(ae,Yt).sub(Fe.set(0,Yt,0).applyQuaternion(M.root.quaternion))}M.update(T,K,V,!!J),M.tumble(T,V,r),M.sync()}function ra(D){let V=Math.hypot(T.vx,T.vz),K=M.root.position,rt=W===2&&!(T.down>0)&&!(T.rise>0);if(Tt?kt.copy(Pe):(Fe.set(T.vx,0,T.vz),V>1.5?Fe.normalize():Fe.set(Pe.x,0,Pe.z).normalize(),kt.lerp(Fe,1-Math.exp(-D*(1.6+V*.12)))),kt.y=0,kt.normalize(),T.onFoot){let Ht=b.near(K.x,K.z,1),se=Ht&&(Ht.in(K.x,K.z)||Math.abs(Ht.local(K.x,K.z)[0])<2&&Ht.local(K.x,K.z)[1]<1.2&&Ht.local(K.x,K.z)[1]>-1),Yt=Math.cos(S.pitch);ri.set(Math.sin(T.yaw)*Yt,Math.sin(S.pitch),-Math.cos(T.yaw)*Yt),M.root.visible=!se,se?(o.position.set(K.x,K.y+1.68+(Math.cos(S.ph*Math.PI*4-3.77)*.014-.014)*(T.walkAmt||0),K.z),ri.multiplyScalar(5).add(o.position)):(Fe.set(K.x-Math.sin(T.yaw)*3.4,K.y+2.1,K.z+Math.cos(T.yaw)*3.4),Fe.y=Math.max(Fe.y,r.y(Fe.x,Fe.z)+.8),Tt?ft.copy(Fe):ft.lerp(Fe,1-Math.exp(-D*9)),o.position.copy(ft),ri.multiplyScalar(4).add(Fe.set(K.x,K.y+1.35,K.z))),o.up.set(0,1,0),o.lookAt(ri),o.fov+=((se?72:60)-o.fov)*(Tt?1:Math.min(1,D*6)),M.firstPerson(!1),kt.set(Math.sin(T.yaw),0,-Math.cos(T.yaw)),Tt=!1;return}let St=r.slope(K.x,K.z,8),Xt=St[0]*kt.x+St[1]*kt.z;if(M.firstPerson(rt),rt){if(o.position.copy(M.eye).applyMatrix4(M.root.matrixWorld.compose(M.root.position,M.root.quaternion,Fe.set(1,1,1))).addScaledVector(Pe,.02),ri.copy(o.position).addScaledVector(T.flip?Pe:kt,10),ri.y+=Xt*8-1.2,o.up.copy(ae).lerp(Fe.set(0,1,0),.6).addScaledVector(wn,T.lean*.25),T.flip){o.quaternion.copy(M.root.quaternion);return}}else{let Ht=(W?3.6:6.2)+V*.055,se=(W?1.75:2.5)+V*.012;Fe.copy(K).addScaledVector(kt,-Ht),Fe.y=K.y-Xt*Ht*.75+se;let Yt=Tt?1:1-Math.exp(-D*11);Tt?ft.copy(Fe):(ft.x+=(Fe.x-ft.x)*Math.max(Yt,.35),ft.z+=(Fe.z-ft.z)*Math.max(Yt,.35),ft.y+=(Fe.y-ft.y)*Yt),ft.y=Math.max(ft.y,r.y(ft.x,ft.z)+1),o.position.copy(ft),ri.copy(K).addScaledVector(kt,5+V*.2),ri.y+=1+Xt*(5+V*.2)*.8,o.up.set(0,1,0).addScaledVector(wn,T.lean*.07)}Nt>0&&(Nt-=D,o.position.y+=Math.sin(Nt*70)*Nt*.25),o.lookAt(ri);let xt=(o.aspect<1?74:60)+Math.min(22,V*.55)+(rt?12:0);o.fov+=(xt-o.fov)*(Tt?1:Math.min(1,D*3)),Tt=!1}function Hs(D){if(T.air||J||T.onFoot){A.lift();return}let V=[Math.cos(T.yaw),Math.sin(T.yaw)],K=Math.abs(T.edge),rt=T.speed;if(T.down>0){if(A.lift(),rt>2&&!T.air)for(let Ht=0;Ht<Math.min(9,rt*.7);Ht++)U(rt*.17,.16);return}if(rt>.5)for(let Ht of[0,1]){let se=Ht?.15:-.15,Yt=T.x+V[0]*se,Ne=T.z+V[1]*se;A.add(Ht,Yt,r.y(Yt,Ne)+.035,Ne,V[0],V[1],.05+Math.min(.55,T.slip*.11),.55+.45*Math.min(1,K+T.slip*.3))}let St=(T.slip*1.7+T.carve*5*Y(rt))*Math.min(1,rt/6)+Math.max(1-r.surface(T.x,T.z,2),L.fresh*.8)*rt*.05,Xt=St*D*26,xt=T.slip>.8?Math.sign(T.vx*V[0]+T.vz*V[1]):-Math.sign(T.edge);for(let Ht=0;Ht<Xt+Math.random()-.5;Ht++){let se=(Math.random()-.7)*1.5,Yt=xt*.2;E.add(T.x+V[0]*Yt+V[1]*se,T.y+.05,T.z+V[1]*Yt-V[0]*se,T.vx*.45+V[0]*xt*(1+Math.random()*2.2)+Math.random()-.5,T.vy*.4+.7+Math.random()*(1.2+St*.18),T.vz*.45+V[1]*xt*(1+Math.random()*2.2)+Math.random()-.5,.05+Math.random()*.09)}}let mn=new Bc(wt("bubs"),wt("say"),wt("talk"),Hi),oa=new G;mn.me={id:"me",at:()=>M.root.visible&&W!==2?[M.root.position.x,M.root.position.y+2.05,M.root.position.z]:oa.set(0,-.55,-2.4).applyMatrix4(o.matrixWorld).toArray()},mn.none=()=>Ut("Nobody close enough","Ski up to someone and try again"),mn.near=()=>Wi().find(D=>D.d<26);function Wi(){let D=[],V=M.root.position,K=(rt,St,Xt,xt,Ht,se,Yt,Ne)=>{let jt=Math.hypot(St-V.x,Xt-V.y-1.9,xt-V.z);jt<Ht&&D.push({id:rt,d:jt,tags:se,at:Yt,hold:Ne})};if(J){let{L:rt,i:St,k:Xt}=J;for(let xt=0;xt<rt.seats;xt++)if(xt!==Xt&&_.taken(rt,St,xt)){let Ht=()=>{if(!J||J.L!==rt||J.i!==St)return null;let Yt=_.at(rt,J.s,1),Ne=_.seat(rt,St,xt);return[Yt[0]-rt.dz*Ne,Yt[1]-Rr+1.62,Yt[2]+rt.dx*Ne]},se=Ht();K("c"+St+xt,...se,9,["lift","any"],Ht)}return D}return O?(b.people.forEach((rt,St)=>{if(rt.root.visible){let Xt=rt.root.position;K("i"+St,Xt.x,Xt.y+1.5,Xt.z,16,["lodge","any"],()=>rt.root.visible&&O?[Xt.x,Xt.y+1.55,Xt.z]:null)}}),D.sort((rt,St)=>rt.d-St.d)):(w.list.forEach((rt,St)=>{let Xt=rt.r;if(!Xt.live||Xt.s.down>0)return;let xt=Xt.falls,Ht=()=>Xt.live?[rt.h.root.position.x,rt.h.root.position.y+2.05*(rt.h.scale||1),rt.h.root.position.z]:null,se=Ht();K("s"+St,...se,28,["any","run",...Xt.level===0?["learner"]:Xt.level===3?["expert"]:[]],Ht,()=>{T.speed<6&&(Xt.stop=Math.max(Xt.stop,9))})}),_.lines.forEach(([rt,St],Xt)=>{if(Xt%10===3||Math.hypot(rt-V.x,St-V.z)>16)return;let xt=r.y(rt,St)+2.05;K("q"+Xt,rt,xt,St,16,["lift","any"],()=>[rt,xt,St])}),D.sort((rt,St)=>rt.d-St.d))}let Wc=/^ws:\/\/(localhost|127\.0\.0\.1):\d+$/.test(Ms.get("server")||"");function aa(D){let V=D.track.s;if(Pt(!1),Q!=="ski")return;if(D.L){let St=tn.free(D);if(St<0)return Ut("Their chair is full","Meet them at the top");T.onFoot&&ge(),T.down=0,T.air=!1,T.vx=T.vy=T.vz=0,J=pt(D.L,0,{i:D.i,k:St,s:D.track.ride.s}),A.lift(),Tt=!0;return}let K=b.near(V.x,V.z,1);if(K&&(K.in(V.x,V.z)||K.floor(V.x,V.z)>r.y(V.x,V.z)+.1))return Kt(K);let rt=null;for(let St of[2.4,3.6,5])for(let Xt of[Math.PI/2,-Math.PI/2,Math.PI*.75,-Math.PI*.75,Math.PI]){if(rt)break;let xt=V.x+Math.sin(V.yaw+Xt)*St,Ht=V.z-Math.cos(V.yaw+Xt)*St,se=!(r.ropes&&r.ropes.cross(V.x,V.z,xt,Ht))&&!_.hit(xt,Ht,.6)&&!b.near(xt,Ht,1);r.eachTree(xt,Ht,1.8,Yt=>{Math.hypot(r.tx[Yt]-xt,r.tz[Yt]-Ht)<1.7&&(se=!1)}),se&&(rt=[xt,Ht])}if(!rt)return Ut("No room there","Too many trees. Try again in a moment");dt(rt[0],rt[1],V.yaw,null),Ut("Here you are","Next to "+D.name)}let tn=new Vc({url:Wc?Ms.get("server"):"wss://above-treeline-server.fly.dev",getPass:async()=>rs&&rs.getPass?rs.getPass("above-treeline"):null,mountain:es,look:()=>Ei,sky:L,talk:mn,world:r,lifts:_,scene:a,casters:l,make:D=>new Ai(v,g,{look:D,low:!0}),panel:wt("party"),tags:wt("bubs"),toast:Ut,touch:Hi,goTo:aa,begin:()=>{Q==="menu"&&yt()},change:(D,V)=>{let K=new URL(location.href);K.searchParams.set("m",D),K.searchParams.set("party",V),location.replace(K)}});wt("pb").onclick=()=>tn.toggle(),wt("friends").onclick=()=>{P.start(),tn.toggle(!0)};let Gr=0,Hr=0;function Xc(D){if(Q!=="ski")return mn.clear();let V=L.now,K=[L.name==="Blizzard"?"blizzard":V[2]>.1?"snow":V[0]<.3?"sun":"any"];L.fresh>.55&&K[0]!=="blizzard"&&K.push("fresh"),mn.step(D,Wi(),K);let rt=!J&&!T.onFoot&&r.slow.in(T.x,T.z);wt("slow").hidden=!rt,Hr-=D,Gr=rt&&T.speed>13.4?Gr+D:0,Gr>.8&&Hr<0&&(Hr=25,Ut("Slow zone","Keep it under 30 mph here"),mn.note("fast"))}let Wr=()=>{Q==="ski"&&!ut&&(L.skip(),tn.sky(L.i))};function R(D){L.step(D,Q==="ski");{let V=b.near(o.position.x,o.position.z,1);O=!!(V&&T.onFoot&&Q==="ski"&&V.in(o.position.x,o.position.z))}zp(L,v.uWx.value,O),T.fresh=L.fresh,Q==="menu"&&v.uWx.value.set(0,0,0,0),L.news&&Q==="ski"&&At<=0&&(Ut(...L.news),L.news=null),wt("wx").textContent=(Hi?"":"B  ")+L.name}let Y=D=>Math.min(1,Math.max(0,(D-5)/12));function ot(D){if(e)return;let V=Fe.set(D.x+kt.x*22,D.y,D.z+kt.z*22),K=2*h/c;p.position.copy(V).addScaledVector(d,130),p.up.set(0,1,0),p.lookAt(V),p.updateMatrixWorld();let rt=V.clone().applyMatrix4(p.matrixWorldInverse);p.position.addScaledVector(new G(1,0,0).applyQuaternion(p.quaternion),Math.round(rt.x/K)*K-rt.x).addScaledVector(new G(0,1,0).applyQuaternion(p.quaternion),Math.round(rt.y/K)*K-rt.y),p.updateMatrixWorld(),f.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);let St=m.mesh;i.setRenderTarget(u),i.clear(),i.render(l,p),a.overrideMaterial=k,i.render(a,p),a.overrideMaterial=null,i.setRenderTarget(null)}function et(D){o.updateProjectionMatrix(),o.updateMatrixWorld(),v.uEye.value.copy(o.position),v.uTime.value+=D,I.update(D,L,o.position,O||Q==="menu",innerWidth*qt,innerHeight*qt),hi.setFromProjectionMatrix(Vr.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)),m.update(o.position,Q==="menu"?o.position:M.root.position,hi),x.update(o.position);{let V=Q==="menu"?o.position:T;Q==="menu"&&(w.first=!0),w.update(D,V,o.position,hi,E),w.lines(_,o.position,r),b.live(D)}_.update(o.position,J),ot(Q==="menu"?o.position:M.root.position),i.clear(),i.render(a,o)}function nt(D,V){if(T.riding=!!J,_.step(D),w.step(D,T,K=>{T.crash("Ran into someone",K)}),J){let K=J,rt=K.L;if(rt.rate=V.tuck?4:1,K.s=_.chairU(rt,K.i),K.s>rt.len-3||K.s<0)return rt.rate=1,Gt(rt);let St=_.at(rt,K.s,1),Xt=_.seat(rt,K.i,K.k);T.x=St[0]-rt.dz*Xt,T.z=St[2]+rt.dx*Xt,T.y=St[1]-Rr-.02+(1-M.scale)*.43,T.yaw=Math.atan2(rt.dx,-rt.dz),T.vx=rt.dx*rt.v,T.vz=rt.dz*rt.v,T.vy=0,T.speed=rt.v,T.lean=T.edge=T.slip=T.carve=T.flip=0,T.leg=.9,T.onFoot=!1,T.n=[0,1,0],st();return}if(T.onFoot){if(S.step(T,V,D),S.stepped){let K=b.near(T.x,T.z,1),rt=Math.abs(S.v);if(K&&K.floor(T.x,T.z)>-1e8)P.hit(.05+rt*.01,110);else if(P.hit(.05+rt*.012,700),rt>2.4)for(let St=0;St<5;St++)U(.5,.05)}st();return}for(ct=Math.min(ct+D,.1);ct>=Pr;)st(),T.step(V),ct-=Pr,T.down<=0&&!T.air&&r.slow.hit(F.x,F.z,T.x,T.z)&&(T.speed>5?T.crash("Hit the slow sign",T.speed):(T.x=F.x,T.z=F.z,T.y=F.y,T.vx*=-.3,T.vz*=-.3)),ie(),at&&!at.done&&(at.t+=Pr,T.air||(at.top=Math.max(at.top,T.speed)));at&&!at.done&&at.y0-T.y>60&&_.near(T.x,T.z,42)&&C()}let Dt=0,Jt=performance.now(),Lt=0,zt=0,ee=0,le=D=>{let V=D*.015-.5,K=xn.fly;o.position.set(K.x-Math.sin(V)*K.dx,K.y,K.z-Math.cos(V)*K.dz),o.up.set(0,1,0),o.lookAt(...K.at),o.fov=52};function be(D){Dt>90?setTimeout(()=>requestAnimationFrame(be),Math.min(400,Dt)):requestAnimationFrame(be);let V=(D-Jt)/1e3;Jt=D;let K=Math.min(.05,V);if(document.hidden||(V<.5&&!e&&Q==="ski"&&!ut&&(V>1/42?(Lt++,zt=0):(Lt=Math.max(0,Lt-1),zt++),Lt>45&&qt>.6&&(qt=Math.max(.6,qt*.85),Lt=0,Ft(),qt<.75&&x.near>60&&(x.near=60,x.cx=1e9)),zt>900&&qt<Math.min(devicePixelRatio,n?2:1.5)*.99&&(qt*=1.1,zt=0,Ft())),tn.send(T,xe(),J&&{lift:_.lifts.indexOf(J.L),k:J.k,s:J.s},ut||Q!=="ski"),Q==="menu"&&(ee=V>.3&&!document.hidden?ee+1:ee>2?ee:0),ut))return;let rt=performance.now();if(ln(K),e){let St=new Uint8Array(4);i.getContext().readPixels(0,0,1,1,6408,5121,St)}Dt=performance.now()-rt}let $t="menu",_e=.35,Ke={leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0};function Le(D){if(D){if(Q==="dress"||J||T.air||T.down>0||Q==="ski"&&T.speed>2.5)return;Pt(!1),$t=Q,Q==="menu"&&(wt("menu").hidden=!0,Gt(_.lifts.find(V=>V.name.startsWith(xn.start)))),Q="dress",wt("hud").hidden=!0,_e=.35,M.gear(!0),Oe()}else qp(),tn.link.say({type:"look",look:Ei}),Q=$t,wt("menu").hidden=$t!=="menu",wt("hud").hidden=$t==="menu",$t==="menu"&&(at=null),M.gear(!T.onFoot),Tt=!0,N.clear();wt("dress").hidden=!D}let Oe=Fp(wt("rowsd"),Ei,()=>ia());wt("mine").onclick=wt("mine2").onclick=()=>Le(!0),wt("dok").onclick=()=>Le(!1),wt("drand").onclick=()=>{Object.assign(Ei,Up()),ia(),Oe()};function gn(D){let V=r.slope(T.x,T.z,8),K=Math.atan2(-V[0],V[1]),rt=innerWidth<=innerHeight,St=rt?5.4:4.1,Xt=rt?0:.95,xt=r.y(T.x,T.z);M.firstPerson(!1),M.root.visible=!0,M.root.position.set(T.x,xt+.03,T.z),ae.set(...r.normal(T.x,T.z,.5,[0,1,0])),M.root.quaternion.setFromUnitVectors(Fe.set(0,1,0),ae).multiply(bs.setFromAxisAngle(Fe,-(K+_e))),M.update(Ke,{},D),M.sync();let Ht=Math.sin(K),se=-Math.cos(K),Yt=rt?.15:.88;o.position.set(T.x+Ht*St,Math.max(xt+1.35+V[0]*Ht*St+V[1]*se*St*1,r.y(T.x+Ht*St,T.z+se*St)+.7),T.z+se*St),o.up.set(0,1,0),o.lookAt(T.x+se*Xt,xt+Yt,T.z-Ht*Xt),o.fov=36}let Zt="";function ln(D,V=xe(),K){if((e||ee>2)&&Q==="menu"){let rt=innerWidth+"x"+innerHeight;if(Zt===rt)return;Zt=rt}else Zt="";if(Q==="dress")gn(D);else if(Q==="menu")M.root.visible=!1,le(v.uTime.value);else{M.root.visible=!0,b.update(T.x,T.z),nt(D,V),sa(J?1:ct/Pr,D,V),ra(D);{let rt=window.__ski.fixed;rt&&(o.position.set(rt[0],rt[1],rt[2]),o.up.set(0,1,0),o.lookAt(rt[3],rt[4],rt[5]),o.fov=50)}Hs(D),vt(D)}tn.step(D,o,innerWidth,innerHeight,T),w.friends=tn.spots,Xc(D),E.update(D),R(D),P.update(T,Q==="menu"||!!J,Q==="menu"?0:Math.min(1,L.now[3]/17)**2*(.6+.4*L.gust)*(O?.25:1)),K||(et(D),Q==="ski"&&mn.draw(D,o,innerWidth,innerHeight))}window.__ski={riding:()=>J&&{lift:_.lifts.indexOf(J.L),k:J.k,s:J.s},party:tn,talk:mn,folk:Wi,sky:L,snowfall:I,spray:E,s:T,world:r,crowd:w,view:()=>W,tick:ln,run:D=>{for(let V=0;V<D*60;V++)ln(1/60,xe(),!0)},dropIn:dt,startRun:bt,toPark:Mt,topOf:Gt,lifts:_,renderer:i,body:M,rideLift:(D,V)=>{let K=_.lifts.find(rt=>rt.name===D);J=pt(K,V),Q="ski",Tt=!0},toLodge:Kt,lodges:b,walker:S,skisOff:pe,skisOn:ge,dress:Le,mine:Ei,wear:()=>ia(),soft:e,setView:D=>{W=D,Tt=!0},cam:o,terrain:m,trees:x,toggleMap:Pt,hide:()=>{wt("menu").hidden=!0,wt("hud").hidden=!1}},wt("bar").style.width="100%",wt("load").hidden=!0,wt("menu").hidden=!1,Ms.has("still")?ln(.016):requestAnimationFrame(be),window.__ready=!0,/^[A-Z]{5}$/.test(Ms.get("party")||"")&&tn.join(Ms.get("party"))}Yy().catch(s=>{console.error(s),wt("load").hidden=!1,wt("msg").textContent="The mountain could not load: "+s.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
