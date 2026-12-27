(()=>{var Vu=0,Jc=1,Gu=2;var ea=1,Hu=2,js=3,ui=0,nn=1,me=2,ds=0,Qs=1,na=2,$c=3,Kc=4,Wu=5;var fs=100,Xu=101,qu=102,Yu=103,Zu=104,Ju=200,$u=201,Ku=202,ju=203,jc=204,Qc=205,Qu=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,ad=213,od=214,ho=0,uo=1,fo=2,Hs=3,po=4,mo=5,go=6,xo=7,th=0,ld=1,cd=2,di=0,eh=1,nh=2,ih=3,sh=4,rh=5,ah=6,oh=7;var lh=300,Ii=301,Ji=302,ia=303,sa=304,vo=1e3,En=1001,_o=1002,Re=1003,Yo=1004;var ch=1005;var ke=1006,hd=1007;var yn=1008;var Ve=1009,hh=1010,uh=1011,tr=1012,Zo=1013,In=1014,mn=1015,Ln=1016,Jo=1017,$o=1018,ps=1020,dh=35902,fh=35899,ph=1021,mh=1022,Xe=1023,li=1026,fi=1027,er=1028,Ko=1029,$i=1030,jo=1031;var Qo=1033,ra=33776,aa=33777,oa=33778,la=33779,tl=35840,el=35841,nl=35842,il=35843,sl=36196,rl=37492,al=37496,ol=37488,ll=37489,ca=37490,cl=37491,hl=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,gl=37814,xl=37815,vl=37816,_l=37817,yl=37818,Ml=37819,Sl=37820,bl=37821,wl=36492,Tl=36494,Al=36495,El=36283,Cl=36284,ha=36285,Rl=36286;var Er=2300,yo=2301,lo=2302,zc=2303,kc=2400,Vc=2401,Gc=2402;var ud=3200;var gh=0,dd=1,Li="",dn="srgb",os="srgb-linear",Cr="linear",Ee="srgb";var co=7680;var fd=519,pd=512,md=513,gd=514,xh=515,xd=516,vd=517,vh=518,_h=519,_d=35044,Qn=35048;var Me="300 es",zn=2e3,Rr=2001;function Yf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Zf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zf.Float16Array=Float16Array);function Jf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Pr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yd(){let s=Pr("canvas");return s.style.display="block",s}var ou={},Ws=null;function yh(...s){let t="THREE."+s.shift();Ws?Ws("log",t,...s):console.log(t,...s)}function Md(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ne(...s){s=Md(s);let t="THREE."+s.shift();if(Ws)Ws("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ee(...s){s=Md(s);let t="THREE."+s.shift();if(Ws)Ws("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function oi(...s){let t=s.join(" ");t in ou||(ou[t]=!0,ne(...s))}function Sd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bd={[ho]:ho,[fo]:go,[po]:po,[Hs]:mo,[uo]:uo,[go]:fo,[xo]:xo,[mo]:Hs},ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,Mo=180/Math.PI;function nr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[s&255]+rn[s>>8&255]+rn[s>>16&255]+rn[s>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function xe(s,t,e){return Math.max(t,Math.min(e,s))}function $f(s,t){return(s%t+t)%t}function pc(s,t,e){return(1-e)*s+e*t}function Pl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Mh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function jf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Tt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ce=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],p=r[a+0],u=r[a+1],f=r[a+2],v=r[a+3];if(d!==v||l!==p||c!==u||h!==f){let g=l*p+c*u+h*f+d*v;g<0&&(p=-p,u=-u,f=-f,v=-v,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),_=Math.sin(M);m=Math.sin(m*M)/_,o=Math.sin(o*M)/_,l=l*m+p*o,c=c*m+u*o,h=h*m+f*o,d=d*m+v*o}else{l=l*m+p*o,c=c*m+u*o,h=h*m+f*o,d=d*m+v*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],p=r[a+1],u=r[a+2],f=r[a+3];return t[e]=o*f+h*d+l*u-c*p,t[e+1]=l*f+h*p+c*d-o*u,t[e+2]=c*f+h*u+o*p-l*d,t[e+3]=h*f-o*d-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),p=l(n/2),u=l(i/2),f=l(r/2);switch(a){case"XYZ":this._x=p*h*d+c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d-p*u*f;break;case"YXZ":this._x=p*h*d+c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d+p*u*f;break;case"ZXY":this._x=p*h*d-c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d-p*u*f;break;case"ZYX":this._x=p*h*d-c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d+p*u*f;break;case"YZX":this._x=p*h*d+c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d-p*u*f;break;case"XZY":this._x=p*h*d-c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d+p*u*f;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=n+o+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new G,lu=new Ce,oe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],u=n[5],f=n[8],v=i[0],g=i[3],m=i[6],M=i[1],_=i[4],y=i[7],w=i[2],S=i[5],x=i[8];return r[0]=a*v+o*M+l*w,r[3]=a*g+o*_+l*S,r[6]=a*m+o*y+l*x,r[1]=c*v+h*M+d*w,r[4]=c*g+h*_+d*S,r[7]=c*m+h*y+d*x,r[2]=p*v+u*M+f*w,r[5]=p*g+u*_+f*S,r[8]=p*m+u*y+f*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,p=o*l-h*r,u=c*r-a*l,f=e*d+n*p+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=p*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(t,e)),this}rotate(t){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-t)),this}translate(t,e){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gc=new oe,cu=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qf(){let s={enabled:!0,workingColorSpace:os,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(i.r=Gs(i.r),i.g=Gs(i.g),i.b=Gs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Li?Cr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[os]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),s}var ye=Qf();function Ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Gs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Cs,So=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cs===void 0&&(Cs=Pr("canvas")),Cs.width=t.width,Cs.height=t.height;let i=Cs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tp=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(xc(i[a].image)):r.push(xc(i[a]))}else r=xc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function xc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?So.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var ep=0,vc=new G,pn=class s extends ci{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=En,i=En,r=ke,a=yn,o=Xe,l=Ve,c=s.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=nr(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vo:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vo:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=lh;pn.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],u=l[5],f=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-v)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+v)<.1&&Math.abs(f+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(u+1)/2,w=(m+1)/2,S=(h+p)/4,x=(d+v)/4,b=(f+g)/4;return _>y&&_>w?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=x/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=b/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=x/r,i=b/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-f)*(g-f)+(d-v)*(d-v)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(g-f)/M,this.y=(d-v)/M,this.z=(p-h)/M,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bo=class extends ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends bo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ir=class extends pn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Re,this.minFilter=Re,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wo=class extends pn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Re,this.minFilter=Re,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ie=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,d,p,u,f,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,p,u,f,v,g)}set(t,e,n,i,r,a,o,l,c,h,d,p,u,f,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=p,m[3]=u,m[7]=f,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),a=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*d,f=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+f*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=f+u*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,u=l*d,f=c*h,v=c*d;e[0]=p+v*o,e[4]=f*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-f,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,u=l*d,f=c*h,v=c*d;e[0]=p-v*o,e[4]=-a*d,e[8]=f+u*o,e[1]=u+f*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,u=a*d,f=o*h,v=o*d;e[0]=l*h,e[4]=f*c-u,e[8]=p*c+v,e[1]=l*d,e[5]=v*c+p,e[9]=u*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*c,f=o*l,v=o*c;e[0]=l*h,e[4]=v-p*d,e[8]=f*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+f,e[10]=p-v*d}else if(t.order==="XZY"){let p=a*l,u=a*c,f=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+v,e[5]=a*h,e[9]=u*d-f,e[2]=f*d-u,e[6]=o*h,e[10]=v*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(np,t,ip)}lookAt(t,e,n){let i=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Bi.crossVectors(n,Tn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Bi.crossVectors(n,Tn)),Bi.normalize(),La.crossVectors(Tn,Bi),i[0]=Bi.x,i[4]=La.x,i[8]=Tn.x,i[1]=Bi.y,i[5]=La.y,i[9]=Tn.y,i[2]=Bi.z,i[6]=La.z,i[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],u=n[13],f=n[2],v=n[6],g=n[10],m=n[14],M=n[3],_=n[7],y=n[11],w=n[15],S=i[0],x=i[4],b=i[8],R=i[12],A=i[1],F=i[5],D=i[9],P=i[13],U=i[2],B=i[6],z=i[10],T=i[14],L=i[3],O=i[7],Y=i[11],H=i[15];return r[0]=a*S+o*A+l*U+c*L,r[4]=a*x+o*F+l*B+c*O,r[8]=a*b+o*D+l*z+c*Y,r[12]=a*R+o*P+l*T+c*H,r[1]=h*S+d*A+p*U+u*L,r[5]=h*x+d*F+p*B+u*O,r[9]=h*b+d*D+p*z+u*Y,r[13]=h*R+d*P+p*T+u*H,r[2]=f*S+v*A+g*U+m*L,r[6]=f*x+v*F+g*B+m*O,r[10]=f*b+v*D+g*z+m*Y,r[14]=f*R+v*P+g*T+m*H,r[3]=M*S+_*A+y*U+w*L,r[7]=M*x+_*F+y*B+w*O,r[11]=M*b+_*D+y*z+w*Y,r[15]=M*R+_*P+y*T+w*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],u=t[14],f=t[3],v=t[7],g=t[11],m=t[15],M=l*u-c*p,_=o*u-c*d,y=o*p-l*d,w=a*u-c*h,S=a*p-l*h,x=a*d-o*h;return e*(v*M-g*_+m*y)-n*(f*M-g*w+m*S)+i*(f*_-v*w+m*x)-r*(f*y-v*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],u=t[11],f=t[12],v=t[13],g=t[14],m=t[15],M=e*o-n*a,_=e*l-i*a,y=e*c-r*a,w=n*l-i*o,S=n*c-r*o,x=i*c-r*l,b=h*v-d*f,R=h*g-p*f,A=h*m-u*f,F=d*g-p*v,D=d*m-u*v,P=p*m-u*g,U=M*P-_*D+y*F+w*A-S*R+x*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return t[0]=(o*P-l*D+c*F)*B,t[1]=(i*D-n*P-r*F)*B,t[2]=(v*x-g*S+m*w)*B,t[3]=(p*S-d*x-u*w)*B,t[4]=(l*A-a*P-c*R)*B,t[5]=(e*P-i*A+r*R)*B,t[6]=(g*y-f*x-m*_)*B,t[7]=(h*x-p*y+u*_)*B,t[8]=(a*D-o*A+c*b)*B,t[9]=(n*A-e*D-r*b)*B,t[10]=(f*S-v*y+m*M)*B,t[11]=(d*y-h*S-u*M)*B,t[12]=(o*R-a*F-l*b)*B,t[13]=(e*F-n*R+i*b)*B,t[14]=(v*_-f*w-g*M)*B,t[15]=(h*w-d*_+p*M)*B,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,p=r*c,u=r*h,f=r*d,v=a*h,g=a*d,m=o*d,M=l*c,_=l*h,y=l*d,w=n.x,S=n.y,x=n.z;return i[0]=(1-(v+m))*w,i[1]=(u+y)*w,i[2]=(f-_)*w,i[3]=0,i[4]=(u-y)*S,i[5]=(1-(p+m))*S,i[6]=(g+M)*S,i[7]=0,i[8]=(f+_)*x,i[9]=(g-M)*x,i[10]=(1-(p+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Rs.set(i[0],i[1],i[2]).length(),o=Rs.set(i[4],i[5],i[6]).length(),l=Rs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Wn.copy(this);let c=1/a,h=1/o,d=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,e.setFromRotationMatrix(Wn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=zn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),p=(e+t)/(e-t),u=(n+i)/(n-i),f,v;if(l)f=r/(a-r),v=a*r/(a-r);else if(o===zn)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Rr)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=zn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),p=-(e+t)/(e-t),u=-(n+i)/(n-i),f,v;if(l)f=1/(a-r),v=a/(a-r);else if(o===zn)f=-2/(a-r),v=-(a+r)/(a-r);else if(o===Rr)f=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Rs=new G,Wn=new ie,np=new G(0,0,0),ip=new G(1,1,1),Bi=new G,La=new G,Tn=new G,uu=new ie,du=new Ce,We=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],p=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return du.setFromEuler(this),this.setFromQuaternion(du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};We.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sp=0,fu=new G,Ps=new Ce,Si=new ie,Na=new G,vr=new G,rp=new G,ap=new Ce,pu=new G(1,0,0),mu=new G(0,1,0),gu=new G(0,0,1),xu={type:"added"},op={type:"removed"},Is={type:"childadded",child:null},_c={type:"childremoved",child:null},yc=!0,Mc=!0,$n=class s extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new G,e=new We,n=new Ce,i=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ie},normalMatrix:{value:new oe}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=yc,this.matrixWorldAutoUpdate=Mc,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(pu,t)}rotateY(t){return this.rotateOnAxis(mu,t)}rotateZ(t){return this.rotateOnAxis(gu,t)}translateOnAxis(t,e){return fu.copy(t).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pu,t)}translateY(t){return this.translateOnAxis(mu,t)}translateZ(t){return this.translateOnAxis(gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Na.copy(t):Na.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(vr,Na,this.up):Si.lookAt(Na,vr,this.up),this.quaternion.setFromRotationMatrix(Si),i&&(Si.extractRotation(i.matrixWorld),Ps.setFromRotationMatrix(Si),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xu),Is.child=t,this.dispatchEvent(Is),Is.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(op),_c.child=t,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xu),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),u=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc=t}};$n.DEFAULT_UP=new G(0,1,0);var He=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},lp={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,f=.005;c.inputState.pinching&&p>u+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Sc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ve=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ye.workingColorSpace){if(t=$f(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Sc(a,r,t+1/3),this.g=Sc(a,r,t),this.b=Sc(a,r,t-1/3)}return ye.colorSpaceToWorking(this,i),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return ye.workingToColorSpace(an.copy(this),t),Math.round(xe(an.r*255,0,255))*65536+Math.round(xe(an.g*255,0,255))*256+Math.round(xe(an.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(an.copy(this),e);let n=an.r,i=an.g,r=an.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=dn){ye.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,i=an.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(ns),Xn.s===0&&(Xn.h=ns.h),ns.s===0&&(ns.h=Xn.h);let n=pc(Xn.h,ns.h,e),i=pc(Xn.s,ns.s,e),r=pc(Xn.l,ns.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new ve;ve.NAMES=wd;var Gi=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new We,this.environmentIntensity=1,this.environmentRotation=new We,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new G,bi=new G,bc=new G,wi=new G,Ls=new G,Ns=new G,vu=new G,wc=new G,Tc=new G,Ac=new G,Ec=new we,Cc=new we,Rc=new we,Nr=class s{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qn.subVectors(t,e),i.cross(qn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){qn.subVectors(i,e),bi.subVectors(n,e),bc.subVectors(t,e);let a=qn.dot(qn),o=qn.dot(bi),l=qn.dot(bc),c=bi.dot(bi),h=bi.dot(bc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(c*l-o*h)*p,f=(a*h-o*l)*p;return r.set(1-u-f,f,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Ec.setScalar(0),Cc.setScalar(0),Rc.setScalar(0),Ec.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,n),Rc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ec,r.x),a.addScaledVector(Cc,r.y),a.addScaledVector(Rc,r.z),a}static isFrontFacing(t,e,n,i){return qn.subVectors(n,e),bi.subVectors(t,e),qn.cross(bi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),qn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ls.subVectors(i,n),Ns.subVectors(r,n),wc.subVectors(t,n);let l=Ls.dot(wc),c=Ns.dot(wc);if(l<=0&&c<=0)return e.copy(n);Tc.subVectors(t,i);let h=Ls.dot(Tc),d=Ns.dot(Tc);if(h>=0&&d<=h)return e.copy(i);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ls,a);Ac.subVectors(t,r);let u=Ls.dot(Ac),f=Ns.dot(Ac);if(f>=0&&u<=f)return e.copy(r);let v=u*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Ns,o);let g=h*f-u*d;if(g<=0&&d-h>=0&&u-f>=0)return vu.subVectors(r,i),o=(d-h)/(d-h+(u-f)),e.copy(i).addScaledVector(vu,o);let m=1/(g+v+p);return a=v*m,o=p*m,e.copy(n).addScaledVector(Ls,a).addScaledVector(Ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_n=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_r),Ua.subVectors(this.max,_r),Ds.subVectors(t.a,_r),Us.subVectors(t.b,_r),Fs.subVectors(t.c,_r),!Pc(cp,Ds,Us,Fs,Ua)))return!1;zi.subVectors(Us,Ds),ki.subVectors(Fs,Us),is.subVectors(Ds,Fs);let e=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-is.z,is.y,zi.z,0,-zi.x,ki.z,0,-ki.x,is.z,0,-is.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-is.y,is.x,0];return Pc(e,Ds,Us,Fs,Ua)?(Fa.crossVectors(zi,ki),e=[Fa.x,Fa.y,Fa.z],Pc(e,Ds,Us,Fs,Ua)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new G,new G,new G,new G,new G,new G,new G,new G],Yn=new G,Da=new _n,Ds=new G,Us=new G,Fs=new G,zi=new G,ki=new G,is=new G,_r=new G,Ua=new G,Fa=new G,ss=new G,cp=[1,0,0,0,1,0,0,0,1];function Pc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ss.fromArray(s,r);let o=i.x*Math.abs(ss.x)+i.y*Math.abs(ss.y)+i.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ye=new G,Oa=new Tt,hp=0,Ue=class extends ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_d,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?Mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oa.fromBufferAttribute(this,e),Oa.applyMatrix3(t),this.setXY(e,Oa.x,Oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jf(t,this.array)}};var Dr=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ur=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},up=new _n,yr=new G,Ic=new G,Cn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):up.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(yr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(Ic)),this.expandByPoint(yr.copy(t.center).sub(Ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dp=0,Bn=new ie,Lc=new $n,Os=new G,An=new _n,Mr=new _n,ri=new G,Ba=new G,za=new G,Se=class s extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yf(t)?Ur:Dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return Lc.lookAt(t),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Ba.addVectors(this.boundingBox.min,An.min),za.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ba),this.boundingBox.expandByPoint(za)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ba.addVectors(An.min,Mr.min),za.addVectors(An.max,Mr.max),An.expandByPoint(Ba),An.expandByPoint(za)):(An.expandByPoint(Mr.min),An.expandByPoint(Mr.max))}An.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ri.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ri));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ri.fromBufferAttribute(o,c),l&&(Os.fromBufferAttribute(t,c),ri.add(Os)),i=Math.max(i,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new G,l[R]=new G;let h=new G,d=new G,p=new G,u=new Tt,f=new Tt,v=new Tt,g=new G,m=new G;function M(R,A,F){c[R]=c[A]=c[F]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,A),p.fromBufferAttribute(n,F),u.fromBufferAttribute(r,R),f.fromBufferAttribute(r,A),v.fromBufferAttribute(r,F),d.sub(h),p.sub(h),f.sub(u),v.sub(u);let D=1/(f.x*v.y-v.x*f.y);isFinite(D)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(p,-f.y).multiplyScalar(D),m.copy(p).multiplyScalar(f.x).addScaledVector(d,-v.x).multiplyScalar(D),o[R].add(g),o[A].add(g),o[F].add(g),l[R].add(m),l[A].add(m),l[F].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,A=_.length;R<A;++R){let F=_[R],D=F.start,P=F.count;for(let U=D,B=Math.min(t.count,D+P);U<B;U+=3)M(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new G,w=new G,S=new G,x=new G;function b(R){S.fromBufferAttribute(i,R),x.copy(S);let A=o[R];y.copy(A),y.sub(S.multiplyScalar(S.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,A);let D=w.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,D)}for(let R=0,A=n.count;R<A;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let i=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,d=new G;if(t)for(let p=0,u=t.count;p<u;p+=3){let f=t.getX(p+0),v=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(e,f),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h),u=0,f=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let m=0;m<h;m++)p[f++]=c[u++]}return new Ue(p,h,d)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let p=c[h],u=t(p,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nc=new G,fp=new G,pp=new oe,Zn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Nc.subVectors(n,e).cross(fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Nc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pp.getNormalMatrix(t),i=this.coplanarPoint(Nc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mp=0,Hi=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=Qs,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=Qc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=co,this.stencilZFail=co,this.stencilZPass=co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ai=new G,Dc=new G,ka=new G,Va=new G,Fr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Dc.copy(t).add(e).multiplyScalar(.5),ka.copy(e).sub(t).normalize(),Va.copy(this.origin).sub(Dc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ka),o=Va.dot(this.direction),l=-Va.dot(ka),c=Va.lengthSq(),h=Math.abs(1-a*a),d,p,u,f;if(h>0)if(d=a*l-o,p=a*o-l,f=r*h,d>=0)if(p>=-f)if(p<=f){let v=1/h;d*=v,p*=v,u=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+c;else p<=-f?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c):p<=f?(d=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Dc).addScaledVector(ka,p),u}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),i=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,p=t.y-a.y,u=t.z-a.z,f=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,M=n.y-a.y,_=n.z-a.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(h),x,b,R,A,F,D,P,U,B,z,T,L;if(y>=w&&y>=S?(R=l,D=d,B=f,L=m,l>=0?(x=c,b=h,A=p,F=u,P=v,U=g,z=M,T=_):(x=h,b=c,A=u,F=p,P=g,U=v,z=_,T=M)):w>=S?(R=c,D=p,B=v,L=M,c>=0?(x=h,b=l,A=u,F=d,P=g,U=f,z=_,T=m):(x=l,b=h,A=d,F=u,P=f,U=g,z=m,T=_)):(R=h,D=u,B=g,L=_,h>=0?(x=l,b=c,A=d,F=p,P=f,U=v,z=m,T=M):(x=c,b=l,A=p,F=d,P=v,U=f,z=M,T=m)),R===0)return null;let O=x/R,Y=b/R,H=1/R,$=A-O*D,ft=F-Y*D,W=P-O*B,it=U-Y*B,vt=z-O*L,zt=T-Y*L,ut=vt*it-zt*W,Rt=$*zt-ft*vt,Jt=W*ft-it*$;if(i){if(ut<0||Rt<0||Jt<0)return null}else if((ut<0||Rt<0||Jt<0)&&(ut>0||Rt>0||Jt>0))return null;let St=ut+Rt+Jt;if(St===0)return null;let qt=H*(ut*D+Rt*B+Jt*L);return(St>0?qt<0:qt>0)?null:this.at(qt/St,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},To=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_u=new ie,rs=new Fr,Ga=new Cn,yu=new G,Ha=new G,Wa=new G,Xa=new G,Mu=new G,Su=new G,bu=new G,qa=new Tt,Ya=new Tt,Za=new Tt,Uc=new we,Ja=new we,wu=new G,$a=new G,ue=class extends $n{constructor(t=new Se,e=new To){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ja.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Uc.fromBufferAttribute(a[c],e),o?Ja.addScaledVector(Uc,d):Ja.addScaledVector(Uc.sub(n),d))}n.add(Ja)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(Ga.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Ga,yu)===null||rs.origin.distanceToSquared(yu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),rs.copy(t.ray).applyMatrix4(_u),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=p.length;f<v;f++){let g=p[f],m=a[g.materialIndex],M=Math.max(g.start,u.start),_=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let y=M,w=_;y<w;y+=3){let S=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);i=Ka(this,m,t,n,c,h,d,S,x,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let f=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let g=f,m=v;g<m;g+=3){let M=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);i=Ka(this,a,t,n,c,h,d,M,_,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=p.length;f<v;f++){let g=p[f],m=a[g.materialIndex],M=Math.max(g.start,u.start),_=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=M,w=_;y<w;y+=3){let S=y,x=y+1,b=y+2;i=Ka(this,m,t,n,c,h,d,S,x,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let f=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let g=f,m=v;g<m;g+=3){let M=g,_=g+1,y=g+2;i=Ka(this,a,t,n,c,h,d,M,_,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function gp(s,t,e,n,i,r,a,o){let l;if(t.side===nn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ui,o),l===null)return null;$a.copy(o),$a.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo($a);return c<e.near||c>e.far?null:{distance:c,point:$a.clone(),object:s}}function Ka(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Ha),s.getVertexAttribute("position",l,Wa),s.getVertexAttribute("position",c,Xa);let h=gp(s,t,e,n,Ha,Wa,Xa,wu);if(h){let d=new G;Nr.getBarycoord(wu,Ha,Wa,Xa,d),i&&(s.getVertexAttribute("uv",o,qa),s.getVertexAttribute("uv",l,Ya),s.getVertexAttribute("uv",c,Za),h.uv=new Tt().addScaledVector(qa,d.x).addScaledVector(Ya,d.y).addScaledVector(Za,d.z)),r&&(s.getVertexAttribute("uv1",o,qa),s.getVertexAttribute("uv1",l,Ya),s.getVertexAttribute("uv1",c,Za),h.uv1=new Tt().addScaledVector(qa,d.x).addScaledVector(Ya,d.y).addScaledVector(Za,d.z)),a&&(s.getVertexAttribute("normal",o,Mu),s.getVertexAttribute("normal",l,Su),s.getVertexAttribute("normal",c,bu),h.normal=new G().addScaledVector(Mu,d.x).addScaledVector(Su,d.y).addScaledVector(bu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new G,materialIndex:0};Nr.getNormal(Ha,Wa,Xa,p.normal),h.face=p,h.barycoord=d}return h}var Ci=class extends pn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Re,h=Re,d,p){super(null,a,o,l,c,h,i,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class extends Ue{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bs=new ie,Tu=new ie,ja=[],Au=new _n,xp=new ie,Sr=new ue,br=new Cn,Ri=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new on(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,xp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Au.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),br.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Bs),Tu.multiplyMatrices(n,Bs),Sr.matrixWorld=Tu,Sr.raycast(t,ja);for(let a=0,o=ja.length;a<o;a++){let l=ja[a];l.instanceId=r,l.object=this,e.push(l)}ja.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new on(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ci(new Float32Array(i*this.count),i,this.count,er,mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},as=new Cn,vp=new Tt(.5,.5),Qa=new G,Pi=class{constructor(t=new Zn,e=new Zn,n=new Zn,i=new Zn,r=new Zn,a=new Zn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],u=r[7],f=r[8],v=r[9],g=r[10],m=r[11],M=r[12],_=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-a,u-h,m-f,w-M).normalize(),i[1].setComponents(c+a,u+h,m+f,w+M).normalize(),i[2].setComponents(c+o,u+d,m+v,w+_).normalize(),i[3].setComponents(c-o,u-d,m-v,w-_).normalize(),n)i[4].setComponents(l,p,g,y).normalize(),i[5].setComponents(c-l,u-p,m-g,w-y).normalize();else if(i[4].setComponents(c-l,u-p,m-g,w-y).normalize(),e===zn)i[5].setComponents(c+l,u+p,m+g,w+y).normalize();else if(e===Rr)i[5].setComponents(l,p,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=vp.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Qa.x=i.normal.x>0?t.max.x:t.min.x,Qa.y=i.normal.y>0?t.max.y:t.min.y,Qa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eu=new ie,Ao=class s{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Pi),n[i].setFromProjectionMatrix(Eu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Pi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Eo=class extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cu=new ie,Hc=new Fr,to=new Cn,eo=new G,Or=class extends $n{constructor(t=new Se,e=new Eo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(i),to.radius+=r,t.ray.intersectsSphere(to)===!1)return;Cu.copy(i).invert(),Hc.copy(t.ray).applyMatrix4(Cu);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let f=p,v=u;f<v;f++){let g=c.getX(f);eo.fromBufferAttribute(d,g),Ru(eo,g,l,i,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let f=p,v=u;f<v;f++)eo.fromBufferAttribute(d,f),Ru(eo,f,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ru(s,t,e,n,i,r,a){let o=Hc.distanceSqToPoint(s);if(o<e){let l=new G;Hc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Br=class extends pn{constructor(t=[],e=Ii,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ls=class extends pn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Kn=class extends pn{constructor(t,e,n=In,i,r,a,o=Re,l=Re,c,h=li,d=1){if(h!==li&&h!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zr=class extends Kn{constructor(t,e=In,n=Ii,i,r,a=Re,o=Re,l,c=li){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},kr=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wi=class s extends Se{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],p=0,u=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,i,a,2),f("x","z","y",1,-1,t,n,-e,i,a,3),f("x","y","z",1,-1,t,e,n,i,r,4),f("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function f(v,g,m,M,_,y,w,S,x,b,R){let A=y/x,F=w/b,D=y/2,P=w/2,U=S/2,B=x+1,z=b+1,T=0,L=0,O=new G;for(let Y=0;Y<z;Y++){let H=Y*F-P;for(let $=0;$<B;$++){let ft=$*A-D;O[v]=ft*M,O[g]=H*_,O[m]=U,c.push(O.x,O.y,O.z),O[v]=0,O[g]=0,O[m]=S>0?1:-1,h.push(O.x,O.y,O.z),d.push($/x),d.push(1-Y/b),T+=1}}for(let Y=0;Y<b;Y++)for(let H=0;H<x;H++){let $=p+H+B*Y,ft=p+H+B*(Y+1),W=p+(H+1)+B*(Y+1),it=p+(H+1)+B*Y;l.push($,ft,it),l.push(ft,W,it),L+=6}o.addGroup(u,L,R),u+=L,p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cs=class s extends Se{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],p=[],u=[],f=0,v=[],g=n/2,m=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(u,2));function M(){let y=new G,w=new G,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let R=[],A=b/r,F=A*(e-t)+t;for(let D=0;D<=i;D++){let P=D/i,U=P*l+o,B=Math.sin(U),z=Math.cos(U);w.x=F*B,w.y=-A*n+g,w.z=F*z,d.push(w.x,w.y,w.z),y.set(B,x,z).normalize(),p.push(y.x,y.y,y.z),u.push(P,1-A),R.push(f++)}v.push(R)}for(let b=0;b<i;b++)for(let R=0;R<r;R++){let A=v[R][b],F=v[R+1][b],D=v[R+1][b+1],P=v[R][b+1];(t>0||R!==0)&&(h.push(A,F,P),S+=3),(e>0||R!==r-1)&&(h.push(F,D,P),S+=3)}c.addGroup(m,S,0),m+=S}function _(y){let w=f,S=new Tt,x=new G,b=0,R=y===!0?t:e,A=y===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,g*A,0),p.push(0,A,0),u.push(.5,.5),f++;let F=f;for(let D=0;D<=i;D++){let U=D/i*l+o,B=Math.cos(U),z=Math.sin(U);x.x=R*z,x.y=g*A,x.z=R*B,d.push(x.x,x.y,x.z),p.push(0,A,0),S.x=B*.5+.5,S.y=z*.5*A+.5,u.push(S.x,S.y),f++}for(let D=0;D<i;D++){let P=w+D,U=F+D;y===!0?h.push(U,U+1,P):h.push(U+1,U,P),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],p=n[i+1]-h,u=(a-h)/p;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Tt:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,i=[],r=[],a=[],o=new G,l=new ie;for(let u=0;u<=t;u++){let f=u/t;i[u]=this.getTangentAt(f,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(xe(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,f))}a[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(xe(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(i[f],u*f)),a[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ys=class extends Rn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*d+this.aX,c=p*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Co=class extends Ys{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;p*=h,u*=h,i(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Pu=new G,Iu=new G,Fc=new Sh,Oc=new Sh,Bc=new Sh,Zs=class extends Rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new G){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Iu.subVectors(i[0],i[1]).add(i[0]),c=Iu);let d=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Pu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Pu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);v<1e-4&&(v=1),f<1e-4&&(f=v),g<1e-4&&(g=v),Fc.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,f,v,g),Oc.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,f,v,g),Bc.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,f,v,g)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),Oc.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),Bc.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return n.set(Fc.calc(l),Oc.calc(l),Bc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new G().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lu(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function _p(s,t){let e=1-s;return e*e*t}function yp(s,t){return 2*(1-s)*s*t}function Mp(s,t){return s*s*t}function Tr(s,t,e,n){return _p(s,t)+yp(s,e)+Mp(s,n)}function Sp(s,t){let e=1-s;return e*e*e*t}function bp(s,t){let e=1-s;return 3*e*e*s*t}function wp(s,t){return 3*(1-s)*s*s*t}function Tp(s,t){return s*s*s*t}function Ar(s,t,e,n,i){return Sp(s,t)+bp(s,e)+wp(s,n)+Tp(s,i)}var Vr=class extends Rn{constructor(t=new Tt,e=new Tt,n=new Tt,i=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Tt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ar(t,i.x,r.x,a.x,o.x),Ar(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ro=class extends Rn{constructor(t=new G,e=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ar(t,i.x,r.x,a.x,o.x),Ar(t,i.y,r.y,a.y,o.y),Ar(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gr=class extends Rn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Rn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends Rn{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Tr(t,i.x,r.x,a.x),Tr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends Rn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Tr(t,i.x,r.x,a.x),Tr(t,i.y,r.y,a.y),Tr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Lu(o,l.x,c.x,h.x,d.x),Lu(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Tt().fromArray(i))}return this}},Io=Object.freeze({__proto__:null,ArcCurve:Co,CatmullRomCurve3:Zs,CubicBezierCurve:Vr,CubicBezierCurve3:Ro,EllipseCurve:Ys,LineCurve:Gr,LineCurve3:Po,QuadraticBezierCurve:Hr,QuadraticBezierCurve3:Wr,SplineCurve:Xr}),Lo=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Io[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Io[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},qr=class extends Lo{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Gr(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Hr(this.currentPoint.clone(),new Tt(t,e),new Tt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Vr(this.currentPoint.clone(),new Tt(t,e),new Tt(n,i),new Tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Ys(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},hs=class extends qr{constructor(t){super(t),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new qr().fromJSON(i))}return this}};function Ap(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Td(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ip(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,d=l;for(let p=e;p<i;p+=e){let u=s[p],f=s[p+1];u<o&&(o=u),f<l&&(l=f),u>h&&(h=u),f>d&&(d=f)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Yr(r,a,e,o,l,c,0),a}function Td(s,t,e,n,i){let r;if(i===Gp(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Nu(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Nu(a/n|0,s[a],s[a+1],r);return r&&Js(r,r.next)&&(Jr(r),r=r.next),r}function us(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Js(e,e.next)||Be(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Yr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Fp(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Cp(s,n,i,r):Ep(s)){t.push(l.i,s.i,c.i),Jr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Rp(us(s),t),Yr(s,t,e,n,i,r,2)):a===2&&Pp(s,t,e,n,i,r):Yr(us(s),t,e,n,i,r,1);break}}}function Ep(s){let t=s.prev,e=s,n=s.next;if(Be(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),p=Math.max(i,r,a),u=Math.max(o,l,c),f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=p&&f.y>=d&&f.y<=u&&wr(i,o,r,l,a,c,f.x,f.y)&&Be(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Cp(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Be(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,p=a.y,u=Math.min(o,l,c),f=Math.min(h,d,p),v=Math.max(o,l,c),g=Math.max(h,d,p),m=Wc(u,f,t,e,n),M=Wc(v,g,t,e,n),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=m&&y&&y.z<=M;){if(_.x>=u&&_.x<=v&&_.y>=f&&_.y<=g&&_!==i&&_!==a&&wr(o,h,l,d,c,p,_.x,_.y)&&Be(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=u&&y.x<=v&&y.y>=f&&y.y<=g&&y!==i&&y!==a&&wr(o,h,l,d,c,p,y.x,y.y)&&Be(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=u&&_.x<=v&&_.y>=f&&_.y<=g&&_!==i&&_!==a&&wr(o,h,l,d,c,p,_.x,_.y)&&Be(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=M;){if(y.x>=u&&y.x<=v&&y.y>=f&&y.y<=g&&y!==i&&y!==a&&wr(o,h,l,d,c,p,y.x,y.y)&&Be(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Rp(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Js(n,i)&&Ed(n,e,e.next,i)&&Zr(n,i)&&Zr(i,n)&&(t.push(n.i,e.i,i.i),Jr(e),Jr(e.next),e=s=i),e=e.next}while(e!==s);return us(e)}function Pp(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zp(a,o)){let l=Cd(a,o);a=us(a,a.next),l=us(l,l.next),Yr(a,t,e,n,i,r,0),Yr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Ip(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Td(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Bp(c))}i.sort(Lp);for(let r=0;r<i.length;r++)e=Np(i[r],e);return e}function Lp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Np(s,t){let e=Dp(s,t);if(!e)return t;let n=Cd(e,s);return us(n,n.next),us(e,e.next)}function Dp(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Js(s,e))return e;do{if(Js(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ad(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Zr(e,s)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Up(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Up(s,t){return Be(s.prev,s,t.prev)<0&&Be(t.next,s,s.next)<0}function Fp(s,t,e,n){let i=s;do i.z===0&&(i.z=Wc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Op(i)}function Op(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Wc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Bp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ad(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function wr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Ad(s,t,e,n,i,r,a,o)}function zp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!kp(s,t)&&(Zr(s,t)&&Zr(t,s)&&Vp(s,t)&&(Be(s.prev,s,t.prev)||Be(s,t.prev,t))||Js(s,t)&&Be(s.prev,s,s.next)>0&&Be(t.prev,t,t.next)>0)}function Be(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Js(s,t){return s.x===t.x&&s.y===t.y}function Ed(s,t,e,n){let i=io(Be(s,t,e)),r=io(Be(s,t,n)),a=io(Be(e,n,s)),o=io(Be(e,n,t));return!!(i!==r&&a!==o||i===0&&no(s,e,t)||r===0&&no(s,n,t)||a===0&&no(e,s,n)||o===0&&no(e,t,n))}function no(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function io(s){return s>0?1:s<0?-1:0}function kp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ed(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Zr(s,t){return Be(s.prev,s,s.next)<0?Be(s,t,s.next)>=0&&Be(s,s.prev,t)>=0:Be(s,t,s.prev)<0||Be(s,s.next,t)<0}function Vp(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Cd(s,t){let e=Xc(s.i,s.x,s.y),n=Xc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nu(s,t,e,n){let i=Xc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Jr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Xc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gp(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var qc=class{static triangulate(t,e,n=2){return Ap(t,e,n)}},Jn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Du(t),Uu(n,t);let a=t.length;e.forEach(Du);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Uu(n,e[l]);let o=qc.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Du(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Uu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var $s=class s extends Se{constructor(t=new hs([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Kt(i,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Hp,_,y=!1,w,S,x,b;if(m){_=m.getSpacedPoints(h),y=!0,p=!1;let Z=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,Z),S=new G,x=new G,b=new G}p||(g=0,u=0,f=0,v=0);let R=o.extractPoints(c),A=R.shape,F=R.holes;!Jn.isClockWise(A)&&(A=A.reverse());for(let Z=0,tt=F.length;Z<tt;Z++){let lt=F[Z];Jn.isClockWise(lt)&&(F[Z]=lt.reverse())}function P(Z){let lt=10000000000000001e-36,Mt=Z[0];for(let mt=1;mt<=Z.length;mt++){let Yt=mt%Z.length,Ht=Z[Yt],se=Ht.x-Mt.x,re=Ht.y-Mt.y,fe=se*se+re*re,q=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(Mt.x),Math.abs(Mt.y)),Pe=lt*q*q;if(fe<=Pe){Z.splice(Yt,1),mt--;continue}Mt=Ht}}P(A),F.forEach(P);let U=F.length,B=A;for(let Z=0;Z<U;Z++){let tt=F[Z];A=A.concat(tt)}function z(Z,tt,lt){return tt||ee("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(tt,lt)}let T=A.length;function L(Z,tt,lt){let Mt,mt,Yt,Ht=Z.x-tt.x,se=Z.y-tt.y,re=lt.x-Z.x,fe=lt.y-Z.y,q=Ht*Ht+se*se,Pe=Ht*fe-se*re;if(Math.abs(Pe)>Number.EPSILON){let le=Math.sqrt(q),ge=Math.sqrt(re*re+fe*fe),xt=tt.x-se/le,Ie=tt.y+Ht/le,Ut=lt.x-fe/ge,jt=lt.y+re/ge,N=((Ut-xt)*fe-(jt-Ie)*re)/(Ht*fe-se*re);Mt=xt+Ht*N-Z.x,mt=Ie+se*N-Z.y;let E=Mt*Mt+mt*mt;if(E<=2)return new Tt(Mt,mt);Yt=Math.sqrt(E/2)}else{let le=!1;Ht>Number.EPSILON?re>Number.EPSILON&&(le=!0):Ht<-Number.EPSILON?re<-Number.EPSILON&&(le=!0):Math.sign(se)===Math.sign(fe)&&(le=!0),le?(Mt=-se,mt=Ht,Yt=Math.sqrt(q)):(Mt=Ht,mt=se,Yt=Math.sqrt(q/2))}return new Tt(Mt/Yt,mt/Yt)}let O=[];for(let Z=0,tt=B.length,lt=tt-1,Mt=Z+1;Z<tt;Z++,lt++,Mt++)lt===tt&&(lt=0),Mt===tt&&(Mt=0),O[Z]=L(B[Z],B[lt],B[Mt]);let Y=[],H,$=O.concat();for(let Z=0,tt=U;Z<tt;Z++){let lt=F[Z];H=[];for(let Mt=0,mt=lt.length,Yt=mt-1,Ht=Mt+1;Mt<mt;Mt++,Yt++,Ht++)Yt===mt&&(Yt=0),Ht===mt&&(Ht=0),H[Mt]=L(lt[Mt],lt[Yt],lt[Ht]);Y.push(H),$=$.concat(H)}let ft;if(g===0)ft=Jn.triangulateShape(B,F);else{let Z=[],tt=[];for(let lt=0;lt<g;lt++){let Mt=lt/g,mt=u*Math.cos(Mt*Math.PI/2),Yt=f*Math.sin(Mt*Math.PI/2)+v;for(let Ht=0,se=B.length;Ht<se;Ht++){let re=z(B[Ht],O[Ht],Yt);Rt(re.x,re.y,-mt),Mt===0&&Z.push(re)}for(let Ht=0,se=U;Ht<se;Ht++){let re=F[Ht];H=Y[Ht];let fe=[];for(let q=0,Pe=re.length;q<Pe;q++){let le=z(re[q],H[q],Yt);Rt(le.x,le.y,-mt),Mt===0&&fe.push(le)}Mt===0&&tt.push(fe)}}ft=Jn.triangulateShape(Z,tt)}let W=ft.length,it=f+v;for(let Z=0;Z<T;Z++){let tt=p?z(A[Z],$[Z],it):A[Z];y?(x.copy(w.normals[0]).multiplyScalar(tt.x),S.copy(w.binormals[0]).multiplyScalar(tt.y),b.copy(_[0]).add(x).add(S),Rt(b.x,b.y,b.z)):Rt(tt.x,tt.y,0)}for(let Z=1;Z<=h;Z++)for(let tt=0;tt<T;tt++){let lt=p?z(A[tt],$[tt],it):A[tt];y?(x.copy(w.normals[Z]).multiplyScalar(lt.x),S.copy(w.binormals[Z]).multiplyScalar(lt.y),b.copy(_[Z]).add(x).add(S),Rt(b.x,b.y,b.z)):Rt(lt.x,lt.y,d/h*Z)}for(let Z=g-1;Z>=0;Z--){let tt=Z/g,lt=u*Math.cos(tt*Math.PI/2),Mt=f*Math.sin(tt*Math.PI/2)+v;for(let mt=0,Yt=B.length;mt<Yt;mt++){let Ht=z(B[mt],O[mt],Mt);Rt(Ht.x,Ht.y,d+lt)}for(let mt=0,Yt=F.length;mt<Yt;mt++){let Ht=F[mt];H=Y[mt];for(let se=0,re=Ht.length;se<re;se++){let fe=z(Ht[se],H[se],Mt);y?Rt(fe.x,fe.y+_[h-1].y,_[h-1].x+lt):Rt(fe.x,fe.y,d+lt)}}}vt(),zt();function vt(){let Z=i.length/3;if(p){let tt=0,lt=T*tt;for(let Mt=0;Mt<W;Mt++){let mt=ft[Mt];Jt(mt[2]+lt,mt[1]+lt,mt[0]+lt)}tt=h+g*2,lt=T*tt;for(let Mt=0;Mt<W;Mt++){let mt=ft[Mt];Jt(mt[0]+lt,mt[1]+lt,mt[2]+lt)}}else{for(let tt=0;tt<W;tt++){let lt=ft[tt];Jt(lt[2],lt[1],lt[0])}for(let tt=0;tt<W;tt++){let lt=ft[tt];Jt(lt[0]+T*h,lt[1]+T*h,lt[2]+T*h)}}n.addGroup(Z,i.length/3-Z,0)}function zt(){let Z=i.length/3,tt=0;ut(B,tt),tt+=B.length;for(let lt=0,Mt=F.length;lt<Mt;lt++){let mt=F[lt];ut(mt,tt),tt+=mt.length}n.addGroup(Z,i.length/3-Z,1)}function ut(Z,tt){let lt=Z.length;for(;--lt>=0;){let Mt=lt,mt=lt-1;mt<0&&(mt=Z.length-1);for(let Yt=0,Ht=h+g*2;Yt<Ht;Yt++){let se=T*Yt,re=T*(Yt+1),fe=tt+Mt+se,q=tt+mt+se,Pe=tt+mt+re,le=tt+Mt+re;St(fe,q,Pe,le)}}}function Rt(Z,tt,lt){l.push(Z),l.push(tt),l.push(lt)}function Jt(Z,tt,lt){qt(Z),qt(tt),qt(lt);let Mt=i.length/3,mt=M.generateTopUV(n,i,Mt-3,Mt-2,Mt-1);$t(mt[0]),$t(mt[1]),$t(mt[2])}function St(Z,tt,lt,Mt){qt(Z),qt(tt),qt(Mt),qt(tt),qt(lt),qt(Mt);let mt=i.length/3,Yt=M.generateSideWallUV(n,i,mt-6,mt-3,mt-2,mt-1);$t(Yt[0]),$t(Yt[1]),$t(Yt[3]),$t(Yt[1]),$t(Yt[2]),$t(Yt[3])}function qt(Z){i.push(l[Z*3+0]),i.push(l[Z*3+1]),i.push(l[Z*3+2])}function $t(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Io[i.type]().fromJSON(i)),new s(n,t.options)}},Hp={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Tt(r,a),new Tt(o,l),new Tt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],p=t[i*3],u=t[i*3+1],f=t[i*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Tt(a,1-l),new Tt(c,1-d),new Tt(p,1-f),new Tt(v,1-m)]:[new Tt(o,1-l),new Tt(h,1-d),new Tt(u,1-f),new Tt(g,1-m)]}};function Wp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var jn=class s extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,p=e/l,u=[],f=[],v=[],g=[];for(let m=0;m<h;m++){let M=m*p-a;for(let _=0;_<c;_++){let y=_*d-r;f.push(y,-M,0),v.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let _=M+c*m,y=M+c*(m+1),w=M+1+c*(m+1),S=M+1+c*m;u.push(_,y,S),u.push(y,w,S)}this.setIndex(u),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var $r=class s extends Se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new G,p=new G,u=[],f=[],v=[],g=[];for(let m=0;m<=n;m++){let M=[],_=m/n,y=a+_*o,w=t*Math.cos(y),S=Math.sqrt(t*t-w*w),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let R=b/e,A=i+R*r;d.x=-S*Math.cos(A),d.y=w,d.z=S*Math.sin(A),f.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),g.push(R+x,1-_),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let _=h[m][M+1],y=h[m][M],w=h[m+1][M],S=h[m+1][M+1];(m!==0||a>0)&&u.push(_,y,S),(m!==n-1||l<Math.PI)&&u.push(y,w,S)}this.setIndex(u),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kr=class s extends Se{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],p=new G,u=new G,f=new G;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=i;m++){let M=m/i*r;u.x=(t+e*Math.cos(g))*Math.cos(M),u.y=(t+e*Math.cos(g))*Math.sin(M),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),p.x=t*Math.cos(M),p.y=t*Math.sin(M),f.subVectors(u,p).normalize(),h.push(f.x,f.y,f.z),d.push(m/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){let m=(i+1)*v+g-1,M=(i+1)*(v-1)+g-1,_=(i+1)*(v-1)+g,y=(i+1)*v+g;l.push(m,M,y),l.push(M,_,y)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var jr=class s extends Se{constructor(t=new Wr(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,l=new G,c=new Tt,h=new G,d=[],p=[],u=[],f=[];v(),this.setIndex(f),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(u,2));function v(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),M(),m()}function g(_){h=t.getPointAt(_/e,h);let y=a.normals[_],w=a.binormals[_];for(let S=0;S<=i;S++){let x=S/i*Math.PI*2,b=Math.sin(x),R=-Math.cos(x);l.x=R*y.x+b*w.x,l.y=R*y.y+b*w.y,l.z=R*y.z+b*w.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=e;_++)for(let y=1;y<=i;y++){let w=(i+1)*(_-1)+(y-1),S=(i+1)*_+(y-1),x=(i+1)*_+y,b=(i+1)*(_-1)+y;f.push(w,S,b),f.push(S,x,b)}}function M(){for(let _=0;_<=e;_++)for(let y=0;y<=i;y++)c.x=_/e,c.y=y/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Io[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ms(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Fu(i))i.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Fu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function ln(s){let t={};for(let e=0;e<s.length;e++){let n=ms(s[e]);for(let i in n)t[i]=n[i]}return t}function Fu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Xp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function bh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Rd={clone:ms,merge:ln},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Xp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(i.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new we().fromArray(i.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},No=class extends de{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Do=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function so(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Xi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends Xi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vc:r=t,o=2*e-n;break;case Gc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:a=t,l=2*n-e;break;case Gc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,f=(n-e)/(i-e),v=f*f,g=v*f,m=-p*g+2*p*v-p*f,M=(1+p)*g+(-1.5-2*p)*v+(-.5+p)*f+1,_=(-1-u)*g+(1.5+u)*v+.5*f,y=u*g-u*v;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+M*a[c+w]+_*a[l+w]+y*a[d+w];return r}},Oo=class extends Xi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*d+a[l+p]*h;return r}},Bo=class extends Xi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},zo=class extends Xi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let f=(n-e)/(i-e),v=1-f;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*f;return r}let p=o*2,u=t-1;for(let f=0;f!==o;++f){let v=a[c+f],g=a[l+f],m=u*p+f*2,M=d[m],_=d[m+1],y=t*p+f*2,w=h[y],S=h[y+1],x=Jp(n,e,M,w,i);r[f]=Pd(x,v,_,S,g)}return r}};function Pd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Zp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Jp(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Pd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Zp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zs(e,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zs(t.times,Array),values:zs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),so(t.settings)&&(n.settings={inTangents:zs(t.settings.inTangents,Array),outTangents:zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case yo:e=this.InterpolantFactoryMethodLinear;break;case lo:e=this.InterpolantFactoryMethodSmooth;break;case zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return lo;case this.InterpolantFactoryMethodBezier:return zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;so(this.settings)&&(Ou(this.settings.inTangents,t),Ou(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;so(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Jf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,p=d-n,u=d+n;for(let f=0;f!==n;++f){let v=e[d+f];if(v!==e[p+f]||v!==e[u+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,so(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Ou(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Bu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=yo;var qi=class extends Pn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Er;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Pn{constructor(t,e,n,i){super(t,e,n,i)}};ko.prototype.ValueTypeName="color";var Vo=class extends Pn{constructor(t,e,n,i){super(t,e,n,i)}};Vo.prototype.ValueTypeName="number";var Go=class extends Xi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ce.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qr=class extends Pn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Er;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Pn{constructor(t,e,n,i){super(t,e,n,i)}};Ho.prototype.ValueTypeName="vector";var Wo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let u=c[d],f=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Id=new Wo,Xo=class{constructor(t){this.manager=t!==void 0?t:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=new G,ao=new Ce,ai=new G,ta=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ro,ao,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,ao,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ro,ao,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,ao,ai.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Vi=new G,zu=new Tt,ku=new Tt,fn=class extends ta{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,zu,ku),e.subVectors(ku,zu)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Zi=class extends ta{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var hi=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ks=-90,Vs=1,Ks=class extends $n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new fn(ks,Vs,t,e);i.layers=this.layers,this.add(i);let r=new fn(ks,Vs,t,e);r.layers=this.layers,this.add(r);let a=new fn(ks,Vs,t,e);a.layers=this.layers,this.add(a);let o=new fn(ks,Vs,t,e);o.layers=this.layers,this.add(o);let l=new fn(ks,Vs,t,e);l.layers=this.layers,this.add(l);let c=new fn(ks,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,p,u),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},qo=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wh="\\[\\]\\.:\\/",$p=new RegExp("["+wh+"]","g"),Th="[^"+wh+"]",Kp="[^"+wh.replace("\\.","")+"]",jp=/((?:WC+[\/:])*)/.source.replace("WC",Th),Qp=/(WCOD+)?/.source.replace("WCOD",Kp),tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),nm=new RegExp("^"+jp+Qp+tm+em+"$"),im=["material","materials","bones","map"],oo=["__proto__","constructor","prototype"],Yc=class{constructor(t,e,n){let i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($p,"")}static parseTrackName(t){let e=nm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(oo.includes(n)||oo.includes(e.objectIndex)||oo.includes(i)||oo.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Yc;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);var Zc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function Ah(s,t,e,n){let i=sm(n);switch(e){case ph:return s*t;case er:return s*t/i.components*i.byteLength;case Ko:return s*t/i.components*i.byteLength;case $i:return s*t*2/i.components*i.byteLength;case jo:return s*t*2/i.components*i.byteLength;case mh:return s*t*3/i.components*i.byteLength;case Xe:return s*t*4/i.components*i.byteLength;case Qo:return s*t*4/i.components*i.byteLength;case ra:case aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oa:case la:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(s,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(s,8)*Math.max(t,8)/2;case sl:case rl:case ol:case ll:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case al:case ca:case cl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case wl:case Tl:case Al:return Math.ceil(s/4)*Math.ceil(t/4)*16;case El:case Cl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ha:case Rl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sm(s){switch(s){case Ve:case hh:return{byteLength:1,components:1};case tr:case uh:case Ln:return{byteLength:2,components:1};case Jo:case $o:return{byteLength:2,components:4};case In:case Zo:case mn:return{byteLength:4,components:1};case dh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function am(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,p=h.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,h,d),l.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let d=c.array,p=c.updateRanges;if(s.bindBuffer(h,l),p.length===0)s.bufferSubData(h,0,d);else{p.sort(i);let u=0;for(let f=1;f<p.length;f++){let v=p[u],g=p[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++u,p[u]=g)}p.length=u+1;for(let f=0,v=p.length;f<v;f++){let g=p[f];s.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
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
#endif`,cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fm=`#ifdef USE_AOMAP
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
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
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
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Im=`vec3 transformedNormal = objectNormal;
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
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ym=`#ifdef USE_GRADIENTMAP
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
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Km=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jm=`#ifdef USE_ANISOTROPY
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
#endif`,Qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,s0=`uniform sampler2D dfgLUT;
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
}`,r0=`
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,x0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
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
#endif`,M0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X0=`float getShadowMask() {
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
}`,q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,Z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform float backgroundBlurriness;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,_g=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,wg=`#define MATCAP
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,Cg=`#define PHONG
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
}`,Rg=`#define PHONG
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
}`,Pg=`#define STANDARD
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
}`,Ig=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Ng=`#define TOON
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
}`,Dg=`uniform float size;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 color;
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
}`,Bg=`uniform float rotation;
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
}`,zg=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:om,alphahash_pars_fragment:lm,alphamap_fragment:cm,alphamap_pars_fragment:hm,alphatest_fragment:um,alphatest_pars_fragment:dm,aomap_fragment:fm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:xm,beginnormal_vertex:vm,bsdfs:_m,iridescence_fragment:ym,bumpmap_pars_fragment:Mm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Tm,color_fragment:Am,color_pars_fragment:Em,color_pars_vertex:Cm,color_vertex:Rm,common:Pm,defaultnormal_vertex:Im,displacementmap_pars_vertex:Lm,displacementmap_vertex:Nm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Um,colorspace_fragment:Fm,colorspace_pars_fragment:Om,envmap_fragment:Bm,envmap_common_pars_fragment:zm,envmap_pars_fragment:km,envmap_pars_vertex:Vm,envmap_physical_pars_fragment:jm,envmap_vertex:Gm,fog_vertex:Hm,fog_pars_vertex:Wm,fog_fragment:Xm,fog_pars_fragment:qm,gradientmap_pars_fragment:Ym,lightmap_pars_fragment:Zm,lights_lambert_fragment:Jm,lights_lambert_pars_fragment:$m,lights_pars_begin:Km,lights_toon_fragment:Qm,lights_toon_pars_fragment:t0,lights_phong_fragment:e0,lights_phong_pars_fragment:n0,lights_physical_fragment:i0,lights_physical_pars_fragment:s0,lights_fragment_begin:r0,lights_fragment_maps:a0,lights_fragment_end:o0,lightprobes_pars_fragment:l0,logdepthbuf_fragment:c0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:d0,map_fragment:f0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:x0,metalnessmap_pars_fragment:v0,morphinstance_vertex:_0,morphcolor_vertex:y0,morphnormal_vertex:M0,morphtarget_pars_vertex:S0,morphtarget_vertex:b0,normal_fragment_begin:w0,normal_fragment_maps:T0,normal_pars_fragment:A0,normal_pars_vertex:E0,normal_vertex:C0,normalmap_pars_fragment:R0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:I0,clearcoat_pars_fragment:L0,iridescence_pars_fragment:N0,opaque_fragment:D0,packing:U0,premultiplied_alpha_fragment:F0,project_vertex:O0,dithering_fragment:B0,dithering_pars_fragment:z0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:V0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:H0,shadowmap_vertex:W0,shadowmask_pars_fragment:X0,skinbase_vertex:q0,skinning_pars_vertex:Y0,skinning_vertex:Z0,skinnormal_vertex:J0,specularmap_fragment:$0,specularmap_pars_fragment:K0,tonemapping_fragment:j0,tonemapping_pars_fragment:Q0,transmission_fragment:tg,transmission_pars_fragment:eg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:ag,background_frag:og,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:hg,cube_frag:ug,depth_vert:dg,depth_frag:fg,distance_vert:pg,distance_frag:mg,equirect_vert:gg,equirect_frag:xg,linedashed_vert:vg,linedashed_frag:_g,meshbasic_vert:yg,meshbasic_frag:Mg,meshlambert_vert:Sg,meshlambert_frag:bg,meshmatcap_vert:wg,meshmatcap_frag:Tg,meshnormal_vert:Ag,meshnormal_frag:Eg,meshphong_vert:Cg,meshphong_frag:Rg,meshphysical_vert:Pg,meshphysical_frag:Ig,meshtoon_vert:Lg,meshtoon_frag:Ng,points_vert:Dg,points_frag:Ug,shadow_vert:Fg,shadow_frag:Og,sprite_vert:Bg,sprite_frag:zg},fa=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Br(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Wi(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:ds});r.uniforms.tEquirect.value=e;let a=new ue(i,r),o=e.minFilter;return e.minFilter===yn&&(e.minFilter=ke),new Ks(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Nl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new ue(new Wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ii||t.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dl(s,t,e){return new fa(s,{minFilter:yn,generateMipmaps:t,type:Ln,colorSpace:os,depthBuffer:e})}function sr(s,t,e){return new de({name:s,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:nn,blending:ds,depthTest:!1,depthWrite:!1})}function Ld(s){return sr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nd(s){return sr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var kg=256,Dd=256,Vg=512,Rh=class{constructor(t){this._cubeMapGenerator=new Nl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Pl(6/r),16),kg),o=Math.min(2*a,Dd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Dl(a,!1,!1),n.texture.minFilter=ke);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gg());let p=this._blurMaterial.uniforms;return p.envMap.value=d.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(d.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ii||t.mapping===Ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Pl(i),Dd),Vg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gg(){return sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},mi={basic:{uniforms:ln([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:ln([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:ln([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:ln([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:ln([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new ve(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:ln([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:ln([Ot.points,Ot.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:ln([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:ln([Ot.common,Ot.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:ln([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:ln([Ot.sprite,Ot.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:ln([Ot.common,Ot.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:ln([Ot.lights,Ot.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};mi.physical={uniforms:ln([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Il={r:0,b:0,g:0},Hg=new ie,tf=new oe;tf.set(-1,0,0,0,1,0,0,0,1);function Wg(s,t,e,n,i,r){let a=new ve(0),o=i===!0?0:1,l,c,h=null,d=0,p=null,u=new WeakMap,f=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Ii||x===Ji||x===ia||x===sa)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(w):S=t.get(S)}return S}function g(w){let S=w.background,x=u.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(w,x));let b=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;f===null&&(f=new Rh(s)),x.renderTarget=f.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(w){let S=!1,x=v(w);x===null?_(a,o):x&&x.isColor&&(_(x,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(w,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new ue(new Wi(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:ms(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tf),c.material.toneMapped=ye.getTransfer(x.colorSpace)!==Ee,(h!==x||d!==x.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,p=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ue(new jn(2,2),new de({name:"BackgroundMaterial",uniforms:ms(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ye.getTransfer(x.colorSpace)!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,p=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,S){w.getRGB(Il,bh(s)),e.buffers.color.setClear(Il.r,Il.g,Il.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:m,addToRenderList:M,dispose:y}}function Xg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,a=!1;function o(F,D,P,U,B){let z=!1,T=d(F,U,P,D);r!==T&&(r=T,c(r.object)),z=u(F,U,P,B),z&&f(F,U,P,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(F,D,P,U),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(F){return s.bindVertexArray(F)}function h(F){return s.deleteVertexArray(F)}function d(F,D,P,U){let B=U.wireframe===!0,z=n[D.id];z===void 0&&(z={},n[D.id]=z);let T=F.isInstancedMesh===!0?F.id:0,L=z[T];L===void 0&&(L={},z[T]=L);let O=L[P.id];O===void 0&&(O={},L[P.id]=O);let Y=O[B];return Y===void 0&&(Y=p(l()),O[B]=Y),Y}function p(F){let D=[],P=[],U=[];for(let B=0;B<e;B++)D[B]=0,P[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:U,object:F,attributes:{},index:null}}function u(F,D,P,U){let B=r.attributes,z=D.attributes,T=0,L=P.getAttributes();for(let O in L)if(L[O].location>=0){let H=B[O],$=z[O];if($===void 0&&(O==="instanceMatrix"&&F.instanceMatrix&&($=F.instanceMatrix),O==="instanceColor"&&F.instanceColor&&($=F.instanceColor)),H===void 0||H.attribute!==$||$&&H.data!==$.data)return!0;T++}return r.attributesNum!==T||r.index!==U}function f(F,D,P,U){let B={},z=D.attributes,T=0,L=P.getAttributes();for(let O in L)if(L[O].location>=0){let H=z[O];H===void 0&&(O==="instanceMatrix"&&F.instanceMatrix&&(H=F.instanceMatrix),O==="instanceColor"&&F.instanceColor&&(H=F.instanceColor));let $={};$.attribute=H,H&&H.data&&($.data=H.data),B[O]=$,T++}r.attributes=B,r.attributesNum=T,r.index=U}function v(){let F=r.newAttributes;for(let D=0,P=F.length;D<P;D++)F[D]=0}function g(F){m(F,0)}function m(F,D){let P=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;P[F]=1,U[F]===0&&(s.enableVertexAttribArray(F),U[F]=1),B[F]!==D&&(s.vertexAttribDivisor(F,D),B[F]=D)}function M(){let F=r.newAttributes,D=r.enabledAttributes;for(let P=0,U=D.length;P<U;P++)D[P]!==F[P]&&(s.disableVertexAttribArray(P),D[P]=0)}function _(F,D,P,U,B,z,T){T===!0?s.vertexAttribIPointer(F,D,P,B,z):s.vertexAttribPointer(F,D,P,U,B,z)}function y(F,D,P,U){v();let B=U.attributes,z=P.getAttributes(),T=D.defaultAttributeValues;for(let L in z){let O=z[L];if(O.location>=0){let Y=B[L];if(Y===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&(Y=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&(Y=F.instanceColor)),Y!==void 0){let H=Y.normalized,$=Y.itemSize,ft=t.get(Y);if(ft===void 0)continue;let W=ft.buffer,it=ft.type,vt=ft.bytesPerElement,zt=it===s.INT||it===s.UNSIGNED_INT||Y.gpuType===Zo;if(Y.isInterleavedBufferAttribute){let ut=Y.data,Rt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Jt=Y.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let St=0;St<O.locationSize;St++)m(O.location+St,ut.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let St=0;St<O.locationSize;St++)g(O.location+St);s.bindBuffer(s.ARRAY_BUFFER,W);for(let St=0;St<O.locationSize;St++)_(O.location+St,$/O.locationSize,it,H,Rt*vt,(Jt+$/O.locationSize*St)*vt,zt)}else{if(Y.isInstancedBufferAttribute){for(let ut=0;ut<O.locationSize;ut++)m(O.location+ut,Y.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ut=0;ut<O.locationSize;ut++)g(O.location+ut);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ut=0;ut<O.locationSize;ut++)_(O.location+ut,$/O.locationSize,it,H,$*vt,$/O.locationSize*ut*vt,zt)}}else if(T!==void 0){let H=T[L];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(O.location,H);break;case 3:s.vertexAttrib3fv(O.location,H);break;case 4:s.vertexAttrib4fv(O.location,H);break;default:s.vertexAttrib1fv(O.location,H)}}}}M()}function w(){R();for(let F in n){let D=n[F];for(let P in D){let U=D[P];for(let B in U){let z=U[B];for(let T in z)h(z[T].object),delete z[T];delete U[B]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let D=n[F.id];for(let P in D){let U=D[P];for(let B in U){let z=U[B];for(let T in z)h(z[T].object),delete z[T];delete U[B]}}delete n[F.id]}function x(F){for(let D in n){let P=n[D];for(let U in P){let B=P[U];if(B[F.id]===void 0)continue;let z=B[F.id];for(let T in z)h(z[T].object),delete z[T];delete B[F.id]}}}function b(F){for(let D in n){let P=n[D],U=F.isInstancedMesh===!0?F.id:0,B=P[U];if(B!==void 0){for(let z in B){let T=B[z];for(let L in T)h(T[L].object),delete T[L];delete B[z]}delete P[U],Object.keys(P).length===0&&delete n[D]}}}function R(){A(),a=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function qg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==Xe&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ve&&x!==mn&&!b&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,maxSamples:w,samples:S}}function Zg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Zn,o=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||n!==0||i;return i=p,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,u){let f=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||f===null||f.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,_=M*4,y=m.clippingState||null;l.value=y,y=h(f,p,_,u);for(let w=0;w!==_;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,u,f){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,f!==!0||g===null){let m=u+v*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=u;_!==v;++_,y+=4)a.copy(d[_]).applyMatrix4(M,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Ud=256,Jg=3,$g=20,ef=256,nf=16,Kg=3,jg=new G,Qg=new ve,Ul=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=jg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,f=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Qg));let g=new Ks(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=f,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ud,Pl(t))}_fromTexture(t,e){t.mapping===Ii||t.mapping===Ji?this._setSize(t.image.length===0?Ud:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Dl(t,!1,!1),n=Math.log2(t)-Jg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tx(),this._integrationMaterial=ex());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/nf);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Kg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ef*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=nx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function tx(){return sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ef}u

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
	`)}function ex(){return sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nf}},`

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
	`)}function nx(){return sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$g}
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
	`)}function ix(s){let t=new WeakMap,e=new WeakMap,n=null;function i(p,u=!1){return p==null?null:u?a(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===ia||u===sa)if(t.has(p)){let f=t.get(p).texture;return o(f,p.mapping)}else{let f=p.image;if(f&&f.height>0){let v=new fa(f.height);return v.fromEquirectangularTexture(s,p),t.set(p,v),p.addEventListener("dispose",c),o(v.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,f=u===ia||u===sa,v=u===Ii||u===Ji;if(f||v){let g=e.get(p),m=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new Ul(s)),g=f?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let M=p.image;return f&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new Ul(s)),g=f?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function o(p,u){return u===ia?p.mapping=Ii:u===sa&&(p.mapping=Ji),p}function l(p){let u=0,f=6;for(let v=0;v<f;v++)p[v]!==void 0&&u++;return u===f}function c(p){let u=p.target;u.removeEventListener("dispose",c);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function sx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&oi("WebGLRenderer: "+n+" extension not supported."),i}}}function rx(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(f=>delete i[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id],a.unregister(f);let v=r.get(f);v&&(t.remove(v),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(f){let v=f.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function d(f){let v=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let M=v!==null?v.count:g.count-1,_=g.count>=65535?Ur:Dr,y=new _(Math.ceil(M/3)*6,1),w=y.array;if(v!==null){let x=v.array;m=v.version;for(let b=0,R=0;b<M;b+=3){let A=x[b+0],F=x[b+1],D=x[b+2];w[R++]=A,w[R++]=F,w[R++]=F,w[R++]=D,w[R++]=D,w[R++]=A}}else{m=g.version;for(let x=0,b=0;x<M;x+=3){let R=x+0,A=x+1,F=x+2;w[b++]=R,w[b++]=A,w[b++]=A,w[b++]=F,w[b++]=F,w[b++]=R}}y.version=m;let S=r.get(f);S&&t.remove(S),r.set(f,y)}function p(f){let v=r.get(f);if(v){let g=f.index;g!==null&&v.version<g.version&&d(f)}else d(f);return r.get(f)}function u(){for(let f in i){let v=i[f].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function ax(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,u){u!==0&&(s.drawElementsInstanced(n,p,r,d*a,u),e.update(p,n,u))}function h(d,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,u);let v=0;for(let g=0;g<u;g++)v+=p[g];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ox(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function lx(s,t,e){let n=new WeakMap,i=new we;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==d){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;u===!0&&(_=1),f===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*w*4*d),x=new Ir(S,y,w,d);x.type=mn,x.needsUpdate=!0;let b=_*4;for(let A=0;A<d;A++){let F=g[A],D=m[A],P=M[A],U=y*w*4*A;for(let B=0;B<F.count;B++){let z=B*b;u===!0&&(i.fromBufferAttribute(F,B),S[U+z+0]=i.x,S[U+z+1]=i.y,S[U+z+2]=i.z,S[U+z+3]=0),f===!0&&(i.fromBufferAttribute(D,B),S[U+z+4]=i.x,S[U+z+5]=i.y,S[U+z+6]=i.z,S[U+z+7]=0),v===!0&&(i.fromBufferAttribute(P,B),S[U+z+8]=i.x,S[U+z+9]=i.y,S[U+z+10]=i.z,S[U+z+11]=P.itemSize===4?i.w:1)}}p={count:d,texture:x,size:new Tt(y,w)},n.set(o,p),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let f=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function cx(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,p=t.get(c,d);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var hx={[eh]:"LINEAR_TONE_MAPPING",[nh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[sh]:"ACES_FILMIC_TONE_MAPPING",[ah]:"AGX_TONE_MAPPING",[oh]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};function ux(s,t,e,n,i,r){let a=new en(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Se;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let d=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ue(h,d),u=new Zi(-1,1,1,-1,0,1),f=null,v=null,g=!1,m,M=null,_=[],y=!1,w=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<_.length;b++){let R=_[b];R.setSize&&R.setSize(S,x)}},this.setEffects=function(S){_=S,y=_.length>0&&_[0].isRenderPass===!0;let x=a.width,b=a.height;_.length>0&&o===null&&(o=new en(x,b,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new en(x,b,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&_.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Kn(x,b),r===!0&&(c.format=fi,c.type=ps)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<_.length;A++){let F=_[A];F.setSize&&F.setSize(x,b),R&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===di&&_.length===0)return!1;if(M=x,x!==null){let b=x.width,R=x.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return y===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=di,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=m,g=!0;let x=performance.now(),b=(x-w)/1e3;w=x;let R=a,A=o;for(let F=0;F<_.length;F++){let D=_[F];D.enabled!==!1&&(D.render(S,A,R,b),D.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(f!==S.outputColorSpace||v!==S.toneMapping){f=S.outputColorSpace,v=S.toneMapping,d.defines={},ye.getTransfer(f)===Ee&&(d.defines.SRGB_TRANSFER="");let F=hx[v];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(M),S.render(p,u),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var sf=new pn,rf=new Kn(1,1),af=new zr(1),of=new Ir,lf=new wo,cf=new Br,Fd=[],Od=[],Bd=new Float32Array(16),zd=new Float32Array(9),kd=new Float32Array(4);function rr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Fd[i];if(r===void 0&&(r=new Float32Array(i),Fd[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function je(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ol(s,t){let e=Od[t];e===void 0&&(e=new Int32Array(t),Od[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function dx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function fx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2fv(this.addr,t),je(e,t)}}function px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;s.uniform3fv(this.addr,t),je(e,t)}}function mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4fv(this.addr,t),je(e,t)}}function gx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;kd.set(n),s.uniformMatrix2fv(this.addr,!1,kd),je(e,n)}}function xx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;zd.set(n),s.uniformMatrix3fv(this.addr,!1,zd),je(e,n)}}function vx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Bd.set(n),s.uniformMatrix4fv(this.addr,!1,Bd),je(e,n)}}function _x(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2iv(this.addr,t),je(e,t)}}function Mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3iv(this.addr,t),je(e,t)}}function Sx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4iv(this.addr,t),je(e,t)}}function bx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function wx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2uiv(this.addr,t),je(e,t)}}function Tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3uiv(this.addr,t),je(e,t)}}function Ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4uiv(this.addr,t),je(e,t)}}function Bl(s){return s.version===0&&(s.compareFunction=_h,s.needsUpdate=!0),s}function Ex(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Bl(rf):r=sf,e.setTexture2D(t||r,i)}function Cx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||lf,i)}function Rx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Bl(af):r=cf,e.setTextureCube(t||r,i)}function Px(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||of,i)}function Ix(s){switch(s){case 5126:return dx;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return vx;case 5124:case 35670:return _x;case 35667:case 35671:return yx;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return bx;case 36294:return wx;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Px}}function Lx(s,t){s.uniform1fv(this.addr,t)}function Nx(s,t){let e=rr(t,this.size,2);s.uniform2fv(this.addr,e)}function Dx(s,t){let e=rr(t,this.size,3);s.uniform3fv(this.addr,e)}function Ux(s,t){let e=rr(t,this.size,4);s.uniform4fv(this.addr,e)}function Fx(s,t){let e=rr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ox(s,t){let e=rr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Bx(s,t){let e=rr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function zx(s,t){s.uniform1iv(this.addr,t)}function kx(s,t){s.uniform2iv(this.addr,t)}function Vx(s,t){s.uniform3iv(this.addr,t)}function Gx(s,t){s.uniform4iv(this.addr,t)}function Hx(s,t){s.uniform1uiv(this.addr,t)}function Wx(s,t){s.uniform2uiv(this.addr,t)}function Xx(s,t){s.uniform3uiv(this.addr,t)}function qx(s,t){s.uniform4uiv(this.addr,t)}function Yx(s,t,e){let n=this.cache,i=t.length,r=Ol(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),je(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Bl(rf):a=sf;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Zx(s,t,e){let n=this.cache,i=t.length,r=Ol(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||lf,r[a])}function Jx(s,t,e){let n=this.cache,i=t.length,r=Ol(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),je(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Bl(af):a=cf;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function $x(s,t,e){let n=this.cache,i=t.length,r=Ol(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||of,r[a])}function Kx(s){switch(s){case 5126:return Lx;case 35664:return Nx;case 35665:return Dx;case 35666:return Ux;case 35674:return Fx;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return zx;case 35667:case 35671:return kx;case 35668:case 35672:return Vx;case 35669:case 35673:return Gx;case 5125:return Hx;case 36294:return Wx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return $x}}var Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ix(e.type)}},Ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kx(e.type)}},Lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Vd(s,t){s.seq.push(t),s.map[t.id]=t}function jx(s,t,e){let n=s.name,i=n.length;for(Eh.lastIndex=0;;){let r=Eh.exec(n),a=Eh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Vd(e,c===void 0?new Ph(o,s,t):new Ih(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Lh(o),Vd(e,d)),e=d}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);jx(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Gd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Qx=37297,tv=0;function ev(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Hd=new oe;function nv(s){ye._getMatrix(Hd,ye.workingColorSpace,s);let t=`mat3( ${Hd.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(s)){case Cr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Wd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ev(s.getShaderSource(t),o)}else return r}function iv(s,t){let e=nv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sv={[eh]:"Linear",[nh]:"Reinhard",[ih]:"Cineon",[sh]:"ACESFilmic",[ah]:"AgX",[oh]:"Neutral",[rh]:"Custom"};function rv(s,t){let e=sv[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ll=new G;function av(){ye.getLuminanceCoefficients(Ll);let s=Ll.x.toFixed(4),t=Ll.y.toFixed(4),e=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function lv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function da(s){return s!==""}function Xd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(s){return s.replace(hv,uv)}function uv(s,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nh(e)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(s){return s.replace(dv,fv)}function fv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var pv={[ea]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function mv(s){return pv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gv={[Ji]:"ENVMAP_MODE_REFRACTION"};function xv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":gv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vv={[th]:"ENVMAP_BLENDING_MULTIPLY",[ld]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};function _v(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":vv[s.combine]||"ENVMAP_BLENDING_NONE"}function yv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=mv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xv(e),d=_v(e),p=ov(e),u=lv(r),f=i.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(da).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(da).join(`
`),g.length>0&&(g+=`
`)):(v=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),g=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?pe.tonemapping_pars_fragment:"",e.toneMapping!==di?rv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,iv("linearToOutputTexel",e.outputColorSpace),av(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),a=Nh(a),a=Xd(a,e),a=qd(a,e),o=Nh(o),o=Xd(o,e),o=qd(o,e),a=Yd(a),o=Yd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Me?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Me?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+v+a,_=m+g+o,y=Gd(i,i.VERTEX_SHADER,M),w=Gd(i,i.FRAGMENT_SHADER,_);i.attachShader(f,y),i.attachShader(f,w),e.index0AttributeName!==void 0?i.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f);function S(A){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(f)||"",D=i.getShaderInfoLog(y)||"",P=i.getShaderInfoLog(w)||"",U=F.trim(),B=D.trim(),z=P.trim(),T=!0,L=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(T=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,f,y,w);else{let O=Wd(i,y,"vertex"),Y=Wd(i,w,"fragment");ee("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+O+`
`+Y)}else U!==""?ne("WebGLProgram: Program Info Log:",U):(B===""||z==="")&&(L=!1);L&&(A.diagnostics={runnable:T,programLog:U,vertexShader:{log:B,prefix:v},fragmentShader:{log:z,prefix:g}})}i.deleteShader(y),i.deleteShader(w),x=new ir(i,f),b=cv(i,f)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(f,Qx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tv++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=y,this.fragmentShader=w,this}var Mv=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uh(t),e.set(t,n)),n}},Uh=class{constructor(t){this.id=Mv++,this.code=t,this.usedTimes=0}};function Sv(s){return s===$i||s===ca||s===ha}function bv(s,t,e,n,i,r){let a=new Lr,o=new Dh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,b,R,A,F,D){let P=A.fog,U=F.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,T=t.get(x.envMap||B,z),L=p[x.type],O=n.precision;x.precision!==null&&(O=n.getMaxPrecision(x.precision),O!==x.precision&&ne("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let Y=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,H=Y!==void 0?Y.length:0,$=0;U.morphAttributes.position!==void 0&&($=1),U.morphAttributes.normal!==void 0&&($=2),U.morphAttributes.color!==void 0&&($=3);let ft,W,it,vt;if(L){let wt=mi[L];ft=wt.vertexShader,W=wt.fragmentShader}else{ft=x.vertexShader,W=x.fragmentShader;let wt=o.getVertexShaderStage(x),ce=o.getFragmentShaderStage(x);o.update(x,wt,ce),it=wt.id,vt=ce.id}let zt=s.getRenderTarget(),ut=s.state.buffers.depth.getReversed(),Rt=F.isInstancedMesh===!0,Jt=F.isBatchedMesh===!0,St=!!x.map,qt=!!x.matcap,$t=!!T,Z=$t&&T.isPMREMTexture===!0,tt=!!x.aoMap,lt=!!x.lightMap,Mt=!!x.bumpMap&&x.wireframe===!1,mt=!!x.normalMap,Yt=!!x.displacementMap,Ht=!!x.emissiveMap,se=!!x.metalnessMap,re=!!x.roughnessMap,fe=x.anisotropy>0,q=x.clearcoat>0,Pe=x.diffuseRoughness>0,le=x.dispersion>0,ge=x.retroreflectivity>0,xt=x.iridescence>0,Ie=x.sheen>0,Ut=x.transmission>0,jt=fe&&!!x.anisotropyMap,N=q&&!!x.clearcoatMap,E=q&&!!x.clearcoatNormalMap,J=q&&!!x.clearcoatRoughnessMap,pt=Pe&&!!x.diffuseRoughnessMap,nt=xt&&!!x.iridescenceMap,_t=xt&&!!x.iridescenceThicknessMap,gt=Ie&&!!x.sheenColorMap,st=Ie&&!!x.sheenRoughnessMap,at=!!x.specularMap,At=!!x.specularColorMap,Et=!!x.specularIntensityMap,V=Ut&&!!x.transmissionMap,ot=Ut&&!!x.thicknessMap,dt=!!x.gradientMap,yt=!!x.alphaMap,bt=x.alphaTest>0,Dt=!!x.alphaHash,Qt=!!x.extensions,ht=di;x.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ht=s.toneMapping);let ae=Z?T.isCompressedCubeTexture?T.image[0].mipmaps:T.mipmaps:null,Gt={shaderID:L,shaderType:x.type,shaderName:x.name,vertexShader:ft,fragmentShader:W,defines:x.defines,customVertexShaderID:it,customFragmentShaderID:vt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:Jt,batchingColor:Jt&&F._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&F.instanceColor!==null,instancingMorph:Rt&&F.morphTexture!==null,outputColorSpace:zt===null?s.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:St,matcap:qt,envMap:$t,envMapMode:$t&&T.mapping,envMapPMREM:Z,envMapMaxLod:Z?ae.length-1:null,envMapSize:Z?ae[0].width:null,aoMap:tt,lightMap:lt,bumpMap:Mt,normalMap:mt,displacementMap:Yt,emissiveMap:Ht,normalMapObjectSpace:mt&&x.normalMapType===dd,normalMapTangentSpace:mt&&x.normalMapType===gh,packedNormalMap:mt&&x.normalMapType===gh&&Sv(x.normalMap.format),metalnessMap:se,roughnessMap:re,anisotropy:fe,anisotropyMap:jt,clearcoat:q,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:J,diffuseRoughness:Pe,diffuseRoughnessMap:pt,dispersion:le,retroreflection:ge,iridescence:xt,iridescenceMap:nt,iridescenceThicknessMap:_t,sheen:Ie,sheenColorMap:gt,sheenRoughnessMap:st,specularMap:at,specularColorMap:At,specularIntensityMap:Et,transmission:Ut,transmissionMap:V,thicknessMap:ot,gradientMap:dt,opaque:x.transparent===!1&&x.blending===Qs&&x.alphaToCoverage===!1,alphaMap:yt,alphaTest:bt,alphaHash:Dt,combine:x.combine,mapUv:St&&u(x.map.channel),aoMapUv:tt&&u(x.aoMap.channel),lightMapUv:lt&&u(x.lightMap.channel),bumpMapUv:Mt&&u(x.bumpMap.channel),normalMapUv:mt&&u(x.normalMap.channel),displacementMapUv:Yt&&u(x.displacementMap.channel),emissiveMapUv:Ht&&u(x.emissiveMap.channel),metalnessMapUv:se&&u(x.metalnessMap.channel),roughnessMapUv:re&&u(x.roughnessMap.channel),anisotropyMapUv:jt&&u(x.anisotropyMap.channel),clearcoatMapUv:N&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:st&&u(x.sheenRoughnessMap.channel),specularMapUv:at&&u(x.specularMap.channel),specularColorMapUv:At&&u(x.specularColorMap.channel),specularIntensityMapUv:Et&&u(x.specularIntensityMap.channel),transmissionMapUv:V&&u(x.transmissionMap.channel),thicknessMapUv:ot&&u(x.thicknessMap.channel),alphaMapUv:yt&&u(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(mt||fe),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(St||yt),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:$,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ht,decodeVideoTexture:St&&x.map.isVideoTexture===!0&&ye.getTransfer(x.map.colorSpace)===Ee,decodeVideoTextureEmissive:Ht&&x.emissiveMap.isVideoTexture===!0&&ye.getTransfer(x.emissiveMap.colorSpace)===Ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===me,flipSided:x.side===nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&x.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let b=p[x.type],R;if(b){let A=mi[b];R=Rd.clone(A.uniforms)}else R=x.uniforms;return R}function _(x,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new yv(s,b,x,i),c.push(R),h.set(b,R)),R}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function S(){o.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:M,acquireProgram:_,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:S}}function wv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Tv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Jd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function $d(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,f,v,g,m){let M=s[t];return M===void 0?(M={id:p.id,object:p,geometry:u,material:f,materialVariant:a(p),groupOrder:v,renderOrder:p.renderOrder,z:g,group:m},s[t]=M):(M.id=p.id,M.object=p,M.geometry=u,M.material=f,M.materialVariant=a(p),M.groupOrder=v,M.renderOrder=p.renderOrder,M.z=g,M.group=m),t++,M}function l(p,u,f,v,g,m,M){M.reversedDepth===!0&&(g=-g);let _=o(p,u,f,v,g,m);f.transmission>0?n.push(_):f.transparent===!0?i.push(_):e.push(_)}function c(p,u,f,v,g,m){let M=o(p,u,f,v,g,m);f.transmission>0?n.unshift(M):f.transparent===!0?i.unshift(M):e.unshift(M)}function h(p,u){e.length>1&&e.sort(p||Tv),n.length>1&&n.sort(u||Jd),i.length>1&&i.sort(u||Jd)}function d(){for(let p=t,u=s.length;p<u;p++){let f=s[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function Av(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new $d,s.set(n,[a])):i>=r.length?(a=new $d,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ev(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new ve};break;case"SpotLight":e={position:new G,direction:new G,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ve,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":e={color:new ve,position:new G,halfWidth:new G,halfHeight:new G};break}return s[t.id]=e,e}}}function Cv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Rv=0;function Pv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Iv(s){let t=new Ev,e=Cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,r=new ie,a=new ie;function o(c){let h=0,d=0,p=0,u=0,f=0,v=0,g=0,m=0,M=0,_=0,y=0,w=0,S=0,x=0,b=0,R=0;c.sort(Pv);for(let F=0,D=c.length;F<D;F++){let P=c[F],U=P.color,B=P.intensity,z=P.distance,T=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===$i?T=P.shadow.map.texture:T=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*B,d+=U.g*B,p+=U.b*B;else if(P.isSunLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,Y=e.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[f]=Y,n.sunShadowMap[f]=T;let H=O.getViewportCount();for(let $=0;$<H;$++)n.sunShadowMatrix[v+$]=O.getMatrix($),n.sunShadowCascade[v+$]=O._cascadeData[$];v+=H,f++}n.sun[u]=L,u++}else if(P.isDirectionalLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,Y=e.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=T,n.directionalShadowMatrix[g]=P.shadow.matrix,w++}n.directional[g]=L,g++}else if(P.isSpotLight){let L=t.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(U).multiplyScalar(B),L.distance=z,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,n.spot[M]=L;let O=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,O.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[M]=O.matrix,P.castShadow){let Y=e.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,n.spotShadow[M]=Y,n.spotShadowMap[M]=T,x++}M++}else if(P.isRectAreaLight){let L=t.get(P);L.color.copy(U).multiplyScalar(B),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=L,_++}else if(P.isPointLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){let O=P.shadow,Y=e.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,Y.shadowCameraNear=O.camera.near,Y.shadowCameraFar=O.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=T,n.pointShadowMatrix[m]=P.shadow.matrix,S++}n.point[m]=L,m++}else if(P.isHemisphereLight){let L=t.get(P);L.skyColor.copy(P.color).multiplyScalar(B),L.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[y]=L,y++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let A=n.hash;(A.sunLength!==u||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==M||A.rectAreaLength!==_||A.hemiLength!==y||A.numSunShadows!==f||A.numDirectionalShadows!==w||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=g,n.spot.length=M,n.rectArea.length=_,n.point.length=m,n.hemi.length=y,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,A.sunLength=u,A.directionalLength=g,A.pointLength=m,A.spotLength=M,A.rectAreaLength=_,A.hemiLength=y,A.numSunShadows=f,A.numDirectionalShadows=w,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=b,n.version=Rv++)}function l(c,h){let d=0,p=0,u=0,f=0,v=0,g=0,m=h.matrixWorldInverse;for(let M=0,_=c.length;M<_;M++){let y=c[M];if(y.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let w=n.directional[p];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),p++}else if(y.isSpotLight){let w=n.spot[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Kd(s){let t=new Iv(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Lv(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Kd(s),t.set(i,[o])):r>=a.length?(o=new Kd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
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
}`,Uv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Fv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],jd=new ie,ua=new G,Ch=new G;function Ov(s,t,e){let n=new Pi,i=new Tt,r=new Tt,a=new we,o=new Do,l=new Uo,c={},h=e.maxTextureSize,d={[ui]:nn,[nn]:ui,[me]:me},p=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Nv,fragmentShader:Dv}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let f=new Se;f.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ue(f,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let m=this.type;this.render=function(S,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Hu&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let R=s.getRenderTarget(),A=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ds),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=m!==this.type;P&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=S.length;U<B;U++){let z=S[U],T=z.shadow;if(T===void 0){ne("WebGLShadowMap:",z,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;i.copy(T.mapSize);let L=T.getFrameExtents();i.multiply(L),r.copy(T.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/L.x),i.x=r.x*L.x,T.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/L.y),i.y=r.y*L.y,T.mapSize.y=r.y));let O=s.state.buffers.depth.getReversed();if(T.camera._reversedDepth=O,T.map===null||P===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===js){if(z.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new en(i.x,i.y,{format:$i,type:Ln,minFilter:ke,magFilter:ke,generateMipmaps:!1}),T.map.texture.name=z.name+".shadowMap",T.map.depthTexture=new Kn(i.x,i.y,mn),T.map.depthTexture.name=z.name+".shadowMapDepth",T.map.depthTexture.format=li,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Re,T.map.depthTexture.magFilter=Re}else z.isPointLight?(T.map=new fa(i.x),T.map.depthTexture=new zr(i.x,In)):(T.map=new en(i.x,i.y),T.map.depthTexture=new Kn(i.x,i.y,In)),T.map.depthTexture.name=z.name+".shadowMap",T.map.depthTexture.format=li,this.type===ea?(T.map.depthTexture.compareFunction=O?vh:xh,T.map.depthTexture.minFilter=ke,T.map.depthTexture.magFilter=ke):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=Re,T.map.depthTexture.magFilter=Re);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==i.x||T.map.height!==i.y)&&T.map.setSize(i.x,i.y);let Y=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();z.isPointLight!==!0&&T.updateMatrices(z,b);let H=(T.camera.layers.mask&4294967294)!==0?T.camera.layers:b.layers;for(let $=0;$<Y;$++){let ft=T.getCamera($);if(z.isPointLight){let W=T.camera,it=T.matrix,vt=z.distance||W.far;vt!==W.far&&(W.far=vt,W.updateProjectionMatrix()),ua.setFromMatrixPosition(z.matrixWorld),W.position.copy(ua),Ch.copy(W.position),Ch.add(Uv[$]),W.up.copy(Fv[$]),W.lookAt(Ch),W.updateMatrixWorld(),it.makeTranslation(-ua.x,-ua.y,-ua.z),jd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),T._frustum.setFromProjectionMatrix(jd,W.coordinateSystem,W.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)s.setRenderTarget(T.map,$),s.clear();else{$===0&&(s.setRenderTarget(T.map),s.clear());let W=T.getViewport($);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),D.viewport(a)}n=T.getFrustum($),y(x,b,ft,z,H,this.type)}T.isPointLightShadow!==!0&&this.type===js&&M(T,b),T.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(R,A,F)};function M(S,x){let b=t.update(v);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new en(i.x,i.y,{format:$i,type:Ln}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,b,p,v,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,b,u,v,null)}function _(S,x,b,R){let A=null,F=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)A=F;else if(A=b.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=A.uuid,P=x.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let B=U[P];B===void 0&&(B=A.clone(),U[P]=B,x.addEventListener("dispose",w)),A=B}if(A.visible=x.visible,A.wireframe=x.wireframe,R===js?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=s.properties.get(A);D.light=b}return A}function y(S,x,b,R,A,F){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===js)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let U=t.update(S),B=S.material;if(Array.isArray(B)){let z=U.groups;for(let T=0,L=z.length;T<L;T++){let O=z[T],Y=B[O.materialIndex];if(Y&&Y.visible){let H=_(S,Y,R,F);S.onBeforeShadow(s,S,x,b,U,H,O),s.renderBufferDirect(b,null,U,H,S,O),S.onAfterShadow(s,S,x,b,U,H,O)}}}else if(B.visible){let z=_(S,B,R,F);S.onBeforeShadow(s,S,x,b,U,z,null),s.renderBufferDirect(b,null,U,z,S,null),S.onAfterShadow(s,S,x,b,U,z,null)}}let P=S.children;for(let U=0,B=P.length;U<B;U++)y(P[U],x,b,R,A,F)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let R=c[b],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Bv(s,t){function e(){let V=!1,ot=new we,dt=null,yt=new we(0,0,0,0);return{setMask:function(bt){dt!==bt&&!V&&(s.colorMask(bt,bt,bt,bt),dt=bt)},setLocked:function(bt){V=bt},setClear:function(bt,Dt,Qt,ht,ae){ae===!0&&(bt*=ht,Dt*=ht,Qt*=ht),ot.set(bt,Dt,Qt,ht),yt.equals(ot)===!1&&(s.clearColor(bt,Dt,Qt,ht),yt.copy(ot))},reset:function(){V=!1,dt=null,yt.set(-1,0,0,0)}}}function n(){let V=!1,ot=!1,dt=null,yt=null,bt=null;return{setReversed:function(Dt){if(ot!==Dt){let Qt=t.get("EXT_clip_control");Dt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),ot=Dt;let ht=bt;bt=null,this.setClear(ht)}},getReversed:function(){return ot},setTest:function(Dt){Dt?ut(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(Dt){dt!==Dt&&!V&&(s.depthMask(Dt),dt=Dt)},setFunc:function(Dt){if(ot&&(Dt=bd[Dt]),yt!==Dt){switch(Dt){case ho:s.depthFunc(s.NEVER);break;case uo:s.depthFunc(s.ALWAYS);break;case fo:s.depthFunc(s.LESS);break;case Hs:s.depthFunc(s.LEQUAL);break;case po:s.depthFunc(s.EQUAL);break;case mo:s.depthFunc(s.GEQUAL);break;case go:s.depthFunc(s.GREATER);break;case xo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=Dt}},setLocked:function(Dt){V=Dt},setClear:function(Dt){bt!==Dt&&(bt=Dt,ot&&(Dt=1-Dt),s.clearDepth(Dt))},reset:function(){V=!1,dt=null,yt=null,bt=null,ot=!1}}}function i(){let V=!1,ot=null,dt=null,yt=null,bt=null,Dt=null,Qt=null,ht=null,ae=null;return{setTest:function(Gt){V||(Gt?ut(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(Gt){ot!==Gt&&!V&&(s.stencilMask(Gt),ot=Gt)},setFunc:function(Gt,wt,ce){(dt!==Gt||yt!==wt||bt!==ce)&&(s.stencilFunc(Gt,wt,ce),dt=Gt,yt=wt,bt=ce)},setOp:function(Gt,wt,ce){(Dt!==Gt||Qt!==wt||ht!==ce)&&(s.stencilOp(Gt,wt,ce),Dt=Gt,Qt=wt,ht=ce)},setLocked:function(Gt){V=Gt},setClear:function(Gt){ae!==Gt&&(s.clearStencil(Gt),ae=Gt)},reset:function(){V=!1,ot=null,dt=null,yt=null,bt=null,Dt=null,Qt=null,ht=null,ae=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},d={},p={},u=new WeakMap,f=[],v=null,g=!1,m=null,M=null,_=null,y=null,w=null,S=null,x=null,b=new ve(0,0,0),R=0,A=!1,F=null,D=null,P=null,U=null,B=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,L=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(O)[1]),T=L>=1):O.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),T=L>=2);let Y=null,H={},$=s.getParameter(s.SCISSOR_BOX),ft=s.getParameter(s.VIEWPORT),W=new we().fromArray($),it=new we().fromArray(ft);function vt(V,ot,dt,yt){let bt=new Uint8Array(4),Dt=s.createTexture();s.bindTexture(V,Dt),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qt=0;Qt<dt;Qt++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(ot,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D(ot+Qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return Dt}let zt={};zt[s.TEXTURE_2D]=vt(s.TEXTURE_2D,s.TEXTURE_2D,1),zt[s.TEXTURE_CUBE_MAP]=vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[s.TEXTURE_2D_ARRAY]=vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),zt[s.TEXTURE_3D]=vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(s.DEPTH_TEST),a.setFunc(Hs),mt(!1),Yt(Jc),ut(s.CULL_FACE),lt(ds);function ut(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function Rt(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function Jt(V,ot){return V===s.FRAMEBUFFER?p[s.DRAW_FRAMEBUFFER]===ot&&p[s.READ_FRAMEBUFFER]===ot?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ot),p[s.DRAW_FRAMEBUFFER]=ot,p[s.READ_FRAMEBUFFER]=ot,!0):p[V]===ot?!1:(s.bindFramebuffer(V,ot),p[V]=ot,!0)}function St(V){return V===s.FRAMEBUFFER&&(V=s.DRAW_FRAMEBUFFER),p[V]||null}function qt(V,ot){let dt=f,yt=!1;if(V){dt=u.get(ot),dt===void 0&&(dt=[],u.set(ot,dt));let bt=V.textures;if(dt.length!==bt.length||dt[0]!==s.COLOR_ATTACHMENT0){for(let Dt=0,Qt=bt.length;Dt<Qt;Dt++)dt[Dt]=s.COLOR_ATTACHMENT0+Dt;dt.length=bt.length,yt=!0}}else dt[0]!==s.BACK&&(dt[0]=s.BACK,yt=!0);yt&&s.drawBuffers(dt)}function $t(V){return v!==V?(s.useProgram(V),v=V,!0):!1}let Z={[fs]:s.FUNC_ADD,[Xu]:s.FUNC_SUBTRACT,[qu]:s.FUNC_REVERSE_SUBTRACT};Z[Yu]=s.MIN,Z[Zu]=s.MAX;let tt={[Ju]:s.ZERO,[$u]:s.ONE,[Ku]:s.SRC_COLOR,[jc]:s.SRC_ALPHA,[id]:s.SRC_ALPHA_SATURATE,[ed]:s.DST_COLOR,[Qu]:s.DST_ALPHA,[ju]:s.ONE_MINUS_SRC_COLOR,[Qc]:s.ONE_MINUS_SRC_ALPHA,[nd]:s.ONE_MINUS_DST_COLOR,[td]:s.ONE_MINUS_DST_ALPHA,[sd]:s.CONSTANT_COLOR,[rd]:s.ONE_MINUS_CONSTANT_COLOR,[ad]:s.CONSTANT_ALPHA,[od]:s.ONE_MINUS_CONSTANT_ALPHA};function lt(V,ot,dt,yt,bt,Dt,Qt,ht,ae,Gt){if(V===ds){g===!0&&(Rt(s.BLEND),g=!1);return}if(g===!1&&(ut(s.BLEND),g=!0),V!==Wu){if(V!==m||Gt!==A){if((M!==fs||w!==fs)&&(s.blendEquation(s.FUNC_ADD),M=fs,w=fs),Gt)switch(V){case Qs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case na:s.blendFunc(s.ONE,s.ONE);break;case $c:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ee("WebGLState: Invalid blending: ",V);break}else switch(V){case Qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case na:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case $c:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",V);break}_=null,y=null,S=null,x=null,b.set(0,0,0),R=0,m=V,A=Gt}return}bt=bt||ot,Dt=Dt||dt,Qt=Qt||yt,(ot!==M||bt!==w)&&(s.blendEquationSeparate(Z[ot],Z[bt]),M=ot,w=bt),(dt!==_||yt!==y||Dt!==S||Qt!==x)&&(s.blendFuncSeparate(tt[dt],tt[yt],tt[Dt],tt[Qt]),_=dt,y=yt,S=Dt,x=Qt),(ht.equals(b)===!1||ae!==R)&&(s.blendColor(ht.r,ht.g,ht.b,ae),b.copy(ht),R=ae),m=V,A=!1}function Mt(V,ot){V.side===me?Rt(s.CULL_FACE):ut(s.CULL_FACE);let dt=V.side===nn;ot&&(dt=!dt),mt(dt),V.blending===Qs&&V.transparent===!1?lt(ds):lt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let yt=V.stencilWrite;o.setTest(yt),yt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),se(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(V){F!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),F=V)}function Yt(V){V!==Vu?(ut(s.CULL_FACE),V!==D&&(V===Jc?s.cullFace(s.BACK):V===Gu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),D=V}function Ht(V){V!==P&&(T&&s.lineWidth(V),P=V)}function se(V,ot,dt){V?(ut(s.POLYGON_OFFSET_FILL),(U!==ot||B!==dt)&&(U=ot,B=dt,a.getReversed()&&(ot=-ot,dt=-dt),s.polygonOffset(ot,dt))):Rt(s.POLYGON_OFFSET_FILL)}function re(V){V?ut(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function fe(V){V===void 0&&(V=s.TEXTURE0+z-1),Y!==V&&(s.activeTexture(V),Y=V)}function q(V,ot,dt){dt===void 0&&(Y===null?dt=s.TEXTURE0+z-1:dt=Y);let yt=H[dt];yt===void 0&&(yt={type:void 0,texture:void 0},H[dt]=yt),(yt.type!==V||yt.texture!==ot)&&(Y!==dt&&(s.activeTexture(dt),Y=dt),s.bindTexture(V,ot||zt[V]),yt.type=V,yt.texture=ot)}function Pe(){let V=H[Y];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function le(){try{s.compressedTexImage2D(...arguments)}catch(V){ee("WebGLState:",V)}}function ge(){try{s.compressedTexImage3D(...arguments)}catch(V){ee("WebGLState:",V)}}function xt(){try{s.texSubImage2D(...arguments)}catch(V){ee("WebGLState:",V)}}function Ie(){try{s.texSubImage3D(...arguments)}catch(V){ee("WebGLState:",V)}}function Ut(){try{s.compressedTexSubImage2D(...arguments)}catch(V){ee("WebGLState:",V)}}function jt(){try{s.compressedTexSubImage3D(...arguments)}catch(V){ee("WebGLState:",V)}}function N(){try{s.texStorage2D(...arguments)}catch(V){ee("WebGLState:",V)}}function E(){try{s.texStorage3D(...arguments)}catch(V){ee("WebGLState:",V)}}function J(){try{s.texImage2D(...arguments)}catch(V){ee("WebGLState:",V)}}function pt(){try{s.texImage3D(...arguments)}catch(V){ee("WebGLState:",V)}}function nt(V){return d[V]!==void 0?d[V]:s.getParameter(V)}function _t(V,ot){d[V]!==ot&&(s.pixelStorei(V,ot),d[V]=ot)}function gt(V){W.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),W.copy(V))}function st(V){it.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),it.copy(V))}function at(V,ot){let dt=c.get(ot);dt===void 0&&(dt=new WeakMap,c.set(ot,dt));let yt=dt.get(V);yt===void 0&&(yt=s.getUniformBlockIndex(ot,V.name),s.uniformBlockBinding(ot,yt,yt),dt.set(V,yt))}function At(V,ot,dt){let bt=c.get(ot).get(V);l[bt]!==dt&&(s.bindBufferBase(s.UNIFORM_BUFFER,bt,dt),l[bt]=dt)}function Et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,H={},p={},l={},u=new WeakMap,f=[],v=null,g=!1,m=null,M=null,_=null,y=null,w=null,S=null,x=null,b=new ve(0,0,0),R=0,A=!1,F=null,D=null,P=null,U=null,B=null,W.set(0,0,s.canvas.width,s.canvas.height),it.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Rt,bindFramebuffer:Jt,getBoundFramebuffer:St,drawBuffers:qt,useProgram:$t,setBlending:lt,setMaterial:Mt,setFlipSided:mt,setCullFace:Yt,setLineWidth:Ht,setPolygonOffset:se,setScissorTest:re,activeTexture:fe,bindTexture:q,unbindTexture:Pe,compressedTexImage2D:le,compressedTexImage3D:ge,texImage2D:J,texImage3D:pt,pixelStorei:_t,getParameter:nt,updateUBOMapping:at,uniformBlockBinding:At,texStorage2D:N,texStorage3D:E,texSubImage2D:xt,texSubImage3D:Ie,compressedTexSubImage2D:Ut,compressedTexSubImage3D:jt,scissor:gt,viewport:st,reset:Et}}function zv(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,d=new Set,p,u=new WeakMap,f=new Set,v=new FinalizationRegistry(N=>f.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,E){return g?new OffscreenCanvas(N,E):Pr("canvas")}function M(N,E,J){let pt=1,nt=jt(N);if((nt.width>J||nt.height>J)&&(pt=J/Math.max(nt.width,nt.height)),pt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let _t=Math.floor(pt*nt.width),gt=Math.floor(pt*nt.height);p===void 0&&(p=m(_t,gt));let st=E?m(_t,gt):p;return st.width=_t,st.height=gt,st.getContext("2d").drawImage(N,0,0,_t,gt),ne("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+_t+"x"+gt+")."),st}else return"data"in N&&ne("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),N;return N}function _(N){return N.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function y(N){s.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(N,E,J,pt,nt,_t=!1){if(N!==null){if(s[N]!==void 0)return s[N];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let gt;pt&&(gt=t.get("EXT_texture_norm16"),gt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=E;if(E===s.RED&&(J===s.FLOAT&&(st=s.R32F),J===s.HALF_FLOAT&&(st=s.R16F),J===s.UNSIGNED_BYTE&&(st=s.R8),J===s.UNSIGNED_SHORT&&gt&&(st=gt.R16_EXT),J===s.SHORT&&gt&&(st=gt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(st=s.R8UI),J===s.UNSIGNED_SHORT&&(st=s.R16UI),J===s.UNSIGNED_INT&&(st=s.R32UI),J===s.BYTE&&(st=s.R8I),J===s.SHORT&&(st=s.R16I),J===s.INT&&(st=s.R32I)),E===s.RG&&(J===s.FLOAT&&(st=s.RG32F),J===s.HALF_FLOAT&&(st=s.RG16F),J===s.UNSIGNED_BYTE&&(st=s.RG8),J===s.UNSIGNED_SHORT&&gt&&(st=gt.RG16_EXT),J===s.SHORT&&gt&&(st=gt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(st=s.RG8UI),J===s.UNSIGNED_SHORT&&(st=s.RG16UI),J===s.UNSIGNED_INT&&(st=s.RG32UI),J===s.BYTE&&(st=s.RG8I),J===s.SHORT&&(st=s.RG16I),J===s.INT&&(st=s.RG32I)),E===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(st=s.RGB8UI),J===s.UNSIGNED_SHORT&&(st=s.RGB16UI),J===s.UNSIGNED_INT&&(st=s.RGB32UI),J===s.BYTE&&(st=s.RGB8I),J===s.SHORT&&(st=s.RGB16I),J===s.INT&&(st=s.RGB32I)),E===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(st=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(st=s.RGBA16UI),J===s.UNSIGNED_INT&&(st=s.RGBA32UI),J===s.BYTE&&(st=s.RGBA8I),J===s.SHORT&&(st=s.RGBA16I),J===s.INT&&(st=s.RGBA32I)),E===s.RGB&&(J===s.UNSIGNED_SHORT&&gt&&(st=gt.RGB16_EXT),J===s.SHORT&&gt&&(st=gt.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(st=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(st=s.R11F_G11F_B10F)),E===s.RGBA){let at=_t?Cr:ye.getTransfer(nt);J===s.FLOAT&&(st=s.RGBA32F),J===s.HALF_FLOAT&&(st=s.RGBA16F),J===s.UNSIGNED_BYTE&&(st=at===Ee?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&gt&&(st=gt.RGBA16_EXT),J===s.SHORT&&gt&&(st=gt.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(st=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(st=s.RGB5_A1)}return(st===s.R16F||st===s.R32F||st===s.RG16F||st===s.RG32F||st===s.RGBA16F||st===s.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(N,E){let J;return N?E===null||E===In||E===ps?J=s.DEPTH24_STENCIL8:E===mn?J=s.DEPTH32F_STENCIL8:E===tr&&(J=s.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===In||E===ps?J=s.DEPTH_COMPONENT24:E===mn?J=s.DEPTH_COMPONENT32F:E===tr&&(J=s.DEPTH_COMPONENT16),J}function b(N,E){return _(N)===!0||N.isFramebufferTexture&&N.minFilter!==Re&&N.minFilter!==ke?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function R(N){let E=new WeakRef(N);n.get(N).__ref=E,f.add(E),v.register(N,E,E)}function A(N){let E=n.get(N).__ref;E!==void 0&&(f.delete(E),v.unregister(E))}function F(N){P(N.target)}function D(N){U(N.target)}function P(N){N.removeEventListener("dispose",F),A(N),z(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&d.delete(N)}function U(N){N.removeEventListener("dispose",D),A(N),L(N)}function B(){for(let N of f){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):P(E))}f.clear(),d.clear()}function z(N){let E=n.get(N);if(E.__webglInit===void 0)return;let J=N.source,pt=u.get(J);if(pt){let nt=pt[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&T(N),Object.keys(pt).length===0&&u.delete(J)}n.remove(N)}function T(N){let E=n.get(N);s.deleteTexture(E.__webglTexture);let J=N.source,pt=u.get(J);delete pt[E.__cacheKey],a.memory.textures--}function L(N){let E=n.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let J=N.depthTexture;if(J&&J.renderTarget===N&&P(J),N.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let _t=0;_t<E.__webglFramebuffer[nt].length;_t++)s.deleteFramebuffer(E.__webglFramebuffer[nt][_t]);else s.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)s.deleteFramebuffer(E.__webglFramebuffer[nt]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let pt=N.textures;for(let nt=0,_t=pt.length;nt<_t;nt++){let gt=n.get(pt[nt]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(pt[nt])}n.remove(N)}let O=0;function Y(){O=0}function H(){return O}function $(N){O=N}function ft(){let N=O;return N>=i.maxTextures&&ne("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,N}function W(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function it(N,E){let J=n.get(N);if(N.isVideoTexture&&Ie(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){let pt=N.image;if(pt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(J,N,E);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+E)}function vt(N,E){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){lt(J,N,E);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+E)}function zt(N,E){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){lt(J,N,E);return}e.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+E)}function ut(N,E){let J=n.get(N);if(N.version>0&&J.__version!==N.version){Mt(J,N,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+E)}let Rt={[vo]:s.REPEAT,[En]:s.CLAMP_TO_EDGE,[_o]:s.MIRRORED_REPEAT},Jt={[Re]:s.NEAREST,[Yo]:s.NEAREST_MIPMAP_NEAREST,[ch]:s.NEAREST_MIPMAP_LINEAR,[ke]:s.LINEAR,[hd]:s.LINEAR_MIPMAP_NEAREST,[yn]:s.LINEAR_MIPMAP_LINEAR},St={[pd]:s.NEVER,[_h]:s.ALWAYS,[md]:s.LESS,[xh]:s.LEQUAL,[gd]:s.EQUAL,[vh]:s.GEQUAL,[xd]:s.GREATER,[vd]:s.NOTEQUAL};function qt(N,E){let J=E.magFilter,pt=E.minFilter;if(E.type===mn&&E.format!==li&&E.format!==fi&&t.has("OES_texture_float_linear")===!1&&((J!==Re||pt!==Re&&pt!==Yo)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Re,pt=pt!==Re&&pt!==ke&&E.mipmaps.length>0?Yo:Re),s.texParameteri(N,s.TEXTURE_WRAP_S,Rt[E.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,Rt[E.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,Rt[E.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,Jt[J]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,Jt[pt]),E.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,St[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Re||E.minFilter!==ch&&E.minFilter!==yn||E.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function $t(N,E){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",F),R(E));let pt=E.source,nt=u.get(pt);nt===void 0&&(nt={},u.set(pt,nt));let _t=W(E);if(_t!==N.__cacheKey){nt[_t]===void 0&&(nt[_t]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,J=!0),nt[_t].usedTimes++;let gt=nt[N.__cacheKey];gt!==void 0&&(nt[N.__cacheKey].usedTimes--,gt.usedTimes===0&&T(E)),N.__cacheKey=_t,N.__webglTexture=nt[_t].texture}return J}function Z(N,E,J){return Math.floor(Math.floor(N/J)/E)}function tt(N,E,J,pt){let _t=N.updateRanges;if(_t.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,J,pt,E.data);else{_t.sort((Et,V)=>Et.start-V.start);let gt=0;for(let Et=1;Et<_t.length;Et++){let V=_t[gt],ot=_t[Et],dt=V.start+V.count,yt=Z(ot.start,E.width,4),bt=Z(V.start,E.width,4);ot.start<=dt+1&&yt===bt&&Z(ot.start+ot.count-1,E.width,4)===yt?V.count=Math.max(V.count,ot.start+ot.count-V.start):(++gt,_t[gt]=ot)}_t.length=gt+1;let st=e.getParameter(s.UNPACK_ROW_LENGTH),at=e.getParameter(s.UNPACK_SKIP_PIXELS),At=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Et=0,V=_t.length;Et<V;Et++){let ot=_t[Et],dt=Math.floor(ot.start/4),yt=Math.ceil(ot.count/4),bt=dt%E.width,Dt=Math.floor(dt/E.width),Qt=yt,ht=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(s.TEXTURE_2D,0,bt,Dt,Qt,ht,J,pt,E.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,st),e.pixelStorei(s.UNPACK_SKIP_PIXELS,at),e.pixelStorei(s.UNPACK_SKIP_ROWS,At)}}function lt(N,E,J){let pt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pt=s.TEXTURE_3D);let nt=$t(N,E),_t=E.source;e.bindTexture(pt,N.__webglTexture,s.TEXTURE0+J);let gt=n.get(_t);if(_t.version!==gt.__version||nt===!0){if(e.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ht=ye.getPrimaries(ye.workingColorSpace),ae=E.colorSpace===Li?null:ye.getPrimaries(E.colorSpace),Gt=E.colorSpace===Li||ht===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let at=M(E.image,!1,i.maxTextureSize);at=Ut(E,at);let At=r.convert(E.format,E.colorSpace),Et=r.convert(E.type),V=S(E.internalFormat,At,Et,E.normalized,E.colorSpace,E.isVideoTexture);qt(pt,E);let ot,dt=E.mipmaps,yt=E.isVideoTexture!==!0,bt=gt.__version===void 0||nt===!0,Dt=_t.dataReady,Qt=b(E,at);if(E.isDepthTexture)V=x(E.format===fi,E.type),bt&&(yt?e.texStorage2D(s.TEXTURE_2D,1,V,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,V,at.width,at.height,0,At,Et,null));else if(E.isDataTexture)if(dt.length>0){yt&&bt&&e.texStorage2D(s.TEXTURE_2D,Qt,V,dt[0].width,dt[0].height);for(let ht=0,ae=dt.length;ht<ae;ht++)ot=dt[ht],yt?Dt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,ot.width,ot.height,At,Et,ot.data):e.texImage2D(s.TEXTURE_2D,ht,V,ot.width,ot.height,0,At,Et,ot.data);E.generateMipmaps=!1}else yt?(bt&&e.texStorage2D(s.TEXTURE_2D,Qt,V,at.width,at.height),Dt&&tt(E,at,At,Et)):e.texImage2D(s.TEXTURE_2D,0,V,at.width,at.height,0,At,Et,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){yt&&bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,V,dt[0].width,dt[0].height,at.depth);for(let ht=0,ae=dt.length;ht<ae;ht++)if(ot=dt[ht],E.format!==Xe)if(At!==null)if(yt){if(Dt)if(E.layerUpdates.size>0){let Gt=Ah(ot.width,ot.height,E.format,E.type);for(let wt of E.layerUpdates){let ce=ot.data.subarray(wt*Gt/ot.data.BYTES_PER_ELEMENT,(wt+1)*Gt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,wt,ot.width,ot.height,1,At,ce)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,ot.width,ot.height,at.depth,At,ot.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ht,V,ot.width,ot.height,at.depth,0,ot.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ht,0,0,0,ot.width,ot.height,at.depth,At,Et,ot.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ht,V,ot.width,ot.height,at.depth,0,At,Et,ot.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{yt&&bt&&e.texStorage2D(s.TEXTURE_2D,Qt,V,dt[0].width,dt[0].height);for(let ht=0,ae=dt.length;ht<ae;ht++)ot=dt[ht],E.format!==Xe?At!==null?yt?Dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ht,0,0,ot.width,ot.height,At,ot.data):e.compressedTexImage2D(s.TEXTURE_2D,ht,V,ot.width,ot.height,0,ot.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Dt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,ot.width,ot.height,At,Et,ot.data):e.texImage2D(s.TEXTURE_2D,ht,V,ot.width,ot.height,0,At,Et,ot.data)}else if(E.isDataArrayTexture)if(yt){if(bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,V,at.width,at.height,at.depth),Dt)if(E.layerUpdates.size>0){let ht=Ah(at.width,at.height,E.format,E.type);for(let ae of E.layerUpdates){let Gt=at.data.subarray(ae*ht/at.data.BYTES_PER_ELEMENT,(ae+1)*ht/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ae,at.width,at.height,1,At,Et,Gt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,At,Et,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,V,at.width,at.height,at.depth,0,At,Et,at.data);else if(E.isData3DTexture)yt?(bt&&e.texStorage3D(s.TEXTURE_3D,Qt,V,at.width,at.height,at.depth),Dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,At,Et,at.data)):e.texImage3D(s.TEXTURE_3D,0,V,at.width,at.height,at.depth,0,At,Et,at.data);else if(E.isFramebufferTexture){if(bt)if(yt)e.texStorage2D(s.TEXTURE_2D,Qt,V,at.width,at.height);else{let ht=at.width,ae=at.height;for(let Gt=0;Gt<Qt;Gt++)e.texImage2D(s.TEXTURE_2D,Gt,V,ht,ae,0,At,Et,null),ht>>=1,ae>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ht=s.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==ht){ht.appendChild(at),d.add(E),ht.onpaint=ce=>{let Oe=ce.changedElements;for(let un of d)Oe.includes(un.image)&&(un.needsUpdate=!0)},ht.requestPaint();return}let ae;try{ae=ht.getElementImageDefaultSize(at)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;ht.requestPaint();return}let Gt=Math.ceil(ae.width),wt=Math.ceil(ae.height);if(Gt===0||wt===0)return;(bt||N.__width!==Gt||N.__height!==wt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Gt,wt,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=Gt,N.__height=wt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,at,{width:Gt,height:wt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(dt.length>0){if(yt&&bt){let ht=jt(dt[0]);e.texStorage2D(s.TEXTURE_2D,Qt,V,ht.width,ht.height)}for(let ht=0,ae=dt.length;ht<ae;ht++)ot=dt[ht],yt?Dt&&e.texSubImage2D(s.TEXTURE_2D,ht,0,0,At,Et,ot):e.texImage2D(s.TEXTURE_2D,ht,V,At,Et,ot);E.generateMipmaps=!1}else if(yt){if(bt){let ht=jt(at);e.texStorage2D(s.TEXTURE_2D,Qt,V,ht.width,ht.height)}Dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Et,at)}else e.texImage2D(s.TEXTURE_2D,0,V,At,Et,at);_(E)&&E.mipmapsAutoUpdate===!0&&y(pt),gt.__version=_t.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Mt(N,E,J){if(E.image.length!==6)return;let pt=$t(N,E),nt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+J);let _t=n.get(nt);if(nt.version!==_t.__version||pt===!0){e.activeTexture(s.TEXTURE0+J);let gt=ye.getPrimaries(ye.workingColorSpace),st=E.colorSpace===Li?null:ye.getPrimaries(E.colorSpace),at=E.colorSpace===Li||gt===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let At=E.isCompressedTexture||E.image[0].isCompressedTexture,Et=E.image[0]&&E.image[0].isDataTexture,V=[];for(let wt=0;wt<6;wt++)!At&&!Et?V[wt]=M(E.image[wt],!0,i.maxCubemapSize):V[wt]=Et?E.image[wt].image:E.image[wt],V[wt]=Ut(E,V[wt]);let ot=V[0],dt=r.convert(E.format,E.colorSpace),yt=r.convert(E.type),bt=S(E.internalFormat,dt,yt,E.normalized,E.colorSpace),Dt=E.isVideoTexture!==!0,Qt=_t.__version===void 0||pt===!0,ht=nt.dataReady,ae=b(E,ot);qt(s.TEXTURE_CUBE_MAP,E);let Gt;if(E.isDepthTexture){if(bt=x(E.format===fi,E.type),Qt)if(Dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,bt,ot.width,ot.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,ot.width,ot.height,0,dt,yt,null)}else if(At){Dt&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ae,bt,ot.width,ot.height);for(let wt=0;wt<6;wt++){Gt=V[wt].mipmaps;for(let ce=0;ce<Gt.length;ce++){let Oe=Gt[ce];E.format!==Xe?dt!==null?Dt?ht&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce,0,0,Oe.width,Oe.height,dt,Oe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce,bt,Oe.width,Oe.height,0,Oe.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce,0,0,Oe.width,Oe.height,dt,yt,Oe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce,bt,Oe.width,Oe.height,0,dt,yt,Oe.data)}}}else{if(Gt=E.mipmaps,Dt&&Qt){Gt.length>0&&ae++;let wt=jt(V[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ae,bt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Et){Dt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,V[wt].width,V[wt].height,dt,yt,V[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,V[wt].width,V[wt].height,0,dt,yt,V[wt].data);for(let ce=0;ce<Gt.length;ce++){let un=Gt[ce].image[wt].image;Dt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce+1,0,0,un.width,un.height,dt,yt,un.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce+1,bt,un.width,un.height,0,dt,yt,un.data)}}else{Dt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,dt,yt,V[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,bt,dt,yt,V[wt]);for(let ce=0;ce<Gt.length;ce++){let Oe=Gt[ce];Dt?ht&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce+1,0,0,dt,yt,Oe.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ce+1,bt,dt,yt,Oe.image[wt])}}}_(E)&&E.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),_t.__version=nt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function mt(N,E,J,pt,nt,_t){let gt=r.convert(J.format,J.colorSpace),st=r.convert(J.type),at=S(J.internalFormat,gt,st,J.normalized,J.colorSpace),At=n.get(E),Et=n.get(J);if(Et.__renderTarget=E,!At.__hasExternalTextures){let V=Math.max(1,E.width>>_t),ot=Math.max(1,E.height>>_t);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,_t,at,V,ot,E.depth,0,gt,st,null):e.texImage2D(nt,_t,at,V,ot,0,gt,st,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),xt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,nt,Et.__webglTexture,0,ge(E)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pt,nt,Et.__webglTexture,_t),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Yt(N,E,J){if(s.bindRenderbuffer(s.RENDERBUFFER,N),E.depthBuffer){let pt=E.depthTexture,nt=pt&&pt.isDepthTexture?pt.type:null,_t=x(E.stencilBuffer,nt),gt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(E),_t,E.width,E.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(E),_t,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,_t,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,N)}else{let pt=E.textures;for(let nt=0;nt<pt.length;nt++){let _t=pt[nt],gt=r.convert(_t.format,_t.colorSpace),st=r.convert(_t.type),at=S(_t.internalFormat,gt,st,_t.normalized,_t.colorSpace);xt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(E),at,E.width,E.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(E),at,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,at,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ht(N,E,J){let pt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(E.depthTexture);nt.__renderTarget=E;let _t=pt?E.depthTexture.image[0]:E.depthTexture.image;(!nt.__webglTexture||_t.width!==E.width||_t.height!==E.height)&&(_t.width=E.width,_t.height=E.height,E.depthTexture.needsUpdate=!0),pt?ut(E.depthTexture,0):it(E.depthTexture,0);let gt=nt.__webglTexture,st=ge(E),at=pt?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,At=E.depthTexture.format===fi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===li)xt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,at,gt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,At,at,gt,0);else if(E.depthTexture.format===fi)xt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,at,gt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,At,at,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(N){let E=n.get(N),J=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let pt=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),pt){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,pt.removeEventListener("dispose",nt)};pt.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=pt}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(J)for(let pt=0;pt<6;pt++)Ht(E.__webglFramebuffer[pt],N,pt);else N.texture.mipmaps.length>0?Ht(E.__webglFramebuffer[0],N,0):Ht(E.__webglFramebuffer,N,0);else if(J){E.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[pt]),E.__webglDepthbuffer[pt]===void 0)E.__webglDepthbuffer[pt]=s.createRenderbuffer(),Yt(E.__webglDepthbuffer[pt],N,!1);else{let nt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer[pt];s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,_t)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Yt(E.__webglDepthbuffer,N,!1);else{let nt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,_t)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function re(N,E,J){let pt=n.get(N);E!==void 0&&mt(pt.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&se(N)}function fe(N){let E=N.texture,J=n.get(N),pt=n.get(E);N.addEventListener("dispose",D),R(N);let nt=N.textures,_t=N.isWebGLCubeRenderTarget===!0,gt=nt.length>1;if(gt||(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=E.version,a.memory.textures++),_t){J.__webglFramebuffer=[];for(let st=0;st<6;st++)if(E.mipmaps.length>0){J.__webglFramebuffer[st]=[];for(let at=0;at<E.mipmaps.length;at++)J.__webglFramebuffer[st][at]=s.createFramebuffer()}else J.__webglFramebuffer[st]=s.createFramebuffer()}else{if(E.mipmaps.length>0){J.__webglFramebuffer=[];for(let st=0;st<E.mipmaps.length;st++)J.__webglFramebuffer[st]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(gt)for(let st=0,at=nt.length;st<at;st++){let At=n.get(nt[st]);At.__webglTexture===void 0&&(At.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&xt(N)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let st=0;st<nt.length;st++){let at=nt[st];J.__webglColorRenderbuffer[st]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[st]);let At=r.convert(at.format,at.colorSpace),Et=r.convert(at.type),V=S(at.internalFormat,At,Et,at.normalized,at.colorSpace,N.isXRRenderTarget===!0),ot=ge(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,V,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,J.__webglColorRenderbuffer[st])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),Yt(J.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_t){e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),qt(s.TEXTURE_CUBE_MAP,E);for(let st=0;st<6;st++)if(E.mipmaps.length>0)for(let at=0;at<E.mipmaps.length;at++)mt(J.__webglFramebuffer[st][at],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,at);else mt(J.__webglFramebuffer[st],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);_(E)?y(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let st=0,at=nt.length;st<at;st++){let At=nt[st],Et=n.get(At),V=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(V=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(V,Et.__webglTexture),qt(V,At),mt(J.__webglFramebuffer,N,At,s.COLOR_ATTACHMENT0+st,V,0),_(At)&&y(V)}e.unbindTexture()}else{let st=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(st=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,pt.__webglTexture),qt(st,E),E.mipmaps.length>0)for(let at=0;at<E.mipmaps.length;at++)mt(J.__webglFramebuffer[at],N,E,s.COLOR_ATTACHMENT0,st,at);else mt(J.__webglFramebuffer,N,E,s.COLOR_ATTACHMENT0,st,0);_(E)?y(st):E.mipmaps.length>0&&s.texParameteri(st,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&se(N)}function q(N){let E=N.textures;for(let J=0,pt=E.length;J<pt;J++){let nt=E[J];if(_(nt)&&nt.mipmapsAutoUpdate===!0){let _t=w(N),gt=n.get(nt).__webglTexture;e.bindTexture(_t,gt),y(_t),e.unbindTexture()}}}let Pe=[];function le(N){if(N.samples>0){if(xt(N)===!1){let E=N.textures,J=N.width,pt=N.height,nt=s.COLOR_BUFFER_BIT,_t=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=n.get(N),st=E.length>1;if(st)for(let At=0;At<E.length;At++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let At=0;At<E.length;At++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),st){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[At]);let Et=n.get(E[At]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Et,0)}s.blitFramebuffer(0,0,J,pt,0,0,J,pt,nt,s.NEAREST),l===!0&&(Pe.length=0,Pe.push(s.COLOR_ATTACHMENT0+At),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Pe.push(_t),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),st)for(let At=0;At<E.length;At++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,gt.__webglColorRenderbuffer[At]);let Et=n.get(E[At]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,Et,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function ge(N){return Math.min(i.maxSamples,N.samples)}function xt(N){let E=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ie(N){let E=a.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function Ut(N,E){let J=N.colorSpace,pt=N.format,nt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==os&&J!==Li&&(ye.getTransfer(J)===Ee?(pt!==Xe||nt!==Ve)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",J)),E}function jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=ft,this.resetTextureUnits=Y,this.getTextureUnits=H,this.setTextureUnits=$,this.setTexture2D=it,this.setTexture2DArray=vt,this.setTexture3D=zt,this.setTextureCube=ut,this.rebindTextures=re,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=xt,this.dispose=B}function kv(s,t){function e(n,i=Li){let r,a=ye.getTransfer(i);if(n===Ve)return s.UNSIGNED_BYTE;if(n===Jo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===$o)return s.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return s.BYTE;if(n===uh)return s.SHORT;if(n===tr)return s.UNSIGNED_SHORT;if(n===Zo)return s.INT;if(n===In)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===Ln)return s.HALF_FLOAT;if(n===ph)return s.ALPHA;if(n===mh)return s.RGB;if(n===Xe)return s.RGBA;if(n===li)return s.DEPTH_COMPONENT;if(n===fi)return s.DEPTH_STENCIL;if(n===er)return s.RED;if(n===Ko)return s.RED_INTEGER;if(n===$i)return s.RG;if(n===jo)return s.RG_INTEGER;if(n===Qo)return s.RGBA_INTEGER;if(n===ra||n===aa||n===oa||n===la)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===al||n===ol||n===ll||n===ca||n===cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ol)return r.COMPRESSED_R11_EAC;if(n===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml||n===Sl||n===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===Tl||n===Al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wl)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Cl||n===ha||n===Rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new de({vertexShader:Vv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends ci{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,p=null,u=null,f=null,v=typeof XRWebGLBinding<"u",g=new Fh,m={},M=e.getContextAttributes(),_=null,y=null,w=[],S=[],x=new Tt,b=null,R=null,A=new fn;A.viewport=new we;let F=new fn;F.viewport=new we;let D=[A,F],P=new qo,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let it=w[W];return it===void 0&&(it=new qs,w[W]=it),it.getTargetRaySpace()},this.getControllerGrip=function(W){let it=w[W];return it===void 0&&(it=new qs,w[W]=it),it.getGripSpace()},this.getHand=function(W){let it=w[W];return it===void 0&&(it=new qs,w[W]=it),it.getHandSpace()};function z(W){let it=S.indexOf(W.inputSource);if(it===-1)return;let vt=w[it];vt!==void 0&&(vt.update(W.inputSource,W.frame,c||a),vt.dispatchEvent({type:W.type,data:W.inputSource}))}function T(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",T),i.removeEventListener("inputsourceschange",L);for(let W=0;W<w.length;W++){let it=S[W];it!==null&&(S[W]=null,w[W].disconnect(it))}U=null,B=null,g.reset();for(let W in m)delete m[W];if(t.setRenderTarget(_),u=null,p=null,d=null,i=null,y=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),R!==null){let W=R.camera;W.fov=R.fov,W.zoom=R.zoom,W.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",T),i.addEventListener("inputsourceschange",L),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,zt=null,ut=null;M.depth&&(ut=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=M.stencil?fi:li,zt=M.stencil?ps:In);let Rt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Rt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new en(p.textureWidth,p.textureHeight,{format:Xe,type:Ve,depthTexture:new Kn(p.textureWidth,p.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let vt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new en(u.framebufferWidth,u.framebufferHeight,{format:Xe,type:Ve,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ft.setContext(i),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(W){for(let it=0;it<W.removed.length;it++){let vt=W.removed[it],zt=S.indexOf(vt);zt>=0&&(S[zt]=null,w[zt].disconnect(vt))}for(let it=0;it<W.added.length;it++){let vt=W.added[it],zt=S.indexOf(vt);if(zt===-1){for(let Rt=0;Rt<w.length;Rt++)if(Rt>=S.length){S.push(vt),zt=Rt;break}else if(S[Rt]===null){S[Rt]=vt,zt=Rt;break}if(zt===-1)break}let ut=w[zt];ut&&ut.connect(vt)}}function O(W,it){it===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(it.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let it=W.near,vt=W.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),P.near=F.near=A.near=it,P.far=F.far=A.far=vt,(U!==P.near||B!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,B=P.far),P.layers.mask=W.layers.mask|6,A.layers.mask=P.layers.mask&-5,F.layers.mask=P.layers.mask&-3;let zt=W.parent,ut=P.cameras;O(P,zt);for(let Rt=0;Rt<ut.length;Rt++)O(ut[Rt],zt);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&W.isPerspectiveCamera&&(R={camera:W,fov:W.fov,zoom:W.zoom}),Y(W,P,zt)};function Y(W,it,vt){vt===null?W.matrix.copy(it.matrixWorld):(W.matrix.copy(vt.matrixWorld),W.matrix.invert(),W.matrix.multiply(it.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(it.projectionMatrix),W.projectionMatrixInverse.copy(it.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Mo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(W){l=W,p!==null&&(p.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(W){return m[W]};let H=null;function $(W,it){if(h=it.getViewerPose(c||a),f=it,h!==null){let vt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let zt=!1;vt.length!==P.cameras.length&&(P.cameras.length=0,zt=!0);for(let St=0;St<vt.length;St++){let qt=vt[St],$t=null;if(u!==null)$t=u.getViewport(qt);else{let tt=d.getViewSubImage(p,qt);$t=tt.viewport,St===0&&(t.setRenderTargetTextures(y,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(y))}let Z=D[St];Z===void 0&&(Z=new fn,Z.layers.enable(St),Z.viewport=new we,D[St]=Z),Z.matrix.fromArray(qt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(qt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set($t.x,$t.y,$t.width,$t.height),St===0&&(P.matrix.copy(Z.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),zt===!0&&P.cameras.push(Z)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let St=d.getDepthInformation(vt[0]);St&&St.isValid&&St.texture&&g.init(St,i.renderState)}if(ut&&ut.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let St=0;St<vt.length;St++){let qt=vt[St].camera;if(qt){let $t=m[qt];$t||($t=new kr,m[qt]=$t);let Z=d.getCameraImage(qt);$t.sourceTexture=Z}}}}for(let vt=0;vt<w.length;vt++){let zt=S[vt],ut=w[vt];zt!==null&&ut!==void 0&&ut.update(zt,it,c||a)}H&&H(W,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),f=null}let ft=new Qd;ft.setAnimationLoop($),this.setAnimationLoop=function(W){H=W},this.dispose=function(){}}},Hv=new ie,hf=new oe;hf.set(-1,0,0,0,1,0,0,0,1);function Wv(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,bh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,M,_,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&u(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),f(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),_=M.envMap,y=M.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(hf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Xv(s,t,e,n){let i={},r={};function a(M,_){let y=_.program;n.uniformBlockBinding(M,y,i[M.id])}function o(M,_){let y=i[M.id];y===void 0&&(f(M),y=l(M),i[M.id]=y,M.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(M,w);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let _=s.createBuffer(),y=M.__size,w=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(M){let _=i[M.id],y=M.uniforms,w=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,x=y.length;S<x;S++){let b=y[S];if(Array.isArray(b))for(let R=0,A=b.length;R<A;R++)h(b[R],S,R,w);else h(b,S,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,_,y,w){if(p(M,_,y,w)===!0){let S=M.__offset,x=M.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let A=x[R],F=v(A,!0);d(A,M.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,M.__data)}}function d(M,_,y){typeof M=="number"||typeof M=="boolean"?_[y]=M:M.isMatrix3?(_[y]=M.elements[0],_[y+1]=M.elements[1],_[y+2]=M.elements[2],_[y+3]=0,_[y+4]=M.elements[3],_[y+5]=M.elements[4],_[y+6]=M.elements[5],_[y+7]=0,_[y+8]=M.elements[6],_[y+9]=M.elements[7],_[y+10]=M.elements[8],_[y+11]=0):ArrayBuffer.isView(M)?_.set(M.subarray(0,_.length-y),y):M.toArray(_,y)}function p(M,_,y,w){let S=M.value,x=_+"_"+y;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let b=w[x],R=!1;for(let A=0;A<S.length;A++)u(S[A],b,A)===!0&&(R=!0);return R}return u(S,w,x)}function u(M,_,y){if(_[y]===void 0)return typeof M=="number"||typeof M=="boolean"?_[y]=M:ArrayBuffer.isView(M)?_[y]=M.slice():_[y]=M.clone(),!0;{let w=_[y];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return _[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function f(M){let _=M.uniforms,y=0,w=16;for(let x=0,b=_.length;x<b;x++){let R=Array.isArray(_[x])?_[x]:[_[x]];for(let A=0,F=R.length;A<F;A++){let D=R[A],P=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(_[x])||Array.isArray(D.value),B=y;for(let T=0,L=P.length;T<L;T++){let O=P[T],Y=v(O,U),H=y%w,$=H%Y.boundary,ft=H+$;y+=$,ft!==0&&w-ft<Y.storage&&(y+=w-ft),T===0&&(B=y),y+=Y.storage}let z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new z((y-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let S=y%w;return S>0&&(y+=w-S),M.__size=y,M.__cache={},this}function v(M,_){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",M),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(M){let _=M.target;_.removeEventListener("dispose",g),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:o,dispose:m}}var qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function Yv(){return pi===null&&(pi=new Ci(qv,16,16,$i,Ln),pi.name="DFG_LUT",pi.minFilter=ke,pi.magFilter=ke,pi.wrapS=En,pi.wrapT=En,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Fl=class{constructor(t={}){let{canvas:e=yd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Ve}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let v=u,g=new Set([Qo,jo,Ko]),m=new Set([Ve,In,tr,ps,Jo,$o]),M=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,F=!1,D=null,P=null,U=null,B=null;this._outputColorSpace=dn;let z=0,T=0,L=null,O=-1,Y=null,H=new we,$=new we,ft=null,W=new ve(0),it=0,vt=e.width,zt=e.height,ut=1,Rt=null,Jt=null,St=new we(0,0,vt,zt),qt=new we(0,0,vt,zt),$t=!1,Z=new Pi,tt=new Ao,lt=!1,Mt=!1,mt=new ie,Yt=new G,Ht=new we,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function fe(){return L===null?ut:1}let q=n;function Pe(C,X){return e.getContext(C,X)}let le,ge,xt,Ie,Ut,jt,N,E,J,pt,nt,_t,gt,st,at,At,Et,V,ot,dt,yt,bt,Dt;try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),q===null){let X="webgl2";if(q=Pe(X,C),q===null)throw Pe(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(C){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),ee("WebGLRenderer: "+C.message),C}function Qt(){le=new sx(q),le.init(),yt=new kv(q,le),ge=new Yg(q,le,t,yt),xt=new Bv(q,le),ge.reversedDepthBuffer&&p&&xt.buffers.depth.setReversed(!0),P=q.createFramebuffer(),U=q.createFramebuffer(),B=q.createFramebuffer(),Ie=new ox(q),Ut=new wv,jt=new zv(q,le,xt,Ut,ge,yt,Ie),N=new ix(A),E=new am(q),bt=new Xg(q,E),J=new rx(q,E,Ie,bt),pt=new cx(q,J,E,bt,Ie),V=new lx(q,ge,jt),at=new Zg(Ut),nt=new bv(A,N,le,ge,bt,at),_t=new Wv(A,Ut),gt=new Av,st=new Lv(le),Et=new Wg(A,N,xt,pt,f,l),At=new Ov(A,pt,ge),Dt=new Xv(q,Ie,ge,xt),ot=new qg(q,le,Ie),dt=new ax(q,le,Ie),Ie.programs=nt.programs,A.capabilities=ge,A.extensions=le,A.properties=Ut,A.renderLists=gt,A.shadowMap=At,A.state=xt,A.info=Ie}v!==Ve&&(R=new ux(v,e.width,e.height,o,i,r));let ht=new Oh(A,q);this.xr=ht,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let C=le.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=le.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(C){C===void 0||C===ut||(ut=C,this.setSize(vt,zt,!1))},this.getSize=function(C){return C.set(vt,zt)},this.setSize=function(C,X,et=!0){if(ht.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=C,zt=X,e.width=Math.floor(C*ut),e.height=Math.floor(X*ut),et===!0&&(e.style.width=C+"px",e.style.height=X+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(vt*ut,zt*ut).floor()},this.setDrawingBufferSize=function(C,X,et){vt=C,zt=X,ut=et,e.width=Math.floor(C*et),e.height=Math.floor(X*et),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(v===Ve){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(H)},this.getViewport=function(C){return C.copy(St)},this.setViewport=function(C,X,et,K){C.isVector4?St.set(C.x,C.y,C.z,C.w):St.set(C,X,et,K),xt.viewport(H.copy(St).multiplyScalar(fe()).round())},this.getScissor=function(C){return C.copy(qt)},this.setScissor=function(C,X,et,K){C.isVector4?qt.set(C.x,C.y,C.z,C.w):qt.set(C,X,et,K),xt.scissor($.copy(qt).multiplyScalar(fe()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(C){xt.setScissorTest($t=C)},this.setOpaqueSort=function(C){Rt=C},this.setTransparentSort=function(C){Jt=C},this.getClearColor=function(C){return C.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,et=!0){let K=0;if(C){let Q=!1;if(L!==null){let Pt=L.texture.format;Q=g.has(Pt)}if(Q){let Pt=L.texture.type,Xt=m.has(Pt),Ct=Et.getClearColor(),I=Et.getClearAlpha(),k=Ct.r,j=Ct.g,rt=Ct.b;Xt?(M[0]=k,M[1]=j,M[2]=rt,M[3]=I,q.clearBufferuiv(q.COLOR,0,M)):(_[0]=k,_[1]=j,_[2]=rt,_[3]=I,q.clearBufferiv(q.COLOR,0,_))}else K|=q.COLOR_BUFFER_BIT}X&&(K|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(K|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&q.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),R!==null&&R.dispose(),Et.dispose(),gt.dispose(),st.dispose(),jt.dispose(),Ut.dispose(),N.dispose(),pt.dispose(),J.dispose(),bt.dispose(),Dt.dispose(),nt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",bs),ht.removeEventListener("sessionend",Ca),Mi.stop()};function ae(C){C.preventDefault(),yh("WebGLRenderer: Context Lost."),F=!0}function Gt(){yh("WebGLRenderer: Context Restored."),F=!1;let C=Ie.autoReset,X=At.enabled,et=At.autoUpdate,K=At.needsUpdate,Q=At.type;Qt(),Ie.autoReset=C,At.enabled=X,At.autoUpdate=et,At.needsUpdate=K,At.type=Q}function wt(C){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ce(C){let X=C.target;X.removeEventListener("dispose",ce),Oe(X)}function Oe(C){un(C),Ut.remove(C)}function un(C){let X=Ut.get(C).programs;X!==void 0&&(X.forEach(function(et){nt.releaseProgram(et)}),(C.isShaderMaterial||C.isNodeMaterial)&&nt.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,et,K,Q,Pt){X===null&&(X=se);let Xt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ct=ts(C,X,et,K,Q);xt.setMaterial(K,Xt);let I=et.index,k=1;if(K.wireframe===!0){if(I=J.getWireframeAttribute(et),I===void 0)return;k=2}let j=et.drawRange,rt=et.attributes.position,ct=j.start*k,Ft=(j.start+j.count)*k;Pt!==null&&(ct=Math.max(ct,Pt.start*k),Ft=Math.min(Ft,(Pt.start+Pt.count)*k)),I!==null?(ct=Math.max(ct,0),Ft=Math.min(Ft,I.count)):rt!=null&&(ct=Math.max(ct,0),Ft=Math.min(Ft,rt.count));let Vt=Ft-ct;if(Vt<0||Vt===1/0)return;bt.setup(Q,K,Ct,et,I);let It,Wt=ot;if(I!==null&&(It=E.get(I),Wt=dt,Wt.setIndex(It)),Q.isMesh)K.wireframe===!0?(xt.setLineWidth(K.wireframeLinewidth*fe()),Wt.setMode(q.LINES)):Wt.setMode(q.TRIANGLES);else if(Q.isLine){let he=K.linewidth;he===void 0&&(he=1),xt.setLineWidth(he*fe()),Q.isLineSegments?Wt.setMode(q.LINES):Q.isLineLoop?Wt.setMode(q.LINE_LOOP):Wt.setMode(q.LINE_STRIP)}else Q.isPoints?Wt.setMode(q.POINTS):Q.isSprite&&Wt.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Wt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let he=Q._multiDrawStarts,kt=Q._multiDrawCounts,Je=Q._multiDrawCount,be=I?E.get(I).bytesPerElement:1,ii=Ut.get(K).currentProgram.getUniforms();for(let Qe=0;Qe<Je;Qe++)ii.setValue(q,"_gl_DrawID",Qe),Wt.render(he[Qe]/be,kt[Qe])}else if(Q.isInstancedMesh)Wt.renderInstances(ct,Vt,Q.count);else if(et.isInstancedBufferGeometry){let he=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,kt=Math.min(et.instanceCount,he);Wt.renderInstances(ct,Vt,kt)}else Wt.render(ct,Vt)};function Te(C,X,et,K){D!==null&&C.isNodeMaterial&&D.setObject(K,C),lt===!0&&at.setState(C,et,!1),C.transparent===!0&&C.side===me&&C.forceSinglePass===!1?(C.side=nn,C.needsUpdate=!0,Qi(C,X,K),C.side=ui,C.needsUpdate=!0,Qi(C,X,K),C.side=me):Qi(C,X,K)}this.compile=function(C,X,et=null){et===null&&(et=C),D!==null&&D.renderStart(C,X,et),S=st.get(et),S.init(X),b.push(S),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),C!==et&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Mt=this.localClippingEnabled,lt=at.init(this.clippingPlanes,Mt),lt===!0&&at.setGlobalState(this.clippingPlanes,X),D!==null&&At.render(S.state.shadowsArray,et,X);let K=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Pt=Q.material;if(Pt)if(Array.isArray(Pt))for(let Xt=0;Xt<Pt.length;Xt++){let Ct=Pt[Xt];Te(Ct,et,X,Q),K.add(Ct)}else Te(Pt,et,X,Q),K.add(Pt)}),S=b.pop(),D!==null&&D.renderEnd(),K},this.compileAsync=function(C,X,et=null){let K=this.compile(C,X,et);return new Promise(Q=>{function Pt(){if(K.forEach(function(Xt){let I=Ut.get(Xt).currentProgram;(I===void 0||I.isReady())&&K.delete(Xt)}),K.size===0){Q(C);return}setTimeout(Pt,10)}le.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Ss=null;function Gn(C){Ss&&Ss(C)}function bs(){Mi.stop()}function Ca(){Mi.start()}let Mi=new Qd;Mi.setAnimationLoop(Gn),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(C){Ss=C,ht.setAnimationLoop(C),C===null?Mi.stop():Mi.start()},ht.addEventListener("sessionstart",bs),ht.addEventListener("sessionend",Ca),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;D!==null&&D.renderStart(C,X);let et=ht.enabled===!0&&ht.isPresenting===!0,K=R!==null&&(L===null||et)&&R.begin(A,L);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(X),X=ht.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,X,L),S=st.get(C,b.length),S.init(X),S.state.textureUnits=jt.getTextureUnits(),b.push(S),mt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?tt.setFromArrayCamera(X):Z.setFromProjectionMatrix(mt,zn,X.reversedDepth),Mt=this.localClippingEnabled,lt=at.init(this.clippingPlanes,Mt),w=gt.get(C,x.length),w.init(),x.push(w),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Xt=A.xr.getDepthSensingMesh();Xt!==null&&mr(Xt,X,-1/0,A.sortObjects)}mr(C,X,0,A.sortObjects),w.finish(),D!==null&&D.updateLights(S.state.lightsArray),A.sortObjects===!0&&w.sort(Rt,Jt),re=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,re&&Et.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),lt===!0&&at.beginShadows();let Q=S.state.shadowsArray;if(At.render(Q,C,X),lt===!0&&at.endShadows(),(K&&R.hasRenderPass())===!1){let Xt=w.opaque,Ct=w.transmissive;if(S.setupLights(),X.isArrayCamera){let I=X.cameras;if(Ct.length>0)for(let k=0,j=I.length;k<j;k++){let rt=I[k];gr(Xt,Ct,C,rt)}re&&Et.render(C);for(let k=0,j=I.length;k<j;k++){let rt=I[k];Ra(w,C,rt,rt.viewport)}}else Ct.length>0&&gr(Xt,Ct,C,X),re&&Et.render(C),Ra(w,C,X)}L!==null&&T===0&&(jt.updateMultisampleRenderTarget(L),jt.updateRenderTargetMipmap(L)),K&&R.end(A),C.isScene===!0&&C.onAfterRender(A,C,X),bt.resetDefaultState(),O=-1,Y=null,b.pop(),b.length>0?(S=b[b.length-1],jt.setTextureUnits(S.state.textureUnits),lt===!0&&at.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,D!==null&&D.renderEnd()};function mr(C,X,et,K){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Xt=X.isArrayCamera?tt:Z;if(!C.frustumCulled||C.intersectsFrustum(Xt)){K&&Ht.setFromMatrixPosition(C.matrixWorld).applyMatrix4(mt);let Ct=pt.update(C),I=C.material;I.visible&&w.push(C,Ct,I,et,Ht.z,null,X)}}else if(C.isMesh||C.isLine||C.isPoints){let Xt=X.isArrayCamera?tt:Z;if(!C.frustumCulled||C.intersectsFrustum(Xt)){let Ct=pt.update(C),I=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ht.copy(C.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ht.copy(Ct.boundingSphere.center)),Ht.applyMatrix4(C.matrixWorld).applyMatrix4(mt)),Array.isArray(I)){let k=Ct.groups;for(let j=0,rt=k.length;j<rt;j++){let ct=k[j],Ft=I[ct.materialIndex];Ft&&Ft.visible&&w.push(C,Ct,Ft,et,Ht.z,ct,X)}}else I.visible&&w.push(C,Ct,I,et,Ht.z,null,X)}}}let Pt=C.children;for(let Xt=0,Ct=Pt.length;Xt<Ct;Xt++)mr(Pt[Xt],X,et,K)}function Ra(C,X,et,K){let{opaque:Q,transmissive:Pt,transparent:Xt}=C;S.setupLightsView(et),lt===!0&&at.setGlobalState(A.clippingPlanes,et),K&&xt.viewport(H.copy(K)),Q.length>0&&ws(Q,X,et),Pt.length>0&&ws(Pt,X,et),Xt.length>0&&ws(Xt,X,et),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function gr(C,X,et,K){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[K.id]===void 0){let ct=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[K.id]=new en(1,1,{generateMipmaps:!0,type:ct?Ln:Ve,minFilter:yn,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Pt=S.state.transmissionRenderTarget[K.id],Xt=K.viewport||H;Pt.setSize(Xt.z*A.transmissionResolutionScale,Xt.w*A.transmissionResolutionScale);let Ct=A.getRenderTarget(),I=A.getActiveCubeFace(),k=A.getActiveMipmapLevel();A.setRenderTarget(Pt),A.getClearColor(W),it=A.getClearAlpha(),it<1&&A.setClearColor(16777215,.5),A.clear(),re&&Et.render(et);let j=A.toneMapping;A.toneMapping=di;let rt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),S.setupLightsView(K),lt===!0&&at.setGlobalState(A.clippingPlanes,K),ws(C,et,K),jt.updateMultisampleRenderTarget(Pt),jt.updateRenderTargetMipmap(Pt),le.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Ft=0,Vt=X.length;Ft<Vt;Ft++){let It=X[Ft],{object:Wt,geometry:he,material:kt,group:Je}=It;if(kt.side===me&&Wt.layers.test(K.layers)){let be=kt.side;kt.side=nn,kt.needsUpdate=!0,Pa(Wt,et,K,he,kt,Je),kt.side=be,kt.needsUpdate=!0,ct=!0}}ct===!0&&(jt.updateMultisampleRenderTarget(Pt),jt.updateRenderTargetMipmap(Pt))}A.setRenderTarget(Ct,I,k),A.setClearColor(W,it),rt!==void 0&&(K.viewport=rt),A.toneMapping=j}function ws(C,X,et){let K=X.isScene===!0?X.overrideMaterial:null;for(let Q=0,Pt=C.length;Q<Pt;Q++){let Xt=C[Q],{object:Ct,geometry:I,group:k}=Xt,j=Xt.material;j.allowOverride===!0&&K!==null&&(j=K),Ct.layers.test(et.layers)&&Pa(Ct,X,et,I,j,k)}}function Pa(C,X,et,K,Q,Pt){D!==null&&Q.isNodeMaterial&&D.setObject(C,Q),C.onBeforeRender(A,X,et,K,Q,Pt),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(A,X,et,K,C,Pt),Q.transparent===!0&&Q.side===me&&Q.forceSinglePass===!1?(Q.side=nn,Q.needsUpdate=!0,A.renderBufferDirect(et,X,K,Q,C,Pt),Q.side=ui,Q.needsUpdate=!0,A.renderBufferDirect(et,X,K,Q,C,Pt),Q.side=me):A.renderBufferDirect(et,X,K,Q,C,Pt),C.onAfterRender(A,X,et,K,Q,Pt)}function Ia(C){let X=0;for(let et of C)et.texture!==null&&X++;return X}function Qi(C,X,et){X.isScene!==!0&&(X=se);let K=Ut.get(C),Q=S.state.lights,Pt=S.state.shadowsArray,Xt=Q.state.version,Ct=nt.getParameters(C,Q.state,Pt,X,et,S.state.lightProbeGridArray),I=nt.getProgramCacheKey(Ct),k=K.programs;K.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,K.fog=X.fog;let j=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;K.envMap=N.get(C.envMap||K.environment,j),K.envMapRotation=K.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,k===void 0&&(C.addEventListener("dispose",ce),k=new Map,K.programs=k,K.programVariants=new Map);let rt=k.get(I);if(rt!==void 0){if(K.currentProgram===rt&&K.lightsStateVersion===Xt)return xr(C,Ct),rt}else Ct.uniforms=nt.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,et,Ct),C.onBeforeCompile(Ct,A),rt=nt.acquireProgram(Ct,I),k.set(I,rt),K.uniforms=Ct.uniforms;let ct=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ct.clippingPlanes=at.uniform),xr(C,Ct),K.needsLights=dc(C),K.lightsStateVersion=Xt,K.needsLights&&(ct.ambientLightColor.value=Q.state.ambient,ct.sunLights.value=Q.state.sun,ct.sunLightShadows.value=Q.state.sunShadow,ct.directionalLights.value=Q.state.directional,ct.directionalLightShadows.value=Q.state.directionalShadow,ct.spotLights.value=Q.state.spot,ct.spotLightShadows.value=Q.state.spotShadow,ct.rectAreaLights.value=Q.state.rectArea,ct.ltc_1.value=Q.state.rectAreaLTC1,ct.ltc_2.value=Q.state.rectAreaLTC2,ct.pointLights.value=Q.state.point,ct.pointLightShadows.value=Q.state.pointShadow,ct.hemisphereLights.value=Q.state.hemi,ct.sunShadowMatrix.value=Q.state.sunShadowMatrix,ct.sunShadowCascade.value=Q.state.sunShadowCascade,ct.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ct.spotLightMatrix.value=Q.state.spotLightMatrix,ct.spotLightMap.value=Q.state.spotLightMap,ct.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=Ia(S.state.lightProbeGridArray),K.currentProgram=rt,K.uniformsList=null,rt}function uc(C,X,et,K,Q){let Pt=Ut.get(C),Xt=Pt.currentProgram.id+","+K+","+Q,Ct=Pt.programVariants.get(Xt);return Ct===void 0?(Ct=Qi(C,X,et),Pt.programVariants.set(Xt,Ct)):(Pt.currentProgram=Ct,Pt.uniformsList=null,Pt.outputColorSpace=K,Pt.toneMapping=Q),Ct}function Ts(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=ir.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function xr(C,X){let et=Ut.get(C);et.outputColorSpace=X.outputColorSpace,et.batching=X.batching,et.batchingColor=X.batchingColor,et.instancing=X.instancing,et.instancingColor=X.instancingColor,et.instancingMorph=X.instancingMorph,et.skinning=X.skinning,et.morphTargets=X.morphTargets,et.morphNormals=X.morphNormals,et.morphColors=X.morphColors,et.morphTargetsCount=X.morphTargetsCount,et.numClippingPlanes=X.numClippingPlanes,et.numIntersection=X.numClipIntersection,et.vertexAlphas=X.vertexAlphas,et.vertexTangents=X.vertexTangents,et.toneMapping=X.toneMapping}function ts(C,X,et,K,Q){X.isScene!==!0&&(X=se),jt.resetTextureUnits();let Pt=X.fog,Xt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?X.environment:null,Ct=L===null?A.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ye.workingColorSpace,I=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,k=N.get(K.envMap||Xt,I),j=K.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,rt=!!et.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ct=!!et.morphAttributes.position,Ft=!!et.morphAttributes.normal,Vt=!!et.morphAttributes.color,It=di;K.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(It=A.toneMapping);let Wt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,he=Wt!==void 0?Wt.length:0,kt=Ut.get(K),Je=S.state.lights;if(lt===!0&&(Mt===!0||C!==Y)){let Le=C===Y&&K.id===O;at.setState(K,C,Le)}let be=!1,ii=!1;K.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==Je.state.version||Q.isBatchedMesh&&kt.batching===!1||!Q.isBatchedMesh&&kt.batching===!0||Q.isBatchedMesh&&kt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&kt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&kt.instancing===!1||!Q.isInstancedMesh&&kt.instancing===!0||Q.isSkinnedMesh&&kt.skinning===!1||!Q.isSkinnedMesh&&kt.skinning===!0||Q.isInstancedMesh&&kt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&kt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&kt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&kt.instancingMorph===!1&&Q.morphTexture!==null||kt.envMap!==k||K.fog===!0&&kt.fog!==Pt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==at.numPlanes||kt.numIntersection!==at.numIntersection)||kt.vertexAlphas!==j||kt.vertexTangents!==rt||kt.morphTargets!==ct||kt.morphNormals!==Ft||kt.morphColors!==Vt||kt.morphTargetsCount!==he||kt.numLightProbeGrids!==Ia(S.state.lightProbeGridArray)?be=!0:(kt.outputColorSpace!==Ct||kt.toneMapping!==It)&&(ii=!0):(be=!0,kt.__version=K.version);let Qe=kt.currentProgram;(be===!0||ii===!0)&&(Qe=ii===!0?uc(K,X,Q,Ct,It):Qi(K,X,Q),D&&K.isNodeMaterial&&D.onUpdateProgram(K,Qe,kt));let es=!1,Fn=!1,On=!1,_e=Qe.getUniforms(),ze=kt.uniforms;if(xt.useProgram(Qe.program)&&(es=!0,Fn=!0,On=!0),K.id!==O&&(O=K.id,Fn=!0),es||Y!==C){xt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),_e.setValue(q,"projectionMatrix",C.projectionMatrix),_e.setValue(q,"viewMatrix",C.matrixWorldInverse);let $e=_e.map.cameraPosition;$e!==void 0&&$e.setValue(q,Yt.setFromMatrixPosition(C.matrixWorld)),ge.logarithmicDepthBuffer&&_e.setValue(q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&_e.setValue(q,"isOrthographic",C.isOrthographicCamera===!0),Y!==C&&(Y=C,Fn=!0,On=!0)}if(kt.needsLights&&(Je.state.sunShadowMap.length>0&&_e.setValue(q,"sunShadowMap",Je.state.sunShadowMap,jt),Je.state.directionalShadowMap.length>0&&_e.setValue(q,"directionalShadowMap",Je.state.directionalShadowMap,jt),Je.state.spotShadowMap.length>0&&_e.setValue(q,"spotShadowMap",Je.state.spotShadowMap,jt),Je.state.pointShadowMap.length>0&&_e.setValue(q,"pointShadowMap",Je.state.pointShadowMap,jt)),Q.isSkinnedMesh){_e.setOptional(q,Q,"bindMatrix"),_e.setOptional(q,Q,"bindMatrixInverse");let Le=Q.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),_e.setValue(q,"boneTexture",Le.boneTexture,jt))}Q.isBatchedMesh&&(_e.setOptional(q,Q,"batchingTexture"),_e.setValue(q,"batchingTexture",Q._matricesTexture,jt),_e.setOptional(q,Q,"batchingIdTexture"),_e.setValue(q,"batchingIdTexture",Q._indirectTexture,jt),_e.setOptional(q,Q,"batchingColorTexture"),Q._colorsTexture!==null&&_e.setValue(q,"batchingColorTexture",Q._colorsTexture,jt));let Hn=et.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&V.update(Q,et,Qe),(Fn||kt.receiveShadow!==Q.receiveShadow)&&(kt.receiveShadow=Q.receiveShadow,_e.setValue(q,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&X.environment!==null&&(ze.envMapIntensity.value=X.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=Yv()),Fn){if(_e.setValue(q,"toneMappingExposure",A.toneMappingExposure),kt.needsLights&&As(ze,On),Pt&&K.fog===!0&&_t.refreshFogUniforms(ze,Pt),_t.refreshMaterialUniforms(ze,K,ut,zt,S.state.transmissionRenderTarget[C.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Le=y,$e=0;for(let si of S.state.lightProbeGridArray)si.texture!==null&&(Le.textures[$e]=si.texture,Le.min[$e]=si.boundingBox.min,Le.max[$e]=si.boundingBox.max,Le.resolution[$e]=si.resolution,Le.intensity[$e]=si.intensity,$e++);for(let si in Le)Le[si].length=$e;ze.probesSH.value=Le.textures,ze.probesMin.value=Le.min,ze.probesMax.value=Le.max,ze.probesResolution.value=Le.resolution,ze.probesIntensity.value=Le.intensity}ir.upload(q,Ts(kt),ze,jt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ir.upload(q,Ts(kt),ze,jt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&_e.setValue(q,"center",Q.center),_e.setValue(q,"modelViewMatrix",Q.modelViewMatrix),_e.setValue(q,"normalMatrix",Q.normalMatrix),_e.setValue(q,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){let Le=K.uniformsGroups;for(let $e=0,si=Le.length;$e<si;$e++){let au=Le[$e];Dt.update(au,Qe),Dt.bind(au,Qe)}}return Qe}function As(C,X){C.ambientLightColor.needsUpdate=X,C.sunLights.needsUpdate=X,C.sunLightShadows.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function dc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,X,et){let K=Ut.get(C);K.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ut.get(C.texture).__webglTexture=X,Ut.get(C.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:et,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let et=Ut.get(C);et.__webglFramebuffer=X,et.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,et=0){L=C,z=X,T=et;let K=null,Q=!1,Pt=!1;if(C){let Ct=Ut.get(C);if(Ct.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(q.FRAMEBUFFER,Ct.__webglFramebuffer),H.copy(C.viewport),$.copy(C.scissor),ft=C.scissorTest,xt.viewport(H),xt.scissor($),xt.setScissorTest(ft),O=-1;return}else if(Ct.__webglFramebuffer===void 0)jt.setupRenderTarget(C);else if(Ct.__hasExternalTextures)jt.rebindTextures(C,Ut.get(C.texture).__webglTexture,Ut.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let j=C.depthTexture;if(Ct.__boundDepthTexture!==j){if(j!==null&&Ut.has(j)&&(C.width!==j.image.width||C.height!==j.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(C)}}let I=C.texture;(I.isData3DTexture||I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Pt=!0);let k=Ut.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(k[X])?K=k[X][et]:K=k[X],Q=!0):C.samples>0&&jt.useMultisampledRTT(C)===!1?K=Ut.get(C).__webglMultisampledFramebuffer:Array.isArray(k)?K=k[et]:K=k,H.copy(C.viewport),$.copy(C.scissor),ft=C.scissorTest}else H.copy(St).multiplyScalar(ut).round(),$.copy(qt).multiplyScalar(ut).round(),ft=$t;if(et!==0&&(K=P),xt.bindFramebuffer(q.FRAMEBUFFER,K)&&xt.drawBuffers(C,K),xt.viewport(H),xt.scissor($),xt.setScissorTest(ft),Q){let Ct=Ut.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ct.__webglTexture,et)}else if(Pt){let Ct=X;for(let I=0;I<C.textures.length;I++){let k=Ut.get(C.textures[I]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+I,k.__webglTexture,et,Ct)}}else if(C!==null&&et!==0){let Ct=Ut.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ct.__webglTexture,et)}O=-1};function Es(C){let X=Ut.get(C);return(X.__readFormat!==C.format||X.__readType!==C.type)&&(X.__readFormat=C.format,X.__readType=C.type,X.__formatReadable=ge.textureFormatReadable(C.format),X.__typeReadable=ge.textureTypeReadable(C.type)),X}this.readRenderTargetPixels=function(C,X,et,K,Q,Pt,Xt,Ct=0){if(!(C&&C.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let I=Ut.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xt!==void 0&&(I=I[Xt]),Array.isArray(I)&&(I=I[0]),I){let k=xt.getBoundFramebuffer(q.READ_FRAMEBUFFER);xt.bindFramebuffer(q.READ_FRAMEBUFFER,I);try{let j=C.textures[Ct],rt=j.format,ct=j.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ct);let Ft=Es(j);if(Ft.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-K&&et>=0&&et<=C.height-Q&&q.readPixels(X,et,K,Q,yt.convert(rt),yt.convert(ct),Pt)}finally{xt.bindFramebuffer(q.READ_FRAMEBUFFER,k)}}},this.readRenderTargetPixelsAsync=async function(C,X,et,K,Q,Pt,Xt,Ct=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let I=Ut.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xt!==void 0&&(I=I[Xt]),Array.isArray(I)&&(I=I[0]),I)if(X>=0&&X<=C.width-K&&et>=0&&et<=C.height-Q){let k=xt.getBoundFramebuffer(q.READ_FRAMEBUFFER);xt.bindFramebuffer(q.READ_FRAMEBUFFER,I);let j=C.textures[Ct],rt=j.format,ct=j.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ct);let Ft=Es(j);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Vt),q.bufferData(q.PIXEL_PACK_BUFFER,Pt.byteLength,q.STREAM_READ),q.readPixels(X,et,K,Q,yt.convert(rt),yt.convert(ct),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(q.READ_FRAMEBUFFER,k);let It=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Sd(q,It,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Vt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Pt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Vt),q.deleteSync(It),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,et=0){let K=Math.pow(2,-et),Q=Math.floor(C.image.width*K),Pt=Math.floor(C.image.height*K),Xt=X!==null?X.x:0,Ct=X!==null?X.y:0;jt.setTexture2D(C,0),xt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,et,0,0,Xt,Ct,Q,Pt),xt.unbindTexture()},this.copyTextureToTexture=function(C,X,et=null,K=null,Q=0,Pt=0){let Xt,Ct,I,k,j,rt,ct,Ft,Vt,It=C.isCompressedTexture?C.mipmaps[Pt]:C.image;if(et!==null)Xt=et.max.x-et.min.x,Ct=et.max.y-et.min.y,I=et.isBox3?et.max.z-et.min.z:1,k=et.min.x,j=et.min.y,rt=et.isBox3?et.min.z:0;else{let _e=Math.pow(2,-Q);Xt=Math.floor(C.width*_e),Ct=Math.floor(C.height*_e),C.isDataArrayTexture?I=It.depth:C.isData3DTexture?I=Math.floor(It.depth*_e):I=1,k=0,j=0,rt=0}K!==null?(ct=K.x,Ft=K.y,Vt=K.z):(ct=0,Ft=0,Vt=0);let Wt=yt.convert(X.format),he=yt.convert(X.type),kt;X.isData3DTexture?(jt.setTexture3D(X,0),kt=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(jt.setTexture2DArray(X,0),kt=q.TEXTURE_2D_ARRAY):(jt.setTexture2D(X,0),kt=q.TEXTURE_2D),xt.activeTexture(q.TEXTURE0),xt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),xt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),xt.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);let Je=xt.getParameter(q.UNPACK_ROW_LENGTH),be=xt.getParameter(q.UNPACK_IMAGE_HEIGHT),ii=xt.getParameter(q.UNPACK_SKIP_PIXELS),Qe=xt.getParameter(q.UNPACK_SKIP_ROWS),es=xt.getParameter(q.UNPACK_SKIP_IMAGES);xt.pixelStorei(q.UNPACK_ROW_LENGTH,It.width),xt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,It.height),xt.pixelStorei(q.UNPACK_SKIP_PIXELS,k),xt.pixelStorei(q.UNPACK_SKIP_ROWS,j),xt.pixelStorei(q.UNPACK_SKIP_IMAGES,rt);let Fn=C.isDataArrayTexture||C.isData3DTexture,On=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let _e=Ut.get(C),ze=Ut.get(X),Hn=Ut.get(_e.__renderTarget),Le=Ut.get(ze.__renderTarget);xt.bindFramebuffer(q.READ_FRAMEBUFFER,Hn.__webglFramebuffer),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let $e=0;$e<I;$e++)Fn&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ut.get(C).__webglTexture,Q,rt+$e),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ut.get(X).__webglTexture,Pt,Vt+$e)),q.blitFramebuffer(k,j,k+Xt,j+Ct,ct,Ft,ct+Xt,Ft+Ct,q.DEPTH_BUFFER_BIT,q.NEAREST);xt.bindFramebuffer(q.READ_FRAMEBUFFER,null),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||Ut.has(C)){let _e=Ut.get(C),ze=Ut.get(X);xt.bindFramebuffer(q.READ_FRAMEBUFFER,U),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,B);for(let Hn=0;Hn<I;Hn++)Fn?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,_e.__webglTexture,Q,rt+Hn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,_e.__webglTexture,Q),On?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ze.__webglTexture,Pt,Vt+Hn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ze.__webglTexture,Pt),Q!==0?q.blitFramebuffer(k,j,k+Xt,j+Ct,ct,Ft,ct+Xt,Ft+Ct,q.COLOR_BUFFER_BIT,q.NEAREST):On?q.copyTexSubImage3D(kt,Pt,ct,Ft,Vt+Hn,k,j,Xt,Ct):q.copyTexSubImage2D(kt,Pt,ct,Ft,k,j,Xt,Ct);xt.bindFramebuffer(q.READ_FRAMEBUFFER,null),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else On?C.isDataTexture||C.isData3DTexture?q.texSubImage3D(kt,Pt,ct,Ft,Vt,Xt,Ct,I,Wt,he,It.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(kt,Pt,ct,Ft,Vt,It.width,It.height,I,Wt,It.data):q.texSubImage3D(kt,Pt,ct,Ft,Vt,Xt,Ct,I,Wt,he,It):C.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Pt,ct,Ft,Xt,Ct,Wt,he,It.data):C.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Pt,ct,Ft,It.width,It.height,Wt,It.data):q.texSubImage2D(q.TEXTURE_2D,Pt,ct,Ft,Xt,Ct,Wt,he,It);xt.pixelStorei(q.UNPACK_ROW_LENGTH,Je),xt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,be),xt.pixelStorei(q.UNPACK_SKIP_PIXELS,ii),xt.pixelStorei(q.UNPACK_SKIP_ROWS,Qe),xt.pixelStorei(q.UNPACK_SKIP_IMAGES,es),Pt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&q.generateMipmap(kt),xt.unbindTexture()},this.initRenderTarget=function(C){Ut.get(C).__webglFramebuffer===void 0&&jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?jt.setTextureCube(C,0):C.isData3DTexture?jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?jt.setTexture2DArray(C,0):jt.setTexture2D(C,0),xt.unbindTexture()},this.resetState=function(){z=0,T=0,L=null,xt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};function kh(s){return new Promise((t,e)=>{let n=document.createElement("script"),i=s.replace(".","-");n.src=`./data/${i}.js`,n.onerror=()=>e(new Error(s+" did not arrive")),n.onload=()=>{let r=window.SKI[i];delete window.SKI[i];let a=atob(r),o=new Uint8Array(a.length);for(let l=0;l<o.length;l++)o[l]=a.charCodeAt(l);n.remove(),t(o)},document.head.append(n)})}async function Bh(s){let t=new Blob([await kh(s)]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}function uf(s,t,e,n){let i=t*t,r=new Float32Array(i),a=0;for(let o=0;o<t;o++){let l=0;for(let c=0;c<t;c++){let h=o*t+c,d=s[h]|s[h+i]<<8,p=d>>>1^-(d&1);c===0?(a+=p,l=a):l+=p,r[h]=e+l*n}}return r}async function pa(s){let t=await createImageBitmap(new Blob([await kh(s)]),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),e=document.createElement("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d",{willReadFrequently:!0});return n.drawImage(t,0,0),{w:t.width,data:n.getImageData(0,0,e.width,e.height).data}}var Zv=24;async function df(s=()=>{}){let t=0,e=u=>u.then(f=>(s(++t/9),f)),n=await e(kh("world.json").then(u=>JSON.parse(new TextDecoder().decode(u)))),[i,r,a,o,l,c,h,d]=await Promise.all([e(Bh("height.bin")),e(Bh("far.bin")),e(Bh("trees.bin")),e(pa("mask.png")),e(pa("light.webp")),e(pa("photo.webp")),e(pa("paved.png")),e(pa("lane.png"))]),p=new zh(n,uf(i,2048,n.base,n.q),o.data);return p.light=l.data,p.photo=c,p.paved=h,p.lane=d,p.far=uf(r,n.far.n,n.far.base,n.far.q),p.readTrees(a),p.placeJumps(),p}var Jv=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),zh=class{constructor(t,e,n){this.info=t,this.height=e,this.mask=n,this.jumps=[],this.rand=new Uint8Array(256*256*4);let i=12345;for(let r=0;r<this.rand.length;r++)i=Math.imul(i,1103515245)+12345&2147483647,this.rand[r]=i>>>16}readTrees(t){let e=this.info.trees,n=256,i=4096/n,r=this.tx=new Float32Array(e),a=this.tz=new Float32Array(e),o=this.th=new Float32Array(e),l=this.tdead=new Uint8Array(e),c=this.tstart=new Uint32Array(n*n+1),h=new Uint32Array(e);for(let u=0;u<e;u++)r[u]=(t[u]|t[u+e]<<8)/16,a[u]=(t[u+2*e]|t[u+3*e]<<8)/16,o[u]=(t[u+4*e]&127)/4,l[u]=t[u+4*e]>>7,h[u]=Math.min(n-1,a[u]/i|0)*n+Math.min(n-1,r[u]/i|0),c[h[u]+1]++;for(let u=0;u<n*n;u++)c[u+1]+=c[u];let d=c.slice(),p=this.tlist=new Uint32Array(e);for(let u=0;u<e;u++)p[d[h[u]]++]=u}eachTree(t,e,n,i){let a=Math.max(0,(t-n)/16|0),o=Math.min(255,(t+n)/16|0),l=Math.max(0,(e-n)/16|0),c=Math.min(255,(e+n)/16|0);for(let h=l;h<=c;h++)for(let d=a;d<=o;d++){let p=h*256+d;for(let u=this.tstart[p];u<this.tstart[p+1];u++)i(this.tlist[u])}}base(t,e){let n=t/2-.5,i=e/2-.5,r=Math.floor(n),a=Math.floor(i),o=n-r,l=i-a,c=this.height,h=(1-o)**3/6,d=(3*o*o*o-6*o*o+4)/6,p=o*o*o/6,u=1-h-d-p,f=(1-l)**3/6,v=(3*l*l*l-6*l*l+4)/6,g=l*l*l/6,m=1-f-v-g,M=b=>b<0?0:b>2047?2047:b,_=M(r-1),y=M(r),w=M(r+1),S=M(r+2),x=b=>(b=M(b)*2048,c[b+_]*h+c[b+y]*d+c[b+w]*u+c[b+S]*p);return x(a-1)*f+x(a)*v+x(a+1)*m+x(a+2)*g}surface(t,e,n){let i=Math.min(2046,Math.max(0,t/2-.5)),r=Math.min(2046,Math.max(0,e/2-.5)),a=i|0,o=r|0,l=i-a,c=r-o,h=this.mask,d=(o*2048+a)*4+n;return((h[d]*(1-l)+h[d+4]*l)*(1-c)+(h[d+2048*4]*(1-l)+h[d+2048*4+4]*l)*c)/255}rnd(t,e,n){return this.rand[(((e&255)<<8)+(t&255))*4+n]/255}detail(t,e){let n=0,i=this.surface(t,e,1);i>.01&&(n+=i*this.mogul(t,e));let r=(1-this.surface(t,e,2))*(1-i);n+=r*(.1*this.noise(t*.23,e*.23)+.035*this.noise(t*.9,e*.9));for(let a of this.jumps)n+=$v(a,t,e);return n}noise(t,e){let n=Math.floor(t),i=Math.floor(e),r=t-n,a=e-i;r=r*r*(3-2*r),a=a*a*(3-2*a);let o=this.rnd(n,i,2),l=this.rnd(n+1,i,2),c=this.rnd(n,i+1,2),h=this.rnd(n+1,i+1,2);return(o+(l-o)*r+(c-o)*a+(o-l-c+h)*r*a)*2-1}mogul(t,e){let i=t/4.1,r=e/4.1*1.1547,a=Math.floor(r+.5),o=9,l=9;for(let d=a-1;d<=a+1;d++){let p=(d&1)*.5,u=Math.floor(i-p+.5);for(let f=u-1;f<=u+1;f++){let v=f+p+(this.rnd(f,d,0)-.5)*.42,g=d+(this.rnd(f,d,1)-.5)*.42,m=i-v,M=(r-g)*.866,_=Math.sqrt(m*m+M*M);_<o?(l=o,o=_):_<l&&(l=_)}}let c=Math.min(1,(l-o)*1.25);return .78*(c*c*(3-2*c)-.5)+.12*(1-Math.min(1,o*1.8))}y(t,e){return this.base(t,e)+this.detail(t,e)}normal(t,e,n=.5,i=[0,1,0]){let r=(this.y(t-n,e)-this.y(t+n,e))/(2*n),a=(this.y(t,e-n)-this.y(t,e+n))/(2*n),o=1/Math.sqrt(r*r+a*a+1);return i[0]=r*o,i[1]=o,i[2]=a*o,i}slope(t,e,n=6){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}run(t){return this.info.runs.find(e=>e.name===t)}nearestRun(t,e,n=32){let i=null,r=n*n;for(let a of this.info.runs){let o=a.box||(a.box=a.line.reduce((l,c)=>[Math.min(l[0],c[0]),Math.min(l[1],c[1]),Math.max(l[2],c[0]),Math.max(l[3],c[1])],[1e9,1e9,-1e9,-1e9]));if(!(t<o[0]-n||t>o[2]+n||e<o[1]-n||e>o[3]+n))for(let l=1;l<a.line.length;l++){let c=Kv(t,e,a.line[l-1],a.line[l]);c<r&&(r=c,i=a)}}return i}placeJumps(){let t=[["High Noon",[.16,.3,.44,.58,.72]],["Lenawee Face",[.3,.6]],["Ramrod",[.35,.65]],["Sundance",[.4,.7]],["Norway Face",[.35,.7]],["Dercum's Gulch",[.3,.6]],["Independence",[.4,.7]],["West Wall",[.45]],["Cornice Run",[.6]],["Davis",[.4,.7]]];for(let[e,n]of t){let i=this.run(e);if(!i)continue;let r=Ni(i.line);n.forEach((a,o)=>{let l=null;for(let c=-40;c<=40;c+=4){let h=Mn(i.line,a*r+c),[d,p]=this.slope(h[0],h[1],8),u=Math.hypot(d,p);if(u<.14||u>.5)continue;let f=-d/u,v=-p/u,g=h[0]+v*7,m=h[1]-f*7,M=!0;for(let y=-20;y<45&&M;y+=6)this.eachTree(g+f*y,m+v*y,5,w=>{Math.hypot(this.tx[w]-g-f*y,this.tz[w]-m-v*y)<5&&(M=!1)});this.jumps.some(y=>Math.hypot(y.x-g,y.z-m)<60)&&(M=!1);let _=this.surface(g,m,2)-Math.abs(u-.3)*2;M&&(!l||_>l.score)&&(l={x:g,z:m,dx:f,dz:v,score:_,run:e})}l&&this.jumps.length<Zv&&(l.h=[1.7,2.6,3.4,2.2,4][o%5],l.up=l.h*3.1,l.flat=l.h*2.2,l.down=l.h*5,l.w=4.5+l.h*.6,this.jumps.push(l))})}}};function $v(s,t,e){let n=t-s.x,i=e-s.z,r=n*s.dx+i*s.dz,a=Math.abs(n*-s.dz+i*s.dx);if(r<-s.up||r>s.flat+s.down||a>s.w+1.6)return 0;let o;if(r<=0){let l=1+r/s.up;o=s.h*l*l}else if(r<.5)o=s.h*(1-r*.5);else if(r<s.flat)o=s.h*.75;else{let l=(r-s.flat)/s.down;o=s.h*.75*(1-l*l*(3-2*l))}return o*(1-Jv(s.w,s.w+1.6,a))}function Kv(s,t,e,n){let i=n[0]-e[0],r=n[1]-e[1],a=i*i+r*r,o=a?((s-e[0])*i+(t-e[1])*r)/a:0;return o=Math.min(1,Math.max(0,o)),(s-e[0]-i*o)**2+(t-e[1]-r*o)**2}var Ni=s=>{let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t};function Mn(s,t){for(let e=1;e<s.length;e++){let n=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);if(t<=n||e===s.length-1){let i=n?Math.min(1,Math.max(0,t/n)):0;return[s[e-1][0]+(s[e][0]-s[e-1][0])*i,s[e-1][1]+(s[e][1]-s[e-1][1])*i]}t-=n}return s[0]}var or=.008333333333333333,Vh=.98,ff=.5,pf=1.16,ti=(s,t,e)=>Math.min(e,Math.max(t,s)),Ki=s=>Math.atan2(Math.sin(s),Math.cos(s)),ma=s=>(s=ti(s,0,1),s*s*(3-2*s)),mf=.95,jv={},ar=class{constructor(t){this.w=t,this.n=[0,1,0],this.events=[],this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,vx:0,vy:0,vz:0,yaw:n,edge:0,air:!1,airT:0,leg:Vh,legV:0,crouch:0,jumpLoad:0,lastG:0,wasJump:!1,brakeSide:0,spin:0,flip:0,spinV:0,flipV:0,airYaw:n,down:0,slip:0,downT:0,rise:0,hard:0,load:1,lean:0,grabT:0,speed:0,carve:0,skating:!1}),this.y=this.w.y(t,e),this.w.normal(t,e,.5,this.n),this.events.length=0}emit(t,e={}){this.events.push({type:t,...e})}crash(t,e){this.down>0||(this.down=1.5+Math.min(1.5,e*.1),this.downT=0,this.hard=e,this.rise=0,this.emit("crash",{why:t,hard:e}),this.spinV=this.flipV=0)}clearWay(){let t=this.w.slope(this.x,this.z),e=Math.atan2(-t[0],t[1]);for(let n of[0,.5,-.5,1,-1,1.45,-1.45]){let i=!0;for(let r=1.5;r<14&&i;r+=1.5){let a=this.x+Math.sin(e+n)*r,o=this.z-Math.cos(e+n)*r;this.w.eachTree(a,o,1.3,l=>{Math.hypot(this.w.tx[l]-a,this.w.tz[l]-o)<1.3&&(i=!1)})}if(i)return Ki(e+n)}return e}step(t,e=or){let n=this.x,i=this.z,r=this.w;this.rise=Math.max(0,this.rise-e),this.rise&&(t=jv);let a=this.down>0?0:ti(t.steer||0,-1,1);this.speed=Math.hypot(this.vx,this.vy,this.vz),this.down>0&&(this.down-=e,this.downT+=e,this.down<=0&&(this.down=this.speed>1.8&&this.downT<9||this.air?.15:0,this.down||(this.flip=this.spin=0,this.yaw=this.clearWay(),this.rise=mf,this.edge=this.lean=0,this.emit("up")))),this.air?this.fly(t,a,e):this.ski(t,a,e),this.x=ti(this.x,12,4084),this.z=ti(this.z,12,4084),r.ropes&&this.hitRopes(n,i),this.hitTrees(this.down>0)}ski(t,e,n){let i=this.w,r=this.n,a=this.down>0,o=Math.min(.42,this.speed*.1)/Math.max(1,Math.hypot(this.vx,this.vz));i.normal(this.x-this.vx*o,this.z-this.vz*o,.42,r);let l=Math.sin(this.yaw),c=-Math.cos(this.yaw),h=-(l*r[0]+c*r[2])/r[1],d=Math.hypot(l,h,c);l/=d,h/=d,c/=d;let p=h*r[2]-c*r[1],u=c*r[0]-l*r[2],f=l*r[1]-h*r[0],v=this.vx*r[0]+this.vy*r[1]+this.vz*r[2];this.vx-=v*r[0],this.vy-=v*r[1],this.vz-=v*r[2];let g=this.vx*l+this.vy*h+this.vz*c,m=this.vx*p+this.vy*u+this.vz*f,M=Math.hypot(g,m),_=i.surface(this.x,this.z,0),y=i.surface(this.x,this.z,2);this.edge+=(e-this.edge)*Math.min(1,n*(5+2*y));let w=t.tuck&&!a,S=t.brake&&!a,x=Math.abs(this.edge),b=15*Math.cos(x*1.02)/(w?.62:1),R=0;if(!a){let qt=M/b*Math.sign(this.edge)*ma(x/.25),$t=(1.25+.35*y-.5*_)*9.81/Math.max(M,2.5),Z=this.edge*2.5/(1+(M/7)**2);if(R=ti(qt+Z,-$t-.5,$t+.5),S&&M>.4){let tt=Math.atan2(this.vx,-this.vz);this.brakeSide||(this.brakeSide=(e||Ki(this.yaw-tt)||1)>0?1:-1),R=ti(Ki(tt+this.brakeSide*1.25-this.yaw)*6,-4.5,4.5)}else this.brakeSide=0;this.yaw=Ki(this.yaw+R*n)}let A=9.81*r[1],F=this.load,D=-9.81*h,P=-9.81*u,U=a?.7:w?.2:.52,B=.5*.86*U*M/78,z=(a?.36+.16*this.downT:.032+.012*(this.fresh||0)+.035*(1-y)+_*.4)*A*F;g+=(D-B*g)*n,m+=(P-B*m)*n,g-=Math.sign(g)*Math.min(Math.abs(g),z*n);let T=(a?.3:S?.62:(1.05+.5*y)*(.55+.45*ma(x*1.6)+.35*ma(1-M/4)))*A*Math.max(.15,F),L=Math.abs(m),O=Math.min(L,T*n);if(m-=Math.sign(m)*O,!a&&!S&&(g+=Math.sign(g)*O*.32*Math.min(1,Math.abs(g)/6)),this.slip=L,this.carve=Math.abs(R)*M/9.81,this.vx=l*g+p*m,this.vy=h*g+u*m,this.vz=c*g+f*m,this.lean+=(ti(Math.atan2(R*M,9.81),-1.05,1.05)-this.lean)*Math.min(1,n*9),this.rise>0){let qt=Math.exp(-7*n);this.vx*=qt,this.vy*=qt,this.vz*=qt}this.skating=!!w&&M<4.2&&D<1.2,this.skating&&(this.vx+=l*2.6*n,this.vy+=h*2.6*n,this.vz+=c*2.6*n);let Y=this.y,H=Y+this.leg;this.x+=this.vx*n,this.z+=this.vz*n;let $=i.y(this.x,this.z),ft=($-Y)/n,W=t.jump&&!a;this.crouch=ti(this.crouch+(W?n*3.2:-n*7),0,1);let it=0;this.wasJump&&!W&&!a&&(it=1.7+2.5*this.jumpLoad),W&&(this.jumpLoad=this.crouch),this.wasJump=W;let vt=!a&&this.speed>4&&this.lastG-ft>1.6&&this.lastG>this.vy-1,zt=this.lastG;this.lastG=vt?0:ft;let ut=(a?.3:this.rise>0?.56+(Vh-.56)*ma(1-this.rise/mf):w?.68:Vh)-(W?.28*this.crouch:0),Rt=this.legV,Jt=ti(95*(ut-this.leg)+15*(ft-Rt)+9.81,0,62);Rt+=(Jt-9.81)*n;let St=H+Rt*n-$;this.load+=(Jt/9.81-this.load)*.2,St<ff&&!a&&(Rt=Math.max(Rt,ft),St=ff),a&&(St=ti(St,.25,.45),Rt=ft),this.leg=St,this.legV=Rt,this.y=$,!a&&(vt||it||this.rise<=0&&St>pf||Jt<=0&&St>ut+.16)&&(this.air=!0,this.airT=0,this.spin=this.flip=0,this.airYaw=this.yaw,this.tx=this.x,this.tz=this.z,this.grabT=0,this.vy=it||vt?Math.max(this.vy,vt?zt:ft*.92)+(it||(W?1.7+2.5*this.jumpLoad:0)):Math.max(this.vy,Math.min(Rt,this.vy+3)),this.y=$+.02,this.jumped=!!it||vt&&!!W,this.spinV=this.jumped?e*2.6:0,this.flipV=0,this.leg=Math.min(St,pf),(it||vt&&W)&&this.emit("pop"))}fly(t,e,n){let i=.43*(t.tuck?.3:.55)*this.speed/78;if(this.vx-=this.vx*i*n,this.vy-=(9.81+this.vy*i)*n,this.vz-=this.vz*i*n,this.x+=this.vx*n,this.y+=this.vy*n,this.z+=this.vz*n,this.airT+=n,this.down<=0){let a=this.jumped?1:ma((this.airT-.4)/.3);e*=a,this.spinV+=(e*6.4-this.spinV)*Math.min(1,n*(e?3.2:5));let o=ti(t.flip||0,-1,1);this.flipV+=(o*6.6-this.flipV)*Math.min(1,n*(o?4:6)),this.spin+=this.spinV*n,this.flip+=this.flipV*n,this.yaw=Ki(this.airYaw+this.spin),t.grab&&(this.grabT+=n)}else this.flip+=n*4;this.leg+=((t.grab?.6:.92)-this.leg)*n*6,this.lean*=1-n*3,this.edge*=1-n*4,this.crouch=Math.max(0,this.crouch-n*4),this.wasJump=!1;let r=this.w.y(this.x,this.z);this.y<=r&&this.land(r)}land(t){let e=this.w.normal(this.x,this.z,.6,this.n);this.y=t,this.air=!1,this.load=2;let n=-(this.vx*e[0]+this.vy*e[1]+this.vz*e[2]),i=Math.atan2(this.vx,-this.vz),r=Math.hypot(this.vx,this.vz),a=Math.abs(Ki(this.yaw-i)),o=!1;a>Math.PI/2&&(a=Math.PI-a,o=!0);let l=Math.abs(Ki(this.flip)),c=this.airT,h=Math.hypot(this.x-this.tx,this.z-this.tz);this.legV=Math.max(this.vy,-7);let d=Math.round(Math.abs(this.spin)/Math.PI)*180,p=Math.round(Math.abs(this.flip)/(2*Math.PI)),u=this.flip<0;if(this.down>0)this.vx*=.85,this.vz*=.85;else if(n>11.5+3.5*(this.sure||0))this.crash("Too big, too flat",n);else if(l>.85)this.crash("Flip not finished",n);else if(a>.95+.35*(this.sure||0)&&r>5&&c>.35)this.crash("Landed sideways",n);else{let v=1-Math.max(0,n-5)*.018;this.vx*=v,this.vz*=v,o&&r>1&&(this.yaw=Ki(this.yaw+Math.PI)),c>.3&&this.emit("land",{air:c,dist:h,hit:n,spin:d,flips:p,back:u,grab:this.grabT,clean:a<.4&&l<.4,switch:o})}this.spin=this.flip=0,this.spinV=this.flipV=0;let f=this.vx*e[0]+this.vy*e[1]+this.vz*e[2];f<0&&(this.vx-=f*e[0],this.vy-=f*e[1],this.vz-=f*e[2])}hitRopes(t,e){if(this.y>this.w.y(this.x,this.z)+1.15)return;let n=this.w.ropes.cross(t,e,this.x,this.z);if(!n)return;let i=this.speed;if(n.kind==="rope"&&i<5&&this.down<=0){this.emit("duck");return}this.x=t+n.nx*.06,this.z=e+n.nz*.06;let r=-(this.vx*n.nx+this.vz*n.nz);r>0&&(this.vx=(this.vx+n.nx*r*1.2)*.45,this.vz=(this.vz+n.nz*r*1.2)*.45),i>5&&r>2&&this.down<=0&&this.crash(n.kind==="rope"?"Caught the rope":"Hit the fence",i*.6)}hitTrees(t){let e=this.w;if(e.liftHit){let n=e.liftHit(this.x,this.z);if(n&&this.y<e.y(this.x,this.z)+6){let[i,r,a,o]=n,l=o?(this.x-i)/o:1,c=o?(this.z-r)/o:0,h=-(this.vx*l+this.vz*c);this.x=i+l*(a+.02),this.z=r+c*(a+.02),h>0&&(this.vx=(this.vx+l*h*1.25)*.55,this.vz=(this.vz+c*h*1.25)*.55),h>3.5&&!t&&this.crash("Hit a lift tower",h)}}e.eachTree(this.x,this.z,1.2,n=>{let i=e.th[n],r=this.x-e.tx[n],a=this.z-e.tz[n],o=.32+i*.012,l=Math.hypot(r,a);if(l>o+.22||this.y>e.base(e.tx[n],e.tz[n])+i*.85)return;let c=l?r/l:1,h=l?a/l:0,d=-(this.vx*c+this.vz*h);this.x=e.tx[n]+c*(o+.24),this.z=e.tz[n]+h*(o+.24),d>0&&(this.vx=(this.vx+c*d*1.25)*.55,this.vz=(this.vz+h*d*1.25)*.55),d>3.5&&!t&&this.crash("Hit a tree",d)});for(let n of e.info.buildings){let i=n.c||(n.c=[n.p.reduce((c,h)=>c+h[0],0)/n.p.length,n.p.reduce((c,h)=>c+h[1],0)/n.p.length]);if(Math.abs(this.x-i[0])>60||Math.abs(this.z-i[1])>60||this.y>n.y+n.h||!gs(this.x,this.z,n.p))continue;let r=Math.hypot(this.vx,this.vz),a=this.x-i[0],o=this.z-i[1],l=Math.hypot(a,o)||1;a/=l,o/=l,this.x+=a*.4,this.z+=o*.4,this.vx=a*1.5,this.vz=o*1.5,r>4&&!t&&this.crash("Hit a building",r)}}};function gs(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++)e[i][1]>t!=e[r][1]>t&&s<(e[r][0]-e[i][0])*(t-e[i][1])/(e[r][1]-e[i][1])+e[i][0]&&(n=!n);return n}var De=`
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
`,gi=`
uniform sampler2D tShadow; uniform mat4 uShadowM; uniform float uShadowOn;
float dynShadow(vec3 p, float bias){
  vec4 q = uShadowM * vec4(p, 1.); vec3 s = q.xyz * .5 + .5; vec2 e = abs(q.xy); if (max(e.x, e.y) > .985 || uShadowOn < .5) return 1.;
  vec2 px = 1. / vec2(textureSize(tShadow, 0)); float a = 0., r = h12(gl_FragCoord.xy) * 6.283; mat2 m = mat2(cos(r), sin(r), -sin(r), cos(r));
  for (int i = 0; i < 6; i++) { float k = (float(i) + .5) / 6., t = float(i) * 2.4; a += step(s.z - bias, texture(tShadow, s.xy + m * vec2(cos(t), sin(t)) * sqrt(k) * px * 2.2).r); }
  return a / 6.;
}
float shadowEdge(vec3 p){ vec4 q = uShadowM * vec4(p, 1.); vec2 e = abs(q.xy); return uShadowOn < .5 ? 1. : smoothstep(.78, .97, max(e.x, e.y)); }
`,gf=`
uniform sampler2D tMask, tRand; uniform vec4 uJA[24], uJB[24]; uniform int uJN;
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
float jumps(vec2 p){ float y = 0.;
  for (int i = 0; i < uJN; i++) { vec2 a = p-uJA[i].xy, d = uJA[i].zw; float h = uJB[i].x, up = uJB[i].y, fl = uJB[i].z, w = uJB[i].w, dn = h*5., s = dot(a,d), t = abs(dot(a,vec2(-d.y,d.x)));
    if (s < -up || s > fl+dn || t > w+1.6) continue; float q, f;
    if (s <= 0.) { f = 1.+s/up; q = h*f*f; } else if (s < .5) q = h*(1.-s*.5); else if (s < fl) q = h*.75; else { f = (s-fl)/dn; q = h*.75*(1.-f*f*(3.-2.*f)); }
    y += q*(1.-smoothstep(w,w+1.6,t)); } return y; }
float detail(vec2 p){ vec3 m = textureLod(tMask, p/4096., 0.).rgb; float y = 0.; if (m.g > .01) y += m.g*mogul(p);
  y += (1.-m.b)*(1.-m.g)*(.10*rn(p*.23)+.035*rn(p*.9)); return y + jumps(p); }
`;var vf="out vec4 o; in vec2 vUv;",_f="out vec2 vUv; void main(){ vUv = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",xs=(s,t,e,n,i,r={})=>{let a=new Ci(s,t,e,n,i);return Object.assign(a,{magFilter:ke,minFilter:ke,wrapS:En,wrapT:En},r),a.needsUpdate=!0,a},ga=s=>new Uint8Array(s.buffer,s.byteOffset,s.length),zl=class{constructor(t,e,n,i,r){this.r=t,this.w=e,this.shared=n;let a={generateMipmaps:!0,minFilter:yn,anisotropy:8},o={magFilter:Re,minFilter:Re},l=xs(e.height,2048,2048,er,mn,o),c=xs(ga(e.mask),2048,2048,Xe,Ve,a),h=xs(ga(e.light),2048,2048,Xe,Ve,a),d=e.photo,p=xs(ga(d.data),d.w,d.w,Xe,Ve,a),u=xs(e.rand,256,256,Xe,Ve,o);this.quadCam=new Zi(-1,1,1,-1,0,1),this.quad=new ue(new jn(2,2)),this.quad.frustumCulled=!1,this.qs=new Gi,this.qs.add(this.quad);let f=(y,w)=>new en(y,y,{type:Ln,format:Xe,depthBuffer:!1,generateMipmaps:!!w,minFilter:w?yn:ke,magFilter:ke,anisotropy:w?8:1}),v=f(2048,!0);this.pass(new de({glslVersion:Me,uniforms:{tH:{value:l}},vertexShader:_f,fragmentShader:`precision highp float; precision highp sampler2D; uniform sampler2D tH; ${vf}
      float h(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${2047})), 0).r; }
      void main(){ ivec2 p = ivec2(gl_FragCoord.xy); vec2 g = vec2(0.); for (int k=-1;k<=1;k++){ float w = k==0 ? .5 : .25; g += w*vec2(h(p+ivec2(1,k))-h(p-ivec2(1,-k)), h(p+ivec2(k,1))-h(p+ivec2(k,-1))); } o = vec4(g/4., 0., 1.); }`}),v);let g=e.jumps,m=[],M=[];for(let y=0;y<24;y++){let w=g[y];m.push(w?new we(w.x,w.z,w.dx,w.dz):new we),M.push(w?new we(w.h,w.up,w.flat,w.w):new we)}this.levels=[[i?1024:512,200,14],[i?2048:1024,1400,160]].map(([y,w,S])=>({rt:f(y,!0),n:y,size:w,step:S,c:new Tt(-1e6,0)})),this.dm=new de({glslVersion:Me,uniforms:{tMask:{value:c},tRand:{value:u},uJA:{value:m},uJB:{value:M},uJN:{value:g.length},uC:{value:new Tt},uS:{value:1},uE:{value:.1}},vertexShader:_f,fragmentShader:`precision highp float; precision highp int; precision highp sampler2D; ${gf} uniform vec2 uC; uniform float uS, uE; ${vf} void main(){ vec2 p = uC+(vUv-.5)*uS; float a = detail(p); o = vec4(a, (detail(p+vec2(uE,0.))-a)/uE, (detail(p+vec2(0.,uE))-a)/uE, 1.); }`});let _=this.uniforms={...n,tH:{value:l},tG:{value:v.texture},tMask:{value:c},tLight:{value:h},tPhoto:{value:p},tPaved:{value:xs(ga(e.paved.data),e.paved.w,e.paved.w,Xe,Ve,a)},tLane:{value:xs(ga(e.lane.data),2048,2048,Xe,Ve,a)},tD0:{value:this.levels[0].rt.texture},tD1:{value:this.levels[1].rt.texture},uD0:{value:new G},uD1:{value:new G}};this.mesh=this.build(i?64:r?10:40),this.pyramid(),this.far=this.buildFar()}pass(t,e){this.quad.material=t;let n=this.r.getRenderTarget();this.r.setRenderTarget(e),this.r.render(this.qs,this.quadCam),this.r.setRenderTarget(n)}build(t){let e=[],n=[],i=t+3,r=c=>Math.min(1,Math.max(0,(c-1)/t));for(let c=0;c<i;c++)for(let h=0;h<i;h++)e.push(r(h),h===0||c===0||h===i-1||c===i-1?1:0,r(c));for(let c=0;c<i-1;c++)for(let h=0;h<i-1;h++){let d=c*i+h;n.push(d,d+i,d+1,d+1,d+i,d+i+1)}let a=new hi;a.setAttribute("position",new Kt(e,3)),a.setIndex(n),this.inst=new on(new Float32Array(3*600),3).setUsage(Qn),a.setAttribute("aNode",this.inst);let o=new de({glslVersion:Me,uniforms:this.uniforms,vertexShader:`precision highp float; precision highp sampler2D; in vec3 aNode; out vec3 vP; uniform sampler2D tH, tD0, tD1; uniform vec3 uD0, uD1;
      float hh(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${2047})), 0).r; }
      vec4 bw(float f){ float a=1.-f; vec4 w; w.x=a*a*a/6.; w.y=(3.*f*f*f-6.*f*f+4.)/6.; w.w=f*f*f/6.; w.z=1.-w.x-w.y-w.w; return w; }
      float base(vec2 p){ vec2 u=p*.5-.5; ivec2 i=ivec2(floor(u)); vec2 f=fract(u); vec4 a=bw(f.x), b=bw(f.y); float s=0.; for(int j=0;j<4;j++){ float r=0.; for(int k=0;k<4;k++) r+=a[k]*hh(i+ivec2(k-1,j-1)); s+=b[j]*r; } return s; }
      void main(){ vec2 p = aNode.xy + position.xz*aNode.z; float y = base(p);
        vec2 a = (p-uD0.xy)/uD0.z, b = (p-uD1.xy)/uD1.z; float fa = 1.-smoothstep(.40,.48,max(abs(a.x),abs(a.y))), fb = 1.-smoothstep(.40,.48,max(abs(b.x),abs(b.y)));
        float lod = max(0., log2(aNode.z/64.)); y += mix(textureLod(tD1,b+.5,lod).r*fb, textureLod(tD0,a+.5,lod).r, fa);
        y -= position.y*(.6+aNode.z*.05); vP = vec3(p.x,y,p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${De}${gi} in vec3 vP; out vec4 o; uniform sampler2D tG,tMask,tLight,tPhoto,tD0,tD1,tPaved,tLane; uniform vec3 uD0,uD1;
      void main(){
        vec2 uv = vP.xz/4096.; vec3 V = uEye-vP; float dist = length(V); V /= dist;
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
        o = vec4(film(haze(c,vP)),1.); }`}),l=new ue(a,o);return l.frustumCulled=!1,l}pyramid(){let t=this.w.height,e=128,n=new Float32Array(e*e).fill(1e9),i=new Float32Array(e*e).fill(-1e9);for(let r=0;r<2048;r++)for(let a=0;a<2048;a++){let o=(r>>4)*e+(a>>4),l=t[r*2048+a];l<n[o]&&(n[o]=l),l>i[o]&&(i[o]=l)}for(this.pyr=[{n:e,lo:n,hi:i}];e>1;){let r=this.pyr.at(-1),a=e/2,o=new Float32Array(a*a),l=new Float32Array(a*a);for(let c=0;c<a;c++)for(let h=0;h<a;h++){let d=2*c*e+2*h;o[c*a+h]=Math.min(r.lo[d],r.lo[d+1],r.lo[d+e],r.lo[d+e+1]),l[c*a+h]=Math.max(r.hi[d],r.hi[d+1],r.hi[d+e],r.hi[d+e+1])}e=a,this.pyr.push({n:e,lo:o,hi:l})}}update(t,e,n){this.levels.forEach((l,c)=>{if(Math.max(Math.abs(e.x-l.c.x),Math.abs(e.z-l.c.y))<l.step)return;let h=l.size/l.n*8;l.c.set(Math.round(e.x/h)*h,Math.round(e.z/h)*h),this.dm.uniforms.uC.value.copy(l.c),this.dm.uniforms.uS.value=l.size,this.dm.uniforms.uE.value=l.size/l.n,this.pass(this.dm,l.rt),this.uniforms["uD"+c].value.set(l.c.x,l.c.y,l.size)});let i=0,r=this.inst.array,a=new _n,o=(l,c,h)=>{let d=32<<l,p=this.pyr[l],u=h*p.n+c,f=c*d,v=h*d,g=p.lo[u]-4,m=p.hi[u]+4;if(a.min.set(f,g,v),a.max.set(f+d,m,v+d),!n.intersectsBox(a))return;let M=Math.hypot(Math.max(f-t.x,0,t.x-f-d),Math.max(g-t.y,0,t.y-m),Math.max(v-t.z,0,t.z-v-d));if(l&&M<d*1.7){for(let _=0;_<4;_++)o(l-1,2*c+(_&1),2*h+(_>>1));return}i<600&&(r[i*3]=f,r[i*3+1]=v,r[i*3+2]=d,i++)};o(7,0,0),this.mesh.geometry.instanceCount=i,this.inst.needsUpdate=!0}buildFar(){let t=this.w.info.far,e=t.n,n=this.w.far,i=e/2,r=new Float32Array(i*i*3),a=new Float32Array(i*i*3),o=[],l=(d,p)=>n[Math.min(e-1,Math.max(0,p))*e+Math.min(e-1,Math.max(0,d))];for(let d=0;d<i;d++)for(let p=0;p<i;p++){let u=(d*i+p)*3,f=2*p,v=2*d;r[u]=t.x+(f+.5)*t.cell,r[u+1]=l(f,v),r[u+2]=t.z+(v+.5)*t.cell;let g=(l(f+1,v)-l(f-1,v))/80,m=(l(f,v+1)-l(f,v-1))/80,M=Math.hypot(g,1,m);a[u]=-g/M,a[u+1]=1/M,a[u+2]=-m/M}for(let d=0;d<i-1;d++)for(let p=0;p<i-1;p++){let u=d*i+p,f=r[u*3],v=r[u*3+2];f>90&&f<3926&&v>90&&v<3926||o.push(u,u+i,u+1,u+1,u+i,u+i+1)}let c=new Se;c.setAttribute("position",new Ue(r,3)),c.setAttribute("normal",new Ue(a,3)),c.setIndex(o);let h=new ue(c,new de({glslVersion:Me,uniforms:this.shared,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${De} in vec3 vP, vN; out vec4 o; void main(){
      if (vP.x>8.&&vP.x<4088.&&vP.z>8.&&vP.z<4088.) discard; float n = fbm(vP.xz*.012), n2 = fbm(vP.xz*.05+9.); vec3 N = normalize(vN+vec3(n2-.5,0.,n-.5)*.35); float NL = max(dot(N,uSun),0.), st = 1.-vN.y;
      float forest = (1.-smoothstep(3380.,3560.,vP.y+(n-.5)*340.))*smoothstep(.16,.34,n2+.14), rock = smoothstep(.20,.36,st+(n2-.5)*.32);
      vec3 a = mix(vec3(.93,.95,.97),vec3(.17,.155,.14),rock); a = mix(a,mix(vec3(.028,.05,.04),vec3(.35,.4,.42),smoothstep(.55,.75,n2)),forest*.94);
      o = vec4(film(haze(a*(SUNC*NL*.6+SKYC*.62),vP)),1.); }`}));return h.frustumCulled=!1,h}};function yf(s){let t=new ue(new $r(1,48,24),new de({glslVersion:Me,side:nn,depthWrite:!1,depthTest:!1,uniforms:s,vertexShader:"out vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:`${De} in vec3 vD; out vec4 o; void main(){
    vec3 d = normalize(vD); vec3 c = skyBase(d); if (d.y > .02) { vec2 p = d.xz/(d.y+.12)*1.5+uTime*.0012; float w = fbm(p*vec2(1.,2.3)+fbm(p*1.7)*1.4), k = smoothstep(.50,.92,w)*smoothstep(.02,.22,d.y); c = mix(c, mix(vec3(1.32,1.34,1.4)+.5*pow(max(dot(d,uSun),0.),12.),c*(.72+.4*w),uWx.x), max(k*.62,uWx.x)*(1.-smoothstep(.002,.012,uWx.y)*.85)); }
    float s = dot(d,uSun); c += vec3(1.,.93,.8)*(smoothstep(.99985,.99994,s)*60.+pow(max(s,0.),1400.)*7.)*pow(1.-uWx.x,3.); o = vec4(film(c),1.); }`}));return t.frustumCulled=!1,t.renderOrder=-10,t}function Qv(){let e=document.createElement("canvas");e.width=512,e.height=1024;let n=e.getContext("2d"),i=5,r=()=>(i=i*16807%2147483647)/2147483647,a=(d,p)=>{n.strokeStyle=p?"#6d6660":"#3a2c22",n.lineCap="round";for(let f=1022;f>24;f-=8)n.lineWidth=2+11*(f/1024),n.beginPath(),n.moveTo(d,f),n.lineTo(d,f-9),n.stroke();let u=p?34:74;for(let f=0;f<u;f++){let v=f/u,g=14+v*(1024*(p?.8:.93)),m=(p?60*r():6+104*Math.pow(v,.72)*(.72+.38*r()))+3;for(let M=0;M<(p?2:7);M++){let _=M%2?1:-1,y=m*(M<2?1:.35+.6*r()),w=y*(p?.1:.34+.2*r()),S=g+(r()-.5)*12;if(p){n.lineWidth=2.2,n.strokeStyle="#77706a",n.beginPath(),n.moveTo(d,S),n.quadraticCurveTo(d+_*y*.5,S-4,d+_*y,S+w),n.stroke();continue}let x=Math.max(3,y/3.2|0);for(let b=0;b<=x;b++){let R=b/x,A=d+_*y*R,F=S+w*R*R,D=11*(1-R*.55)+3,P=18+30*r()*(.5+R*.5);n.strokeStyle=`rgb(${P*.72|0},${P*1.22|0},${P*.88|0})`,n.lineWidth=1.9;for(let U=0;U<3;U++)n.beginPath(),n.moveTo(A,F),n.lineTo(A+_*D*(.3+.5*r()),F+D*(r()*1.25-.15)),n.stroke()}if(r()<.3)for(let b=1;b<=x;b++){let R=b/x;r()<.45||(n.fillStyle=`rgba(${225+25*r()|0},${233+20*r()|0},250,.95)`,n.beginPath(),n.ellipse(d+_*y*R,S+w*R*R-2,3.4+2.6*r(),1.8+1.7*r(),_*.35*R,0,7),n.fill())}}}};a(128,!1),a(384,!0);let o=n.getImageData(0,0,512,1024),l=o.data,c=new Uint8Array(l);for(let d=0;d<l.length;d+=4)if(!c[d+3]){let p=d/4%512;l[d]=p<256?38:110,l[d+1]=p<256?56:104,l[d+2]=p<256?48:98,l[d+3]=0}let h=new Ci(new Uint8Array(l.buffer),512,1024,Xe,Ve);return h.generateMipmaps=!0,h.minFilter=yn,h.magFilter=ke,h.anisotropy=4,h.needsUpdate=!0,h}var Mf=s=>`${De}${s?gi:""} in vec2 vU; in vec3 vP, vN; in float vH, vV, vSeed; out vec4 o; uniform sampler2D tTree;
  void main(){ vec4 t = texture(tTree, vU); float a = t.a; ${s?"":"vec2 dt = fwidth(vU)*vec2(512.,1024.); a *= 1.+min(1.6,max(dt.x,dt.y)*.10);"} if (a < .36) discard;
  ${s?"float fd = length(vP-uEye); if (fd < 2.6 && h12(gl_FragCoord.xy) > fd/2.6) discard;":""}
  vec3 c = pow(t.rgb, vec3(2.2)); c *= .82+.36*vSeed; float snow = smoothstep(.35,.6,c.b); { float f = uWx.w*smoothstep(.25,.75,vn(vU*vec2(60.,90.)+vSeed*9.)+.25*vH); c = mix(c, vec3(.80,.84,.90), f*.62); snow = max(snow,f); }
  float nl = dot(normalize(vN),uSun), self = mix(.38,1.,smoothstep(0.,.75,vH)); float vis = vV*${s?"mix(dynShadow(vP,.0035), 1., shadowEdge(vP))":"1."};
  vec3 lit = SUNC*vis*max(0.,nl*.62+.38)*self*mix(.95,.6,snow) + SKYC*(.42+.45*vH);
  float rim = pow(max(dot(normalize(vP-uEye),uSun),0.),6.); lit += SUNC*vis*rim*.35*(1.-snow);
  o = vec4(film(haze(c*lit,vP)),1.); }`,kl=class{constructor(t,e,n,i){this.w=t,this.group=new He,this.near=i?120:75,this.max=i?2600:1100;let r=this.u={...e,tTree:{value:Qv()},uNear:{value:this.near},tLight:n},a=t.info.trees,o=this.ty=new Float32Array(a);for(let S=0;S<a;S++)o[S]=t.base(t.tx[S],t.tz[S])-.25;let l=new Se;l.setAttribute("position",new Kt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),l.setIndex([0,1,2,0,2,3]);let c=new de({glslVersion:Me,side:me,uniforms:r,vertexShader:`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear; uniform sampler2D tLight;
      void main(){ float h = aT.w, d = distance(uEye.xz, aT.xz); vec2 f = normalize(uEye.xz-aT.xz+1e-3); vec2 r = vec2(f.y,-f.x); vSeed = fract(aT.x*7.31+aT.z*3.17); float fl = vSeed > .5 ? 1. : -1.;
        vec3 p = vec3(aT.x,aT.y,aT.z); float w = h*(.40+.12*vSeed)+.5; p.xz += r*position.x*w; p.y += position.y*h; vP = p; vN = normalize(vec3(r.x*position.x*1.6+f.x*.7,.45,r.y*position.x*1.6+f.y*.7)); vH = position.y;
        vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/4096.,0.).r); vU = vec2((position.x*fl*.98+.5)*.5+aK*.5, 1.-position.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); if (d < uNear) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:Mf(!1)}),h=256,d=16,p=Array.from({length:d*d},()=>[]);for(let S=0;S<a;S++)p[Math.min(d-1,t.tz[S]/h|0)*d+Math.min(d-1,t.tx[S]/h|0)].push(S);for(let S of p){if(!S.length)continue;let x=new Float32Array(S.length*4),b=new Float32Array(S.length),R=new _n;S.forEach((D,P)=>{x.set([t.tx[D],o[D],t.tz[D],t.th[D]],P*4),b[P]=t.tdead[D],R.expandByPoint(new G(t.tx[D],o[D],t.tz[D])),R.expandByPoint(new G(t.tx[D],o[D]+t.th[D],t.tz[D]))});let A=new hi;A.index=l.index,A.setAttribute("position",l.attributes.position),A.setAttribute("aT",new on(x,4)),A.setAttribute("aK",new on(b,1)),A.instanceCount=S.length,A.boundingSphere=R.getBoundingSphere(new Cn),A.boundingSphere.radius+=6;let F=new ue(A,c);this.group.add(F),(this.cards||=[]).push(F)}let u=[],f=[],v=[],g=[],m=(S,x,b)=>(u.push(...S),f.push(...x),v.push(...b),u.length/3-1);for(let S=0;S<4;S++){let x=S*Math.PI/4,b=Math.cos(x),R=Math.sin(x),A=[[-.5,0],[.5,0],[.5,1],[-.5,1]].map(([F,D])=>m([F*b,D,F*R],[(F*.98+.5)*.5,1-D],[F*b*1.8,.5,F*R*1.8]));g.push(A[0],A[1],A[2],A[0],A[2],A[3])}let M=9,_=()=>(M=M*16807%2147483647)/2147483647;for(let S=0;S<64;S++){let x=Math.pow((S+.5)/64,.8),b=S*2.39996,R=.93-.84*x,A=(.06+.44*Math.pow(x,.75))*(.8+.4*_()),F=A*.38,D=.075+.1*x,P=Math.cos(b),U=Math.sin(b),B=.3+.6*_(),z=(O,Y,H)=>[P*O-U*Y,R-H,U*O+P*Y],T=[P*.7,.75,U*.7],L=[m(z(0,-D*.4,0),[.25,B-.05],T),m(z(0,D*.4,0),[.25,B+.05],T),m(z(A*.6,D*.6,F*.4),[.25+.13,B+.05],T),m(z(A*.6,-D*.6,F*.4),[.25+.13,B-.05],T),m(z(A,D*.35,F),[.25+.205,B+.05],T),m(z(A,-D*.35,F),[.25+.205,B-.05],T)];g.push(L[0],L[1],L[2],L[0],L[2],L[3],L[3],L[2],L[4],L[3],L[4],L[5])}for(let S=0;S<=6;S++){let x=S/6*Math.PI*2,b=Math.cos(x),R=Math.sin(x);if(m([b*.035,-.03,R*.035],[.25,.97],[b,.1,R]),m([b*.012,.7,R*.012],[.25,.97],[b,.1,R]),S){let A=u.length/3-4;g.push(A,A+1,A+3,A,A+3,A+2)}}let y=new hi;y.setAttribute("position",new Kt(u,3)),y.setAttribute("uv",new Kt(f,2)),y.setAttribute("normal",new Kt(v,3)),y.setIndex(g),this.a=new on(new Float32Array(this.max*4),4).setUsage(Qn),this.k=new on(new Float32Array(this.max),1).setUsage(Qn),y.setAttribute("aT",this.a),y.setAttribute("aK",this.k),y.instanceCount=0;let w=`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear, uTime; uniform sampler2D tLight;
      void main(){ vSeed = fract(aT.x*7.31+aT.z*3.17); float h = aT.w, w = h*(.40+.12*vSeed)+.5, a = vSeed*6.283; mat2 m = mat2(cos(a),sin(a),-sin(a),cos(a)); vec3 q = position; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz;
        vec3 p = vec3(aT.x+q.x*w, aT.y+q.y*h, aT.z+q.z*w); p.xz += q.y*q.y*h*.006*vec2(sin(uTime*1.3+vSeed*9.),cos(uTime*1.1+vSeed*5.)); vP = p; vH = clamp(length(position.xz)*1.6+position.y*.35,0.,1.); vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/4096.,0.).r); vU = vec2(uv.x+aK*.5,uv.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); `;this.nearMesh=new ue(y,new de({glslVersion:Me,side:me,uniforms:r,vertexShader:w+"if (distance(uEye.xz, aT.xz) >= uNear) gl_Position = vec4(2.,2.,2.,1.); }",fragmentShader:Mf(!0)})),this.nearMesh.frustumCulled=!1,this.group.add(this.nearMesh),this.caster=new ue(y,new de({glslVersion:Me,side:me,uniforms:{...r,uTime:e.uTime},vertexShader:w+"}",fragmentShader:"precision highp float; in vec2 vU; uniform sampler2D tTree; out vec4 o; void main(){ if (texture(tTree,vU).a < .36) discard; o = vec4(1.); }"})),this.caster.frustumCulled=!1,this.cx=1e9,this.cz=0}update(t){if(this.reach)for(let r of this.cards){let a=r.geometry.boundingSphere;r.visible=Math.hypot(a.center.x-t.x,a.center.z-t.z)<this.reach+a.radius}if(Math.hypot(t.x-this.cx,t.z-this.cz)<8)return;this.cx=t.x,this.cz=t.z;let e=this.w,n=this.near+9,i=[];e.eachTree(t.x,t.z,n,r=>{let a=(e.tx[r]-t.x)**2+(e.tz[r]-t.z)**2;a<n*n&&i.push([a,r])}),i.length>this.max?(i.sort((r,a)=>r[0]-a[0]),i.length=this.max,this.u.uNear.value=Math.max(30,Math.sqrt(i.at(-1)[0])-9)):this.u.uNear.value=this.near,i.forEach(([,r],a)=>{this.a.array.set([e.tx[r],this.ty[r],e.tz[r],e.th[r]],a*4),this.k.array[a]=e.tdead[r]}),this.a.needsUpdate=this.k.needsUpdate=!0,this.nearMesh.geometry.instanceCount=i.length}};function xi(s,t,e={}){return new de({glslVersion:Me,side:e.side??ui,uniforms:{...s,tLight:t,uGloss:{value:e.gloss??.15}},vertexColors:!0,vertexShader:`precision highp sampler2D; out vec3 vP, vN, vC; out float vV; uniform sampler2D tLight;
    void main(){ mat4 m = modelMatrix; 
    #ifdef USE_INSTANCING
      m = m*instanceMatrix;
    #endif
      vec4 p = m*vec4(position,1.); vP = p.xyz; vN = mat3(m)*normal; vC = pow(color,vec3(2.2)); vec3 l = textureLod(tLight,p.xz/4096.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = projectionMatrix*viewMatrix*p; }`,fragmentShader:`${De}${gi} in vec3 vP, vN, vC; in float vV; out vec4 o; uniform float uGloss; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N;
    float vis = vV*mix(dynShadow(vP+N*.02,.0012),1.,shadowEdge(vP));
    vec3 c = vC*(SUNC*vis*max(dot(N,uSun),0.)*.8 + SKYC*(.55+.35*N.y) + vec3(.55,.62,.72)*max(0.,.55-.45*N.y)*.6); vec3 R = reflect(-V,N); float fr = .04+.96*pow(1.-max(dot(N,V),0.),5.);
    c += uGloss*(skyBase(R)*fr*1.6+SUNC*vis*pow(max(dot(R,uSun),0.),60.)*2.2); o = vec4(film(haze(c,vP)),1.); }`})}var t_=(s,t)=>{let e=new ve(t).getRGB({},dn),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i.set([e.r,e.g,e.b],r*3);return s.setAttribute("color",new Ue(i,3)),s};function qe(s){let t=[],e=[],n=[],i=[];for(let[a,o,l]of s){a=a.clone(),l&&a.applyMatrix4(l),t_(a,o);let c=t.length/3;t.push(...a.attributes.position.array),e.push(...a.attributes.normal.array),n.push(...a.attributes.color.array);let h=a.attributes.position.count;if(a.index)for(let d of a.index.array)i.push(d+c);else for(let d=0;d<h;d++)i.push(d+c)}let r=new Se;return r.setAttribute("position",new Kt(t,3)),r.setAttribute("normal",new Kt(e,3)),r.setAttribute("color",new Kt(n,3)),r.setIndex(i),r}var Zt=(s,t,e,n=0,i=0,r=0)=>new ie().compose(new G(s,t,e),new Ce().setFromEuler(new We(n,i,r)),new G(1,1,1)),Lt=(s,t,e)=>new Wi(s,t,e),Ae=(s,t,e,n=10)=>new cs(s,t,e,n);function Sf(s,t,e,n={}){let i=[],r=[],a=(v,g,m,M)=>{i.push(...v,...g,...m);for(let _=0;_<3;_++)r.push(...M)},o=(v,g,m,M,_)=>{a(v,g,m,_),a(v,m,M,_)},l=[.42,.28,.19],c=[.45,.43,.41],h=[.16,.22,.28],d=[.95,.96,.98];for(let v of s.info.buildings){if(n[v.name])continue;let g=v.p,m=g.length,M=v.y-3,_=v.y+v.h,y=0;for(let A=0;A<m;A++)y+=g[A][0]*g[(A+1)%m][1]-g[(A+1)%m][0]*g[A][1];let w=y<0?g:[...g].reverse();w.forEach((A,F)=>{let D=w[(F+1)%m],P=Math.hypot(D[0]-A[0],D[1]-A[1]),U=(D[0]-A[0])/P,B=(D[1]-A[1])/P,z=B*.06,T=-U*.06,L=(O,Y,H=0)=>[A[0]+U*O+z*H,Y,A[1]+B*O+T*H];o(L(0,M),L(0,v.y+1.1),L(P,v.y+1.1),L(P,M),c),o(L(0,v.y+1.1),L(0,_),L(P,_),L(P,v.y+1.1),l);for(let O=v.y+1.5;O+1.5<_;O+=3)for(let Y=1.2;Y+1.6<P;Y+=2.8)for(let H of[-1,1]){let $=[L(Y,O,H),L(Y,O+1.4,H),L(Y+1.7,O+1.4,H),L(Y+1.7,O,H)];o(...$,h)}});let S=w.reduce((A,F)=>A+F[0],0)/m,x=w.reduce((A,F)=>A+F[1],0)/m,b=w.map(A=>{let F=Math.hypot(A[0]-S,A[1]-x);return[A[0]+(A[0]-S)/F*.9,A[1]+(A[1]-x)/F*.9]}),R=Jn.triangulateShape(b.map(A=>new Tt(A[0],A[1])),[]);for(let A of R)a(...A.map(F=>[b[F][0],_+.5,b[F][1]]),d);b.forEach((A,F)=>{let D=b[(F+1)%m];o([A[0],_-.15,A[1]],[A[0],_+.5,A[1]],[D[0],_+.5,D[1]],[D[0],_-.15,D[1]],d)})}let p=new Se;p.setAttribute("position",new Kt(i,3)),p.setAttribute("color",new Kt(r,3)),p.computeVertexNormals();let u=new He;u.add(new ue(p,xi(t,e,{side:me}))),u.children[0].frustumCulled=!1;let f=[];for(let v of s.jumps)for(let g of[-1,1])for(let[m,M]of[[0,"#e8581c"],[-v.up,"#1c62e8"]]){let _=v.x+v.dx*m-v.dz*g*(v.w+1.2),y=v.z+v.dz*m+v.dx*g*(v.w+1.2);f.push([Ae(.035,.035,2,6),M,Zt(_,s.y(_,y)+.8,y)])}if(f.length){let v=new ue(qe(f),xi(t,e));v.frustumCulled=!1,u.add(v)}return u}var vi=.54,Wh=3.12,Xh=3.55,Fe=2.9,Nn=3.72,lr=(s,t,e)=>new G(s,t,e),Vl=(s,t,e=14,n=7)=>new jr(new Zs(s.map(i=>lr(...i)),!1,"catmullrom",.35),e,t,n),xa=(s,t,e,n=.03)=>{let i=new hs,r=s/2-n,a=t/2-n;i.moveTo(-r,-a-n),i.lineTo(r,-a-n),i.quadraticCurveTo(r+n,-a-n,r+n,-a),i.lineTo(r+n,a),i.quadraticCurveTo(r+n,a+n,r,a+n),i.lineTo(-r,a+n),i.quadraticCurveTo(-r-n,a+n,-r-n,a),i.lineTo(-r-n,-a),i.quadraticCurveTo(-r-n,-a-n,-r,-a-n);let o=new $s(i,{depth:e-n,bevelEnabled:!0,bevelSize:n*.5,bevelThickness:n*.5,bevelSegments:1,curveSegments:3});return o.translate(0,0,-(e-n)/2),o},sn="#a3abb0",vs="#2a2e32",Gl="#23272c",Gh="#e2b117";function e_(s,t){let e=s*vi,n=e/2+.05,i=-Wh,r=[];if(r.push([Lt(.13,.15,t?.62:.34),vs,Zt(0,-.02,0)],[Ae(.05,.05,.3,8),sn,Zt(.09,-.06,0,0,0,Math.PI/2)]),t)for(let a of[-.22,.22])r.push([Ae(.07,.07,.05,10),"#111",Zt(.12,.06,a,0,0,Math.PI/2)]);r.push([Vl([[.12,-.06,0],[.3,-.22,0],[.33,-.7,.02],[.24,-1.25,.1],[.05,-1.62,.2],[0,-1.8,.24]],.042,18,8),sn]),r.push([Vl([[-n,i+.02,-.12],[-n,i+.05,.2],[-n,i+.55,.28],[-n,-2,.27],[-n+.14,-1.82,.25],[0,-1.8,.24],[n-.14,-1.82,.25],[n,-2,.27],[n,i+.55,.28],[n,i+.05,.2],[n,i+.02,-.12]],.032,60,7),sn]),r.push([Lt(e+.1,.05,.05),sn,Zt(0,i-.1,.12)],[Lt(e+.1,.05,.05),sn,Zt(0,i-.1,-.22)],[Lt(e+.06,.05,.04),sn,Zt(0,i+.62,.32)]);for(let a=0;a<s;a++){let o=(a-(s-1)/2)*vi;r.push([xa(vi-.05,.09,.46),Gl,Zt(o,i-.045,-.1,.05)],[xa(vi-.05,.56,.08),Gl,Zt(o,i+.34,.27,-.16)],[xa(vi-.16,.1,.02,.02),s===6?"#b3261e":"#3b4249",Zt(o,i+.53,.245,-.16)])}return qe(r)}var n_=s=>{let t=s*vi,e=-Wh;return qe([[Lt(.07,1.8,.07),sn,Zt(.12,-.9,.1)],[Lt(t+.1,.05,.05),sn,Zt(0,-1.82,.25)],...[-1,1].map(n=>[Lt(.05,1.35,.05),sn,Zt(n*(t/2+.05),e+.66,.25)]),[Lt(t,.09,.46),Gl,Zt(0,e-.04,-.1)],[Lt(t,.56,.08),Gl,Zt(0,e+.34,.27,-.16)]])};function i_(s){let t=s*vi,e=t/2-.02,n=[[Vl([[-e,0,0],[-e,-.12,-.3],[-e+.02,-.3,-.55],[-e+.1,-.33,-.6],[e-.1,-.33,-.6],[e-.02,-.3,-.55],[e,-.12,-.3],[e,0,0]],.02,44,6),vs]];for(let i=0;i<s;i+=2){let r=(i-(s-1)/2)*vi+vi/2,a=s===2?0:r;n.push([Vl([[a,-.33,-.6],[a,-.7,-.62],[a,-1,-.6]],.017,8,5),vs],[Ae(.02,.02,s===2?.8:.86,6),vs,Zt(a,-1,-.6,0,0,Math.PI/2)])}return qe(n)}function bf(s){let t=[[Lt(Fe*2+.5,.34,.36),sn,Zt(0,-.86,0)]];if(s){for(let e of[-1,1])t.push([Lt(.16,.5,3.2),vs,Zt(e*(Fe-.1),-.45,0)]);return qe(t)}for(let e of[-1,1]){let n=e*Fe;t.push([Lt(.1,.16,3),"#7d868c",Zt(n-e*.13,-.52,0)],[Lt(.12,.42,.5),sn,Zt(n-e*.13,-.7,0)]);for(let i of[-1,1])t.push([Lt(.08,.12,1.25),"#6b747a",Zt(n-e*.11,-.36,i*.82)]);for(let i=0;i<6;i++){let r=(i-2.5)*.53;t.push([Ae(.215,.215,.07,18),"#17191b",Zt(n,-.24,r,0,0,Math.PI/2)],[Ae(.15,.15,.09,12),"#9aa3a9",Zt(n,-.24,r,0,0,Math.PI/2)])}t.push([Lt(.42,.03,3.6),"#868f95",Zt(n-e*.52,-.92,0)]);for(let i of[-.45,0])t.push([Lt(.03,.03,3.6),Gh,Zt(n-e*.73,i,0)]);for(let i of[-1.78,0,1.78])t.push([Lt(.03,.95,.03),Gh,Zt(n-e*.73,-.45,i)]);t.push([Lt(.11,1.75,.11),sn,Zt(n-e*.95,0,0)],[Lt(.12,.1,.12),Gh,Zt(n-e*.3,.86,0)])}return t.push([Lt(Fe*2+.6,.13,.13),sn,Zt(0,.88,0)],[Ae(.05,.05,.5,8),vs,Zt(0,1.1,0)]),qe(t)}var s_=qe([[new cs(.27,.43,1,18,1,!0),sn,Zt(0,.5,0)]]),r_=(()=>{let s=[];for(let t of[-.2,.2])s.push([Lt(.035,1,.035),"#79828a",Zt(t,.5,.62)]);for(let t=0;t<4;t++)s.push([Lt(.4,.025,.025),"#79828a",Zt(0,(t+.5)/4,.62)]);return s.push([Lt(.03,.03,.32),"#79828a",Zt(0,.5,.46)]),qe(s)})();function a_(s,t,e,n){let i=new hs;i.moveTo(-t/2,0),i.lineTo(t/2,0),i.lineTo(t/2+.16,e*.45),i.absarc(t/2-n,e-n,n,0,Math.PI/2,!1),i.absarc(-t/2+n,e-n,n,Math.PI/2,Math.PI,!1),i.lineTo(-t/2-.16,e*.45),i.lineTo(-t/2,0);let r=new $s(i,{depth:s-1.2,bevelEnabled:!0,bevelSize:.55,bevelOffset:-.55,bevelThickness:.6,bevelSegments:5,curveSegments:9});return r.translate(0,0,-(s-1.2)/2),r}var Hh=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),Hl=class{constructor(t,e,n){this.group=new He,this.lifts=[];let i=xi(e,n,{gloss:.35}),r=xi(e,n,{gloss:.7,side:me}),a=xi(e,n,{gloss:2.4,side:me}),o=[],l=[],c=[],h=[],d=[];this.world=t,this.booths=[],this.lines=[];for(let m of t.info.lifts){let M=m.line;t.base(...M[0])>t.base(...M.at(-1))&&(M=[...M].reverse());let _=Ni(M);if(_<60)continue;let y=M[0],w=M.at(-1),S=Math.hypot(w[0]-y[0],w[1]-y[1]),x=(w[0]-y[0])/S,b=(w[1]-y[1])/S,R=Math.atan2(-x,-b),A=!!m.fast,F=A?5:2.4,D=t.info.pylons.map(L=>{let O=(L[0]-y[0])*x+(L[1]-y[1])*b;return Math.abs((L[0]-y[0])*-b+(L[1]-y[1])*x)<9&&O>12&&O<_-12?O:-1}).filter(L=>L>0).sort((L,O)=>L-O);if(D=D.filter((L,O)=>!O||L-D[O-1]>8),D.length<2){let L=Math.round(_/85);D=Array.from({length:L-1},(O,Y)=>(Y+1)*_/L)}let P=L=>{let O=-1e9;for(let Y of[-1,1])for(let H of[-4,0,4])O=Math.max(O,t.base(L[0]-b*Y*Fe+x*H,L[1]+x*Y*Fe+b*H));return O},U=[{s:0,y:P(y)+Nn},...D.map(L=>{let O=Mn(M,L);return{s:L,y:t.base(...O)+9.6,p:O,tower:!0}}),{s:_,y:P(w)+Nn}],B={...m,line:M,len:_,dx:x,dz:b,yaw:R,pts:U,gap:Fe,v:F,fast:A,arc:Math.PI*Fe,rate:1,phase:0};B.total=2*(_+B.arc),this.lifts.push(B);for(let L=0;L<60;L++){let O=0;for(let Y=5;Y<_-5;Y+=4)for(let H of[-1,1]){let $=this.at(B,Y,H),ft=t.y($[0],$[2])+Nn+Math.min(2.2,Math.min(Y,_-Y)*.06)-$[1];if(ft<=.01)continue;O++;let W=1;for(;W<U.length-1&&U[W].s<Y;)W++;((Y-U[W-1].s)/(U[W].s-U[W-1].s)>.5||W===1)&&W<U.length-1?U[W].y+=ft*.6:W>1&&(U[W-1].y+=ft*.6)}if(!O)break}let z=L=>{if(!A)return F;let O=(L+B.arc/2)%(B.total/2),Y=Math.abs(O>B.total/4?O-B.total/2:O)-B.arc/2;return .95+(F-.95)*Hh((Y-3)/11)};B.T=[0];for(let L=0;L<B.total;L+=.5)B.T.push(B.T.at(-1)+.5/z(L+.25));B.time=B.T.at(-1),B.n=Math.round(B.time/({6:8.5,4:7.5,2:6.2}[m.seats]||7)),B.gapT=B.time/B.n,B.booth=[],U.forEach((L,O)=>{if(L.tower){let Y=t.base(...L.p)-1.2;h.push({x:L.p[0],z:L.p[1],y:L.y,g:Y,yaw:R}),c.push([String(O),L.p[0]-x*.46,Math.min(L.y-2,Y+5.2),L.p[1]-b*.46,R,.62])}}),[[y,U[0].y,1],[w,U.at(-1).y,-1]].forEach(([L,O,Y])=>{let H=O-Nn,$=Zt(L[0],O,L[1],0,R),ft=(St,qt,...$t)=>o.push([St,qt,$.clone().multiply(Zt(...$t))]),W=-Y;if(A){l.push(["shell",$.clone().multiply(Zt(0,-.32,W*3.4))]),ft(Lt(1.3,Nn+4,1.6),"#b9c0c4",0,-Nn/2-2,W*-.6),ft(Lt(.8,Nn+4,1.1),"#b9c0c4",0,-Nn/2-2,W*6.6),ft(Lt(5,.25,14.4),"#50585e",0,-.3,W*3.4);for(let St of[-1,1]){ft(Lt(.12,.14,13.4),"#7f888e",St*Fe,.22,W*3.4);for(let qt=0;qt<16;qt++)ft(Ae(.16,.16,.1,10),"#16181a",St*Fe,.42,W*(3.4+(qt-7.5)*.8),0,0,Math.PI/2)}ft(Ae(2.7,2.7,.16,36),"#6b7379",0,.1,-W*.2)}else{ft(Ae(Fe,Fe,.1,40),"#8b9399",0,0,0),ft(new Kr(Fe-.02,.09,8,48),"#1b1d1f",0,0,0,Math.PI/2);for(let St=0;St<6;St++)ft(Lt(Fe*1.9,.16,.14),"#666f75",0,.1,0,0,St*Math.PI/6);ft(Ae(.34,.34,.7,14),vs,0,.1,0),ft(Ae(.36,.5,Nn+4,18),sn,0,-Nn/2-2.1,0),ft(Lt(.5,.42,5.6),sn,0,.72,W*1.9),ft(Lt(.6,Nn+5,.6),sn,0,-Nn/2-1.6,W*4.4),Y>0&&(ft(xa(1.7,1.25,3,.18),"#2f5d8c",0,1.55,W*1.3),ft(Lt(1.74,.14,3.04),"#e8ecef",0,1.25,W*1.3))}let it=Fe+3.1,vt=W*1.5,zt=L[0]-b*it+-x*vt,ut=L[1]+x*it-b*vt,Rt=Math.max(t.base(zt,ut),H-.6)-O,Jt=(St,qt,$t,Z,tt,...lt)=>ft(St,qt,it+$t,Rt+Z,vt+tt,...lt);this.booths.push([zt,ut]),B.booth.push([zt,ut]),Jt(Lt(2.3,3.2,2.7),"#6d5139",0,-.6,0);for(let[St,qt]of[[-1.1,-1.3],[1.1,-1.3],[-1.1,1.3],[1.1,1.3]])Jt(Lt(.14,1.4,.14),"#4d3826",St,1.65,qt);if(Jt(Lt(3.1,.14,3.5),"#3b2c20",0,2.38,0),Jt(xa(3,.34,3.4,.14),"#f2f5fa",0,2.6,0),l.push(["glass",Lt(2.16,1.3,2.56),$.clone().multiply(Zt(it,Rt+1.62,vt))]),Jt(Lt(.07,2,.9),"#8b3a22",-1.17,.1+.9,.4),Jt(Lt(.5,.06,.06),"#d9d9d9",-1.4,1.1,-.9),Jt(Ae(.05,.05,.3,8),"#c81e1e",-1.6,1.15,-.9),c.push([m.name,L[0]+x*W*(A?-10.55:-.2)*-1*(Y>0,1),O+(A?1:2.75),L[1]+b*W*(A?-10.55:-.2)*-1,Y>0?R+Math.PI:R,3.6,1]),Y>0){let St=Math.min(4,Math.max(2,m.seats/2+1)),qt=-Nn+.1;for(let $t=0;$t<=St;$t++)for(let Z=0;Z<5;Z++){let tt=Fe+($t-St/2)*1.35,lt=3.5+Z*2.4,Mt=L[0]-b*tt-x*lt,mt=L[1]+x*tt-b*lt,Yt=t.y(Mt,mt)-O;if(!this.blocked(zt,ut,Mt,mt)&&(ft(Ae(.028,.028,1.3,7),"#e8641c",tt,Yt+.5,lt),Z)){let Ht=L[0]-b*tt-x*(lt-2.4),se=L[1]+x*tt-b*(lt-2.4),re=t.y(Ht,se)-O,fe=Math.hypot(2.4,Yt-re);ft(Lt(.022,.022,fe),"#1c3f8f",tt,(Yt+re)/2+1,lt-1.2,Math.atan2(-(Yt-re),2.4))}}for(let $t=0;$t<St;$t++)for(let Z=0;Z<4;Z++){let tt=Fe+($t+.5-St/2)*1.35,lt=4.2+Z*2+($t*7+Z*3)%5*.1;this.lines.push([L[0]-b*tt-x*lt,L[1]+x*tt-b*lt,R+(($t*5+Z*3)%7-3)*.07,B])}ft(Lt(2.6,.05,.16),"#c81e1e",Fe,qt-.02,1.4)}});let T=[];for(let L=0;L<B.total;){let O=this.loop(B,L);T.push([O[0],O[1]+0,O[2]]),L+=L>_&&L<_+B.arc||L>2*_+B.arc?.6:5}d.push(T)}let p=(m,M,_=!0)=>{let y=new ue(m,M);return y.frustumCulled=!1,this.group.add(y),_&&this.solid.push(y),y};this.solid=[],p(qe(o),i);let u=a_(15.4,6.5,2.35,.85),f=[],v=[];for(let m of l)if(m[0]==="glass")v.push([m[1],"#1d2a33",m[2]]);else{let M=m[1];f.push([u,"#dfe5e9",M]);for(let _ of[-1,1])v.push([Lt(.05,.72,12.6),"#101820",M.clone().multiply(Zt(_*3.4,1.12,0))]),f.push([Lt(.06,.16,13.2),"#b3261e",M.clone().multiply(Zt(_*3.36,.42,0,0,0,_*-.1))]);for(let _ of[-1,1])v.push([Lt(4.6,.85,.05),"#101820",M.clone().multiply(Zt(0,1.2,_*7.7))])}p(qe(f),r),p(qe(v),a);let g=(m,M,_=!0)=>{let y=new Ri(m,i,M);return y.frustumCulled=!1,y.count=0,this.group.add(y),_&&this.solid.push(y),y};this.towers=h,this.tube=g(s_,h.length),this.heads=g(bf(!1),24),this.ladders=g(r_,24),this.headF=g(bf(!0),h.length,!1),this.kinds={};for(let m of[2,4,6])this.kinds[m]={near:g(e_(m,m===6),14),far:g(n_(m),320,!1),bar:g(i_(m),14)};this.ribbon=qh(d,e,.021,[.03,.033,.036]),this.group.add(this.ribbon),this.group.add(Yh(c,e,n)),this.cx=this.cz=1e9,this.m=new ie,this.riders=null}blocked(t,e,n,i){return Math.hypot(t-n,e-i)<1.9}at(t,e,n){let i=1;for(;i<t.pts.length-1&&t.pts[i].s<e;)i++;let r=t.pts[i-1],a=t.pts[i],o=Math.min(1,Math.max(0,(e-r.s)/(a.s-r.s))),l=r.y+(a.y-r.y)*o-4*o*(1-o)*(a.s-r.s)*.016,c=Mn(t.line,e);return[c[0]-t.dz*n*Fe,l,c[1]+t.dx*n*Fe]}loop(t,e){if(e=(e%t.total+t.total)%t.total,e<=t.len)return[...this.at(t,e,1),t.yaw];let n=e<t.len+t.arc;if(!n&&e<=2*t.len+t.arc)return[...this.at(t,2*t.len+t.arc-e,-1),t.yaw+Math.PI];let i=n?(e-t.len)/Fe:(e-2*t.len-t.arc)/Fe,r=n?t.line.at(-1):t.line[0],a=(n?t.pts.at(-1):t.pts[0]).y,o=n?1:-1,l=o*Fe*Math.cos(i),c=o*Fe*Math.sin(i);return[r[0]-t.dz*l+t.dx*c,a,r[1]+t.dx*l+t.dz*c,t.yaw+i+(n?0:Math.PI)]}u(t,e){e=(e%t.time+t.time)%t.time;let n=0,i=t.T.length-1;for(;i-n>1;){let r=n+i>>1;t.T[r]<=e?n=r:i=r}return Math.min(t.total,(n+(e-t.T[n])/(t.T[i]-t.T[n]))*.5)}chairU(t,e){return this.u(t,t.phase+e*t.gapT)}pickChair(t,e){let n=0,i=1e9;for(let r=0;r<t.n;r++){let a=this.chairU(t,r),o=a>=e?a-e:1e6+e-a;o<i&&(i=o,n=r)}return n}seat(t,e,n){return(n-(t.seats-1)/2)*vi}taken(t,e,n){let i=Math.imul(e*31+n*7+t.seats*101+(t.len|0),2654435761)>>>0;return i=(i^i>>>13)%100,(Math.imul(e+3,40503)>>>4)%100>22&&i<62}step(t){for(let e of this.lifts)e.phase=(e.phase+t*e.rate)%e.time}update(t,e){let n=new We(0,0,0,"YXZ"),i=new Ce,r=lr(0,0,0),a=lr(1,1,1),o=this.m,l=new ie,c={2:[0,0],4:[0,0],6:[0,0]},h=this.riders;h&&h.begin();for(let d of this.lifts){let p=this.kinds[d.seats]||this.kinds[4],u=c[d.seats]||c[4];for(let f=0;f<d.n;f++){let v=this.chairU(d,f),g=this.loop(d,v),m=Math.hypot(g[0]-t.x,g[1]-t.y,g[2]-t.z);if(m>1500)continue;let M=e&&e.L===d&&e.i===f,_=M?0:Math.sin(d.phase*1.3+f*2.1)*.018;if(i.setFromEuler(n.set(_,- -g[3],0)),o.compose(r.set(g[0],g[1],g[2]),i,a),m<42&&u[0]<14){p.near.setMatrixAt(u[0],o);let y=v<d.len,w=y?1-Hh((v-14)/8)+Hh((v-d.len+26)/8):1;p.bar.setMatrixAt(u[0]++,l.copy(o).multiply(Zt(0,-Wh+.64,.22,w*1.75)))}else u[1]<320&&p.far.setMatrixAt(u[1]++,o);if(h&&m<420&&v>1.5&&v<d.len-2)for(let y=0;y<d.seats;y++)this.taken(d,f,y)&&!(M&&y===e.k)&&h.add(l.copy(o).multiply(Zt(this.seat(d,f,y),-Xh,0)),f*7+y*3+d.seats,m)}}for(let d of[2,4,6]){let p=this.kinds[d];p.near.count=p.bar.count=c[d][0],p.far.count=c[d][1];for(let u of[p.near,p.bar,p.far])u.instanceMatrix.needsUpdate=!0}if(h&&h.end(),Math.hypot(t.x-this.cx,t.z-this.cz)>12){this.cx=t.x,this.cz=t.z;let d=0,p=0,u=0;for(let f of this.towers){let v=f.y-.7-f.g,g=Math.hypot(f.x-t.x,f.z-t.z);i.setFromEuler(n.set(0,f.yaw,0)),this.tube.setMatrixAt(u++,o.compose(r.set(f.x,f.g,f.z),i,lr(1,v,1))),g<170&&d<24?(this.ladders.setMatrixAt(d,o),this.heads.setMatrixAt(d++,o.compose(r.set(f.x,f.y,f.z),i,a))):this.headF.setMatrixAt(p++,o.compose(r.set(f.x,f.y,f.z),i,a))}this.tube.count=u,this.heads.count=this.ladders.count=d,this.headF.count=p;for(let f of[this.tube,this.heads,this.ladders,this.headF])f.instanceMatrix.needsUpdate=!0}}near(t,e,n=24){return this.lifts.find(i=>Math.hypot(i.line[0][0]-t,i.line[0][1]-e)<n)}hit(t,e,n=.3){for(let i of this.towers){let r=Math.hypot(t-i.x,e-i.z);if(r<.43+n)return[i.x,i.z,.43+n,r]}for(let i of this.lifts)for(let r of[0,1]){let a=r?i.line.at(-1):i.line[0],o=Math.hypot(t-a[0],e-a[1]);if(o<.75+n)return[a[0],a[1],.75+n,o];let l=i.booth[r],c=Math.hypot(t-l[0],e-l[1]);if(c<1.5+n)return[l[0],l[1],1.5+n,c]}return null}};function qh(s,t,e,n,i=0){let r=[],a=[],o=[],l=[];for(let p of s)for(let u=0;u<p.length;u++){let f=p[Math.max(0,u-1)],v=p[Math.min(p.length-1,u+1)],g=lr(v[0]-f[0],v[1]-f[1],v[2]-f[2]).normalize(),m=r.length/3;for(let M of[-1,1])r.push(...p[u]),a.push(g.x,g.y,g.z),o.push(M);u&&l.push(m-2,m-1,m,m-1,m+1,m)}let c=new Se,h=(p,u)=>new Kt(p,u);c.setAttribute("position",h(r,3)),c.setAttribute("aD",h(a,3)),c.setAttribute("aS",h(o,1)),c.setIndex(l);let d=new ue(c,new de({glslVersion:Me,side:me,uniforms:{...t,uR:{value:e},uCol:{value:lr(...n)},uPxl:{value:1/900}},vertexShader:"uniform vec3 uEye; uniform float uR, uPxl; in vec3 aD; in float aS; out vec3 vP, vS; out float vK; void main(){ vec3 e = uEye-position; float d = length(e), w = max(uR,d*uPxl*.75*tan(.5)); vK = uR/w; vec3 s = normalize(cross(aD,e)); vS = vec3(aS); vP = position+s*aS*w; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${De} in vec3 vP, vS; in float vK; out vec4 o; uniform vec3 uCol; void main(){ float r = sqrt(max(0.,1.-vS.x*vS.x)); o = vec4(film(haze(uCol*(SKYC*.6+SUNC*(.25+.45*r)+${i.toFixed(2)}),vP)),clamp(vK*1.6,.25,1.)); }`,transparent:!0}));return d.frustumCulled=!1,d.renderOrder=2,d}function Yh(s,t,e,n={}){let i=[...new Set(s.map(w=>w[0]))],r=w=>w.length>3,a=document.createElement("canvas"),o=128,l=[],c=0;for(let w of i)l.push([w,c]),c+=o;let h=Math.ceil(c/2048),d=640;a.width=d*h,a.height=Math.min(2048,c||1);let p=a.getContext("2d"),u={};p.textAlign="center",p.textBaseline="middle";for(let[w,S]of l){let x=Math.floor(S/2048)*d,b=S%2048,R=r(w)?d:128,A=n[w]||{};p.fillStyle=A.bg||(r(w)?"#163a5c":"#f4f4f0"),p.fillRect(x,b,R,o),p.strokeStyle=A.fg||(r(w)?"#ffffff":"#16181b"),p.lineWidth=6,p.strokeRect(x+7,b+7,R-14,o-14),p.fillStyle=A.fg||(r(w)?"#fff":"#111");let F=w.split("|");F.forEach((D,P)=>{let U=r(w)?F.length>1?50:66:84;do p.font=`800 ${U}px system-ui,sans-serif`;while(p.measureText(D).width>R-44&&(U-=3)>14);p.fillText(D,x+R/2,b+o*(P+.5)/F.length*(F.length>1?.84:1)+(F.length>1?o*.08:4))}),u[w]=[x/a.width,b/a.height,R/a.width,o/a.height,R/o]}let f=[],v=[],g=[],m=[];for(let[w,S,x,b,R,A]of s){let[F,D,P,U,B]=u[w],z=A/B,T=Math.cos(R),L=Math.sin(R),O=f.length/3;for(let[Y,H]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])f.push(S+T*Y*A,x+H*z,b-L*Y*A),g.push(L,0,T),v.push(F+P*(Y+.5),D+U*(.5-H));m.push(O,O+1,O+2,O,O+2,O+3)}let M=new ls(a);M.flipY=!1,M.anisotropy=8,M.generateMipmaps=!0,M.minFilter=yn;let _=new Se;_.setAttribute("position",new Kt(f,3)),_.setAttribute("normal",new Kt(g,3)),_.setAttribute("uv",new Kt(v,2)),_.setIndex(m);let y=new ue(_,new de({glslVersion:Me,side:me,uniforms:{...t,tLight:e,tS:{value:M}},vertexShader:"out vec2 u; out vec3 vP, vN; void main(){ u = uv; vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${De} uniform sampler2D tS; in vec2 u; in vec3 vP, vN; out vec4 o; void main(){ vec3 n = normalize(vN); bool back = dot(n,uEye-vP) < 0.; if (back) n = -n; vec3 c = back ? vec3(.35) : pow(texture(tS,u).rgb,vec3(2.2)); o = vec4(film(haze(c*(SUNC*max(dot(n,uSun),0.)*.7+SKYC*.7+.35),vP)),1.); }`}));return y.frustumCulled=!1,y}var Zh=(s,t)=>(s>>4)*1024+(t>>4);function Tf(s){let t=s.info,e={spans:[],poles:[],signs:[],posts:[],rails:[],gates:[],grid:new Map,m:0},n=(f,v)=>f>6&&v>6&&f<4090&&v<4090,i=(f,v,g,m)=>g.some(M=>M.some((_,y)=>y&&o_(f,v,M[y-1],_)<m*m)),r=t.lifts.map(f=>f.line),a=t.buildings.map(f=>[...f.p,f.p[0]]),o=(f,v,g)=>{let m={a:f,b:v,kind:g},M=Math.ceil(Math.hypot(v[0]-f[0],v[1]-f[1])/6);for(let _=0;_<=M;_++){let y=Zh(f[0]+(v[0]-f[0])*_/M,f[1]+(v[1]-f[1])*_/M),w=e.grid.get(y);w||e.grid.set(y,w=[]),w.includes(m)||w.push(m)}return m},l=(f,v)=>{let g=[];for(let m=1;m<f.length;m++){let M=f[m-1],_=f[m],y=Math.max(1,Math.round(Math.hypot(_[0]-M[0],_[1]-M[1])/v));for(let w=m>1?1:0;w<=y;w++)g.push([M[0]+(_[0]-M[0])*w/y,M[1]+(_[1]-M[1])*w/y])}return g},c=(f,v)=>t.runs.some(g=>g.line.some((m,M)=>{if(!M)return!1;let _=g.line[M-1],y=m[0]-_[0],w=m[1]-_[1],S=v[0]-f[0],x=v[1]-f[1],b=y*x-w*S;if(!b)return!1;let R=((f[0]-_[0])*x-(f[1]-_[1])*S)/b,A=((f[0]-_[0])*w-(f[1]-_[1])*y)/b;return R>=0&&R<=1&&A>-.35&&A<1.35})),h=(f,v,g)=>{let m=null,M=0;for(let[_,y]of l(f,8)){let w=Math.hypot(...s.slope(_,y,3));if(!n(_,y)||w>1.35||i(_,y,a,5)||i(_,y,r,7)||v&&i(_,y,t.roads,12)){m=null;continue}let x=s.y(_,y),b=[_,x,y];if(e.poles.push(b),m&&!c([m[0],m[2]],[_,y])&&(e.spans.push([m,b]),o([m[0],m[2]],[_,y],"rope"),e.m+=Math.hypot(_-m[0],y-m[2]),v&&++M%8===4)){let R=_-m[0],A=y-m[2],F=Math.hypot(R,A),D=(_+m[0])/2,P=(y+m[2])/2,U=-A/F,B=R/F;g(D+U*3,P+B*3)||(U=-U,B=-B),e.signs.push([D,(x+m[1])/2,P,Math.atan2(U,B)])}m=b}},d=t.boundary,p=[...d,d[0]],u=(f,v)=>{let g=!1;for(let m=0,M=d.length-1;m<d.length;M=m++)d[m][1]>v!=d[M][1]>v&&f<(d[M][0]-d[m][0])*(v-d[m][1])/(d[M][1]-d[m][1])+d[m][0]&&(g=!g);return g};e.inside=u,h(p,!0,u);for(let f of t.ropes)h(f,!1);for(let f of t.gates)e.gates.push(f.map(([v,g])=>[v,s.y(v,g),g]));for(let f of t.fences){let v=null;for(let[g,m]of l(f,2.4)){if(!n(g,m)){v=null;continue}let M=[g,s.y(g,m),m];e.posts.push(M),v&&!c([v[0],v[2]],[g,m])&&(e.rails.push([v,M]),o([v[0],v[2]],[g,m],"fence")),v=M}}return e.cross=(f,v,g,m)=>{for(let M of new Set([Zh(f,v),Zh(g,m)]))for(let _ of e.grid.get(M)||[]){let{a:y,b:w}=_,S=g-f,x=m-v,b=w[0]-y[0],R=w[1]-y[1],A=S*R-x*b;if(Math.abs(A)<1e-9)continue;let F=((y[0]-f)*R-(y[1]-v)*b)/A,D=((y[0]-f)*x-(y[1]-v)*S)/A;if(F>=0&&F<=1&&D>=0&&D<=1){let P=Math.hypot(b,R),U=-R/P,B=b/P;return U*S+B*x>0&&(U=-U,B=-B),{kind:_.kind,nx:U,nz:B}}}return null},e}function o_(s,t,e,n){let i=n[0]-e[0],r=n[1]-e[1],a=Math.min(1,Math.max(0,((s-e[0])*i+(t-e[1])*r)/(i*i+r*r||1)));return(s-e[0]-i*a)**2+(t-e[1]-r*a)**2}var wf=1.12;function Af(s,t,e){let n=s.ropes,i=new He,r=xi(t,e),a=(w,S)=>{let x=new Ri(w,r,Math.max(1,S.length));return x.count=S.length,S.forEach((b,R)=>x.setMatrixAt(R,b)),x.frustumCulled=!1,i.add(x),x},o=qe([[Ae(.017,.021,2.1,6),"#c9a767",Zt(0,.55,0)],[Ae(.024,.024,.22,6),"#e4561b",Zt(0,1.5,0)],...[.2,.6,1].map(w=>[Ae(.024,.024,.02,6),"#8f7340",Zt(0,w,0)])]),l=a(o,n.poles.map((w,S)=>Zt(w[0],w[1],w[2],Math.sin(S*12.9)*.06,S,Math.sin(S*7.7)*.06))),c=(w,S,x,b,R=5)=>Array.from({length:R+1},(A,F)=>{let D=F/R;return[w[0]+(S[0]-w[0])*D,w[1]+(S[1]-w[1])*D+x-4*D*(1-D)*b,w[2]+(S[2]-w[2])*D]});i.add(qh(n.spans.map(([w,S],x)=>c(w,S,wf,.16+x*7%5*.025)),t,.0075,[.85,.3,.02]));let h=[],d=[];n.spans.forEach(([w,S],x)=>{let b=Math.max(2,Math.round(Math.hypot(w[0]-S[0],w[2]-S[2])/1.6)),R=.16+x*7%5*.025,A=Math.hypot(S[0]-w[0],S[2]-w[2])||1,F=(S[0]-w[0])/A*.05,D=(S[2]-w[2])/A*.05;for(let P=0;P<b;P++){let U=(P+.5)/b,B=w[0]+(S[0]-w[0])*U,z=w[1]+(S[1]-w[1])*U+wf-4*U*(1-U)*R,T=w[2]+(S[2]-w[2])*U,L=.26+P*3%4*.03;for(let[O,Y]of[[-1,0],[1,0],[.8,1],[-1,0],[.8,1],[-.8,1]])h.push(B+F*O,z-L*Y,T+D*O),d.push(Y,x*3.7+P*1.3)}});let p=new Se;p.setAttribute("position",new Kt(h,3)),p.setAttribute("uv",new Kt(d,2));let u=new ue(p,new de({glslVersion:Me,side:me,uniforms:t,vertexShader:"uniform float uTime; out vec3 vP; void main(){ vP = position; float w = sin(uTime*5.+uv.y*9.)+.6*sin(uTime*8.3+uv.y*5.); vP += vec3(.10+.05*w,.05+.02*w,.07*w)*uv.x; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${De} in vec3 vP; out vec4 o; void main(){ vec3 n = normalize(cross(dFdx(vP),dFdy(vP))); o = vec4(film(haze(vec3(.95,.24,.02)*(SUNC*(.18+.55*abs(dot(n,uSun)))+SKYC*.7),vP)),1.); }`}));u.frustumCulled=!1,i.add(u);let f=n.signs.map(([w,S,x,b])=>["SKI AREA|BOUNDARY",w+Math.sin(b)*.05,S+1.02,x+Math.cos(b)*.05,b,1.5]),v=[];for(let[w,S]of n.gates){let x=[(w[0]+S[0])/2,(w[1]+S[1])/2,(w[2]+S[2])/2],b=Math.hypot(S[0]-w[0],S[2]-w[2]),R=Math.atan2(-(S[2]-w[2]),S[0]-w[0]);for(let A of[w,S])v.push([Ae(.07,.07,3.4,10),"#5b4630",Zt(A[0],A[1]+1.3,A[2])]);v.push([Lt(b+.3,.12,.1),"#5b4630",Zt(x[0],x[1]+2.95,x[2],0,R)]);for(let A of[0,Math.PI])f.push(["OPEN|ACCESS GATE",x[0]+Math.sin(R+A)*.08,x[1]+2.55,x[2]+Math.cos(R+A)*.08,R+A,Math.min(2.6,b*.8)])}if(v.length){let w=new ue(qe(v),r);w.frustumCulled=!1,i.add(w),i.solid2=w}f.length&&i.add(Yh(f,t,e,{"SKI AREA|BOUNDARY":{bg:"#d8401a",fg:"#fff"},"OPEN|ACCESS GATE":{bg:"#1d7a45",fg:"#fff"}}));let g=qe([[Lt(.11,1.7,.11),"#6d5a45",Zt(0,.45,0)]]),m=a(g,n.posts.map((w,S)=>Zt(w[0],w[1],w[2],0,S*.3,Math.sin(S*5.1)*.03))),M=qe([.42,.8,1.16].map(w=>[Lt(1,.14,.035),"#8a7459",Zt(0,w,0)])),_=n.rails.map(([w,S])=>{let x=new G(S[0]-w[0],S[1]-w[1],S[2]-w[2]),b=x.length(),R=Math.atan2(-x.z,x.x);return Zt((w[0]+S[0])/2,(w[1]+S[1])/2,(w[2]+S[2])/2,0,R,Math.asin(x.y/b)).scale(new G(b+.1,1,1))}),y=a(M,_);return i.solid=[l,m,y,...i.solid2?[i.solid2]:[]],i}var l_=Math.PI*2,$h=(s,t,e)=>Math.min(e,Math.max(t,s)),gn=(s,t,e)=>s+(t-s)*e,va=s=>(s=$h(s,0,1),s*s*(3-2*s)),c_=.105,h_=-.17,Ef=1.7,Cf=3.7,u_=s=>.72+.3*Math.abs(s),Kh=(s,t=0)=>Math.max(Math.abs(s)/u_(s),.95*Math.min(1,Math.abs(t)))*(s<0?-1:1),Jh=(s,t)=>{let e=t>0?c_:h_;return[Math.sin(t)*e,s+e-Math.cos(t)*e]};function Rf(s,t,e=0){let n=Math.abs(Kh(t,e)),i=va((Math.abs(t)-2)/1.4),r=gn(.61,.37,i),a=n?r*Math.abs(t)/n/2:0,o=$h(a/.3,0,1),l=.3*o*(1-i*.75),c=-gn(.56,.74,i)*o;if(s-=Math.floor(s),s<r){let _=s/r,y=_<.16?l*(1-va(_/.16)):_>.55?c*va((_-.55)/.45)**1.3:0;return[...Jh(gn(-a,a,_),y),y]}let h=(s-r)/(1-r),d=Jh(a,c),p=Jh(-a,l),u=n?(1-r)/n*Math.abs(t):0,f=2*h**3-3*h*h+1,v=h**3-2*h*h+h,g=-2*h**3+3*h*h,m=h**3-h*h,M=gn(.055+.035*o,.23,i)*Math.sin(Math.PI*h**gn(.8,.62,i));return[f*d[0]+g*p[0]+M,f*d[1]+g*p[1]+(v+m)*u*.8,h<.72?gn(c,l,va(h/.72))-i*.45*Math.sin(Math.PI*$h(h/.7,0,1)):l]}function Pf(s,t,e=0){let n=va((Math.abs(t)-2)/1.4),i=Math.min(1,Math.abs(t)/1.2+Math.abs(e)*.4),r=(a,o)=>Math.cos(l_*a*(s-o));return{run:n,drop:gn(.018*i,.072,n),bob:gn(.018*i*r(2,.3),-.042*r(2,.185),n),sway:-gn(.03,.012,n)*i*r(1,.3),yaw:-gn(.13,.16,n)*i*r(1,.02),tilt:-gn(.05,.06,n)*i*r(1,.3),chest:gn(.15,.24,n)*i*r(1,.04),pitch:-gn(.05+.02*i,.23,n)-.018*i*r(2,.1),swing:[-1,1].map(a=>a*gn(.46*i,.78,n)*r(1,.03)),bend:[-1,1].map(a=>gn(.3+.26*i*Math.max(0,a*r(1,.05)),1.55+.22*a*r(1,.05),n))}}var cn=(s=0,t=0,e=0)=>new G(s,t,e),cr=cn(),tn=1/120;var If=[.13,.13,.14,.08,.08,.06,.06,.05,.05,.11,.11,.07,.07,.09,.09],_s=[3,4,1.4,1.4,1.4,.7,.7,.5,.5,2,2,1.2,1.2,1.3,1.3],Lf=[[0,.95,0],[0,1.42,0],[0,1.7,-.01],[-.185,1.43,0],[.185,1.43,0],0,0,0,0,[-.095,.93,0],[.095,.93,0]].map(s=>s&&cn(...s)),f_=[[0,1,1],[0,9,1],[0,10,1],[9,10,1],[1,3,1],[1,4,1],[3,4,1],[3,9,.25],[4,10,.25],[3,10,.25],[4,9,.25],[1,2,1],[2,3,.4],[2,4,.4]],p_=[[3,5,.29],[4,6,.29],[5,7,.265],[6,8,.265],[9,11,.41],[10,12,.41],[11,13,.4063],[12,14,.4063]],m_=[[3,7,.22],[4,8,.22],[9,13,.34],[10,14,.34],[11,12,.17],[13,14,.19],[5,1,.22],[6,1,.22],[7,0,.2],[8,0,.2],[7,1,.2],[8,1,.2],[2,11,.28],[2,12,.28],[2,7,.16],[2,8,.16],[2,9,.5],[2,10,.5],[11,1,.28],[12,1,.28]],Wl=class{constructor(t,e,n,i,r=1,a=null,o=Math.random){this.w=i,this.k=r,this.s=e,this.acc=0,this.t=0,this.p=t.map(u=>u.clone()),this.q=this.p.map(u=>u.clone());let l=cn(e.vx,e.vy,e.vz),c=l.length(),h=cn(-e.vz,0,e.vx);h.lengthSq()<.01&&h.set(1,0,0),h.normalize();let d=h.multiplyScalar(-Math.min(8.5,1.4+n*.42+c*.16)).add(cn((o()-.5)*2.4,(o()-.5)*6,(o()-.5)*2.4)),p=this.p[13].clone().add(this.p[14]).multiplyScalar(.5).lerp(this.p[0],.45);this.p.forEach((u,f)=>{let v=cn().crossVectors(d,cr.copy(u).sub(p)).add(l);f>4&&f<9&&v.add(cn(o()-.5,o()*.8,o()-.5).multiplyScalar(2.4)),this.q[f].addScaledVector(v,-tn)}),this.off=n>6||c>7,this.skis=[0,1].map(u=>{let f=a[u],v=cn(0,.02,-.8).applyMatrix4(f),g=cn(0,.02,.9).applyMatrix4(f),m=cn(0,1,0).transformDirection(f),M=()=>(o()-.5)*2,_=l.clone().multiplyScalar(.75+o()*.35).add(cn(M(),1+o()*2.2,M())),y=cn(M()*2.2,M()*2.5,M()*2.2);return{p:[v,g],q:[v,g].map((w,S)=>w.clone().addScaledVector(_.clone().addScaledVector(y,S?1:-1),-tn)),up:m,len:v.distanceTo(g),at:this.off?.03+u*.16+o()*.12:1e9}}),this.tips=[0,1].map(u=>{let f=this.p[7+u].clone().add(cn(0,-.7,.6));return{p:f,q:f.clone().addScaledVector(l,-tn)}})}ground(t,e,n,i){let r=this.w.y(t.x,t.z);if(t.y-n>r)return!1;let a=this.w.normal(t.x,t.z,.4),o=(r+n-t.y)*a[1];t.x+=a[0]*o,t.y+=a[1]*o,t.z+=a[2]*o;let l=t.x-e.x,c=t.y-e.y,h=t.z-e.z,d=l*a[0]+c*a[1]+h*a[2];l-=d*a[0],c-=d*a[1],h-=d*a[2];let p=Math.hypot(l,c,h),u=p?Math.min(1,i*Math.max(o,9.8*tn*tn)*1.3/p):0;return e.x+=l*u+a[0]*d*.85,e.y+=c*u+a[1]*d*.85,e.z+=h*u+a[2]*d*.85,!0}stick(t,e,n,i,r=1,a=1){let o=cr.subVectors(e,t),l=o.length()||1e-6,c=(l-n)/l*i,h=r+a;t.addScaledVector(o,c*r/h),e.addScaledVector(o,-c*a/h)}step(t){for(this.acc=Math.min(.08,this.acc+t);this.acc>=tn;)this.acc-=tn,this.sub()}sub(){let{p:t,q:e,s:n,w:i}=this,r=this.k;this.t+=tn;let a=9.81*tn*tn,o=0,l=cn(),c=cn();t.forEach((u,f)=>{o+=_s[f],l.addScaledVector(u,_s[f]),c.addScaledVector(cr.subVectors(u,e[f]),_s[f])}),l.divideScalar(o),c.divideScalar(o);let h=(n.vx*tn-c.x)*5*tn+(n.x-l.x)*14*tn*tn,d=(n.vz*tn-c.z)*5*tn+(n.z-l.z)*14*tn*tn,p=Math.min(1,this.t/1.2)*.006;t.forEach((u,f)=>{let v=e[f],g=u.x,m=u.y,M=u.z,_=g-v.x,y=m-v.y,w=M-v.z;u.x+=c.x+(_-c.x)*(.997-p)+h,u.y+=c.y+(y-c.y)*(.997-p)-a,u.z+=c.z+(w-c.z)*(.997-p)+d,v.set(g,m,M)});for(let u=0;u<7;u++){for(let[v,g,m]of f_)this.stick(t[v],t[g],Lf[v].distanceTo(Lf[g])*r,m,1/_s[v],1/_s[g]);for(let[v,g,m]of p_)this.stick(t[v],t[g],m*r,1,1/_s[v],1/_s[g]);for(let[v,g,m]of m_)t[v].distanceTo(t[g])<m*r&&this.stick(t[v],t[g],m*r,.5);let f=this.front(9,10);for(let[v,g,m,M]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let _=cr.copy(t[g]).sub(t[v]).dot(f)-t[m].clone().sub(t[v]).dot(f)*.5;if(_*M<.015){let y=(.015*M-_)*.4;t[g].addScaledVector(f,y),t[v].addScaledVector(f,-y*.3),t[m].addScaledVector(f,-y*.3)}}t.forEach((v,g)=>this.ground(v,e[g],If[g]*r,u?0:g>6&&g<9?.3:.42))}i.eachTree(l.x,l.z,2.2,u=>{let f=.16+i.th[u]*.012;t.forEach((v,g)=>{let m=v.x-i.tx[u],M=v.z-i.tz[u],_=Math.hypot(m,M),y=f+If[g];_<y&&_>1e-5&&(v.x+=m/_*(y-_),v.z+=M/_*(y-_))})});for(let u of this.skis)if(!(this.t<u.at)){u.p.forEach((f,v)=>{let g=u.q[v],m=f.x,M=f.y,_=f.z;f.x+=(m-g.x)*.998,f.y+=(M-g.y)*.998-a,f.z+=(_-g.z)*.998,g.set(m,M,_)});for(let f=0;f<3;f++){this.stick(u.p[0],u.p[1],u.len,1);let v=0;if(u.p.forEach((g,m)=>{v+=this.ground(g,u.q[m],.015,f?0:.34)}),v&&!f){let g=i.normal(u.p[0].x,u.p[0].z,.5);u.up.lerp(cr.set(...g),.05*v).normalize()}}}this.tips.forEach((u,f)=>{let v=u.p.x,g=u.p.y,m=u.p.z;u.p.x+=(v-u.q.x)*.996,u.p.y+=(g-u.q.y)*.996-a,u.p.z+=(m-u.q.z)*.996,u.q.set(v,g,m);for(let M=0;M<2;M++)this.stick(t[7+f],u.p,1*r,1,.1,1),this.ground(u.p,u.q,.01,M?0:.3)})}front(t,e){let n=cr.subVectors(this.p[e],this.p[t]).clone();return cn().subVectors(this.p[1],this.p[0]).cross(n).normalize()}};var Bt=(s=0,t=0,e=0)=>new G(s,t,e),ei=(s,t,e)=>Math.min(e,Math.max(t,s)),Ze=(s,t,e)=>{let n=ei(.5+.5*(t-s)/e,0,1);return t+(s-t)*n-e*n*(1-n)},dr=Math.hypot,hn=(s,t,e,n,i,r,a)=>{let o=i[0]-n[0],l=i[1]-n[1],c=i[2]-n[2],h=ei(((s-n[0])*o+(t-n[1])*l+(e-n[2])*c)/(o*o+l*l+c*c),0,1);return dr(s-n[0]-o*h,t-n[1]-l*h,e-n[2]-c*h)-r-(a-r)*h},bn=(s,t,e,n,i)=>(dr((s-n[0])/i[0],(t-n[1])/i[1],(e-n[2])/i[2])-1)*Math.min(...i),_a=(s,t,e,n,i,r)=>{let a=Math.abs(s-n[0])-i[0]+r,o=Math.abs(t-n[1])-i[1]+r,l=Math.abs(e-n[2])-i[2]+r;return dr(Math.max(a,0),Math.max(o,0),Math.max(l,0))+Math.min(Math.max(a,o,l),0)-r};function Xl(s,t,e,n){let i=[0,1,2].map(v=>Math.ceil((e[v]-t[v])/n)+1),[r,a,o]=i,l=new Float32Array(r*a*o),c=new Int32Array(r*a*o).fill(-1),h=[],d=[],p=[],u=(v,g,m)=>v+r*(g+a*m);for(let v=0;v<o;v++)for(let g=0;g<a;g++)for(let m=0;m<r;m++)l[u(m,g,v)]=s(t[0]+m*n,t[1]+g*n,t[2]+v*n);for(let v=0;v<o-1;v++)for(let g=0;g<a-1;g++)for(let m=0;m<r-1;m++){let M=0,_=0,y=0,w=0,S=0,x=u(m,g,v);for(let P=0;P<8;P++)l[u(m+(P&1),g+(P>>1&1),v+(P>>2))]<0&&(M|=1<<P);if(!M||M===255)continue;for(let P=0;P<8;P++)for(let U=1;U<8;U<<=1){let B=P|U;if(B===P||!((M>>P^M>>B)&1))continue;let z=l[u(m+(P&1),g+(P>>1&1),v+(P>>2))],T=l[u(m+(B&1),g+(B>>1&1),v+(B>>2))],L=z/(z-T);_+=(P&1)+(U===1?L:0),y+=(P>>1&1)+(U===2?L:0),w+=(P>>2)+(U===4?L:0),S++}_=t[0]+(m+_/S)*n,y=t[1]+(g+y/S)*n,w=t[2]+(v+w/S)*n;let b=n*.7,R=s(_+b,y,w)-s(_-b,y,w),A=s(_,y+b,w)-s(_,y-b,w),F=s(_,y,w+b)-s(_,y,w-b),D=dr(R,A,F)||1;c[x]=h.length/3,h.push(_,y,w),d.push(R/D,A/D,F/D)}let f=[1,r,r*a];for(let v=1;v<o-1;v++)for(let g=1;g<a-1;g++)for(let m=1;m<r-1;m++){let M=u(m,g,v);for(let _=0;_<3;_++){let y=l[M]<0,w=l[M+f[_]]<0;if(y===w)continue;let S=f[(_+1)%3],x=f[(_+2)%3],b=[c[M],c[M-S],c[M-S-x],c[M-x]];b.some(R=>R<0)||(y?p.push(b[0],b[1],b[2],b[0],b[2],b[3]):p.push(b[0],b[2],b[1],b[0],b[3],b[2]))}}return{P:h,Q:d,I:p}}var ys=.095,g_=.41,x_=.4063,ur=.29,ya=.265,Dn=[.5,-.866,0],ni=[.185,1.43,0],Vn=[ni[0]+ur*Dn[0],ni[1]+ur*Dn[1],0],jh=[Vn[0]+ya*Dn[0],Vn[1]+ya*Dn[1],0],Ma=[0,.115,.03],te={pelvis:0,chest:1,head:2,th:[3,4],sh:[5,6],foot:[7,8],ua:[9,10],fa:[11,12],pole:[13,14],ski:[15,16]},Qh=17,vn=(s,t)=>[s[0]*t,s[1],s[2]],xn={cloth:0,helmet:1,lens:2,skin:3,gaiter:4,glove:5,boot:6,ski:7,pole:8,strap:9,hair:10,beanie:11};function v_(s,t,e,n=.012){let i=e/.76,r=Math.abs(s),a=bn(s,t,e,[0,.955,.008],[.172,.135,.135]);a=Ze(a,hn(s,t,i,[0,1.03,0],[0,1.33,-.01],.15,.178)*.85,.07),a=Ze(a,hn(r,t,e,[0,1.425,.005],[.135,1.425,.005],.088,.078),.06),a=Ze(a,hn(s,t,e,[0,1.46,.005],[0,1.555,-.008],.082,.073),.03),a=Ze(a,bn(r,t,e,[.075,.925,.075],[.092,.095,.085]),.05),a=Ze(a,bn(r,t,e,[.07,1.33,-.075],[.085,.09,.06]),.05),t>.845&&(a-=.013*ei((t-.845)/.008,0,1));let o=hn(r,t,e,[ys,.93,0],[.098,.52,-.006],.103,.074);o=Ze(o,hn(r,t,e,[.098,.52,-.004],[.1,.3,.028],.074,.078),.03),o=Ze(o,hn(r,t,e,[.1,.34,.026],[.102,.185,.034],.078,.09),.03),a=Ze(a,o,.045);let l=hn(r,t,e,ni,Vn,.076,.062);return l=Ze(l,hn(r,t,e,Vn,[Vn[0]+.235*Dn[0],Vn[1]+.235*Dn[1],0],.062,.05),.025),a=Ze(a,l,.035),t<.8?Math.max(a,n*ei((.8-t)/.06,0,1)-r):a}var __=(s,t,e,n)=>{let i=_a(s,t,e,[0,-.062,-.004],[.036,.042,.03],.024);for(let r=0;r<4;r++)i=Ze(i,hn(s,t,e,[n*-.004,-.036-r*.021,-.036],[n*-.04,-.04-r*.021,-.018],.0145,.0135),.007);return i=Ze(i,hn(s,t,e,[n*-.026,-.02,-.02],[n*-.03,-.052,-.046],.015,.013),.01),Ze(i,hn(s,t,e,[0,.035,0],[0,-.03,0],.049,.038),.012)};function y_(s,t,e){let n=t-.1,i=_a(s,t,e,[0,.082,-.045],[.05,.045,.15],.036);i=Ze(i,hn(s,t,e,[0,.11,.028],[0,.31,.008],.066,.074),.03),i=Ze(i,bn(s,t,e,[0,.115,-.05],[.047,.05,.11]),.03);for(let[r,a]of[[.075,-.1],[.105,-.045]])i=Math.min(i,_a(s,t,e,[.02,r+.025,a],[.036,.007,.01],.004));for(let r of[.185,.245])i=Math.min(i,_a(s,t,e,[.015,r,-.052-(r-.185)*.1],[.05,.008,.018],.004));return Math.max(i,-(t-.036))}function ql(s=1){let t=[],e=[],n=[],i=[],r=[],a=[],o=(M,_,y,w)=>{let S=t.length/3;for(let x=0;x<M.P.length;x+=3){let b=[M.P[x],M.P[x+1],M.P[x+2]],R=[M.Q[x],M.Q[x+1],M.Q[x+2]];if(w&&(b=w(b,1),R=w(R,0)),t.push(...b),e.push(...R),n.push(_),typeof y=="function"){let A=y(b);i.push(...A[0]),r.push(...A[1])}else i.push(y,0,0,0),r.push(1,0,0,0)}for(let x of M.I)a.push(x+S)},l=[[te.pelvis,[0,.9,0],[0,.98,0],.13],[te.chest,[0,1.07,0],[0,1.44,0],.14],...[-1,1].flatMap((M,_)=>[[te.th[_],vn([ys,.9,0],M),vn([.098,.53,0],M),.085],[te.sh[_],vn([.098,.51,0],M),vn([.1,.2,.03],M),.08],[te.ua[_],vn([ni[0]+.02,ni[1]-.02,0],M),vn(Vn,M),.07],[te.fa[_],vn(Vn,M),vn(jh,M),.055]])],c=([M,_,y])=>{let w=l.map(([R,A,F,D])=>R!==te.pelvis&&R!==te.chest&&Math.sign(A[0])!==Math.sign(M)&&Math.abs(M)>.012?[R,9]:[R,hn(M,_,y,A,F,D,D)]).sort((R,A)=>R[1]-A[1]),S=w[0][1],x=w.slice(0,4).map(R=>Math.max(0,1-(R[1]-S)/.085)**2),b=x.reduce((R,A)=>R+A);return[w.slice(0,4).map(R=>R[0]),x.map(R=>R/b)]};o(Xl((M,_,y)=>v_(M,_,y,.0145*s),[-.6,.06,-.24],[.6,1.68,.25],.021*s),xn.cloth,c);let h=s>2.5,d=h?3:s>1.5?1.7:1,p=.0095*d,u=(M,_,y,w,S=p)=>o(Xl(M,_,y,S),w,te.head);u((M,_,y)=>{let w=bn(M,_,y,[0,1.655,-.004],[.076,.108,.094]);return w=Ze(w,bn(M,_,y,[0,1.595,-.028],[.052,.045,.06]),.03),w=Ze(w,hn(M,_,y,[0,1.668,-.09],[0,1.632,-.112],.011,.017),.014),w},[-.1,1.5,-.15],[.1,1.79,.12],xn.skin),u((M,_,y)=>{let w=hn(M,_,y*1.04,[0,1.49,.006],[0,1.585,-.012],.078,.076);return w=Ze(w,bn(M,_,y,[0,1.602,-.045],[.063,.04,.068]),.02),Math.max(w,_-1.634-y*.1)},[-.11,1.4,-.14],[.11,1.66,.12],xn.gaiter),u((M,_,y)=>{let w=Math.abs(M),S=bn(M,_,y,[0,1.695,.012],[.114,.118,.139]);S=Ze(S,bn(w,_,y,[.072,1.655,.02],[.04,.078,.062]),.025);let x=1.722-.02*ei((y+.1)/.1,0,1)-(y>-.02?.11*ei((y+.02)/.05,0,1):0);if(S=Math.max(S,x-_),s<1.5)for(let b of[0,.042])S=Math.max(S,-_a(w,_,y,[b,1.8,.02+b*.3],[.0075,.035,.045],.006));return S},[-.13,1.53,-.14],[.13,1.83,.17],xn.helmet);let f=(M,_,y,w)=>{let S=dr(M*.92,y+.012);return Math.max(Math.abs(S-.102)-w,Math.abs(_-1.676-.004*Math.cos(M*40))-.037+.1*Math.max(0,.018-Math.abs(M))*(_<1.66?1:0)*8,y+.022+Math.abs(M)*.1)};h||u((M,_,y)=>f(M,_,y,.01)-.004,[-.14,1.61,-.15],[.14,1.74,.02],xn.strap,.0085*d),u((M,_,y)=>{let w=dr(M*.92,y+.012);return Math.max(w-.1175-(h?.012:0),(h?.075:.1)-w,Math.abs(_-1.677)-.029+(_<1.665?Math.max(0,.02-Math.abs(M))*.7:0),y+.036)-.002},[-.14,1.62,-.15],[.14,1.73,.02],xn.lens,.0075*d),h||u((M,_,y)=>Math.max(Math.abs(bn(M,_,y,[0,1.695,.012],[.119,.123,.144]))-.004,Math.abs(_-1.69-y*.16)-.016,-y-.045),[-.14,1.6,-.1],[.14,1.78,.18],xn.strap,.01*d),h||u((M,_,y)=>{let w=.035+.012*Math.sin(_*28);return hn(M,_,y,[0,1.6,.085],[0,1.36,.125],w,.016)},[-.08,1.32,.02],[.08,1.67,.18],xn.hair,.013*d),u((M,_,y)=>{let w=.0022*Math.sin(Math.atan2(y,M)*26),S=bn(M,_,y,[0,1.7,.01],[.109,.122,.131]),x=Math.max(bn(M,_,y,[0,1.7,.01],[.117,.13,.139]),Math.abs(_-1.735+y*.12)-.026),b=1.712-(y>0?.05*ei(y/.06,0,1):0);return Math.min(Math.max(Ze(S-w,x-w,.012),b-_),bn(M,_,y,[0,1.843,.012],[.034,.032,.034])+.003*Math.sin(M*260)*Math.sin(_*260)*Math.sin(y*260))},[-.13,1.62,-.14],[.13,1.89,.17],xn.beanie);let v=Bt(...Dn);[-1,1].forEach((M,_)=>{let y=new ie().compose(Bt(...vn(jh,M)),new Ce().setFromUnitVectors(Bt(0,-1,0),Bt(Dn[0]*M,Dn[1],0)),Bt(1,1,1)),w=(P,U)=>{let B=Bt(...P);return U?B.applyMatrix4(y):B.transformDirection(y),B.toArray()};o(Xl(h?(P,U,B)=>bn(P,U,B,[0,-.045,-.01],[.045,.062,.045]):(P,U,B)=>__(P,U,B,M),[-.08,-.14,-.08],[.08,.1,.07],.0085*d),xn.glove,te.fa[_],w),o(Xl(y_,[-.1,.02,-.22],[.1,.41,.14],.0125*d),xn.boot,P=>{let U=ei((P[1]-.1)/.12,0,1),B=U*U*(3-2*U);return[[te.foot[_],te.sh[_],0,0],[1-B,B,0,0]]},(P,U)=>U?[P[0]+M*.1,P[1],P[2]]:P);let S=1.74,x=h?8:s>1.5?16:30,b={P:[],Q:[],I:[]},R=(P,U,B,z)=>{let T=b.P.length/3,L=Bt(...U).sub(Bt(...P)),O=Bt(...B).sub(Bt(...P)),Y=L.cross(O).normalize().toArray();for(let H of[P,U,B,z])b.P.push(...H),b.Q.push(...Y);b.I.push(T,T+1,T+2,T,T+2,T+3)},A=null;for(let P=0;P<=x;P++){let U=P/x,B=-(.47-U)*S,z=Math.abs(U-.5)*2,T=U<.1?Math.sqrt(Math.max(.02,1-((.1-U)/.1)**2)):U>.975?.8:1,L=(.044+.019*z*z)*T,O=U<.14?((.14-U)/.14)**2*.105:U>.94?((U-.94)/.06)**2*.022:0,Y=.006+.009*(1-z),H=[[-L,O,B],[L,O,B],[L,O+.004,B],[L*.82,O+Y,B],[-L*.82,O+Y,B],[-L,O+.004,B]];if(A)for(let $=0;$<6;$++)R(A[$],H[$],H[($+1)%6],A[($+1)%6]);A=H}let F=(P,U)=>{let[B,z,T]=P,[L,O,Y]=U,H=($,ft,W)=>[B+L*$,z+O*ft,T+Y*W];R(H(-1,1,1),H(1,1,1),H(1,1,-1),H(-1,1,-1)),R(H(-1,-1,1),H(1,-1,1),H(1,1,1),H(-1,1,1)),R(H(1,-1,-1),H(-1,-1,-1),H(-1,1,-1),H(1,1,-1)),R(H(1,-1,1),H(1,-1,-1),H(1,1,-1),H(1,1,1)),R(H(-1,-1,-1),H(-1,-1,1),H(-1,1,1),H(-1,1,-1))};o(b,xn.ski,te.ski[_]),b.P=[],b.Q=[],b.I=[],F([0,.027,-.2],[.027,.014,.05]),F([0,.052,-.205],[.026,.016,.026]),F([0,.027,.115],[.027,.014,.06]),F([0,.062,.125],[.024,.026,.022]),F([0,.02,.125],[.066,.004,.012]),o(b,xn.strap,te.ski[_]);let D=(P,U,B,z)=>{let T=h?3:7;for(let L=0;L<T;L++){let O=(Y,H,$)=>[Math.cos(Y/T*6.2832)*$,H,Math.sin(Y/T*6.2832)*$];R(O(L,P,B),O(L,U,z),O(L+1,U,z),O(L+1,P,B))}};b.P=[],b.Q=[],b.I=[],D(-1.08,-.05,.0055,.008),o(b,xn.pole,te.pole[_]),b.P=[],b.Q=[],b.I=[],D(-.07,.06,.014,.015),D(.06,.068,.015,.003),D(-1,-.985,.046,.02),D(-.985,-.98,.02,.005),o(b,xn.strap,te.pole[_])});let g=new Se,m=(M,_)=>new Kt(M,_);return g.setAttribute("position",m(t,3)),g.setAttribute("normal",m(e,3)),g.setAttribute("aMat",m(n,1)),g.setAttribute("aSk",m(i,4)),g.setAttribute("aSw",m(r,4)),g.setIndex(a),g}var Uf=s=>`precision highp float; precision highp sampler2D; in float aMat; ${s==="skin"?`in vec4 aSk, aSw; uniform mat4 uB[${Qh}]; uniform vec3 uSet; uniform float uHat;`:"in vec3 aBind, iA, iB; in float iS;"} out vec3 vP, vN, vB; out float vV; flat out float vM; ${s==="skin"?"":"flat out vec3 vA; flat out vec3 vZ;"} flat out float vTone; uniform sampler2D tLight;
  void main(){ vM = aMat; bool gone = false; ${s==="skin"?`mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; m = modelMatrix*m; vB = position; vTone = uSet.y;
    gone = (uSet.x > 2.5 && !(aMat == 7. || aMat == 8. || (aMat == 9. && vB.y < .2))) || (uSet.x < .5 && ((aMat > 6.5 && aMat < 8.5) || (aMat == 9. && (vB.y < .2)))) || (uSet.z < .5 && aMat == 10.) || (uSet.x > 1.5 && uSet.x < 2.5 && (aMat < 5.5 && !(aMat == 5.) && !(aMat == 0. && abs(vB.x) > .24) && vB.y > .8 || aMat >= 10. || (aMat == 9. && vB.y > 1.4))) || (aMat == 1. && uHat > .5) || (aMat == 11. && uHat < .5);`:"mat4 m = modelMatrix*instanceMatrix; vB = aBind; vA = iA; vZ = iB; vTone = iS; bool hat = fract(iS*3.7) > .8; gone = (iS < .55 && aMat == 10.) || (aMat == 1. && hat) || (aMat == 11. && !hat);"}
    vec4 p = m*vec4(position,1.); vP = p.xyz; vN = normalize(mat3(m)*normal); vec3 l = textureLod(tLight,p.xz/4096.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = gone ? vec4(2.,2.,2.,1.) : projectionMatrix*viewMatrix*p; }`,Ff=s=>`${De}${gi} flat in float vTone; ${s==="skin"?"uniform vec3 uPal[11]; uniform float uPat; const float ONE = 1.; vec3 C(int i){ return uPal[i]; } float PAT(){ return uPat; }":`flat in vec3 vA, vZ; float PAT(){ return floor(fract(vTone*11.3)*7.); }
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
    col += env*(gloss*(.05+.95*f))+SUNC*vis*gloss*pow(max(dot(N,H),0.),rough)*1.3+sheen*f*.6*(SKYC+SUNC*vis*.3)*c; o = vec4(film(haze(col,vP)),1.); }`;var tu=s=>{let t=new ve;return t.setStyle(s),t},ji=[["#c93a14","#14213a","#1b222b","#e9ecef"],["#1f63b5","#e8b21c","#23262b","#15181c"],["#2f7d57","#14181d","#3a3128","#f1f1ee"],["#d8a617","#25282d","#1c2430","#8c1f1a"],["#7a2f8f","#e6e8ec","#15171b","#d9dde2"],["#17191d","#b3261e","#5a4a38","#222"],["#d8dde3","#2a6f8f","#1d3d5c","#e9ecef"],["#b84a6a","#30343b","#e4e2dc","#fafafa"],["#3b4b2f","#b98230","#26231f","#30343b"],["#1b8a9a","#f0f0ec","#30363f","#1b8a9a"]],Nf,Df,hr,Of=!1,Bf=s=>{Of=s};function Zl(){return Of?(hr||=ql(3.1),[hr,hr,hr]):(Nf||=ql(1),Df||=ql(1.9),hr||=ql(3.1),[Nf,Df,hr])}var Di=new Ce,M_=Bt(1,1,1),Ge=(s,t)=>{let e=s.clone().negate().normalize(),n=t.clone().negate();return n.addScaledVector(e,-n.dot(e)).normalize(),new Ce().setFromRotationMatrix(new ie().makeBasis(Bt().crossVectors(e,n),e,n))},S_=[[0,.95,0],[0,1.2,0],[0,1.52,0],...[[ys,.93,0],[.098,.52,0],[.1,0,0],ni,Vn,[0,0,0],[0,0,0]].flatMap(s=>[vn(s,-1),s])],b_=[[te.pelvis,[0,.95,0]],[te.chest,[0,1.42,0]],[te.head,[0,1.7,-.01]],...[[te.chest,ni],[te.ua,Vn],[te.fa,jh],[te.pelvis,[ys,.93,0]],[te.th,[.098,.52,0]],[te.foot,[.1,Ma[1],Ma[2]]]].flatMap(([s,t])=>[-1,1].map((e,n)=>[s.length?s[n]:s,vn(t,e)]))],w_=Array(11).fill("#888"),Jl=["#f0c9ac","#e2ac88","#c98f6b","#a9714d","#7d4d33","#54331f"],$l=["#1b1210","#4a2d1a","#8a5a2c","#d2a95c","#a3411c","#8f8f92"],Kl=["#ff8a2a","#5fb4ff","#9be15d","#ff5fa8","#c9a7ff","#ffd447"],T_=0,A_=s=>{let t=T_++;return{c:[s[0],s[1],s[2],s[3],s[1],Kl[t%6],Jl[(t*5+1)%6],$l[(t*7+1)%6],s[0],t%2?"#e9ecef":"#24272b","#1c1d20"],pat:[0,1,0,2,3,5,6,4][t%8],hat:t%5===4?1:0,hair:t%3===1?1:0,size:1}};var _i=class{constructor(t,e,n={}){this.root=new He;let i=n.outfit||ji[0];this.m=Array.from({length:Qh},()=>new ie),this.set=Bt(1,n.tone??.1,n.hair?1:0);let r=this.u={...t,tLight:e,uB:{value:this.m},uPal:{value:w_.map(tu)},uPat:{value:0},uHat:{value:0},uSet:{value:this.set},uIndoor:{value:0}};this.mat=new de({glslVersion:Me,uniforms:r,vertexShader:Uf("skin"),fragmentShader:Ff("skin"),side:me});let[a,o]=Zl();this.mesh=new ue(n.low?o:a,this.mat),this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.look({...A_(i),...n.look||{}}),n.scale&&this.root.scale.setScalar(this.scale=n.scale),this.dmat=new de({glslVersion:Me,uniforms:{uB:r.uB,uSet:{value:Bt(1,0,0)}},side:me,vertexShader:`in float aMat; in vec4 aSk, aSw; uniform mat4 uB[${Qh}]; uniform vec3 uSet; void main(){ mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; gl_Position = projectionMatrix*viewMatrix*modelMatrix*m*vec4(position,1.); if (uSet.x < .5 && aMat > 6.5 && aMat < 8.5 || aMat >= 10.) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),this.shadow=new ue(o,this.dmat),this.shadow.frustumCulled=!1,this.shadow.matrixAutoUpdate=!1,this.shadow.layers.set(1),this.pose={},this.eye=Bt(),this.on=1}look(t){t.c.forEach((e,n)=>this.u.uPal.value[n].copy(tu(e))),this.u.uPat.value=t.pat,this.u.uHat.value=t.hat,this.set.z=t.hair,this.root.scale.setScalar(this.scale=t.size)}gear(t){this.on=t?1:0,this.set.x=this.on,this.dmat.uniforms.uSet.value.x=this.on}firstPerson(t){this.set.x=t?2:this.on}indoor(t){this.u.uIndoor.value=t}sync(){this.root.updateMatrixWorld(),this.shadow.matrix.copy(this.root.matrixWorld),this.shadow.matrixWorld.copy(this.root.matrixWorld),this.shadow.visible=this.root.visible&&this.set.x<2.5}joint(t,e,n,i,r){let a=Bt().subVectors(e,t),o=a.length();o>(n+i)*.999&&(e.copy(t).addScaledVector(a,(n+i)*.999/o),o=(n+i)*.999),a.normalize();let l=(n*n+o*o-i*i)/(2*o),c=Math.sqrt(Math.max(0,n*n-l*l));return t.clone().addScaledVector(a,l).addScaledVector(r.clone().addScaledVector(a,-r.dot(a)).normalize(),c)}update(t,e,n,i){let r=this.pose,a=Math.min(1,n*9),o=(Z,tt)=>(r[Z]=(r[Z]||0)+(tt-(r[Z]||0))*a,r[Z]),l=!!t.onFoot,c=t.walkAmt||0,h=i==="bench",d=[-1,1],p=o("t",e.tuck&&!t.air&&!t.skating&&!l?1:0),u=o("g",t.air&&e.grab?1:0),f=0,v=o("w",t.air||l||i?0:t.wedge||0),g=o("a",t.air?1:0),m=o("b",e.brake&&!l?1:0)*(t.brakeSide||0),M=o("e",t.edge||0),_=o("i",!l&&!i&&(t.speed||0)<.4?1:0);r.sk=(r.sk||0)+n*(t.skating?5:0),r.time=(r.time||Math.random()*9)+n,Math.sign(t.edge||0)!==r.sg&&Math.abs(t.edge||0)>.06&&(r.sg=Math.sign(t.edge),r.pt=0),r.pt=(r.pt??9)+n;let y=l||i||t.air||v>.4||(t.speed||0)<2.5?0:Math.sin(Math.min(1,r.pt/.42)*Math.PI),w=-(t.lean||0)*(1-g),S=Math.sin(r.time*1.7)*.004;r.foot!==void 0&&r.foot!==l&&(r.dip=1),r.foot=l,r.dip=Math.max(0,(r.dip||0)-n/.95);let x=i?0:Math.sin(Math.PI*r.dip)**2,b=l?Pf(t.walk||0,t.walkV||0,t.walkTurn||0):null,R=Math.sin(r.time*.52)+.35*Math.sin(r.time*1.31+2),A=l?1-c:0,F=t.skating?1:0,D=o("sk1",F),P=Math.sin(r.sk),U=l||_>.9?Math.sin(Math.PI*ei((r.time%17-13)/2.2,0,1))**.7*(l?A:1):0,B=d.map(Z=>Bt(Z*(.115+.05*g+.04*Math.abs(M)),0,-Z*M*.13+0)),z=w*.95-m*.42,T=d.map((Z,tt)=>new We(u*-.3+g*.06,Z*(.3*v-.34*D),z+u*Z*.12+Z*.1*v));v>.01&&B.forEach((Z,tt)=>{Z.x+=d[tt]*.13*v}),D>.01&&B.forEach((Z,tt)=>{let lt=d[tt]*P,Mt=Math.max(0,lt),mt=Math.max(0,-lt);Z.x+=d[tt]*(.05+.3*Mt*Mt)*D,Z.z+=(.24*Mt*Mt-.1*mt)*D,Z.y+=.07*Math.max(0,Math.cos(r.sk)*-d[tt])*(1-Mt)*D});let L=t.soft?.046:.022;l&&B.forEach((Z,tt)=>{let[lt,Mt,mt]=Rf((t.walk||0)+tt*.5,t.walkV||0,t.walkTurn||0),Yt=c,Ht=Math.abs(t.walkV||0)>2.6?.065:.095;Z.set(d[tt]*((.115+.01*R*d[tt])*(1-Yt)+Ht*Yt),lt*Yt,Mt*Yt+d[tt]*.035*(1-Yt)),T[tt].set(mt*Yt,-d[tt]*(.16-.09*Yt),0),Z.y-=.036*Math.cos(mt*Yt)+L,Z.z-=.036*Math.sin(mt*Yt)});let O=[0,0];if(l&&t.under){let Z=this.root.rotation.setFromQuaternion(this.root.quaternion,"YXZ").y,tt=Math.cos(Z),lt=Math.sin(Z);B.forEach((Mt,mt)=>{let Yt=ei((t.under(this.root.position.x+(Mt.x*tt+Mt.z*lt)*this.scale,this.root.position.z+(Mt.z*tt-Mt.x*lt)*this.scale)-t.y)/this.scale,-.34,.34);r["g"+mt]=(r["g"+mt]||0)+(Yt-(r["g"+mt]||0))*Math.min(1,n*16),O[mt]=r["g"+mt],Mt.y+=O[mt]})}i&&B.forEach((Z,tt)=>{let lt=h?0:Math.sin(r.time*1.25+tt*1.9);Z.set(d[tt]*.125,h?0:.06+.008*lt,h?-.44:-.47+.035*lt),T[tt].set(h?0:.1+.07*lt,-d[tt]*.04,0)}),f>.02&&B.forEach((Z,tt)=>{Z.x+=d[tt]*.2*f,Z.y+=.14*f*tt,T[tt].y+=(tt?-.7:.5)*f,T[tt].z+=(tt?.3:-.2)*f});let Y=i?0:Math.max(.34,t.leg-.085-.05*(1-_)*(l?0:1)-p*.03),H=Bt(-Math.sin(w)*Y*.96,Y*Math.cos(w),.03+(.98-Math.min(.98,t.leg))*.42+p*.06);i&&H.set(0,h?.565:.56,h?.02:-.03),f>.01&&H.lerp(Bt(.05,.26,.1),f),l&&H.set(b.sway*c+.028*R*A,.906-L-.01*A*Math.abs(R)+(b.bob-b.drop)*c+Math.min(O[0],O[1])*.85,.012-.03*b.run*c),D>.01&&(H.x-=.13*P*D,H.y-=.03*D),H.y-=.27*x,H.z+=.1*x,_&&!l&&(H.x+=.02*R*_);let $=i?h?-.1:.04:l?b.pitch*c-.035*A-.75*x+ei((t.walkUp||0)*-.35,-.22,.16)*c:-.75*x-D*(.12+.16*Math.max(0,Math.sin(r.sk*2)))-(.4-.28*_+p*.82+t.crouch*.35+u*.5+f*.4-g*.1),ft=w*-.42,W=l?b.chest*c:-M*.3+m*.75,it=new Ce().setFromEuler(l?new We($*.5,b.yaw*c,b.tilt*c-.035*R*A,"YXZ"):new We($*.42,W*.3,w*.5,"YXZ")),vt=new Ce().setFromEuler(new We($,W,l?b.tilt*-.35*c+.02*R*A:w+ft-P*.1*D,"YXZ")),zt=Bt(0,1,0),ut=(...Z)=>this.bone(...Z),Rt=Di;ut(te.pelvis,[0,.95,0],Rt,H,it);let Jt=Bt(0,.04,0).applyQuaternion(it).add(H);Jt.y+=S,ut(te.chest,[0,.99,0],Rt,Jt,vt);let St=(Z,tt,lt)=>Bt(Z,tt-.99,lt).applyQuaternion(vt).add(Jt),qt=St(0,1.497,.004),$t=new We($*.1+(_?Math.sin(r.time*.31)*.1*_:0)+(l?.02:.03),W*(l?.08:.45)-M*.22+(l?(t.walkTurn||0)*-.3:0)+(_||i||A>.3?(Math.sin(r.time*.43+1)+.5*Math.sin(r.time*.97))*.3*(i?1:l?A:_):0),w*.18,"YXZ");ut(te.head,[0,1.52,0],Rt,qt,new Ce().setFromEuler($t)),this.eye.set(0,.16,-.13).applyEuler($t).add(qt),d.forEach((Z,tt)=>{let lt=new Ce().setFromEuler(T[tt]),Mt=Bt(...Ma).applyQuaternion(lt).add(B[tt]),mt=Bt(Z*ys,-.02,0).applyQuaternion(it).add(H),Yt=Bt(0,0,-1).applyQuaternion(lt),Ht=Bt(Z*(i?.04:.1)-w*.35,.15,-1),se=this.joint(mt,Mt,g_,x_,Ht),re=Mt.clone().sub(Bt(...Ma).applyQuaternion(lt));ut(te.foot[tt],[Z*.1,0,0],Rt,re,lt),ut(te.ski[tt],[0,0,0],Rt,re,lt);let fe=Bt().subVectors(se,mt),q=Bt().subVectors(Mt,se),Pe=Bt(Z*.003,-.41,-0),le=Bt(Z*.002,-.405,.03),ge=Bt(0,0,-1);ut(te.th[tt],[Z*ys,.93,0],Ge(Pe,ge),mt,Ge(fe,Ht.clone().lerp(Bt(0,1,0).applyQuaternion(it),fe.y>-.15?.9:0))),ut(te.sh[tt],[Z*.098,.52,0],Ge(le,ge),se,Ge(q,Yt));let xt=St(Z*ni[0],ni[1],0),Ie=Bt(Z*(.15+.22*g+.05*Math.abs(M)),-.25+.12*g+.03*_,-.36+.1*_),Ut=Ie.lerp(Bt(-Z*.07,-.1,-.42),p);{let gt=Math.sin(r.sk*2);Ut.z+=(.1-.3*gt)*D,Ut.y+=(.1*gt-.04)*D}Ut.y+=Math.max(0,M*Z)*.06,Ut.z+=Math.max(0,-M*Z)*.06;{let gt=y*(r.sg===Z?1:0);Ut.z-=.12*gt,Ut.y-=.05*gt}if(Ut.applyEuler(new We($*.3,W*.6,0)).add(xt),l){let gt=b.swing[tt]*c+.06*Math.sin(r.time*.9+tt)*A,st=b.bend[tt]*c+.34*A,at=Z*(.24-.1*b.run*c);Ut.set(at*ur+Z*.02*A-Z*.1*b.run*c,-Math.cos(gt)*ur-Math.cos(gt+st)*ya,-Math.sin(gt)*ur-Math.sin(gt+st)*ya).multiplyScalar(.985).applyEuler(new We($*.55,W*.7,0)).add(xt)}x>.01&&Ut.lerp(B[tt].clone().add(Bt(Z*.09,.3,-.02)),x*.9),U>.01&&tt===1&&!i&&Ut.lerp(St(.075,1.6,-.215),Math.min(1,U*1.15)),h?Ut.set(Z*.14+Math.sin(r.time*.7+tt)*.015,.86+(tt?Math.max(0,Math.sin(r.time*.45))**6*.34:0),-.4):i&&Ut.set(Z*.17,.66,-.26),u>.01&&tt===1&&Ut.lerp(B[1].clone().add(Bt(.1,.14,.12)),u),f>.01&&Ut.lerp(Bt(Z*.6,.34+.22*Z,-.25),f);let jt=l?Bt(Z*(.3+.5*(tt?U:0)),-.35,.85):Bt(Z*.75,-.55,.45),N=this.joint(xt,Ut,ur,ya,jt),E=Bt(Z*Dn[0],Dn[1],0),J=N.clone().sub(xt.clone().add(Ut).multiplyScalar(.5));J.length()<.02&&J.copy(jt),J.normalize().negate(),ut(te.ua[tt],vn(ni,Z),Ge(E,ge),xt,Ge(Bt().subVectors(N,xt),J));let pt=Bt().subVectors(Ut,N).normalize();ut(te.fa[tt],vn(Vn,Z),Ge(E,ge),N,Ge(pt,J));let nt=Ut.clone().addScaledVector(pt,.065),_t=i?Bt(Z*.06,-.25,-1):Bt(Z*(.15-.1*p),-.8+p*.5+.1*_,.52+p*.4-.35*_-(r.sg===Z?.62*y:0));ut(te.pole[tt],[0,0,0],Rt,nt,new Ce().setFromUnitVectors(zt,_t.normalize().negate()))})}bone(t,e,n,i,r){let a=r.clone().multiply(n.clone().invert());this.m[t].compose(i,a,M_).multiply(new ie().makeTranslation(-e[0],-e[1],-e[2]))}tumble(t,e,n,i){let r=this.root;if(t.down>0){if(!this.rag){r.updateMatrixWorld(!0);let S=x=>new ie().multiplyMatrices(r.matrixWorld,this.m[x]);this.rag=new Wl(b_.map(([x,b])=>Bt(...b).applyMatrix4(S(x))),t,i??t.hard??6,n,this.scale,te.ski.map(S)),this.rise=0}let u=this.rag;u.step(e),r.quaternion.identity();let f=1/this.scale,v=u.p.map(S=>S.clone().sub(r.position).multiplyScalar(f)),g=Bt().subVectors(v[1],v[0]).normalize(),m=u.front(9,10),M=u.front(3,4),_=g.clone().negate();this.bone(te.pelvis,[0,.95,0],Di,v[0],Ge(_,m)),this.bone(te.chest,[0,1.42,0],Di,v[1],Ge(_,M));let y=Bt().subVectors(v[1],v[2]).normalize().lerp(_,.35),w=Bt(0,.078,0).applyQuaternion(Ge(_,M)).add(v[1]);this.bone(te.head,[0,1.52,0],Di,w,Ge(y,M)),this.eye.copy(v[2]),[-1,1].forEach((S,x)=>{let b=Bt().subVectors(v[11+x],v[9+x]),R=Bt().subVectors(v[13+x],v[11+x]),A=m.clone().addScaledVector(g,.4),F=R.clone().normalize(),D=m.clone().addScaledVector(F,-m.dot(F));D.lengthSq()<.02&&D.copy(g),D.normalize(),this.bone(te.th[x],[S*ys,.93,0],Ge(Bt(S*.003,-.41,0),Bt(0,0,-1)),v[9+x],Ge(b,A)),this.bone(te.sh[x],[S*.098,.52,0],Ge(Bt(S*.002,-.405,.03),Bt(0,0,-1)),v[11+x],Ge(R,D));let P=Ge(F.clone().addScaledVector(D,-.16),D),U=v[13+x].clone().sub(Bt(...Ma).applyQuaternion(P));this.bone(te.foot[x],[S*.1,0,0],Di,U,P);let B=Bt().subVectors(v[5+x],v[3+x]),z=Bt().subVectors(v[7+x],v[5+x]),T=Bt(S*Dn[0],Dn[1],0),L=v[3+x].clone().add(v[7+x]).multiplyScalar(.5).sub(v[5+x]);L.lengthSq()<.001&&L.copy(M),this.bone(te.ua[x],vn(ni,S),Ge(T,Bt(0,0,-1)),v[3+x],Ge(B,L)),this.bone(te.fa[x],vn(Vn,S),Ge(T,Bt(0,0,-1)),v[5+x],Ge(z,L));let O=v[7+x].clone().addScaledVector(z.clone().normalize(),.065),Y=u.tips[x].p.clone().sub(r.position).multiplyScalar(f).sub(O).normalize();this.bone(te.pole[x],[0,0,0],Di,O,new Ce().setFromUnitVectors(Bt(0,-1,0),Y));let H=u.skis[x];if(u.t<H.at)this.bone(te.ski[x],[0,0,0],Di,U,P);else{let $=Bt().subVectors(H.p[0],H.p[1]).normalize(),ft=Ge(H.up.clone().negate(),$),W=H.p[1].clone().addScaledVector($,.9*this.scale).sub(r.position).multiplyScalar(f);W.addScaledVector(H.up,-.02);let it=Bt().crossVectors($,H.up).normalize(),vt=Bt().crossVectors(it,$);ft.setFromRotationMatrix(new ie().makeBasis(it,vt,$.clone().negate())),this.bone(te.ski[x],[0,0,0],Di,W,ft)}}),r.updateMatrixWorld(!0),this.from=this.m.map(S=>new ie().multiplyMatrices(r.matrixWorld,S)),this.rise=1;return}if(this.rag&&(this.rag=null),!(this.rise>0)||(this.rise-=e/.95,this.rise<=0))return;r.updateMatrixWorld(!0);let a=r.matrixWorld.clone().invert(),o=this.rise*this.rise*(3-2*this.rise),l=Bt(),c=Bt(),h=Bt(),d=new Ce,p=new Ce;this.m.forEach((u,f)=>{let v=S_[f],g=new ie().multiplyMatrices(a,this.from[f]),m=Bt(...v).applyMatrix4(g),M=Bt(...v).applyMatrix4(u);g.decompose(l,d,h),u.decompose(c,p,h),this.bone(f,v,Di,M.lerp(m,o),p.slerp(d,o))})}planted(){this.set.x=3;let t=(e,n,i,r,a,o)=>this.m[e].compose(Bt(n,i,r),new Ce().setFromEuler(new We(a,0,o)),Bt(1,1,1));t(te.ski[0],-.08,.7,.05,1.42,.02),t(te.ski[1],.09,.72,.02,1.44,-.03),t(te.pole[0],.42,.92,0,.05,.02),t(te.pole[1],.55,.9,.05,-.04,-.06)}bake(t,e=!0){let n=new Se,i=t.attributes.position,r=t.attributes.normal,a=t.attributes.aSk.array,o=t.attributes.aSw.array,l=new Float32Array(i.array.length),c=new Float32Array(l.length),h=Bt(),d=Bt(),p=Bt();for(let u=0;u<i.count;u++){d.set(0,0,0),p.set(0,0,0);for(let f=0;f<4;f++){let v=o[u*4+f];if(!v)continue;let g=this.m[a[u*4+f]];d.addScaledVector(h.fromBufferAttribute(i,u).applyMatrix4(g),v),p.addScaledVector(h.fromBufferAttribute(r,u).transformDirection(g),v)}l.set([d.x,d.y,d.z],u*3),p.normalize(),c.set([p.x,p.y,p.z],u*3)}if(n.setAttribute("position",new Ue(l,3)),n.setAttribute("normal",new Ue(c,3)),n.setAttribute("aBind",i),n.setAttribute("aMat",t.attributes.aMat),e)n.setIndex(t.index);else{let u=[],f=t.index.array,v=t.attributes.aMat.array;for(let g=0;g<f.length;g+=3){let m=v[f[g]];m!==7&&m!==8&&!(m===9&&i.getY(f[g])<.2)&&u.push(f[g],f[g+1],f[g+2])}n.setIndex(u)}return n}},Yl=class{constructor(t,e,n,i){this.max=i;let r=n.clone(),a=o=>new on(new Float32Array(i*o),o).setUsage(Qn);r.setAttribute("iA",this.a=a(3)),r.setAttribute("iB",this.b=a(3)),r.setAttribute("iS",this.s=a(1)),this.mesh=new Ri(r,new de({glslVersion:Me,side:me,uniforms:{...t,tLight:e,uIndoor:{value:0}},vertexShader:Uf("inst"),fragmentShader:Ff("inst")}),i),this.mesh.frustumCulled=!1,this.mesh.count=0,this.n=0,this.col=ji.map(o=>o.map(tu))}begin(){this.n=0}add(t,e){if(this.n>=this.max)return;let n=this.n++,i=this.col[e%this.col.length],r=this.col[(e*7+3)%this.col.length];this.mesh.setMatrixAt(n,t),this.a.setXYZ(n,i[0].r,i[0].g,i[0].b),this.b.setXYZ(n,r[1].r,r[1].g,r[1].b),this.s.setX(n,e*.6180339%1)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=this.a.needsUpdate=this.b.needsUpdate=this.s.needsUpdate=!0}};var wn=(s,t,e)=>Math.min(e,Math.max(t,s)),jl=s=>Math.atan2(Math.sin(s),Math.cos(s)),Ql=1/60,E_=[{name:"learner",runs:["easy"],v:[3.2,5.2],swing:[.75,1],turn:17,hands:2.2,wedge:1},{name:"cruiser",runs:["easy","intermediate"],v:[7,10.5],swing:[.6,.9],turn:25,hands:3.4},{name:"carver",runs:["intermediate","advanced","easy"],v:[11,16],swing:[.55,.8],turn:37,hands:5},{name:"expert",runs:["advanced","expert","extreme","intermediate"],v:[7,11.5],swing:[.6,.9],turn:15,hands:7}],eu=class{constructor(t,e,n=e%4){this.w=t,this.s=new ar(t),this.seed=e*7919+13,this.level=n,this.k=E_[n],this.s.sure=[0,.2,.7,1][n],this.live=!1,this.inp={}}r(t=0,e=1){return this.seed=this.seed*16807%2147483647,t+(e-t)*this.seed/2147483647}suits(t){if(!this.k.runs.includes(t.d)||t.m&&this.level<3)return!1;if(t.open===void 0){let e=t.line;this.w.base(...e[0])<this.w.base(...e.at(-1))&&(e=[...e].reverse());let n=Ni(e),i=0,r=0,a=1e9,o=0,l=0;for(let c=0;c<n;c+=8,r++){let h=Mn(e,c),d=this.w.base(...h),p=!1;this.w.eachTree(h[0],h[1],5,u=>{Math.hypot(this.w.tx[u]-h[0],this.w.tz[u]-h[1])<4.5&&(p=!0)}),p||i++,a-d<.35?l+=8:l=0,a=Math.min(a,d),o=Math.max(o,d-a,l>(t.d==="easy"?90:40)?9:0)}t.open=i/r,t.climb=o}return t.climb<1.5&&t.open>(this.level===3?.88:.94)}start(t,e){let n=t.line;this.w.base(...n[0])<this.w.base(...n.at(-1))&&(n=[...n].reverse()),this.line=n,this.L=Ni(n),this.run=t,this.at=e;let i=this.r(-4,4),r=Mn(n,e),a=Mn(n,Math.min(this.L,e+12)),o=Math.hypot(a[0]-r[0],a[1]-r[1])||1,l=Math.atan2(a[0]-r[0],-(a[1]-r[1]));this.side=i,this.s.reset(r[0]-(a[1]-r[1])/o*i,r[1]+(a[0]-r[0])/o*i,l),this.max=this.r(...this.k.v),this.swing=this.r(...this.k.swing),this.turn=this.k.turn*this.r(.8,1.2)*(t.m?.62:1);let c=this.max*this.r(.5,.9);this.s.vx=Math.sin(l)*c,this.s.vz=-Math.cos(l)*c,this.ph=this.r(0,6.28),this.steer=0,this.stop=0,this.next=this.r(15,50),this.stuck=0,this.wedge=0,this.live=!0,this.s.wedge=0}clear(t,e,n,i){let r=Math.sin(n),a=-Math.cos(n),o=this.w,l=t,c=e;for(let h=2;h<=i;h+=2){let d=t+r*h,p=e+a*h,u=!1;if(o.eachTree(d,p,1.7,f=>{Math.hypot(o.tx[f]-d,o.tz[f]-p)<1.9&&(u=!0)}),u||o.ropes&&o.ropes.cross(l,c,d,p)||o.liftHit&&o.liftHit(d,p,1.1))return h;l=d,c=p}return i+1}step(t){let e=this.s,n=Ql,i=1e9,r=this.at;for(let U=this.at-6;U<this.at+24;U+=6){let B=Mn(this.line,wn(U,0,this.L)),z=Math.hypot(B[0]-e.x,B[1]-e.z);z<i&&(i=z,r=wn(U,0,this.L))}if(this.at=r,r>this.L-22){this.live=!1;return}let a=e.speed,o=Mn(this.line,Math.min(this.L,r+9+a*1.2)),l=Mn(this.line,Math.min(this.L,r+14+a*1.2)),c=Math.hypot(l[0]-o[0],l[1]-o[1])||1,h=o[0]-(l[1]-o[1])/c*this.side,d=o[1]+(l[0]-o[0])/c*this.side,p=Math.atan2(h-e.x,-(d-e.z)),u=this.w.slope(e.x,e.z,6),f=Math.hypot(...u);this.ph+=a/this.turn*Math.PI*n*(1+.25*Math.min(1,f));let v=this.max*(f>.5?.8:1),g=wn((a-v)/(this.max*.35),-1,1),m=wn(this.swing*(1+.55*g)*wn(.35+f*2.2,.3,1.15),.12,1.25)*wn(a/4,0,1),M=Math.sin(this.ph),_=p+(M+.16*Math.sin(this.ph*3))*m,y=wn(6+a*1.7,8,32),w=this.clear(e.x,e.z,_,y);if(w<=y){let U=_,B=w-0;for(let z of[.3,-.3,.6,-.6,.95,-.95,1.35,-1.35]){let T=this.clear(e.x,e.z,_+z,y),L=T-Math.abs(z)*2.5-Math.abs(jl(_+z-p))*2;L>B&&(B=L,U=_+z,w=T)}_=U}let S=Math.sin(e.yaw),x=-Math.cos(e.yaw),b=0;for(let U of t){if(U===e)continue;let B=U.x-e.x,z=U.z-e.z,T=Math.hypot(B,z),L=B*S+z*x,O=-B*x+z*S,Y=5+a*.8;T<Y&&L>0&&(_-=Math.sign(O||1)*(1-T/Y)*.9*wn(1.6-Math.abs(O)/3,0,1),Math.abs(O)<1.6&&T<3+a*.4&&(b=1))}this.next-=n,this.next<0&&a>2&&(this.stop=this.r(4,10),this.next=this.r(30,80)),this.stop-=n;let R=this.stop>0||!!b&&a>2;this.stuck=a<.6&&!(this.stop>0)&&e.down<=0?this.stuck+n:0,this.stuck>6&&(this.live=!1),this.stuck>1.2&&(this.free=1.6),(this.free=(this.free||0)-n)>0?_=this.out??=e.clearWay():this.out=void 0;let A=jl(e.yaw-(this.y0??e.yaw))/n;this.y0=e.yaw;let F=R&&a<1.2||e.air&&e.airT>.3?0:wn(jl(_-e.yaw)*1.5-A*.16,-1,1);this.steer+=wn(F-this.steer,-this.k.hands*n,this.k.hands*n);let D=w<2+a*a/11&&a>3;this.inp={steer:this.steer,brake:R||D||a>v*1.4&&!this.k.wedge,tuck:!R&&a<2.4};let P=this.k.wedge?wn(.55+(a-this.max)*.4,.35,1)*wn((a-1.6)/1.6,0,1):0;if(e.wedge+=(P-e.wedge)*Math.min(1,n*3),this.k.wedge&&!e.air&&e.down<=0&&a>.5){let U=Math.exp(-n*e.wedge*(.25+Math.max(0,a-this.max)*.9));e.vx*=U,e.vy*=U,e.vz*=U}e.step(this.inp,n),this.events=e.events.splice(0),this.falls=(this.falls||0)+this.events.filter(U=>U.type==="crash").length}},C_=new ie,zf=new G,kf=new G,Sa=new G,ba=new G,tc=class{constructor(t,e,n,i,r){this.w=t,this.group=new He,this.list=[],this.acc=0;for(let p=0;p<r;p++){let u=new eu(t,p+1,[1,2,3,0,2,1,3][p%7]),f=new _i(e,n,{outfit:ji[(p+1)%ji.length],low:!0,scale:.9+p*13%9*.018});f.up=new G(0,1,0),f.root.visible=!1,this.group.add(f.root),i.add(f.shadow),this.list.push({r:u,h:f,p:{}})}let[,a,o]=Zl(),l=(p,u,f,v=!0)=>{let g=new _i(e,n,{});return g.pose.time=2,g.update({leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0,onFoot:u},{},1,p),g.bake(f,v)},c=(p,u)=>{let f=new Yl(e,n,p,u);return this.group.add(f.mesh),f},h=l(!0,!1,o),d=l(!1,!1,o);this.sit=[c(l(!0,!1,a),8),c(h,90)],this.stand=[c(l(!1,!1,a),6),c(d,40)],this.dim=[c(h,24),c(d,24)],this.work=c(l(!1,!0,a,!1),3),this.solid=[this.work.mesh],this.shades=this.dim.map(p=>p.mesh),this.riders={begin:()=>[...this.sit,this.dim[0]].forEach(p=>p.begin()),add:(p,u,f)=>{f<60&&this.dim[0].add(p,u),(f<24&&this.sit[0].n<8?this.sit[0]:this.sit[1]).add(p,u)},end:()=>[...this.sit,this.dim[0]].forEach(p=>p.end())}}spawn(t,e,n){let{r:i}=t,r=this.w.info.runs;for(let a=0;a<14;a++){let o=r[i.r(0,r.length)|0],l=o.line[i.r(0,o.line.length)|0];if(Math.hypot(l[0]-e.x,l[1]-e.z)>420||!i.suits(o)||(o.L||=Ni(o.line))<120)continue;let h=i.r(0,o.L-60),d=o.line;this.w.base(...d[0])<this.w.base(...d.at(-1))&&(d=[...d].reverse());let p=Mn(d,h),u=Math.hypot(p[0]-e.x,p[1]-e.z);if(!(u<22||u>330)&&(ba.set(p[0],this.w.base(...p)+1,p[1]),!(!this.first&&u<130&&n.containsPoint(ba))&&!(this.w.nearestLodge&&this.w.nearestLodge(...p))&&!this.list.some(f=>f!==t&&f.r.live&&Math.hypot(f.r.s.x-p[0],f.r.s.z-p[1])<14))){i.start(o,h),t.h.up.set(...i.s.n);return}}}step(t,e,n){this.acc=Math.min(this.acc+t,.1);let i=[...this.list.filter(r=>r.r.live).map(r=>r.r.s),e];for(;this.acc>=Ql;){this.acc-=Ql;for(let r of this.list){let a=r.r.s;if(!r.r.live)continue;r.p.x=a.x,r.p.y=a.y,r.p.z=a.z,r.p.yaw=a.yaw,r.r.step(i);let o=e.x-a.x,l=e.z-a.z,c=Math.hypot(o,l);if(c<.75&&Math.abs(e.y-a.y)<1.5&&!e.riding){let h=Math.hypot(e.vx-a.vx,e.vz-a.vz),d=c?o/c:1,p=c?l/c:0;e.x+=d*(.76-c),e.z+=p*(.76-c),h>4&&!e.onFoot&&(e.down<=0&&n(h),a.crash("",h),a.vx-=d*2,a.vz-=p*2)}}}}update(t,e,n,i,r){for(let a of this.list){let o=a.r.s;if(!a.r.live||Math.hypot(o.x-e.x,o.z-e.z)>460){if(a.r.live=!1,this.spawn(a,e,i),!a.r.live){a.h.root.visible=!1,a.h.sync();continue}Object.assign(a.p,{x:o.x,y:o.y,z:o.z,yaw:o.yaw})}let l=this.acc/Ql,c=a.p,h=a.h,d=c.x+(o.x-c.x)*l,p=c.y+(o.y-c.y)*l,u=c.z+(o.z-c.z)*l,f=c.yaw+jl(o.yaw-c.yaw)*l,v=Math.hypot(d-n.x,p-n.y,u-n.z);ba.set(d,p+.9,u);let g=i.intersectsSphere(new Cn(ba.clone(),2));if(h.root.visible=g||v<40,!h.root.visible){h.sync();continue}if(kf.set(...o.air?[0,1,0]:o.n),h.up.lerp(kf,1-Math.exp(-t*(o.air?2:12))).normalize(),Sa.set(Math.sin(f),0,-Math.cos(f)),Sa.addScaledVector(h.up,-Sa.dot(h.up)).normalize(),zf.crossVectors(Sa,h.up),h.root.quaternion.setFromRotationMatrix(C_.makeBasis(zf,h.up,ba.copy(Sa).negate())),h.root.position.set(d,p+.02,u),(v<260||o.down>0)&&(h.update(o,a.r.inp,t),h.tumble(o,t,this.w)),r&&v<70&&!o.air){let m=o.speed,M=(o.down>0?m*.35:(o.slip*1.5+o.carve*3*wn((m-5)/9,0,1))*wn(m/6,0,1))*t*22,_=Math.cos(f),y=Math.sin(f),w=o.slip>.8?Math.sign(o.vx*_+o.vz*y):-Math.sign(o.edge);for(let S=0;S<M+Math.random()-.5;S++){let x=(Math.random()-.7)*1.4;r.add(d+_*w*.2+y*x,p+.05,u+y*w*.2-_*x,o.vx*.45+_*w*(1+Math.random()*2)+Math.random()-.5,o.vy*.4+.7+Math.random()*1.4,o.vz*.45+y*w*(1+Math.random()*2)+Math.random()-.5,.05+Math.random()*.08)}}h.mesh.geometry=Zl()[v<9?0:v<55?1:2],h.mesh.visible=g,h.sync(),h.shadow.visible=v<75}this.first=!1}lines(t,e,n){if(Math.hypot(e.x-(this.lx??1e9),e.z-this.lz)<8)return;this.lx=e.x,this.lz=e.z;let i=new ie,r=[...this.stand,this.dim[1]];r.forEach(a=>a.begin()),this.work.begin(),t.lines.forEach(([a,o,l,c],h)=>{if(h*7%10<3)return;let d=Math.hypot(a-e.x,o-e.z);d>260||(i.makeRotationY(l).setPosition(a,n.y(a,o)+.02,o),d<60&&this.dim[1].add(i,h*5+1),(d<18&&this.stand[0].n<6?this.stand[0]:this.stand[1]).add(i,h*5+1))});for(let a of t.lifts)for(let o of[0,1]){let l=o?a.line.at(-1):a.line[0],c=l[0]-a.dz*4.45,h=l[1]+a.dx*4.45;Math.hypot(c-e.x,h-e.z)<90&&this.work.add(i.copy(new ie().makeRotationY(a.yaw+Math.PI/2)).setPosition(c,n.y(c,h),h),1)}r.forEach(a=>a.end()),this.work.end()}};var Ui=["#c93a14","#8c1f1a","#e8751a","#e8b21c","#5da832","#1f6b4a","#1b8a9a","#1f63b5","#14213a","#6b3fa0","#d6548a","#ece9e2","#8b9299","#5a4330","#17191d"],R_=["Red","Dark red","Orange","Yellow","Lime","Forest green","Teal","Blue","Navy","Purple","Pink","White","Grey","Brown","Black"],ec={c:["#c93a14","#14213a","#17191d","#ece9e2","#14213a",Kl[0],Jl[1],$l[1],"#1f63b5","#ece9e2","#17191d"],pat:0,hat:0,hair:0,size:1},nu=[["Jacket",0,Ui],["Second colour",1,Ui],["Pattern","pat",[["Shoulders",0],["Plain",1],["Stripes",2],["Camo",3],["Plaid",4],["Fade",5],["Slash",6]]],["Trousers",2,Ui],["Hat","hat",[["Helmet",0],["Beanie",1]]],["Hat colour",3,Ui],["Goggles",5,Kl],["Neck warmer",4,Ui],["Gloves",10,Ui],["Boots",9,Ui],["Skis",8,Ui],["Skin",6,Jl],["Hair","hair",[["Tucked in",0],["Long",1]]],["Hair colour",7,$l],["Height","size",[["Small",.82],["Medium",.92],["Tall",1]]]];function iu(s){let t={...ec,c:[...ec.c]};if(!s||typeof s!="object")return t;Array.isArray(s.c)&&s.c.slice(0,11).forEach((e,n)=>{/^#[0-9a-f]{6}$/i.test(e)&&(t.c[n]=e)});for(let[,e,n]of nu)typeof e=="string"&&n.some(i=>i[1]===s[e])&&(t[e]=s[e]);return t}function Vf(s=Math.random){let t={...ec,c:[...ec.c]},e=n=>n[s()*n.length|0];for(let[,n,i]of nu)typeof n=="string"?t[n]=e(i)[1]:t.c[n]=e(i);return t}function Gf(s,t,e){s.replaceChildren();let n=[];for(let[r,a,o]of nu){let l=document.createElement("fieldset"),c=document.createElement("legend"),h=document.createElement("div");c.textContent=r,l.append(c,h),o.forEach((d,p)=>{let u=document.createElement("button"),f=Array.isArray(d)?d[1]:d;u.type="button",Array.isArray(d)?u.textContent=d[0]:(u.className="sw",u.style.background=d,u.setAttribute("aria-label",`${r}: ${o===Ui?R_[p]:"choice "+(p+1)}`)),u.onclick=()=>{typeof a=="string"?t[a]=f:t.c[a]=f,i(),e(t)},n.push(()=>u.setAttribute("aria-pressed",String((typeof a=="string"?t[a]:t.c[a])===f))),h.append(u)}),s.append(l)}let i=()=>n.forEach(r=>r());return i(),i}var wa={"Arapahoe Basin Base Lodge":"Base Lodge","Black Mountain Lodge":"Black Mountain Lodge","il Rifugio":"il Rifugio","Steilhang Hut":"Steilhang Hut"},fr=2.4,Un=2.6,su=.4,ru=class{constructor(t,e){this.w=t,this.name=wa[e.name];let n=e.p,i=0;for(let u=0;u<n.length;u++){let f=n[(u+1)%n.length];i+=n[u][0]*f[1]-f[0]*n[u][1]}this.pts=i>0?n:[...n].reverse(),this.area=Math.abs(i)/2;let r=this.pts,a=r.length,o=r.map(u=>u[0]),l=r.map(u=>u[1]);this.box=[Math.min(...o),Math.min(...l),Math.max(...o),Math.max(...l)],this.c=[o.reduce((u,f)=>u+f)/a,l.reduce((u,f)=>u+f)/a];let c=-1e9;for(let u=this.box[0]-1;u<=this.box[2]+1;u++)for(let f=this.box[1]-1;f<=this.box[3]+1;f++)gs(u,f,r)&&(c=Math.max(c,t.y(u,f)));for(let u of r)c=Math.max(c,t.y(...u));this.fy=c+.18,this.H=Math.min(4.4,Math.max(3.5,e.h)),this.roofY=this.fy+Math.max(this.H+.3,Math.min(e.h,11)),this.edges=r.map((u,f)=>{let v=r[(f+1)%a],g=Math.hypot(v[0]-u[0],v[1]-u[1]),m=(v[0]-u[0])/g,M=(v[1]-u[1])/g;return{a:u,l:g,dx:m,dz:M,ox:M,oz:-m}});let h=null;for(let u of this.edges)if(!(u.l<4.5))for(let f of[.5,.3,.7]){let v=u.l*f;if(v<2||u.l-v<2)continue;let g=0;for(let m=1;m<9;m+=1){let M=this.fy-t.y(u.a[0]+u.dx*v+u.ox*m,u.a[1]+u.dz*v+u.oz*m);g+=M<0?-M*9:M,(this.w.info.buildings.some(_=>_!==e&&gs(u.a[0]+u.dx*v+u.ox*m,u.a[1]+u.dz*v+u.oz*m,_.p))||gs(u.a[0]+u.dx*v+u.ox*m,u.a[1]+u.dz*v+u.oz*m,r))&&(g+=50)}(!h||g<h.bad)&&(h={e:u,u:v,bad:g})}let d=h.e,p=h.u;this.door={e:d,u:p,x:d.a[0]+d.dx*p,z:d.a[1]+d.dz*p},this.rampEnd=Un;for(let u=Un;u<26&&(this.rampEnd=u,!(this.fy-(u-Un)*su<=t.y(this.door.x+d.ox*u,this.door.z+d.oz*u)+.02));u+=.25);this.solid=[],this.segs=[];for(let u of this.edges)u===d?this.segs.push([u.a[0],u.a[1],u.a[0]+u.dx*(p-fr/2),u.a[1]+u.dz*(p-fr/2)],[u.a[0]+u.dx*(p+fr/2),u.a[1]+u.dz*(p+fr/2),u.a[0]+u.dx*u.l,u.a[1]+u.dz*u.l]):this.segs.push([u.a[0],u.a[1],u.a[0]+u.dx*u.l,u.a[1]+u.dz*u.l]);this.furnish()}in(t,e){return gs(t,e,this.pts)}local(t,e){let n=this.door.e,i=t-this.door.x,r=e-this.door.z;return[i*n.dx+r*n.dz,i*n.ox+r*n.oz]}floor(t,e){if(this.in(t,e))return this.fy;let[n,i]=this.local(t,e);return Math.abs(n)>1.9||i<-.4||i>this.rampEnd?-1e9:i<Un?this.fy:this.fy-(i-Un)*su}furnish(){let t=[...this.edges].sort((v,g)=>g.l-v.l),e=this.door.e,n=(v,g,m)=>[v.a[0]+v.dx*g-v.ox*m,v.a[1]+v.dz*g-v.oz*m],i=v=>Math.atan2(-v.dz,v.dx),r=t.find(v=>v!==e&&v.l>4)||t[0],a=t.find(v=>v!==e&&v!==r&&v.l>4)||r;this.items=[];let o=(v,g,m,M,_,y,w)=>{this.items.push({kind:v,x:g,z:m,ry:M,w:_,d:y,...w}),this.solid.push([g,m,Math.cos(M),-Math.sin(M),_/2,y/2])},l=n(r,r.l*(r===a?.28:.5),.75);this.fire=[l[0],this.fy+.55,l[1]],o("fire",l[0],l[1],i(r),2.6,1.1);let c=Math.min(6,a.l*(r===a?.38:.6)),h=n(a,a.l*(r===a?.72:.5),1.75);this.bar=[h[0],h[1]],o("bar",h[0],h[1],i(a),c,.75),this.seats=[];let d=i(t[0]),p=t[0].dx,u=t[0].dz,f=60;for(let v=-f;v<=f;v+=3.5)for(let g=-f;g<=f;g+=3.1){let m=this.c[0]+p*v-u*g,M=this.c[1]+u*v+p*g;if(!this.in(m,M))continue;let _=this.edges.every(S=>{let x=(m-S.a[0])*S.dx+(M-S.a[1])*S.dz,b=Math.abs((m-S.a[0])*S.ox+(M-S.a[1])*S.oz);return x<-1||x>S.l+1||b>1.7}),[y,w]=this.local(m,M);if(Math.abs(y)<2.2&&w>-4&&(_=!1),(Math.hypot(m-l[0],M-l[1])<2.9||Math.abs((m-h[0])*a.dx+(M-h[1])*a.dz)<c/2+1&&Math.abs((m-h[0])*a.ox+(M-h[1])*a.oz)<2.4)&&(_=!1),!(!_||this.items.length>44)){o("table",m,M,d,1.9,1.75);for(let S of[-1,1])for(let x of[-.45,.45])this.seats.push([m+p*x-u*S*.72,M+u*x+p*S*.72,Math.atan2(u*S,p*S)])}}}block(t,e,n=.3){for(let i=0;i<2;i++){for(let[r,a,o,l]of this.segs){let c=o-r,h=l-a,d=Math.min(1,Math.max(0,((t-r)*c+(e-a)*h)/(c*c+h*h))),p=t-r-c*d,u=e-a-h*d,f=Math.hypot(p,u),v=n+.16;f<v&&f>1e-6&&(t+=p/f*(v-f),e+=u/f*(v-f))}for(let[r,a,o,l,c,h]of this.solid){let d=t-r,p=e-a,u=d*o+p*l,f=-d*l+p*o,v=c+n-Math.abs(u),g=h+n-Math.abs(f);if(v>0&&g>0)if(v<g){let m=Math.sign(u||1)*v;t+=o*m,e+=l*m}else{let m=Math.sign(f||1)*g;t-=l*m,e+=o*m}}}return[t,e]}},P_=(s,t)=>new Tt(s,t),I_={leg:.5,lean:0,edge:0,crouch:0,down:0},nc=class{constructor(t,e,n){this.group=new He,this.list=t.info.buildings.filter(_=>wa[_.name]).map(_=>new ru(t,_)),this.fireU={value:new G(0,-1e4,0)},this.casters=[];let i=xi(e,n,{side:me}),r=this.inner(e,n),a=[],o=[],l=[],c="#66523f",h="#352a21",d="#7d7a74",p="#b08d66",u="#86694c",f="#f3f6fb",v="#26282b";for(let _ of this.list){let y=_.fy,w=y+_.H,S=(z,T,L,O)=>Zt(z.a[0]+z.dx*T+z.ox*L,O,z.a[1]+z.dz*T+z.oz*L,0,Math.atan2(-z.dz,z.dx));for(let z of _.edges){let T=[];z===_.door.e&&T.push([_.door.u-fr/2,_.door.u+fr/2,0,2.5]);let L=Math.floor((z.l-1)/3.1);for(let H=0;H<L;H++){let $=(H+.5)*z.l/L;T.some(ft=>$+1.3>ft[0]&&$-1.3<ft[1])||T.push([$-1.05,$+1.05,.95,2.75])}T.sort((H,$)=>H[0]-$[0]);let O=(H,$,ft,W)=>{if($-H<.01||W-ft<.01)return;let it=(H+$)/2,vt=(ft+W)/2;a.push([Lt($-H,W-ft,.14),c,S(z,it,.08,vt)]),o.push([Lt($-H,W-ft,.12),p,S(z,it,-.06,vt)])},Y=0;for(let H of T){O(Y,H[0],y,w),O(H[0],H[1],y,y+H[2]),O(H[0],H[1],y+H[3],w),Y=H[1];let $=H[1]-H[0],ft=(H[0]+H[1])/2;if(H[2]){l.push([new jn($,H[3]-H[2]),"#ffffff",S(z,ft,.05,y+(H[2]+H[3])/2)]);for(let W of[-1,0,1])a.push([Lt(.09,H[3]-H[2],.26),h,S(z,ft+W*$/2,.03,y+(H[2]+H[3])/2)]);for(let W of[H[2],H[3]])a.push([Lt($+.2,.1,.34),h,S(z,ft,.05,y+W)])}else for(let W of[-1,1])a.push([Lt(.18,2.6,.36),h,S(z,ft+W*($/2+.05),.02,y+1.25)]),a.push([Lt(1.1,2.4,.07),"#8b3a22",S(z,ft+W*($/2+.12),.72,y+1.2).multiply(Zt(0,0,0,0,W*1.45))])}if(O(Y,z.l,y,w),a.push([Lt(z.l+.3,6,.3),d,S(z,z.l/2,.02,y-3)]),a.push([Lt(z.l+.2,.3,.3),h,S(z,z.l/2,.1,w)]),_.roofY-w>.5&&(a.push([Lt(z.l+.1,_.roofY-w,.2),c,S(z,z.l/2,.05,(_.roofY+w)/2)]),_.roofY-w>2.4))for(let H=2;H<z.l-1;H+=3.1)a.push([Lt(1.7,1.3,.1),"#2c3f54",S(z,H,.13,w+1.6)]);for(let H=.3;H<z.l;H+=1.6)a.push([Lt(.18,.2,1),h,S(z,H,.5,_.roofY-.12)])}let x=Jn.triangulateShape(_.pts.map(z=>P_(z[0],z[1])),[]),b=(z,T,L,O,Y)=>{let H=[],$=[];for(let W of x)for(let it of W){let vt=_.pts[it],zt=Math.hypot(vt[0]-_.c[0],vt[1]-_.c[1]);H.push(vt[0]+(vt[0]-_.c[0])/zt*T,z,vt[1]+(vt[1]-_.c[1])/zt*T),$.push(0,Y,0)}let ft=new Se;ft.setAttribute("position",new Kt(H,3)),ft.setAttribute("normal",new Kt($,3)),L.push([ft,O])};b(y,0,o,u,1),b(w,0,o,"#94775a",-1),b(_.roofY,1,a,h,-1),b(_.roofY+.55,1.05,a,f,1);for(let z=0;z<_.pts.length;z++){let T=H=>{let $=Math.hypot(H[0]-_.c[0],H[1]-_.c[1]);return[H[0]+(H[0]-_.c[0])/$*1.02,H[1]+(H[1]-_.c[1])/$*1.02]},L=T(_.pts[z]),O=T(_.pts[(z+1)%_.pts.length]),Y=Math.hypot(O[0]-L[0],O[1]-L[1]);a.push([Lt(Y,.56,.1),f,Zt((L[0]+O[0])/2,_.roofY+.28,(L[1]+O[1])/2,0,Math.atan2(-(O[1]-L[1]),O[0]-L[0]))])}let R=[..._.edges].sort((z,T)=>T.l-z.l)[0],A=Math.atan2(-R.dz,R.dx);for(let z of _.items)z.kind==="table"&&o.push([Ae(.02,.02,.9,5),v,Zt(z.x,w-.45,z.z)],[Ae(.1,.24,.2,12),"#ffdf9e",Zt(z.x,w-.95,z.z)]);let F=_.door,D=F.e,P=_.rampEnd-Un,U=(z,T,L,O,Y,H=0)=>a.push([O,Y,S(D,F.u+z,T,L).multiply(Zt(0,0,0,H))]);U(0,Un/2,y-.1,Lt(3.8,.2,Un),"#8a6644");for(let z of[-1.7,1.7])U(z,Un-.15,y-1.6,Lt(.2,3.1,.2),h);let B=Math.max(1,Math.round(P/.38));for(let z=0;z<B;z++)U(0,Un+(z+.5)*P/B,y-(z+.5)*P/B*su-.1,Lt(3.4,.2,P/B+.03),"#8a6644");for(let z of[-1.85,1.85]){U(z,Un/2,y+1,Lt(.09,.09,Un),h);for(let T=.2;T<=Un;T+=1.1)U(z,T,y+.5,Lt(.09,1,.09),h)}U(3.4,1.1,_.w.y(F.x+D.dx*3.4+D.ox*1.1,F.z+D.dz*3.4+D.oz*1.1)+1,Lt(2.2,.1,.1),h);for(let z=0;z<7;z++)U(2.5+z*.3,1.2,_.w.y(F.x+D.dx*3.4+D.ox*1.1,F.z+D.dz*3.4+D.oz*1.1)+.85,Lt(.09,1.75,.025),["#d9431e","#2a75c9","#f1b62c","#2b2e33","#3aa06b","#e7e9ec","#8c3fae"][z],-.12);for(let z of _.items){let T=Zt(z.x,y,z.z,0,z.ry),L=(O,Y,...H)=>o.push([O,Y,T.clone().multiply(Zt(...H))]);if(z.kind==="table"){L(Lt(1.9,.07,.82),"#b98550",0,.76,0);for(let O of[-.75,.75])L(Lt(.1,.74,.6),h,O,.37,0);for(let O of[-.72,.72]){L(Lt(1.8,.06,.32),"#a87342",0,.46,O);for(let Y of[-.7,.7])L(Lt(.08,.44,.26),h,Y,.22,O)}L(Ae(.045,.04,.1,10),"#f2f2ee",.4,.85,.18),L(Ae(.045,.04,.1,10),"#c4452a",-.5,.85,-.2)}if(z.kind==="fire"){L(Lt(2.6,1.6,.35),d,0,.8,-1*-.45);for(let Y of[-1.02,1.02])L(Lt(.56,1.35,.95),d,Y,.67,0);L(Lt(2.7,.5,1.05),"#837e76",0,1.55,0),L(Lt(2.9,.12,1.2),h,0,1.86,0),L(Lt(1.9,_.H-1.9,.8),d,0,1.9+(_.H-1.9)/2,0),L(Lt(1.5,.1,.9),"#23201e",0,.05,0);for(let Y of[-.2,0,.2])L(Ae(.075,.075,.95,8),"#2d1c12",Y*.4,.18+Math.abs(Y)*.3,Y,0,0,Math.PI/2+Y);L(Lt(3,.02,2),"#7c2620",0,.015,-2)}if(z.kind==="bar"){L(Lt(z.w,1.02,.6),"#5c3a22",0,.51,0),L(Lt(z.w+.2,.07,.8),"#c08c55",0,1.06,0),L(Lt(z.w*.9,.08,.3),"#9a6a40",0,1.7,1.55),L(Lt(z.w*.9,.08,.3),"#9a6a40",0,2.15,1.55);for(let O=-z.w*.4;O<z.w*.4;O+=.32)L(Ae(.05,.05,.24,8),["#8c2f1f","#e9d9a8","#2f5b46","#c98a2b"][Math.abs(Math.round(O*7))%4],O,1.87,1.55),L(Ae(.06,.05,.11,10),"#f4f1ea",O,2.25,1.55);L(Lt(.5,.42,.4),"#b9bec2",z.w*.28,1.3,.1);for(let O of[-.3,-.1,.1])L(Ae(.05,.042,.1,10),"#e9e4d8",O,1.15,-.12);for(let O=-z.w*.4;O<=z.w*.4;O+=.8)L(Ae(.17,.17,.06,12),h,O,.74,-.85),L(Ae(.03,.03,.72,6),v,O,.37,-.85)}}this.sign(_,e),this.flame(_,e)}let g=new ue(qe(a),i),m=new ue(qe(o),r);g.frustumCulled=m.frustumCulled=!1,this.group.add(g,m),this.casters.push(g,m);let M=new ue(qe(l),new de({glslVersion:Me,side:me,transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${De} in vec3 vP, vN; out vec4 o; void main(){ vec3 v = normalize(vP-uEye), n = normalize(vN); if (dot(n,v) > 0.) n = -n; float f = .05+.95*pow(1.+dot(v,n),4.); o = vec4(film(skyBase(reflect(v,n))),f*.75+.06); }`}));M.frustumCulled=!1,M.renderOrder=3,this.group.add(M),this.people=[0,1,2,3,4,5].map(_=>{let y=new _i(e,n,{outfit:ji[(_*3+2)%ji.length],tone:(_*.31+.1)%1,hair:_%2,low:!0});return y.gear(!1),y.indoor(1),y.root.visible=!1,this.group.add(y.root),y}),this.at=null}inner(t,e){return new de({glslVersion:Me,side:me,vertexColors:!0,uniforms:{...t,uFire:this.fireU},vertexShader:"out vec3 vP, vN, vC; void main(){ vP = position; vN = normal; vC = pow(color,vec3(2.2)); gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${De}${gi} uniform vec3 uFire; in vec3 vP, vN, vC; out vec4 o; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N; float edge = shadowEdge(vP), vis = dynShadow(vP+N*.02,.0010)*(1.-edge);
      vec3 q = abs(N.y) > .6 ? vP.xzy : (abs(N.x) > abs(N.z) ? vP.zyx : vP.xyz); float gr = fbm(vec2(q.x*1.2,q.y*14.))*.5+.72; float bd = smoothstep(.0,.03,abs(fract(q.y*5.)-.5)-.47+.03); vec3 a = vC*gr*(1.-.35*bd*step(.12,vC.r)*step(vC.b,vC.r*.55));
      vec3 F = uFire-vP; float d2 = dot(F,F), fl = .85+.15*sin(uTime*11.+sin(uTime*7.3)*2.); vec3 l = vec3(1.,.80,.60)*(.66+.25*N.y+.14*dot(N,V)) + vec3(1.,.42,.13)*fl*5.*max(0.,dot(N,normalize(F))*.6+.4)/(1.+d2*.35) + SKYC*.20*(1.-.5*N.y) + SUNC*vis*max(dot(N,uSun),0.)*.8;
      l += vec3(1.,.85,.6)*3.*step(.8,vC.r)*step(vC.b,.5)*step(.6,vC.g); o = vec4(film(haze(a*l,vP)),1.); }`})}sign(t,e){let n=document.createElement("canvas");n.width=1024,n.height=160;let i=n.getContext("2d");i.fillStyle="#33210f",i.fillRect(0,0,1024,160),i.strokeStyle="#d9b27c",i.lineWidth=8,i.strokeRect(10,10,1004,140),i.fillStyle="#f4e3c3",i.font="700 88px Georgia,serif",i.textAlign="center",i.textBaseline="middle",i.fillText(t.name,512,84);let r=new ls(n);r.anisotropy=8;let a=t.door.e,o=new ue(new jn(4.2,.66),new de({glslVersion:Me,side:me,uniforms:{...e,tS:{value:r}},vertexShader:"out vec2 u; out vec3 vP; void main(){ u = uv; vec4 p = modelMatrix*vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`${De} uniform sampler2D tS; in vec2 u; in vec3 vP; out vec4 o; void main(){ o = vec4(film(haze(pow(texture(tS,u).rgb,vec3(2.2))*1.5,vP)),1.); }`}));o.position.set(t.door.x+a.ox*.32,t.fy+3.05,t.door.z+a.oz*.32),o.rotation.y=Math.atan2(a.ox,a.oz),this.group.add(o)}flame(t,e){let n=t.items.find(r=>r.kind==="fire"),i=new ue(new jn(1.15,.95),new de({glslVersion:Me,side:me,transparent:!0,depthWrite:!1,blending:na,uniforms:e,vertexShader:"out vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${De} in vec2 u; out vec4 o; void main(){ vec2 p = vec2(u.x*2.-1.,u.y); float n = fbm(vec2(p.x*2.6,p.y*2.2-uTime*2.1)); float f = smoothstep(.0,.55,(1.-p.y*1.05)*(1.-p.x*p.x)*1.25-(1.-n)*.95*(.35+p.y)); o = vec4(mix(vec3(1.,.22,.03),vec3(1.,.86,.42),f*f)*f,f); }`}));i.position.set(n.x,t.fy+.6,n.z),i.rotation.y=n.ry,i.renderOrder=4,this.group.add(i)}near(t,e,n=22){return this.list.find(i=>t>i.box[0]-n&&t<i.box[2]+n&&e>i.box[1]-n&&e<i.box[3]+n)}live(t){if(this.at)for(let e of this.people)e.root.visible&&e.update(I_,{},t,"bench")}update(t,e){let n=this.near(t,e,60)||null;n!==this.at&&(this.at=n,this.fireU.value.set(...n?n.fire:[0,-1e4,0]),this.people.forEach((i,r)=>{let a=n&&n.seats[(r*5+1)%n.seats.length];i.root.visible=!!a,a&&(i.root.position.set(a[0],n.fy,a[1]),i.root.rotation.y=a[2],i.update({leg:.5,lean:0,edge:0,crouch:0,down:0},{},1,"bench"))}))}},ic=class{constructor(t,e){this.w=t,this.l=e}start(t){this.yaw=t.yaw,this.pitch=-.05,this.ph=0,this.v=0,this.y=t.y}ground(t,e,n){let i=this.w.y(t,e),r=this.l.near(t,e,30);if(!r)return i;let a=r.floor(t,e);return r.in(t,e)||a>i?a:i}step(t,e,n){this.tv=(this.tv||0)+((e.steer||0)-(this.tv||0))*Math.min(1,n*12),this.yaw+=this.tv*2.3*n;let i=(e.walk||0)*(e.grab?Cf:Ef);this.v+=Math.max(-n*6,Math.min(n*(Math.abs(i)>2?4.5:6),i-this.v));let r=t.x+Math.sin(this.yaw)*this.v*n,a=t.z-Math.cos(this.yaw)*this.v*n,o=this.l.near(r,a,6);o&&([r,a]=o.block(r,a)),this.w.eachTree(r,a,1.4,f=>{let v=r-this.w.tx[f],g=a-this.w.tz[f],m=Math.hypot(v,g),M=.65;m<M&&m&&(r+=v/m*(M-m),a+=g/m*(M-m))});for(let f of this.w.info.buildings)!wa[f.name]&&gs(r,a,f.p)&&(r=t.x,a=t.z);let l=this.ground(t.x,t.z);this.ground(r,a)-this.y>.9&&o&&!o.in(t.x,t.z)&&o.in(r,a)&&(r=t.x,a=t.z),t.x=Math.min(4084,Math.max(12,r)),t.z=Math.min(4084,Math.max(12,a));let d=this.ground(t.x,t.z);this.y+=(d-this.y)*Math.min(1,n*14),t.walkUp=(t.walkUp||0)+((Math.abs(this.v)>.3?(d-l)/(Math.abs(this.v)*n):0)-(t.walkUp||0))*Math.min(1,n*5),t.y=this.y,t.yaw=this.yaw;let p=this.ph;this.ph+=Kh(this.v,this.tv)*n*(Math.abs(this.v)+Math.abs(this.tv)>.04?1:0),this.stepped=Math.floor(this.ph*2)!==Math.floor(p*2)&&t.walkAmt>.3,t.under||=(f,v)=>this.ground(f,v),t.vx=t.vy=t.vz=0,t.speed=Math.abs(this.v),t.slip=t.carve=t.edge=t.lean=t.flip=t.spin=0,t.leg=.98,t.n=[0,1,0],t.air=!1,t.down=0,t.walk=this.ph,t.soft=this.ground(t.x,t.z)<=this.w.y(t.x,t.z)+.02&&!(o&&o.in(t.x,t.z)),t.walkV=this.v,t.walkTurn=this.tv;let u=Math.min(1,Math.max(Math.abs(this.v)/.7,Math.abs(this.tv)*.9));t.walkAmt=(t.walkAmt||0)+(u-(t.walkAmt||0))*Math.min(1,n*10)}};var sc=class{constructor(t,e=1600){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.l=new Float32Array(e*2);let n=new Se;n.setAttribute("position",this.pa=new Ue(this.p,3)),n.setAttribute("aL",this.la=new Ue(this.l,2)),this.mesh=new Or(n,new de({glslVersion:Me,transparent:!0,depthWrite:!1,uniforms:{...t,uPx:{value:800}},vertexShader:"in vec2 aL; out float vA; out vec3 vP; uniform float uPx; void main(){ vP = position; vec4 q = viewMatrix*vec4(position,1.); gl_Position = projectionMatrix*q; float t = 1.-aL.x; vA = aL.x > 0. ? min(1.,aL.x*1.6)*smoothstep(.0,.08,t) : 0.; gl_PointSize = aL.x > 0. ? clamp(aL.y*(1.+t*3.5)*uPx/max(.4,-q.z),1.,190.) : 0.; }",fragmentShader:`${De} in float vA; in vec3 vP; out vec4 o; void main(){ vec2 q = gl_PointCoord*2.-1.; float r = dot(q,q); if (r > 1.) discard; float a = (1.-r)*(1.-r)*vA*.42; vec3 v = normalize(vP-uEye); vec3 c = vec3(.93,.95,.98)*(SUNC*(.34+.5*pow(max(dot(v,uSun),0.),5.))+SKYC*.75); o = vec4(film(haze(c,vP)),a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(t,e,n,i,r,a,o){let l=this.i=(this.i+1)%this.n;this.p.set([t,e,n],l*3),this.v.set([i,r,a],l*3),this.l[l*2]=.7+.3*Math.random(),this.l[l*2+1]=o}update(t,e){let{p:n,v:i,l:r,n:a}=this;for(let o=0;o<a;o++){if(r[o*2]<=0)continue;let l=o*3;r[o*2]-=t*1.15;let c=1-t*2.4;i[l]=i[l]*c+t*.8,i[l+1]=(i[l+1]-6*t)*c,i[l+2]*=c,n[l]+=i[l]*t,n[l+1]+=i[l+1]*t,n[l+2]+=i[l+2]*t}this.pa.needsUpdate=this.la.needsUpdate=!0}},rc=class{constructor(t,e,n=1500){this.n=n,this.c=0;let i=this.P=new Float32Array(n*2*4*3),r=this.A=new Float32Array(n*2*4*2),a=[];for(let l=0;l<n*2;l++){let c=l*4;a.push(c,c+1,c+2,c+2,c+1,c+3)}let o=this.g=new Se;o.setAttribute("position",this.pa=new Ue(i,3).setUsage(Qn)),o.setAttribute("aA",this.aa=new Ue(r,2).setUsage(Qn)),o.setIndex(a),this.mesh=new ue(o,new de({glslVersion:Me,transparent:!0,depthWrite:!1,side:me,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{...t,tLight:e},vertexShader:"in vec2 aA; out vec2 vA; out vec3 vP; void main(){ vP = position; vA = aA; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${De} in vec2 vA; in vec3 vP; out vec4 o; void main(){ float e = abs(vA.x*2.-1.); float a = vA.y*(1.-smoothstep(.55,1.,e))*(1.-smoothstep(60.,170.,length(vP-uEye))); float wall = smoothstep(.0,1.,vA.x); o = vec4(mix(vec3(.30,.42,.62),vec3(.60,.70,.84),wall),a*.62); }`})),this.mesh.frustumCulled=!1,this.last=[null,null]}lift(){this.last=[null,null]}add(t,e,n,i,r,a,o,l){let c=[e-r*o,n,i-a*o,e+r*o,n,i+a*o],h=this.last[t];if(!(h&&Math.hypot(h.x-e,h.z-i)<.32)){if(h&&Math.hypot(h.x-e,h.z-i)<3){let d=this.c=(this.c+1)%(this.n*2);this.P.set([...h.cur,...c],d*12),this.A.set([0,h.str,1,h.str,0,l,1,l],d*8),this.pa.needsUpdate=this.aa.needsUpdate=!0}this.last[t]={x:e,z:i,cur:c,str:l}}}},ac=class{start(){if(this.c)return this.c.resume();let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),i=n.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;this.b=n,this.out=e.createGain(),this.out.gain.value=.8,this.out.connect(e.destination);let r=(a,o,l)=>{let c=e.createBufferSource();c.buffer=n,c.loop=!0;let h=e.createBiquadFilter();h.type=a,h.frequency.value=o,h.Q.value=l;let d=e.createGain();return d.gain.value=0,c.connect(h).connect(d).connect(this.out),c.start(0,Math.random()*3),{l:h,g:d}};this.wind=r("bandpass",300,.5),this.glide=r("bandpass",1400,.6),this.edge=r("highpass",2600,.7)}set(t,e,n){let i=this.c.currentTime;t.g.gain.setTargetAtTime(e,i,.06),n&&t.l.frequency.setTargetAtTime(n,i,.1)}update(t,e,n=0){if(!this.c)return;let i=t.speed,r=e?0:1,a=t.air?0:1;this.set(this.wind,Math.min(.6,r*((i/34)**1.7*.55+.015)+n*.3),220+r*i*26+n*260),this.set(this.glide,r*a*Math.min(.13,i*.006)*Math.min(1.6,t.load),700+i*55),this.set(this.edge,r*a*Math.min(.26,t.slip*.045+(t.carve>.25?t.carve*.05:0)),2100+i*40)}hit(t,e=130){if(!this.c)return;let n=this.c,i=n.createBufferSource(),r=n.createBiquadFilter(),a=n.createGain();i.buffer=this.b,r.type="lowpass",r.frequency.value=e*4,a.gain.setValueAtTime(t,n.currentTime),a.gain.exponentialRampToValueAtTime(.001,n.currentTime+.35),i.connect(r).connect(a).connect(this.out),i.start(0,Math.random()*2,.4)}mute(t){this.c&&(this.out.gain.value=t?0:.8)}};var yi=[["Sunny",80,0,0,0,2],["Cloudy",20,.8,2e-4,0,4],["Snow",65,1,.0035,.4,4],["Blizzard",75,1,.019,1,17],["Snow",40,1,.003,.35,5],["Clearing up",20,.45,2e-4,0,3]],L_={Snow:["It\u2019s snowing",""],Blizzard:["Blizzard!","Hard to see. Slow down and stay on the run"],"Clearing up":["The storm is over","Fresh snow everywhere"]},Hf=[.94,.34],oc=[28,17,28],Ta=class{constructor(t="Sunny"){this.i=Math.max(0,yi.findIndex(e=>e[0]===t)),this.t=0,this.fresh=0,this.now=yi[this.i].slice(2),this.clock=0,this.news=null}get name(){return yi[this.i][0]}go(t){let e=this.name;this.i=t%yi.length,this.t=0,this.name!==e&&(this.news=L_[this.name]||null)}skip(){let t=this.i;do t=(t+1)%yi.length;while(!["Sunny","Snow","Blizzard"].includes(yi[t][0])||yi[t][0]===this.name||this.name==="Blizzard"&&t);this.go(t)}step(t,e=!0){this.clock+=t,e&&(this.t+=t)>yi[this.i][1]&&this.go(this.i+1);let n=yi[this.i].slice(2),i=1-Math.exp(-t/5);for(let a=0;a<4;a++)this.now[a]+=(n[a]-this.now[a])*i;this.fresh=Math.min(1,Math.max(0,this.fresh+t*(this.now[2]>.1?this.now[2]/45:-1/150)));let r=this.clock;this.gust=.5+.5*Math.sin(r*.71+1.7*Math.sin(r*.23))*Math.sin(r*.37+1)}};Ta.CYCLE=yi;var lc=class{constructor(t,e){let n=new hi,i=new Float32Array(e*4),r=7;for(let a=0;a<i.length;a++)i[a]=(r=r*16807%2147483647)/2147483647;n.setAttribute("position",new Kt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("aR",new on(i,4)),n.instanceCount=0,this.n=e,this.u={...t,uOff:{value:new G},uVel:{value:new G},uRes:{value:new Tt(1,1)}},this.last=new G(1e9,0,0),this.cv=new G,this.wind=new G,this.mesh=new ue(n,new de({glslVersion:Me,transparent:!0,depthWrite:!1,side:me,uniforms:this.u,vertexShader:`precision highp float; in vec4 aR; uniform vec3 uEye, uOff, uVel; uniform vec2 uRes; uniform float uTime; out vec2 vQ; out vec3 vP; out float vA;
      void main(){ const vec3 B = vec3(${oc.map(a=>a.toFixed(1))}); vec3 q = fract(aR.xyz+(uOff-uEye)/B)-.5, p = uEye+q*B; p.xz += .22*vec2(sin(uTime*(1.1+aR.w)+aR.x*40.),cos(uTime*(.9+aR.w)+aR.y*40.)); vP = p;
        vec4 a = projectionMatrix*viewMatrix*vec4(p,1.), b = projectionMatrix*viewMatrix*vec4(p-uVel*.016,1.); vQ = vec2(position.x,position.y); vA = 0.; gl_Position = vec4(2.,2.,2.,1.); if (a.w < .35 || b.w < .35) return;
        vec2 A = a.xy/a.w*uRes, C = b.xy/b.w*uRes, d = C-A; float L = length(d); vec2 t = L > .01 ? d/L : vec2(0.,1.), s = vec2(-t.y,t.x); float r = (.011+.022*aR.w*aR.w)*projectionMatrix[1][1]*uRes.y/a.w, w = max(r,.75); L = min(L,uRes.y*.16);
        vA = min(1.,r/.75)*smoothstep(.35,1.4,a.w)*(1.-smoothstep(.36,.5,max(abs(q.x),max(abs(q.y),abs(q.z)))))*mix(1.,.45,min(1.,L/(w*14.))); vec2 P = A+s*position.x*w+t*(position.y*(L+2.*w)-w); gl_Position = vec4(P/uRes*a.w,a.z,a.w); }`,fragmentShader:`${De} in vec2 vQ; in vec3 vP; in float vA; out vec4 o; void main(){ float e = abs(vQ.y*2.-1.), a = (1.-vQ.x*vQ.x)*(1.-e*e*e)*vA; o = vec4(vec3(.985,.99,1.),min(1.,a*.95)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}update(t,e,n,i,r,a){let o=e.now[2],l=e.now[3]*(.65+.7*e.gust);if(this.mesh.visible=o>.01&&!i,this.mesh.geometry.instanceCount=Math.round(this.n*Math.min(1,o)),this.u.uRes.value.set(r,a),!t)return;this.wind.set(Hf[0]*l,-1.5-l*.1,Hf[1]*l);let c=this.u.uOff.value;c.addScaledVector(this.wind,t),c.set(c.x%oc[0],c.y%oc[1],c.z%oc[2]),this.last.distanceTo(n)>6?this.cv.set(0,0,0):this.cv.lerp(this.last.subVectors(n,this.last).divideScalar(t),.3),this.last.copy(n),this.u.uVel.value.copy(this.wind).sub(this.cv)}},Wf=(s,t,e)=>t.set(s.now[0],s.now[1]*(.75+.6*s.gust)*(e?.4:1),Math.max(0,(s.now[3]-4)/13)*s.now[2]*(.55+.45*s.gust),s.fresh);var Nt=s=>document.getElementById(s),cc=3.28084,Xf=2.23694,Aa=(s,t,e)=>Math.min(e,Math.max(t,s)),hc=new URLSearchParams(location.search),Ms=matchMedia("(pointer: coarse)").matches,N_=hc.get("q")==="low",pr=window.Marshellis?window.Marshellis.init({game:"above-treeline"}):null,Oi={points:0,speed:0,air:0,runs:0},Fi=iu(null),Ea=()=>{},qf=()=>{pr&&Promise.resolve(pr.save({best:Oi,look:Fi})).catch(()=>{})};pr&&pr.load().then(s=>{s&&s.best&&(Oi={...Oi,...s.best}),s&&s.look&&(Object.assign(Fi,iu(s.look)),Ea())}).catch(()=>{});async function D_(){let s=document.createElement("canvas").getContext("webgl2"),t=s&&s.getExtension("WEBGL_debug_renderer_info"),e=hc.get("q")!=="high"&&!!t&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.getParameter(t.UNMASKED_RENDERER_WEBGL)),n=!Ms&&!N_&&!e;s&&s.getExtension("WEBGL_lose_context")?.loseContext(),Bf(e);let i=new Fl({canvas:Nt("view"),antialias:!e,powerPreference:"high-performance"});if(i.autoClear=!1,i.outputColorSpace=os,!i.extensions.get("EXT_color_buffer_float")&&!i.extensions.get("EXT_color_buffer_half_float"))throw new Error("This device is missing a graphics feature the mountain needs.");let r=await df(I=>{Nt("bar").style.width=I*85+"%"});await new Promise(I=>setTimeout(I,30));let a=new fn(62,1,.12,26e3),o=new Gi,l=new Gi,c=n?2048:1024,h=42,d=new en(c,c,{depthTexture:new Kn(c,c,In),colorBuffer:!0}),p=new Zi(-h,h,h,-h,1,260),u=new ie;p.layers.set(1),d.depthTexture.minFilter=d.depthTexture.magFilter=Re;let f=new G(...r.info.sun).normalize(),v={uSun:{value:f},uEye:{value:new G},uTime:{value:0},tShadow:{value:d.depthTexture},uShadowM:{value:u},uShadowOn:{value:1},uWx:{value:new we}},g=new zl(i,r,v,n,e),m=g.uniforms.tLight;Nt("bar").style.width="92%",await new Promise(I=>setTimeout(I,30));let M=new kl(r,v,m,n),_=new Hl(r,v,m),y=new _i(v,m,{look:Fi,low:e}),w=new nc(r,v,m),S=new ic(r,w),x=new _i(v,m,{look:Fi,low:!0}),b=new tc(r,v,m,l,e?3:n?14:7),R=new sc(v),A=new rc(v,m),F=new ac,D=new Ta(hc.get("weather")||"Sunny"),P=new lc(v,e?700:n?9e3:3500),U=!1;r.ropes=Tf(r),r.liftHit=(I,k)=>_.hit(I,k),_.riders=b.riders,b.first=!0;let B=Af(r,v,m);x.planted(),Ea=()=>{y.look(Fi),x.look(Fi),x.planted()},e&&(v.uShadowOn.value=0,M.near=M.u.uNear.value=14,M.reach=520),o.add(B,b.group,yf(v),g.far,g.mesh,A.mesh,Sf(r,v,m,wa),w.group,x.root,_.group,M.group,y.root,R.mesh,P.mesh),l.add(M.caster,y.shadow),M.caster.layers.set(1),w.casters.forEach(I=>I.layers.enable(1)),x.root.visible=!1;for(let I of[..._.solid,...B.solid,...b.solid])I.layers.enable(1);o.traverse(I=>I.layers.enable(0)),b.shades.forEach(I=>I.layers.set(1));let z=new de({glslVersion:Me,side:me,vertexShader:`void main(){ mat4 m = modelMatrix;
#ifdef USE_INSTANCING
m = m*instanceMatrix;
#endif
gl_Position = projectionMatrix*viewMatrix*m*vec4(position,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),T=new ar(r),L={},O=new Set,Y={x:0,on:!1},H={},$="menu",ft=0,W=null,it=null,vt=!1,zt=0,ut=new G,Rt=new G(0,0,-1),Jt=!0,St=0,qt=null,$t=!1,Z=()=>{L.x=T.x,L.y=T.y,L.z=T.z,L.yaw=T.yaw};function tt(I,k,j,rt){T.reset(I,k,j),Z(),Jt=!0,W=null,T.onFoot&&se(),A.lift(),it={y0:T.y,t:0,top:0,points:0,air:0,bestTrick:"",trick:0,crashes:0,done:!1,name:rt},$="ski",dt(!1),Nt("card").hidden=!0}function lt(I){let k=I.line;r.base(...k[0])<r.base(...k.at(-1))&&(k=[...k].reverse());let j=k[0],rt=k[1];for(let ct of k)if(Math.hypot(ct[0]-j[0],ct[1]-j[1])>14){rt=ct;break}tt(j[0],j[1],Math.atan2(rt[0]-j[0],-(rt[1]-j[1])),I.name)}function Mt(I){let k=I.door.e,j=I.rampEnd+3.5;tt(I.door.x+k.ox*j,I.door.z+k.oz*j,Math.atan2(-k.ox,k.oz),null),it=null,Ht()}function mt(I){let k=I.line.at(-1),j=null;for(let rt of r.info.runs)if(rt.d==="easy"||rt.d==="intermediate"){let ct=Ni(rt.line);for(let Ft=0;Ft<ct;Ft+=5){let Vt=Mn(rt.line,Ft),It=Math.hypot(Vt[0]-k[0],Vt[1]-k[1]);if(It>260||j&&It>j.d||It<14)continue;let Wt=r.slope(Vt[0],Vt[1],9),he=Math.hypot(...Wt);he>.17&&he<.5&&(j={d:It,c:Vt,g:Wt})}}j||(j={c:[k[0]+I.dx*9-I.dz*6,k[1]+I.dz*9+I.dx*6]},j.g=r.slope(j.c[0],j.c[1],14)),tt(j.c[0],j.c[1],Math.atan2(-j.g[0],j.g[1]),null)}let Yt=0;function Ht(){if(T.air||T.down>0||T.speed>2.5)return;T.onFoot=!0,S.start(T),y.gear(!1);let I=Math.cos(T.yaw),k=Math.sin(T.yaw);x.root.visible=!0,x.root.position.set(T.x+I*.9,T.y,T.z+k*.9),x.root.rotation.y=-T.yaw,A.lift(),Jt=!0}function se(){T.onFoot=!1,T.walkAmt=0,y.gear(!0),x.root.visible=!1,Jt=!0}function re(){if($!=="ski"||W)return;if(!T.onFoot)return Ht();let I=w.near(T.x,T.z,1);if(I&&(I.in(T.x,T.z)||I.floor(T.x,T.z)>r.y(T.x,T.z)+.1))return xt("Skis go on outside","Walk back out to the snow");let k=T.yaw,j=T.x,rt=T.z;se(),T.reset(j,rt,k),Z()}let fe=()=>{if(!T.onFoot)return null;let I=w.near(T.x,T.z,1);return I&&I.in(T.x,T.z)&&Math.hypot(I.bar[0]-T.x,I.bar[1]-T.z)<3.8?I:null},q=()=>{let I=(...Ft)=>Ft.some(Vt=>O.has(Vt))?1:0,k=I("ArrowLeft","KeyA"),j=I("ArrowRight","KeyD"),rt=I("ArrowUp","KeyW")||H.tuck,ct=I("ArrowDown","KeyS")||H.brake;return{steer:Aa(j-k+Y.x,-1,1),tuck:!!rt,brake:!!ct&&!T.air,jump:!!(I("Space")||H.jump),grab:!!(I("ShiftLeft","ShiftRight","KeyG")||H.grab),walk:(rt?1:0)-(ct?.7:0),flip:T.air?(rt?1:0)-(ct?1:0):0}},Pe={easy:["\u25CF","#2fae5f"],intermediate:["\u25A0","#2f7fe0"],advanced:["\u25C6","#14181d"],expert:["\u25C6\u25C6","#14181d"],extreme:["\u25C6\u25C6 EX","#c22b2b"]},le=0,ge=!1,xt=(I,k="",j)=>{Nt("toast").innerHTML="";let rt=document.createElement("b"),ct=document.createElement("span");rt.textContent=I,ct.textContent=k,Nt("toast").append(rt,ct),Nt("toast").className=j?"on bad":"on",le=2.4};function Ie(){for(let I of T.events){if(I.type==="crash"){xt(I.why,"Hang on\u2026",!0),F.hit(.9,90),St=.5,it&&it.crashes++;for(let k=0;k<90;k++)Ut(3.2,.13)}if(I.type==="duck"){let k=r.ropes.inside(T.x,T.z);xt(k?"Under the rope":"Outside the ski area",k?"":"No ski patrol out here. In real life, use a gate")}if(I.type==="pop"&&F.hit(.15,300),I.type==="land"){F.hit(Math.min(.8,.1+I.hit*.07)),St=Math.min(.3,I.hit*.03);for(let ct=0;ct<Math.min(60,I.hit*8);ct++)Ut(1.4+I.hit*.2,.1);let k=[];I.switch&&k.push("switch"),I.spin>=180&&k.push(I.spin),I.flips&&k.push((I.flips>1?"double ":"")+(I.back?"backflip":"front flip")),I.grab>.25&&k.push("grab");let j=Math.round((I.air*100+I.spin*.9+I.flips*450+(I.grab>.25?80+I.grab*90:0))*(I.clean?1.25:1)*(I.switch?1.1:1)*(ge?1.1:1)/10)*10,rt=k.join(" ").replace(/^./,ct=>ct.toUpperCase());it&&!it.done&&(it.points+=j,it.air=Math.max(it.air,I.air),j>it.trick&&(it.trick=j,it.bestTrick=rt||"Straight air")),(I.air>.55||k.length)&&xt(rt||(I.dist*cc|0)+" ft air",`${I.air.toFixed(1)} s \xB7 ${I.dist*cc|0} ft \xB7 +${j}`)}}T.events.length=0}let Ut=(I,k)=>R.add(T.x+(Math.random()-.5)*.8,T.y+.1,T.z+(Math.random()-.5)*.8,T.vx*.35+(Math.random()-.5)*I*2,T.vy*.3+Math.random()*I*1.3,T.vz*.35+(Math.random()-.5)*I*2,k);function jt(){it.done=!0,ge=!1;let I=it.y0-T.y,k=it.top*Xf;Oi={points:Math.max(Oi.points,it.points),speed:Math.max(Oi.speed,k),air:Math.max(Oi.air,it.air),runs:Oi.runs+1},qf(),pr&&it.points>0&&Promise.resolve(pr.submitScore(it.points)).catch(()=>{}),window.MGRounds&&MGRounds.end();let j=[["Vertical",(I*cc|0).toLocaleString()+" ft"],["Top speed",k.toFixed(0)+" mph"],["Longest air",it.air.toFixed(1)+" s"],["Best trick",it.bestTrick||"None yet"],["Falls",it.crashes],["Points",it.points.toLocaleString()],["Your best",Oi.points.toLocaleString()]];Nt("rows").replaceChildren(...j.map(([rt,ct])=>{let Ft=document.createElement("div"),Vt=document.createElement("span"),It=document.createElement("b");return Vt.textContent=rt,It.textContent=ct,Ft.append(Vt,It),Ft})),Nt("card").hidden=!1,setTimeout(()=>{Nt("card").hidden=!0},9e3)}let N=0;function E(I){if(le>0&&(le-=I)<=0&&(Nt("toast").className=""),(N-=I)>0)return;N=.1,Nt("mph").textContent=Math.round(T.speed*Xf),Nt("alt").textContent=Math.round(T.y*cc).toLocaleString()+" ft",Nt("pts").textContent=it?it.points.toLocaleString():0;let k=r.nearestRun(T.x,T.z),j=k?Pe[k.d]||Pe.intermediate:null;Nt("run").hidden=!k,k&&(Nt("rn").textContent=k.name||"Unnamed run",Nt("ri").textContent=j[0],Nt("ri").style.color=j[1]);let rt=Nt("feet");rt.hidden=!!W||!T.onFoot&&T.speed>2.5||T.air,Nt("mine2").hidden=rt.hidden,rt.textContent=(Ms?"":"F  ")+(T.onFoot?"Skis on":"Skis off"),Nt("b-tuck").textContent=T.onFoot?"Walk":"Tuck",Nt("b-brake").textContent=T.onFoot?"Back":"Stop",Nt("b-jump").hidden=!!T.onFoot,Nt("b-grab").textContent=T.onFoot?"Run":"Grab";let ct=w.near(T.x,T.z,14);ct&&(Nt("run").hidden=!1,Nt("rn").textContent=ct.name,Nt("ri").textContent="");let Ft=!W&&!T.onFoot&&$==="ski"&&T.speed<9&&_.near(T.x,T.z,32);Nt("lift").hidden=!Ft&&!W,Ft?Nt("lift").textContent=(Ms?"Tap to ride ":"E  Ride ")+Ft.name:W&&(Nt("lift").textContent=(Ms?"Tap: skip to the top":"E  Skip to the top")+" of "+W.L.name),fe()&&!ge&&(Nt("lift").hidden=!1,Nt("lift").textContent=(Ms?"Tap for":"E  Order")+" hot chocolate")}function J(I,k){let j=_.pickChair(I,k);I.rate=1;let rt=I.seats/2|0;return{L:I,i:j,k:rt,s:_.chairU(I,j)}}function pt(){if(fe()){ge||(ge=!0,xt("Hot chocolate","Warm hands: 10% more points until you finish a run"),F.hit(.06,500));return}if(T.onFoot)return;if(W)return W.L.rate=1,mt(W.L);if($!=="ski")return;let I=_.near(T.x,T.z,32);I&&T.speed<9&&(W=J(I,3),T.vx=T.vy=T.vz=0,T.air=!1,T.down=0,A.lift())}let nt=[250,180,3250,3780],_t=900,gt=_t*(nt[3]-nt[1])/(nt[2]-nt[0])|0,st=I=>(nt[2]-I)/(nt[2]-nt[0])*_t,at=I=>(nt[3]-I)/(nt[3]-nt[1])*gt;function At(){let I=Nt("mapc"),k=I.getContext("2d");if(!qt){I.width=_t,I.height=gt;let j=k.createImageData(_t,gt),rt=j.data;for(let Vt=0;Vt<gt;Vt++)for(let It=0;It<_t;It++){let Wt=nt[2]-It/_t*(nt[2]-nt[0]),he=nt[3]-Vt/gt*(nt[3]-nt[1]),kt=((he>>1)*2048+(Wt>>1))*4,Je=r.light,[be,ii]=r.slope(Wt,he,4),Qe=Aa((-be*f.x+f.y-ii*f.z)/Math.hypot(be,1,ii),0,1),es=Je[kt+1]/255,Fn=118+92*Qe+45*(Je[kt+2]/255-.5),On=(Vt*_t+It)*4,_e=Je[kt+2]<165?.62:1,ze=r.mask[kt]/255;rt[On]=Fn*(.8+.14*es)*_e*(1-.4*ze),rt[On+1]=Fn*(.88+.1*es)*(_e<1?.76:1)*(1-.42*ze),rt[On+2]=Fn*1.05*(_e<1?.7:1)*(1-.45*ze),rt[On+3]=255}k.putImageData(j,0,0);let ct=Vt=>{k.beginPath(),Vt.forEach((It,Wt)=>k[Wt?"lineTo":"moveTo"](st(It[0]),at(It[1]))),k.stroke()};k.lineJoin=k.lineCap="round";let Ft={easy:"#21a255",intermediate:"#2272dc",advanced:"#111",expert:"#111",extreme:"#c02626"};for(let Vt of r.info.runs)k.strokeStyle="rgba(255,255,255,.75)",k.lineWidth=4.5,ct(Vt.line),k.strokeStyle=Ft[Vt.d],k.lineWidth=2.4,ct(Vt.line);for(let Vt of _.lifts){k.strokeStyle="#fff",k.lineWidth=7,ct(Vt.line),k.strokeStyle="#e0471c",k.lineWidth=3.5,ct(Vt.line),k.font="600 15px system-ui";let It=Vt.line.at(-1),Wt=k.measureText(Vt.name).width;k.fillStyle="#e0471c",k.fillRect(st(It[0])-Wt/2-6,at(It[1])-28,Wt+12,21),k.fillStyle="#fff",k.fillText(Vt.name,st(It[0])-Wt/2,at(It[1])-12)}for(let Vt of w.list){k.font="600 14px system-ui";let It=st(Vt.c[0]),Wt=at(Vt.c[1]),he=k.measureText(Vt.name).width;k.fillStyle="#5b3418",k.beginPath(),k.moveTo(It-11,Wt),k.lineTo(It,Wt-11),k.lineTo(It+11,Wt),k.lineTo(It+8,Wt),k.lineTo(It+8,Wt+9),k.lineTo(It-8,Wt+9),k.lineTo(It-8,Wt),k.fill(),k.fillRect(It+14,Wt-10,he+10,20),k.fillStyle="#fff",k.fillText(Vt.name,It+19,Wt+5)}qt=k.getImageData(0,0,_t,gt)}k.putImageData(qt,0,0),Et&&!Et.lodge&&(k.strokeStyle="#ffcf33",k.lineWidth=7,k.beginPath(),(Et.run||Et.lift).line.forEach((j,rt)=>k[rt?"lineTo":"moveTo"](st(j[0]),at(j[1]))),k.stroke()),$==="ski"&&(k.fillStyle="#ffcf33",k.strokeStyle="#111",k.lineWidth=3,k.beginPath(),k.arc(st(T.x),at(T.z),8,0,7),k.fill(),k.stroke())}let Et=null,V=I=>{let k=Nt("mapc").getBoundingClientRect(),j=nt[2]-(I.clientX-k.left)/k.width*(nt[2]-nt[0]),rt=nt[3]-(I.clientY-k.top)/k.height*(nt[3]-nt[1]);for(let Ft of w.list)if(Math.hypot(Ft.c[0]-j,Ft.c[1]-rt)<42)return{lodge:Ft};for(let Ft of _.lifts)if(Math.hypot(Ft.line.at(-1)[0]-j,Ft.line.at(-1)[1]+45-rt)<80)return{lift:Ft};let ct=r.nearestRun(j,rt,45);return ct?{run:ct}:null},ot=()=>{Nt("pick").textContent=Et?Et.lodge?Et.lodge.name+": start at the front door":Et.lift?"Top of "+Et.lift.name:`${(Pe[Et.run.d]||[""])[0]}  ${Et.run.name||"Unnamed run"}${Et.run.m?"  \xB7  moguls":""}`:"Pick a run or the top of a lift to start there"};Nt("mapc").addEventListener("pointermove",I=>{Et=V(I),ot(),At()}),Nt("mapc").addEventListener("click",I=>{Et=V(I),Et&&(F.start(),Et.lodge?Mt(Et.lodge):Et.lift?mt(Et.lift):lt(Et.run))});function dt(I){Nt("map").hidden=!I,vt=I&&$==="ski",I&&(Et=null,ot(),At())}let yt=I=>{if(I==="KeyM")dt(Nt("map").hidden);else if(I==="Escape")dt(!1);else if(I==="KeyC")ft=(ft+1)%3,Jt=!0;else if(I==="KeyE")pt();else if(I==="KeyF")re();else if(I==="KeyB")gr();else if(I==="KeyN")$t=!$t,F.mute($t);else if(I==="KeyR"&&$==="ski"&&!W&&!T.onFoot){let k=r.slope(T.x,T.z);T.reset(T.x,T.z,Math.atan2(-k[0],k[1])),Z(),A.lift()}};addEventListener("keydown",I=>{if($!=="dress"&&["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(I.code)&&I.preventDefault(),I.repeat||$==="dress"){I.code==="Escape"&&K(!1);return}if(F.start(),O.add(I.code),$==="menu"&&(I.code==="Enter"||I.code==="Space"))return Dt();yt(I.code)}),addEventListener("keyup",I=>O.delete(I.code));let bt=null;Nt("view").addEventListener("pointerdown",I=>{bt=[I.clientX,I.clientY],Nt("view").setPointerCapture(I.pointerId)}),Nt("view").addEventListener("pointermove",I=>{if(bt&&$==="dress"){X+=(I.clientX-bt[0])*.009,bt=[I.clientX,I.clientY];return}!bt||!T.onFoot||(S.yaw-=(I.clientX-bt[0])*.005,S.pitch=Aa(S.pitch+(I.clientY-bt[1])*.004,-1.1,1.1),bt=[I.clientX,I.clientY])}),addEventListener("pointerup",()=>{bt=null}),addEventListener("blur",()=>{O.clear();for(let I in H)H[I]=0;Y.x=0});let Dt=()=>{F.start(),Nt("menu").hidden=!0,mt(_.lifts.find(I=>I.name.startsWith("Lenawee"))),Nt("hud").hidden=!1};Nt("go").onclick=Dt,Nt("pickrun").onclick=()=>{F.start(),Nt("menu").hidden=!0,Nt("hud").hidden=!1,dt(!0)},Nt("lift").onclick=pt,Nt("feet").onclick=re,Nt("mb").onclick=()=>dt(Nt("map").hidden),Nt("vb").onclick=()=>yt("KeyC"),Nt("wx").onclick=()=>gr(),Nt("mapx").onclick=()=>{$==="menu"?Dt():dt(!1)},document.body.classList.toggle("touch",Ms),Nt("pad").addEventListener("pointerdown",I=>{Nt("pad").setPointerCapture(I.pointerId),Y.on=!0,Qt(I)});let Qt=I=>{if(!Y.on)return;let k=Nt("pad").getBoundingClientRect(),j=(I.clientX-k.left-k.width/2)/(k.width*.4);Y.x=Math.abs(j)<.12?0:Aa(j,-1,1),Nt("nub").style.transform=`translate(${Y.x*k.width*.32}px,0)`};Nt("pad").addEventListener("pointermove",Qt);for(let I of["pointerup","pointercancel"])Nt("pad").addEventListener(I,()=>{Y.on=!1,Y.x=0,Nt("nub").style.transform=""});for(let I of["tuck","brake","jump","grab"]){let k=Nt("b-"+I);k.addEventListener("pointerdown",j=>{j.preventDefault(),k.setPointerCapture(j.pointerId),H[I]=1,F.start()});for(let j of["pointerup","pointercancel"])k.addEventListener(j,()=>{H[I]=0})}let ht=e?.34:Math.min(devicePixelRatio,n?2:1.5),ae=()=>{i.setPixelRatio(ht),i.setSize(innerWidth,innerHeight,!1),a.aspect=innerWidth/innerHeight,R.mesh.material.uniforms.uPx.value=innerHeight*ht*.8};addEventListener("resize",ae),ae();let Gt=new G,wt=new G,ce=new G,Oe=new ie,un=new Ce,Te=new G,Ss=new G(0,1,0),Gn=new G,bs=new Pi,Ca=new ie;function Mi(I,k,j){let rt=L.x+(T.x-L.x)*I,ct=L.y+(T.y-L.y)*I,Ft=L.z+(T.z-L.z)*I,Vt=T.yaw-L.yaw;Vt=Math.atan2(Math.sin(Vt),Math.cos(Vt));let It=L.yaw+Vt*I,Wt=1-Math.exp(-k*(T.air?2:14));if(Te.set(...T.air?[0,1,0]:T.n),Ss.lerp(Te,Jt?1:Wt).normalize(),Gt.copy(Ss),wt.set(Math.sin(It),0,-Math.cos(It)),T.air&&!T.down){let he=Math.hypot(T.vx,T.vz);wt.y=Aa(T.vy/Math.max(he,4),-.7,.4)*.55}if(wt.addScaledVector(Gt,-wt.dot(Gt)).normalize(),ce.crossVectors(wt,Gt),Oe.makeBasis(ce,Gt,Te.copy(wt).negate()),y.root.quaternion.setFromRotationMatrix(Oe),y.root.position.set(rt,ct+.02,Ft),T.flip){un.setFromAxisAngle(Te.set(1,0,0),-T.flip),y.root.quaternion.multiply(un);let he=.85;y.root.position.addScaledVector(Gt,he).sub(Te.set(0,he,0).applyQuaternion(y.root.quaternion))}y.update(T,j,k,!!W),y.tumble(T,k,r),y.sync()}function mr(I){let k=Math.hypot(T.vx,T.vz),j=y.root.position,rt=ft===2&&!(T.down>0)&&!(T.rise>0);if(Jt?Rt.copy(wt):(Te.set(T.vx,0,T.vz),k>1.5?Te.normalize():Te.set(wt.x,0,wt.z).normalize(),Rt.lerp(Te,1-Math.exp(-I*(1.6+k*.12)))),Rt.y=0,Rt.normalize(),T.onFoot){let It=w.near(j.x,j.z,1),Wt=It&&(It.in(j.x,j.z)||Math.abs(It.local(j.x,j.z)[0])<2&&It.local(j.x,j.z)[1]<1.2&&It.local(j.x,j.z)[1]>-1),he=Math.cos(S.pitch);Gn.set(Math.sin(T.yaw)*he,Math.sin(S.pitch),-Math.cos(T.yaw)*he),y.root.visible=!Wt,Wt?(a.position.set(j.x,j.y+1.68+(Math.cos(S.ph*Math.PI*4-3.77)*.014-.014)*(T.walkAmt||0),j.z),Gn.multiplyScalar(5).add(a.position)):(Te.set(j.x-Math.sin(T.yaw)*3.4,j.y+2.1,j.z+Math.cos(T.yaw)*3.4),Te.y=Math.max(Te.y,r.y(Te.x,Te.z)+.8),Jt?ut.copy(Te):ut.lerp(Te,1-Math.exp(-I*9)),a.position.copy(ut),Gn.multiplyScalar(4).add(Te.set(j.x,j.y+1.35,j.z))),a.up.set(0,1,0),a.lookAt(Gn),a.fov+=((Wt?72:60)-a.fov)*(Jt?1:Math.min(1,I*6)),y.firstPerson(!1),Rt.set(Math.sin(T.yaw),0,-Math.cos(T.yaw)),Jt=!1;return}let ct=r.slope(j.x,j.z,8),Ft=ct[0]*Rt.x+ct[1]*Rt.z;if(y.firstPerson(rt),rt){if(a.position.copy(y.eye).applyMatrix4(y.root.matrixWorld.compose(y.root.position,y.root.quaternion,Te.set(1,1,1))).addScaledVector(wt,.02),Gn.copy(a.position).addScaledVector(T.flip?wt:Rt,10),Gn.y+=Ft*8-1.2,a.up.copy(Gt).lerp(Te.set(0,1,0),.6).addScaledVector(ce,T.lean*.25),T.flip){a.quaternion.copy(y.root.quaternion);return}}else{let It=(ft?3.6:6.2)+k*.055,Wt=(ft?1.75:2.5)+k*.012;Te.copy(j).addScaledVector(Rt,-It),Te.y=j.y-Ft*It*.75+Wt;let he=Jt?1:1-Math.exp(-I*11);Jt?ut.copy(Te):(ut.x+=(Te.x-ut.x)*Math.max(he,.35),ut.z+=(Te.z-ut.z)*Math.max(he,.35),ut.y+=(Te.y-ut.y)*he),ut.y=Math.max(ut.y,r.y(ut.x,ut.z)+1),a.position.copy(ut),Gn.copy(j).addScaledVector(Rt,5+k*.2),Gn.y+=1+Ft*(5+k*.2)*.8,a.up.set(0,1,0).addScaledVector(ce,T.lean*.07)}St>0&&(St-=I,a.position.y+=Math.sin(St*70)*St*.25),a.lookAt(Gn);let Vt=(a.aspect<1?74:60)+Math.min(22,k*.55)+(rt?12:0);a.fov+=(Vt-a.fov)*(Jt?1:Math.min(1,I*3)),Jt=!1}function Ra(I){if(T.air||W||T.onFoot){A.lift();return}let k=[Math.cos(T.yaw),Math.sin(T.yaw)],j=Math.abs(T.edge),rt=T.speed;if(T.down>0){if(A.lift(),rt>2&&!T.air)for(let It=0;It<Math.min(9,rt*.7);It++)Ut(rt*.17,.16);return}if(rt>.5)for(let It of[0,1]){let Wt=It?.15:-.15,he=T.x+k[0]*Wt,kt=T.z+k[1]*Wt;A.add(It,he,r.y(he,kt)+.035,kt,k[0],k[1],.05+Math.min(.55,T.slip*.11),.55+.45*Math.min(1,j+T.slip*.3))}let ct=(T.slip*1.7+T.carve*5*Pa(rt))*Math.min(1,rt/6)+Math.max(1-r.surface(T.x,T.z,2),D.fresh*.8)*rt*.05,Ft=ct*I*26,Vt=T.slip>.8?Math.sign(T.vx*k[0]+T.vz*k[1]):-Math.sign(T.edge);for(let It=0;It<Ft+Math.random()-.5;It++){let Wt=(Math.random()-.7)*1.5,he=Vt*.2;R.add(T.x+k[0]*he+k[1]*Wt,T.y+.05,T.z+k[1]*he-k[0]*Wt,T.vx*.45+k[0]*Vt*(1+Math.random()*2.2)+Math.random()-.5,T.vy*.4+.7+Math.random()*(1.2+ct*.18),T.vz*.45+k[1]*Vt*(1+Math.random()*2.2)+Math.random()-.5,.05+Math.random()*.09)}}let gr=()=>{$==="ski"&&!vt&&D.skip()};function ws(I){D.step(I,$==="ski");{let k=w.near(a.position.x,a.position.z,1);U=!!(k&&T.onFoot&&$==="ski"&&k.in(a.position.x,a.position.z))}Wf(D,v.uWx.value,U),T.fresh=D.fresh,$==="menu"&&v.uWx.value.set(0,0,0,0),D.news&&$==="ski"&&le<=0&&(xt(...D.news),D.news=null),Nt("wx").textContent=(Ms?"":"B  ")+D.name}let Pa=I=>Math.min(1,Math.max(0,(I-5)/12));function Ia(I){if(e)return;let k=Te.set(I.x+Rt.x*22,I.y,I.z+Rt.z*22),j=2*h/c;p.position.copy(k).addScaledVector(f,130),p.up.set(0,1,0),p.lookAt(k),p.updateMatrixWorld();let rt=k.clone().applyMatrix4(p.matrixWorldInverse);p.position.addScaledVector(new G(1,0,0).applyQuaternion(p.quaternion),Math.round(rt.x/j)*j-rt.x).addScaledVector(new G(0,1,0).applyQuaternion(p.quaternion),Math.round(rt.y/j)*j-rt.y),p.updateMatrixWorld(),u.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);let ct=g.mesh;i.setRenderTarget(d),i.clear(),i.render(l,p),o.overrideMaterial=z,i.render(o,p),o.overrideMaterial=null,i.setRenderTarget(null)}function Qi(I){a.updateProjectionMatrix(),a.updateMatrixWorld(),v.uEye.value.copy(a.position),v.uTime.value+=I,P.update(I,D,a.position,U||$==="menu",innerWidth*ht,innerHeight*ht),bs.setFromProjectionMatrix(Ca.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)),g.update(a.position,$==="menu"?a.position:y.root.position,bs),M.update(a.position);{let k=$==="menu"?a.position:T;$==="menu"&&(b.first=!0),b.update(I,k,a.position,bs,R),b.lines(_,a.position,r),w.live(I)}_.update(a.position,W),Ia($==="menu"?a.position:y.root.position),i.clear(),i.render(o,a)}function uc(I,k){if(T.riding=!!W,_.step(I),b.step(I,T,j=>{T.crash("Ran into someone",j)}),W){let j=W,rt=j.L;if(rt.rate=k.tuck?4:1,j.s=_.chairU(rt,j.i),j.s>rt.len-3||j.s<0)return rt.rate=1,mt(rt);let ct=_.at(rt,j.s,1),Ft=_.seat(rt,j.i,j.k);T.x=ct[0]-rt.dz*Ft,T.z=ct[2]+rt.dx*Ft,T.y=ct[1]-Xh-.02+(1-y.scale)*.43,T.yaw=Math.atan2(rt.dx,-rt.dz),T.vx=rt.dx*rt.v,T.vz=rt.dz*rt.v,T.vy=0,T.speed=rt.v,T.lean=T.edge=T.slip=T.carve=T.flip=0,T.leg=.9,T.onFoot=!1,T.n=[0,1,0],Z();return}if(T.onFoot){if(S.step(T,k,I),S.stepped){let j=w.near(T.x,T.z,1),rt=Math.abs(S.v);if(j&&j.floor(T.x,T.z)>-1e8)F.hit(.05+rt*.01,110);else if(F.hit(.05+rt*.012,700),rt>2.4)for(let ct=0;ct<5;ct++)Ut(.5,.05)}Z();return}for(zt=Math.min(zt+I,.1);zt>=or;)Z(),T.step(k),zt-=or,Ie(),it&&!it.done&&(it.t+=or,T.air||(it.top=Math.max(it.top,T.speed)));it&&!it.done&&it.y0-T.y>60&&_.near(T.x,T.z,42)&&jt()}let Ts=0,xr=performance.now(),ts=0,As=0,dc=I=>{let k=I*.015-.5;a.position.set(2250-Math.sin(k)*900,3830,900-Math.cos(k)*320),a.up.set(0,1,0),a.lookAt(2150,3580,2500),a.fov=52};function Es(I){Ts>90?setTimeout(()=>requestAnimationFrame(Es),Math.min(400,Ts)):requestAnimationFrame(Es);let k=(I-xr)/1e3;xr=I;let j=Math.min(.05,k);if(document.hidden||(k<.5&&!e&&$==="ski"&&!vt&&(k>1/42?(ts++,As=0):(ts=Math.max(0,ts-1),As++),ts>45&&ht>.6&&(ht=Math.max(.6,ht*.85),ts=0,ae(),ht<.75&&M.near>60&&(M.near=60,M.cx=1e9)),As>900&&ht<Math.min(devicePixelRatio,n?2:1.5)*.99&&(ht*=1.1,As=0,ae())),vt))return;let rt=performance.now();if(Ct(j),e){let ct=new Uint8Array(4);i.getContext().readPixels(0,0,1,1,6408,5121,ct)}Ts=performance.now()-rt}let C="menu",X=.35,et={leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0};function K(I){if(I){if($==="dress"||W||T.air||T.down>0||$==="ski"&&T.speed>2.5)return;dt(!1),C=$,$==="menu"&&(Nt("menu").hidden=!0,mt(_.lifts.find(k=>k.name.startsWith("Lenawee")))),$="dress",Nt("hud").hidden=!0,X=.35,y.gear(!0),Q()}else qf(),$=C,Nt("menu").hidden=C!=="menu",Nt("hud").hidden=C==="menu",C==="menu"&&(it=null),y.gear(!T.onFoot),Jt=!0,O.clear();Nt("dress").hidden=!I}let Q=Gf(Nt("rowsd"),Fi,()=>Ea());Nt("mine").onclick=Nt("mine2").onclick=()=>K(!0),Nt("dok").onclick=()=>K(!1),Nt("drand").onclick=()=>{Object.assign(Fi,Vf()),Ea(),Q()};function Pt(I){let k=r.slope(T.x,T.z,8),j=Math.atan2(-k[0],k[1]),rt=innerWidth<=innerHeight,ct=rt?5.4:4.1,Ft=rt?0:.95,Vt=r.y(T.x,T.z);y.firstPerson(!1),y.root.visible=!0,y.root.position.set(T.x,Vt+.03,T.z),Gt.set(...r.normal(T.x,T.z,.5,[0,1,0])),y.root.quaternion.setFromUnitVectors(Te.set(0,1,0),Gt).multiply(un.setFromAxisAngle(Te,-(j+X))),y.update(et,{},I),y.sync();let It=Math.sin(j),Wt=-Math.cos(j),he=rt?.15:.88;a.position.set(T.x+It*ct,Math.max(Vt+1.35+k[0]*It*ct+k[1]*Wt*ct*1,r.y(T.x+It*ct,T.z+Wt*ct)+.7),T.z+Wt*ct),a.up.set(0,1,0),a.lookAt(T.x+Wt*Ft,Vt+he,T.z-It*Ft),a.fov=36}let Xt="";function Ct(I,k=q(),j){if(e&&$==="menu"){let rt=innerWidth+"x"+innerHeight;if(Xt===rt)return;Xt=rt}else Xt="";if($==="dress")Pt(I);else if($==="menu")y.root.visible=!1,dc(v.uTime.value);else{y.root.visible=!0,w.update(T.x,T.z),uc(I,k),Mi(W?1:zt/or,I,k),mr(I);{let rt=window.__ski.fixed;rt&&(a.position.set(rt[0],rt[1],rt[2]),a.up.set(0,1,0),a.lookAt(rt[3],rt[4],rt[5]),a.fov=50)}Ra(I),E(I)}R.update(I),ws(I),F.update(T,$==="menu"||!!W,$==="menu"?0:Math.min(1,D.now[3]/17)**2*(.6+.4*D.gust)*(U?.25:1)),j||Qi(I)}window.__ski={sky:D,snowfall:P,spray:R,s:T,world:r,crowd:b,view:()=>ft,tick:Ct,run:I=>{for(let k=0;k<I*60;k++)Ct(1/60,q(),!0)},dropIn:tt,startRun:lt,topOf:mt,lifts:_,renderer:i,body:y,rideLift:(I,k)=>{let j=_.lifts.find(rt=>rt.name===I);W=J(j,k),$="ski",Jt=!0},toLodge:Mt,lodges:w,walker:S,skisOff:Ht,skisOn:se,dress:K,mine:Fi,wear:()=>Ea(),soft:e,setView:I=>{ft=I,Jt=!0},cam:a,terrain:g,trees:M,toggleMap:dt,hide:()=>{Nt("menu").hidden=!0,Nt("hud").hidden=!1}},Nt("bar").style.width="100%",Nt("load").hidden=!0,Nt("menu").hidden=!1,hc.has("still")?Ct(.016):requestAnimationFrame(Es),window.__ready=!0}D_().catch(s=>{console.error(s),Nt("load").hidden=!1,Nt("msg").textContent="The mountain could not load: "+s.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
