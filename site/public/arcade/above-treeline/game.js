(()=>{var Ou=0,Wc=1,Bu=2;var jr=1,zu=2,qs=3,oi=0,nn=1,pe=2,hs=0,Ys=1,Qr=2,Xc=3,qc=4,ku=5;var us=100,Vu=101,Gu=102,Hu=103,Wu=104,Xu=200,qu=201,Yu=202,Zu=203,Yc=204,Zc=205,Ju=206,$u=207,Ku=208,ju=209,Qu=210,td=211,ed=212,nd=213,id=214,oo=0,lo=1,co=2,Os=3,ho=4,uo=5,fo=6,po=7,Jc=0,sd=1,rd=2,li=0,$c=1,Kc=2,jc=3,Qc=4,th=5,eh=6,nh=7;var ih=300,Ai=301,Ji=302,ta=303,ea=304,mo=1e3,An=1001,go=1002,Ee=1003,Wo=1004;var sh=1005;var Oe=1006,ad=1007;var _n=1008;var Be=1009,rh=1010,ah=1011,Zs=1012,Xo=1013,Pn=1014,fn=1015,In=1016,qo=1017,Yo=1018,ds=1020,oh=35902,lh=35899,ch=1021,hh=1022,He=1023,ri=1026,ci=1027,Js=1028,Zo=1029,$i=1030,Jo=1031;var $o=1033,na=33776,ia=33777,sa=33778,ra=33779,Ko=35840,jo=35841,Qo=35842,tl=35843,el=36196,nl=37492,il=37496,sl=37488,rl=37489,aa=37490,al=37491,ol=37808,ll=37809,cl=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,xl=37818,vl=37819,_l=37820,yl=37821,Ml=36492,Sl=36494,bl=36495,wl=36283,Tl=36284,oa=36285,Al=36286;var wr=2300,xo=2301,ro=2302,Dc=2303,Uc=2400,Fc=2401,Oc=2402;var od=3200;var uh=0,ld=1,Ei="",hn="srgb",rs="srgb-linear",Tr="linear",Se="srgb";var ao=7680;var cd=519,hd=512,ud=513,dd=514,dh=515,fd=516,pd=517,fh=518,ph=519,md=35044,Jn=35048;var ve="300 es",Fn=2e3,Ar=2001;function Vf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Gf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gf.Float16Array=Float16Array);function Hf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Er(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function gd(){let s=Er("canvas");return s.style.display="block",s}var iu={},Bs=null;function mh(...s){let t="THREE."+s.shift();Bs?Bs("log",t,...s):console.log(t,...s)}function xd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function jt(...s){s=xd(s);let t="THREE."+s.shift();if(Bs)Bs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Kt(...s){s=xd(s);let t="THREE."+s.shift();if(Bs)Bs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function si(...s){let t=s.join(" ");t in iu||(iu[t]=!0,jt(...s))}function vd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _d={[oo]:oo,[co]:fo,[ho]:ho,[Os]:uo,[lo]:lo,[fo]:co,[po]:po,[uo]:Os},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lc=Math.PI/180,vo=180/Math.PI;function $s(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[s&255]+rn[s>>8&255]+rn[s>>16&255]+rn[s>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function ue(s,t,e){return Math.max(t,Math.min(e,s))}function Wf(s,t){return(s%t+t)%t}function cc(s,t,e){return(1-e)*s+e*t}function El(s){return Math.pow(2,Math.floor(Math.log2(s)))}function gh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function qf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Te=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],p=r[a+0],u=r[a+1],f=r[a+2],v=r[a+3];if(d!==v||l!==p||c!==u||h!==f){let g=l*p+c*u+h*f+d*v;g<0&&(p=-p,u=-u,f=-f,v=-v,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),_=Math.sin(M);m=Math.sin(m*M)/_,o=Math.sin(o*M)/_,l=l*m+p*o,c=c*m+u*o,h=h*m+f*o,d=d*m+v*o}else{l=l*m+p*o,c=c*m+u*o,h=h*m+f*o,d=d*m+v*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],p=r[a+1],u=r[a+2],f=r[a+3];return t[e]=o*f+h*d+l*u-c*p,t[e+1]=l*f+h*p+c*d-o*u,t[e+2]=c*f+h*u+o*p-l*d,t[e+3]=h*f-o*d-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),p=l(n/2),u=l(i/2),f=l(r/2);switch(a){case"XYZ":this._x=p*h*d+c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d-p*u*f;break;case"YXZ":this._x=p*h*d+c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d+p*u*f;break;case"ZXY":this._x=p*h*d-c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d-p*u*f;break;case"ZYX":this._x=p*h*d-c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d+p*u*f;break;case"YZX":this._x=p*h*d+c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d-p*u*f;break;case"XZY":this._x=p*h*d-c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d+p*u*f;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=n+o+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new H,su=new Te,se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],u=n[5],f=n[8],v=i[0],g=i[3],m=i[6],M=i[1],_=i[4],y=i[7],w=i[2],S=i[5],x=i[8];return r[0]=a*v+o*M+l*w,r[3]=a*g+o*_+l*S,r[6]=a*m+o*y+l*x,r[1]=c*v+h*M+d*w,r[4]=c*g+h*_+d*S,r[7]=c*m+h*y+d*x,r[2]=p*v+u*M+f*w,r[5]=p*g+u*_+f*S,r[8]=p*m+u*y+f*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,p=o*l-h*r,u=c*r-a*l,f=e*d+n*p+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=p*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(t,e)),this}rotate(t){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-t)),this}translate(t,e){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uc=new se,ru=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yf(){let s={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(i.r=Si(i.r),i.g=Si(i.g),i.b=Si(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(i.r=Fs(i.r),i.g=Fs(i.g),i.b=Fs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?Tr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[rs]:{primaries:t,whitePoint:n,transfer:Tr,toXYZ:ru,fromXYZ:au,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:ru,fromXYZ:au,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),s}var ge=Yf();function Si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ss,_o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=Er("canvas")),Ss.width=t.width,Ss.height=t.height;let i=Ss.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zf=0,zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(dc(i[a].image)):r.push(dc(i[a]))}else r=dc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function dc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_o.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Jf=0,fc=new H,dn=class s extends ai{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=An,i=An,r=Oe,a=_n,o=He,l=Be,c=s.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=$s(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mo:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mo:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=ih;dn.DEFAULT_ANISOTROPY=1;var be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],u=l[5],f=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-v)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+v)<.1&&Math.abs(f+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(u+1)/2,w=(m+1)/2,S=(h+p)/4,x=(d+v)/4,b=(f+g)/4;return _>y&&_>w?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=x/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=b/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=x/r,i=b/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-f)*(g-f)+(d-v)*(d-v)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(g-f)/M,this.y=(d-v)/M,this.z=(p-h)/M,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yo=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cr=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,d,p,u,f,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,p,u,f,v,g)}set(t,e,n,i,r,a,o,l,c,h,d,p,u,f,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=p,m[3]=u,m[7]=f,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),a=1/bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*d,f=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+f*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=f+u*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,u=l*d,f=c*h,v=c*d;e[0]=p+v*o,e[4]=f*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-f,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,u=l*d,f=c*h,v=c*d;e[0]=p-v*o,e[4]=-a*d,e[8]=f+u*o,e[1]=u+f*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,u=a*d,f=o*h,v=o*d;e[0]=l*h,e[4]=f*c-u,e[8]=p*c+v,e[1]=l*d,e[5]=v*c+p,e[9]=u*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*c,f=o*l,v=o*c;e[0]=l*h,e[4]=v-p*d,e[8]=f*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+f,e[10]=p-v*d}else if(t.order==="XZY"){let p=a*l,u=a*c,f=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+v,e[5]=a*h,e[9]=u*d-f,e[2]=f*d-u,e[6]=o*h,e[10]=v*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($f,t,Kf)}lookAt(t,e,n){let i=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Oi.crossVectors(n,wn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Oi.crossVectors(n,wn)),Oi.normalize(),Ra.crossVectors(wn,Oi),i[0]=Oi.x,i[4]=Ra.x,i[8]=wn.x,i[1]=Oi.y,i[5]=Ra.y,i[9]=wn.y,i[2]=Oi.z,i[6]=Ra.z,i[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],u=n[13],f=n[2],v=n[6],g=n[10],m=n[14],M=n[3],_=n[7],y=n[11],w=n[15],S=i[0],x=i[4],b=i[8],I=i[12],E=i[1],F=i[5],B=i[9],L=i[13],T=i[2],O=i[6],z=i[10],k=i[14],U=i[3],N=i[7],q=i[11],G=i[15];return r[0]=a*S+o*E+l*T+c*U,r[4]=a*x+o*F+l*O+c*N,r[8]=a*b+o*B+l*z+c*q,r[12]=a*I+o*L+l*k+c*G,r[1]=h*S+d*E+p*T+u*U,r[5]=h*x+d*F+p*O+u*N,r[9]=h*b+d*B+p*z+u*q,r[13]=h*I+d*L+p*k+u*G,r[2]=f*S+v*E+g*T+m*U,r[6]=f*x+v*F+g*O+m*N,r[10]=f*b+v*B+g*z+m*q,r[14]=f*I+v*L+g*k+m*G,r[3]=M*S+_*E+y*T+w*U,r[7]=M*x+_*F+y*O+w*N,r[11]=M*b+_*B+y*z+w*q,r[15]=M*I+_*L+y*k+w*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],u=t[14],f=t[3],v=t[7],g=t[11],m=t[15],M=l*u-c*p,_=o*u-c*d,y=o*p-l*d,w=a*u-c*h,S=a*p-l*h,x=a*d-o*h;return e*(v*M-g*_+m*y)-n*(f*M-g*w+m*S)+i*(f*_-v*w+m*x)-r*(f*y-v*S+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],u=t[11],f=t[12],v=t[13],g=t[14],m=t[15],M=e*o-n*a,_=e*l-i*a,y=e*c-r*a,w=n*l-i*o,S=n*c-r*o,x=i*c-r*l,b=h*v-d*f,I=h*g-p*f,E=h*m-u*f,F=d*g-p*v,B=d*m-u*v,L=p*m-u*g,T=M*L-_*B+y*F+w*E-S*I+x*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/T;return t[0]=(o*L-l*B+c*F)*O,t[1]=(i*B-n*L-r*F)*O,t[2]=(v*x-g*S+m*w)*O,t[3]=(p*S-d*x-u*w)*O,t[4]=(l*E-a*L-c*I)*O,t[5]=(e*L-i*E+r*I)*O,t[6]=(g*y-f*x-m*_)*O,t[7]=(h*x-p*y+u*_)*O,t[8]=(a*B-o*E+c*b)*O,t[9]=(n*E-e*B-r*b)*O,t[10]=(f*S-v*y+m*M)*O,t[11]=(d*y-h*S-u*M)*O,t[12]=(o*I-a*F-l*b)*O,t[13]=(e*F-n*I+i*b)*O,t[14]=(v*_-f*w-g*M)*O,t[15]=(h*w-d*_+p*M)*O,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,p=r*c,u=r*h,f=r*d,v=a*h,g=a*d,m=o*d,M=l*c,_=l*h,y=l*d,w=n.x,S=n.y,x=n.z;return i[0]=(1-(v+m))*w,i[1]=(u+y)*w,i[2]=(f-_)*w,i[3]=0,i[4]=(u-y)*S,i[5]=(1-(p+m))*S,i[6]=(g+M)*S,i[7]=0,i[8]=(f+_)*x,i[9]=(g-M)*x,i[10]=(1-(p+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=bs.set(i[0],i[1],i[2]).length(),o=bs.set(i[4],i[5],i[6]).length(),l=bs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),kn.copy(this);let c=1/a,h=1/o,d=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=d,kn.elements[9]*=d,kn.elements[10]*=d,e.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Fn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),p=(e+t)/(e-t),u=(n+i)/(n-i),f,v;if(l)f=r/(a-r),v=a*r/(a-r);else if(o===Fn)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ar)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Fn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),p=-(e+t)/(e-t),u=-(n+i)/(n-i),f,v;if(l)f=1/(a-r),v=a/(a-r);else if(o===Fn)f=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ar)f=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},bs=new H,kn=new Qt,$f=new H(0,0,0),Kf=new H(1,1,1),Oi=new H,Ra=new H,wn=new H,ou=new Qt,lu=new Te,Ge=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],p=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ge.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jf=0,cu=new H,ws=new Te,xi=new Qt,Pa=new H,mr=new H,Qf=new H,tp=new Te,hu=new H(1,0,0),uu=new H(0,1,0),du=new H(0,0,1),fu={type:"added"},ep={type:"removed"},Ts={type:"childadded",child:null},pc={type:"childremoved",child:null},mc=!0,gc=!0,qn=class s extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new H,e=new Ge,n=new Te,i=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qt},normalMatrix:{value:new se}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=mc,this.matrixWorldAutoUpdate=gc,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pa.copy(t):Pa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(mr,Pa,this.up):xi.lookAt(Pa,mr,this.up),this.quaternion.setFromRotationMatrix(xi),i&&(xi.extractRotation(i.matrixWorld),ws.setFromRotationMatrix(xi),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ep),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,Qf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),u=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gc=t}};qn.DEFAULT_UP=new H(0,1,0);var Ve=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},np={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,f=.005;c.inputState.pinching&&p>u+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(np)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},ts={h:0,s:0,l:0};function xc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=Wf(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xc(a,r,t+1/3),this.g=xc(a,r,t),this.b=xc(a,r,t-1/3)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return ge.workingToColorSpace(an.copy(this),t),Math.round(ue(an.r*255,0,255))*65536+Math.round(ue(an.g*255,0,255))*256+Math.round(ue(an.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(an.copy(this),e);let n=an.r,i=an.g,r=an.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=hn){ge.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,i=an.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(ts),Vn.s===0&&(Vn.h=ts.h),ts.s===0&&(ts.h=Vn.h);let n=cc(Vn.h,ts.h,e),i=cc(Vn.s,ts.s,e),r=cc(Vn.l,ts.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new de;de.NAMES=yd;var Vi=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new H,vi=new H,vc=new H,_i=new H,As=new H,Es=new H,pu=new H,_c=new H,yc=new H,Mc=new H,Sc=new be,bc=new be,wc=new be,Pr=class s{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Gn.subVectors(t,e),i.cross(Gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Gn.subVectors(i,e),vi.subVectors(n,e),vc.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(vi),l=Gn.dot(vc),c=vi.dot(vi),h=vi.dot(vc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(c*l-o*h)*p,f=(a*h-o*l)*p;return r.set(1-u-f,f,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Sc.setScalar(0),bc.setScalar(0),wc.setScalar(0),Sc.fromBufferAttribute(t,e),bc.fromBufferAttribute(t,n),wc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Sc,r.x),a.addScaledVector(bc,r.y),a.addScaledVector(wc,r.z),a}static isFrontFacing(t,e,n,i){return Gn.subVectors(n,e),vi.subVectors(t,e),Gn.cross(vi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Gn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;As.subVectors(i,n),Es.subVectors(r,n),_c.subVectors(t,n);let l=As.dot(_c),c=Es.dot(_c);if(l<=0&&c<=0)return e.copy(n);yc.subVectors(t,i);let h=As.dot(yc),d=Es.dot(yc);if(h>=0&&d<=h)return e.copy(i);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(As,a);Mc.subVectors(t,r);let u=As.dot(Mc),f=Es.dot(Mc);if(f>=0&&u<=f)return e.copy(r);let v=u*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Es,o);let g=h*f-u*d;if(g<=0&&d-h>=0&&u-f>=0)return pu.subVectors(r,i),o=(d-h)/(d-h+(u-f)),e.copy(i).addScaledVector(pu,o);let m=1/(g+v+p);return a=v*m,o=p*m,e.copy(n).addScaledVector(As,a).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(gr),La.subVectors(this.max,gr),Cs.subVectors(t.a,gr),Rs.subVectors(t.b,gr),Ps.subVectors(t.c,gr),!Tc(ip,Cs,Rs,Ps,La)))return!1;Bi.subVectors(Rs,Cs),zi.subVectors(Ps,Rs),es.subVectors(Cs,Ps);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-es.z,es.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,es.z,0,-es.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-es.y,es.x,0];return Tc(e,Cs,Rs,Ps,La)?(Na.crossVectors(Bi,zi),e=[Na.x,Na.y,Na.z],Tc(e,Cs,Rs,Ps,La)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yi=[new H,new H,new H,new H,new H,new H,new H,new H],Hn=new H,Ia=new xn,Cs=new H,Rs=new H,Ps=new H,Bi=new H,zi=new H,es=new H,gr=new H,La=new H,Na=new H,ns=new H,ip=[1,0,0,0,1,0,0,0,1];function Tc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ns.fromArray(s,r);let o=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qe=new H,Da=new Et,sp=0,Le=class extends ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=md,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=t!==void 0?gh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Da.fromBufferAttribute(this,e),Da.applyMatrix3(t),this.setXY(e,Da.x,Da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qf(t,this.array)}};var Ir=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lr=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},rp=new xn,xr=new H,Ac=new H,En=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(Ac)),this.expandByPoint(xr.copy(t.center).sub(Ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ap=0,Un=new Qt,Ec=new qn,Is=new H,Tn=new xn,vr=new xn,ni=new H,Ua=new H,Fa=new H,xe=class s extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vf(t)?Lr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Ec.lookAt(t),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ua.addVectors(this.boundingBox.min,Tn.min),Fa.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Ua),this.boundingBox.expandByPoint(Fa)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ua.addVectors(Tn.min,vr.min),Fa.addVectors(Tn.max,vr.max),Tn.expandByPoint(Ua),Tn.expandByPoint(Fa)):(Tn.expandByPoint(vr.min),Tn.expandByPoint(vr.max))}Tn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ni.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ni));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ni.fromBufferAttribute(o,c),l&&(Is.fromBufferAttribute(t,c),ni.add(Is)),i=Math.max(i,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new H,l[I]=new H;let h=new H,d=new H,p=new H,u=new Et,f=new Et,v=new Et,g=new H,m=new H;function M(I,E,F){c[I]=c[E]=c[F]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,E),p.fromBufferAttribute(n,F),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,E),v.fromBufferAttribute(r,F),d.sub(h),p.sub(h),f.sub(u),v.sub(u);let B=1/(f.x*v.y-v.x*f.y);isFinite(B)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(p,-f.y).multiplyScalar(B),m.copy(p).multiplyScalar(f.x).addScaledVector(d,-v.x).multiplyScalar(B),o[I].add(g),o[E].add(g),o[F].add(g),l[I].add(m),l[E].add(m),l[F].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,E=_.length;I<E;++I){let F=_[I],B=F.start,L=F.count;for(let T=B,O=Math.min(t.count,B+L);T<O;T+=3)M(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let y=new H,w=new H,S=new H,x=new H;function b(I){S.fromBufferAttribute(i,I),x.copy(S);let E=o[I];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,E);let B=w.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,B)}for(let I=0,E=n.count;I<E;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let i=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,d=new H;if(t)for(let p=0,u=t.count;p<u;p+=3){let f=t.getX(p+0),v=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(e,f),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ni.fromBufferAttribute(t,e),ni.normalize(),t.setXYZ(e,ni.x,ni.y,ni.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h),u=0,f=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let m=0;m<h;m++)p[f++]=c[u++]}return new Le(p,h,d)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let p=c[h],u=t(p,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Cc=new H,op=new H,lp=new se,Wn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Cc.subVectors(n,e).cross(op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Cc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lp.getNormalMatrix(t),i=this.coplanarPoint(Cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cp=0,Gi=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Ys,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new de().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Mi=new H,Rc=new H,Oa=new H,Ba=new H,Nr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Rc.copy(t).add(e).multiplyScalar(.5),Oa.copy(e).sub(t).normalize(),Ba.copy(this.origin).sub(Rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Oa),o=Ba.dot(this.direction),l=-Ba.dot(Oa),c=Ba.lengthSq(),h=Math.abs(1-a*a),d,p,u,f;if(h>0)if(d=a*l-o,p=a*o-l,f=r*h,d>=0)if(p>=-f)if(p<=f){let v=1/h;d*=v,p*=v,u=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+c;else p<=-f?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c):p<=f?(d=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Rc).addScaledVector(Oa,p),u}intersectSphere(t,e){if(t.radius<0)return null;Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),i=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,p=t.y-a.y,u=t.z-a.z,f=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,M=n.y-a.y,_=n.z-a.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(h),x,b,I,E,F,B,L,T,O,z,k,U;if(y>=w&&y>=S?(I=l,B=d,O=f,U=m,l>=0?(x=c,b=h,E=p,F=u,L=v,T=g,z=M,k=_):(x=h,b=c,E=u,F=p,L=g,T=v,z=_,k=M)):w>=S?(I=c,B=p,O=v,U=M,c>=0?(x=h,b=l,E=u,F=d,L=g,T=f,z=_,k=m):(x=l,b=h,E=d,F=u,L=f,T=g,z=m,k=_)):(I=h,B=u,O=g,U=_,h>=0?(x=l,b=c,E=d,F=p,L=f,T=v,z=m,k=M):(x=c,b=l,E=p,F=d,L=v,T=f,z=M,k=m)),I===0)return null;let N=x/I,q=b/I,G=1/I,K=E-N*B,dt=F-q*B,J=L-N*O,ot=T-q*O,ft=z-N*U,Rt=k-q*U,gt=ft*ot-Rt*J,Dt=K*Rt-dt*ft,re=J*dt-ot*K;if(i){if(gt<0||Dt<0||re<0)return null}else if((gt<0||Dt<0||re<0)&&(gt>0||Dt>0||re>0))return null;let bt=gt+Dt+re;if(bt===0)return null;let Ht=G*(gt*B+Dt*O+re*U);return(bt>0?Ht<0:Ht>0)?null:this.at(Ht/bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},So=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mu=new Qt,is=new Nr,za=new En,gu=new H,ka=new H,Va=new H,Ga=new H,xu=new H,vu=new H,_u=new H,Ha=new Et,Wa=new Et,Xa=new Et,Pc=new be,qa=new be,yu=new H,Ya=new H,oe=class extends qn{constructor(t=new xe,e=new So){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){qa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Pc.fromBufferAttribute(a[c],e),o?qa.addScaledVector(Pc,d):qa.addScaledVector(Pc.sub(n),d))}n.add(qa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(za.containsPoint(is.origin)===!1&&(is.intersectSphere(za,gu)===null||is.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(r).invert(),is.copy(t.ray).applyMatrix4(mu),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=p.length;f<v;f++){let g=p[f],m=a[g.materialIndex],M=Math.max(g.start,u.start),_=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let y=M,w=_;y<w;y+=3){let S=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);i=Za(this,m,t,n,c,h,d,S,x,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let f=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let g=f,m=v;g<m;g+=3){let M=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);i=Za(this,a,t,n,c,h,d,M,_,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=p.length;f<v;f++){let g=p[f],m=a[g.materialIndex],M=Math.max(g.start,u.start),_=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=M,w=_;y<w;y+=3){let S=y,x=y+1,b=y+2;i=Za(this,m,t,n,c,h,d,S,x,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let f=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let g=f,m=v;g<m;g+=3){let M=g,_=g+1,y=g+2;i=Za(this,a,t,n,c,h,d,M,_,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function hp(s,t,e,n,i,r,a,o){let l;if(t.side===nn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===oi,o),l===null)return null;Ya.copy(o),Ya.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ya);return c<e.near||c>e.far?null:{distance:c,point:Ya.clone(),object:s}}function Za(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,ka),s.getVertexAttribute("position",l,Va),s.getVertexAttribute("position",c,Ga);let h=hp(s,t,e,n,ka,Va,Ga,yu);if(h){let d=new H;Pr.getBarycoord(yu,ka,Va,Ga,d),i&&(s.getVertexAttribute("uv",o,Ha),s.getVertexAttribute("uv",l,Wa),s.getVertexAttribute("uv",c,Xa),h.uv=new Et().addScaledVector(Ha,d.x).addScaledVector(Wa,d.y).addScaledVector(Xa,d.z)),r&&(s.getVertexAttribute("uv1",o,Ha),s.getVertexAttribute("uv1",l,Wa),s.getVertexAttribute("uv1",c,Xa),h.uv1=new Et().addScaledVector(Ha,d.x).addScaledVector(Wa,d.y).addScaledVector(Xa,d.z)),a&&(s.getVertexAttribute("normal",o,xu),s.getVertexAttribute("normal",l,vu),s.getVertexAttribute("normal",c,_u),h.normal=new H().addScaledVector(xu,d.x).addScaledVector(vu,d.y).addScaledVector(_u,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new H,materialIndex:0};Pr.getNormal(ka,Va,Ga,p.normal),h.face=p,h.barycoord=d}return h}var bi=class extends dn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ee,h=Ee,d,p){super(null,a,o,l,c,h,i,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class extends Le{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new Qt,Mu=new Qt,Ja=[],Su=new xn,up=new Qt,_r=new oe,yr=new En,wi=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,up)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Su.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Su)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),yr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ls),Mu.multiplyMatrices(n,Ls),_r.matrixWorld=Mu,_r.raycast(t,Ja);for(let a=0,o=Ja.length;a<o;a++){let l=Ja[a];l.instanceId=r,l.object=this,e.push(l)}Ja.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(i*this.count),i,this.count,Js,fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ss=new En,dp=new Et(.5,.5),$a=new H,Ti=class{constructor(t=new Wn,e=new Wn,n=new Wn,i=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],u=r[7],f=r[8],v=r[9],g=r[10],m=r[11],M=r[12],_=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-a,u-h,m-f,w-M).normalize(),i[1].setComponents(c+a,u+h,m+f,w+M).normalize(),i[2].setComponents(c+o,u+d,m+v,w+_).normalize(),i[3].setComponents(c-o,u-d,m-v,w-_).normalize(),n)i[4].setComponents(l,p,g,y).normalize(),i[5].setComponents(c-l,u-p,m-g,w-y).normalize();else if(i[4].setComponents(c-l,u-p,m-g,w-y).normalize(),e===Fn)i[5].setComponents(c+l,u+p,m+g,w+y).normalize();else if(e===Ar)i[5].setComponents(l,p,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);let e=dp.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if($a.x=i.normal.x>0?t.max.x:t.min.x,$a.y=i.normal.y>0?t.max.y:t.min.y,$a.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new Qt,bo=class s{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ti),n[i].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ti),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var wo=class extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wu=new Qt,Bc=new Nr,Ka=new En,ja=new H,Dr=class extends qn{constructor(t=new xe,e=new wo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(i),Ka.radius+=r,t.ray.intersectsSphere(Ka)===!1)return;wu.copy(i).invert(),Bc.copy(t.ray).applyMatrix4(wu);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let f=p,v=u;f<v;f++){let g=c.getX(f);ja.fromBufferAttribute(d,g),Tu(ja,g,l,i,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let f=p,v=u;f<v;f++)ja.fromBufferAttribute(d,f),Tu(ja,f,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tu(s,t,e,n,i,r,a){let o=Bc.distanceSqToPoint(s);if(o<e){let l=new H;Bc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ur=class extends dn{constructor(t=[],e=Ai,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},as=class extends dn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yn=class extends dn{constructor(t,e,n=Pn,i,r,a,o=Ee,l=Ee,c,h=ri,d=1){if(h!==ri&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fr=class extends Yn{constructor(t,e=Pn,n=Ai,i,r,a=Ee,o=Ee,l,c=ri){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Or=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hi=class s extends xe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],p=0,u=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,i,a,2),f("x","z","y",1,-1,t,n,-e,i,a,3),f("x","y","z",1,-1,t,e,n,i,r,4),f("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2));function f(v,g,m,M,_,y,w,S,x,b,I){let E=y/x,F=w/b,B=y/2,L=w/2,T=S/2,O=x+1,z=b+1,k=0,U=0,N=new H;for(let q=0;q<z;q++){let G=q*F-L;for(let K=0;K<O;K++){let dt=K*E-B;N[v]=dt*M,N[g]=G*_,N[m]=T,c.push(N.x,N.y,N.z),N[v]=0,N[g]=0,N[m]=S>0?1:-1,h.push(N.x,N.y,N.z),d.push(K/x),d.push(1-q/b),k+=1}}for(let q=0;q<b;q++)for(let G=0;G<x;G++){let K=p+G+O*q,dt=p+G+O*(q+1),J=p+(G+1)+O*(q+1),ot=p+(G+1)+O*q;l.push(K,dt,ot),l.push(dt,J,ot),U+=6}o.addGroup(u,U,I),u+=U,p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var os=class s extends xe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],p=[],u=[],f=0,v=[],g=n/2,m=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(p,3)),this.setAttribute("uv",new Jt(u,2));function M(){let y=new H,w=new H,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let I=[],E=b/r,F=E*(e-t)+t;for(let B=0;B<=i;B++){let L=B/i,T=L*l+o,O=Math.sin(T),z=Math.cos(T);w.x=F*O,w.y=-E*n+g,w.z=F*z,d.push(w.x,w.y,w.z),y.set(O,x,z).normalize(),p.push(y.x,y.y,y.z),u.push(L,1-E),I.push(f++)}v.push(I)}for(let b=0;b<i;b++)for(let I=0;I<r;I++){let E=v[I][b],F=v[I+1][b],B=v[I+1][b+1],L=v[I][b+1];(t>0||I!==0)&&(h.push(E,F,L),S+=3),(e>0||I!==r-1)&&(h.push(F,B,L),S+=3)}c.addGroup(m,S,0),m+=S}function _(y){let w=f,S=new Et,x=new H,b=0,I=y===!0?t:e,E=y===!0?1:-1;for(let B=1;B<=i;B++)d.push(0,g*E,0),p.push(0,E,0),u.push(.5,.5),f++;let F=f;for(let B=0;B<=i;B++){let T=B/i*l+o,O=Math.cos(T),z=Math.sin(T);x.x=I*z,x.y=g*E,x.z=I*O,d.push(x.x,x.y,x.z),p.push(0,E,0),S.x=O*.5+.5,S.y=z*.5*E+.5,u.push(S.x,S.y),f++}for(let B=0;B<i;B++){let L=w+B,T=F+B;y===!0?h.push(T,T+1,L):h.push(T+1,T,L),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],p=n[i+1]-h,u=(a-h)/p;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Et:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,i=[],r=[],a=[],o=new H,l=new Qt;for(let u=0;u<=t;u++){let f=u/t;i[u]=this.getTangentAt(f,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ue(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,f))}a[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(ue(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(i[f],u*f)),a[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Vs=class extends Cn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Et){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*d+this.aX,c=p*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},To=class extends Vs{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;p*=h,u*=h,i(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Au=new H,Eu=new H,Ic=new xh,Lc=new xh,Nc=new xh,Gs=class extends Cn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new H){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Eu.subVectors(i[0],i[1]).add(i[0]),c=Eu);let d=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Au.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Au),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);v<1e-4&&(v=1),f<1e-4&&(f=v),g<1e-4&&(g=v),Ic.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,f,v,g),Lc.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,f,v,g),Nc.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,f,v,g)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),Lc.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),Nc.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return n.set(Ic.calc(l),Lc.calc(l),Nc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new H().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cu(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function fp(s,t){let e=1-s;return e*e*t}function pp(s,t){return 2*(1-s)*s*t}function mp(s,t){return s*s*t}function Sr(s,t,e,n){return fp(s,t)+pp(s,e)+mp(s,n)}function gp(s,t){let e=1-s;return e*e*e*t}function xp(s,t){let e=1-s;return 3*e*e*s*t}function vp(s,t){return 3*(1-s)*s*s*t}function _p(s,t){return s*s*s*t}function br(s,t,e,n,i){return gp(s,t)+xp(s,e)+vp(s,n)+_p(s,i)}var Br=class extends Cn{constructor(t=new Et,e=new Et,n=new Et,i=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Et){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(br(t,i.x,r.x,a.x,o.x),br(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends Cn{constructor(t=new H,e=new H,n=new H,i=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new H){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(br(t,i.x,r.x,a.x,o.x),br(t,i.y,r.y,a.y,o.y),br(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zr=class extends Cn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends Cn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends Cn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Sr(t,i.x,r.x,a.x),Sr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vr=class extends Cn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Sr(t,i.x,r.x,a.x),Sr(t,i.y,r.y,a.y),Sr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Cu(o,l.x,c.x,h.x,d.x),Cu(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Et().fromArray(i))}return this}},Co=Object.freeze({__proto__:null,ArcCurve:To,CatmullRomCurve3:Gs,CubicBezierCurve:Br,CubicBezierCurve3:Ao,EllipseCurve:Vs,LineCurve:zr,LineCurve3:Eo,QuadraticBezierCurve:kr,QuadraticBezierCurve3:Vr,SplineCurve:Gr}),Ro=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Co[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Co[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Hr=class extends Ro{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new zr(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new kr(this.currentPoint.clone(),new Et(t,e),new Et(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Br(this.currentPoint.clone(),new Et(t,e),new Et(n,i),new Et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Gr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Vs(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ls=class extends Hr{constructor(t){super(t),this.uuid=$s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Hr().fromJSON(i))}return this}};function yp(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Md(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Tp(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,d=l;for(let p=e;p<i;p+=e){let u=s[p],f=s[p+1];u<o&&(o=u),f<l&&(l=f),u>h&&(h=u),f>d&&(d=f)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Wr(r,a,e,o,l,c,0),a}function Md(s,t,e,n,i){let r;if(i===Fp(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ru(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ru(a/n|0,s[a],s[a+1],r);return r&&Hs(r,r.next)&&(qr(r),r=r.next),r}function cs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Hs(e,e.next)||Ue(e.prev,e,e.next)===0)){if(qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Wr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Pp(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Sp(s,n,i,r):Mp(s)){t.push(l.i,s.i,c.i),qr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=bp(cs(s),t),Wr(s,t,e,n,i,r,2)):a===2&&wp(s,t,e,n,i,r):Wr(cs(s),t,e,n,i,r,1);break}}}function Mp(s){let t=s.prev,e=s,n=s.next;if(Ue(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),p=Math.max(i,r,a),u=Math.max(o,l,c),f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=p&&f.y>=d&&f.y<=u&&Mr(i,o,r,l,a,c,f.x,f.y)&&Ue(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Sp(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Ue(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,p=a.y,u=Math.min(o,l,c),f=Math.min(h,d,p),v=Math.max(o,l,c),g=Math.max(h,d,p),m=zc(u,f,t,e,n),M=zc(v,g,t,e,n),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=m&&y&&y.z<=M;){if(_.x>=u&&_.x<=v&&_.y>=f&&_.y<=g&&_!==i&&_!==a&&Mr(o,h,l,d,c,p,_.x,_.y)&&Ue(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=u&&y.x<=v&&y.y>=f&&y.y<=g&&y!==i&&y!==a&&Mr(o,h,l,d,c,p,y.x,y.y)&&Ue(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=u&&_.x<=v&&_.y>=f&&_.y<=g&&_!==i&&_!==a&&Mr(o,h,l,d,c,p,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=M;){if(y.x>=u&&y.x<=v&&y.y>=f&&y.y<=g&&y!==i&&y!==a&&Mr(o,h,l,d,c,p,y.x,y.y)&&Ue(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function bp(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Hs(n,i)&&bd(n,e,e.next,i)&&Xr(n,i)&&Xr(i,n)&&(t.push(n.i,e.i,i.i),qr(e),qr(e.next),e=s=i),e=e.next}while(e!==s);return cs(e)}function wp(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Np(a,o)){let l=wd(a,o);a=cs(a,a.next),l=cs(l,l.next),Wr(a,t,e,n,i,r,0),Wr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Tp(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Md(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Lp(c))}i.sort(Ap);for(let r=0;r<i.length;r++)e=Ep(i[r],e);return e}function Ap(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Ep(s,t){let e=Cp(s,t);if(!e)return t;let n=wd(e,s);return cs(n,n.next),cs(e,e.next)}function Cp(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(Hs(s,e))return e;do{if(Hs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Sd(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);Xr(e,s)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Rp(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Rp(s,t){return Ue(s.prev,s,t.prev)<0&&Ue(t.next,s,s.next)<0}function Pp(s,t,e,n){let i=s;do i.z===0&&(i.z=zc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ip(i)}function Ip(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function zc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Lp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Sd(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Mr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Sd(s,t,e,n,i,r,a,o)}function Np(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Dp(s,t)&&(Xr(s,t)&&Xr(t,s)&&Up(s,t)&&(Ue(s.prev,s,t.prev)||Ue(s,t.prev,t))||Hs(s,t)&&Ue(s.prev,s,s.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Hs(s,t){return s.x===t.x&&s.y===t.y}function bd(s,t,e,n){let i=to(Ue(s,t,e)),r=to(Ue(s,t,n)),a=to(Ue(e,n,s)),o=to(Ue(e,n,t));return!!(i!==r&&a!==o||i===0&&Qa(s,e,t)||r===0&&Qa(s,n,t)||a===0&&Qa(e,s,n)||o===0&&Qa(e,t,n))}function Qa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function to(s){return s>0?1:s<0?-1:0}function Dp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&bd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Xr(s,t){return Ue(s.prev,s,s.next)<0?Ue(s,t,s.next)>=0&&Ue(s,s.prev,t)>=0:Ue(s,t,s.prev)<0||Ue(s,s.next,t)<0}function Up(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function wd(s,t){let e=kc(s.i,s.x,s.y),n=kc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ru(s,t,e,n){let i=kc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function qr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function kc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fp(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Vc=class{static triangulate(t,e,n=2){return yp(t,e,n)}},Xn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Pu(t),Iu(n,t);let a=t.length;e.forEach(Pu);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Iu(n,e[l]);let o=Vc.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Iu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ws=class s extends xe{constructor(t=new ls([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Jt(i,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Op,_,y=!1,w,S,x,b;if(m){_=m.getSpacedPoints(h),y=!0,p=!1;let Z=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,Z),S=new H,x=new H,b=new H}p||(g=0,u=0,f=0,v=0);let I=o.extractPoints(c),E=I.shape,F=I.holes;!Xn.isClockWise(E)&&(E=E.reverse());for(let Z=0,Q=F.length;Z<Q;Z++){let at=F[Z];Xn.isClockWise(at)&&(F[Z]=at.reverse())}function L(Z){let at=10000000000000001e-36,St=Z[0];for(let mt=1;mt<=Z.length;mt++){let Vt=mt%Z.length,kt=Z[Vt],te=kt.x-St.x,ee=kt.y-St.y,le=te*te+ee*ee,W=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(St.x),Math.abs(St.y)),Ae=at*W*W;if(le<=Ae){Z.splice(Vt,1),mt--;continue}St=kt}}L(E),F.forEach(L);let T=F.length,O=E;for(let Z=0;Z<T;Z++){let Q=F[Z];E=E.concat(Q)}function z(Z,Q,at){return Q||Kt("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(Q,at)}let k=E.length;function U(Z,Q,at){let St,mt,Vt,kt=Z.x-Q.x,te=Z.y-Q.y,ee=at.x-Z.x,le=at.y-Z.y,W=kt*kt+te*te,Ae=kt*le-te*ee;if(Math.abs(Ae)>Number.EPSILON){let ae=Math.sqrt(W),fe=Math.sqrt(ee*ee+le*le),_t=Q.x-te/ae,Ce=Q.y+kt/ae,Bt=at.x-le/fe,Zt=at.y+ee/fe,D=((Bt-_t)*le-(Zt-Ce)*ee)/(kt*le-te*ee);St=_t+kt*D-Z.x,mt=Ce+te*D-Z.y;let A=St*St+mt*mt;if(A<=2)return new Et(St,mt);Vt=Math.sqrt(A/2)}else{let ae=!1;kt>Number.EPSILON?ee>Number.EPSILON&&(ae=!0):kt<-Number.EPSILON?ee<-Number.EPSILON&&(ae=!0):Math.sign(te)===Math.sign(le)&&(ae=!0),ae?(St=-te,mt=kt,Vt=Math.sqrt(W)):(St=kt,mt=te,Vt=Math.sqrt(W/2))}return new Et(St/Vt,mt/Vt)}let N=[];for(let Z=0,Q=O.length,at=Q-1,St=Z+1;Z<Q;Z++,at++,St++)at===Q&&(at=0),St===Q&&(St=0),N[Z]=U(O[Z],O[at],O[St]);let q=[],G,K=N.concat();for(let Z=0,Q=T;Z<Q;Z++){let at=F[Z];G=[];for(let St=0,mt=at.length,Vt=mt-1,kt=St+1;St<mt;St++,Vt++,kt++)Vt===mt&&(Vt=0),kt===mt&&(kt=0),G[St]=U(at[St],at[Vt],at[kt]);q.push(G),K=K.concat(G)}let dt;if(g===0)dt=Xn.triangulateShape(O,F);else{let Z=[],Q=[];for(let at=0;at<g;at++){let St=at/g,mt=u*Math.cos(St*Math.PI/2),Vt=f*Math.sin(St*Math.PI/2)+v;for(let kt=0,te=O.length;kt<te;kt++){let ee=z(O[kt],N[kt],Vt);Dt(ee.x,ee.y,-mt),St===0&&Z.push(ee)}for(let kt=0,te=T;kt<te;kt++){let ee=F[kt];G=q[kt];let le=[];for(let W=0,Ae=ee.length;W<Ae;W++){let ae=z(ee[W],G[W],Vt);Dt(ae.x,ae.y,-mt),St===0&&le.push(ae)}St===0&&Q.push(le)}}dt=Xn.triangulateShape(Z,Q)}let J=dt.length,ot=f+v;for(let Z=0;Z<k;Z++){let Q=p?z(E[Z],K[Z],ot):E[Z];y?(x.copy(w.normals[0]).multiplyScalar(Q.x),S.copy(w.binormals[0]).multiplyScalar(Q.y),b.copy(_[0]).add(x).add(S),Dt(b.x,b.y,b.z)):Dt(Q.x,Q.y,0)}for(let Z=1;Z<=h;Z++)for(let Q=0;Q<k;Q++){let at=p?z(E[Q],K[Q],ot):E[Q];y?(x.copy(w.normals[Z]).multiplyScalar(at.x),S.copy(w.binormals[Z]).multiplyScalar(at.y),b.copy(_[Z]).add(x).add(S),Dt(b.x,b.y,b.z)):Dt(at.x,at.y,d/h*Z)}for(let Z=g-1;Z>=0;Z--){let Q=Z/g,at=u*Math.cos(Q*Math.PI/2),St=f*Math.sin(Q*Math.PI/2)+v;for(let mt=0,Vt=O.length;mt<Vt;mt++){let kt=z(O[mt],N[mt],St);Dt(kt.x,kt.y,d+at)}for(let mt=0,Vt=F.length;mt<Vt;mt++){let kt=F[mt];G=q[mt];for(let te=0,ee=kt.length;te<ee;te++){let le=z(kt[te],G[te],St);y?Dt(le.x,le.y+_[h-1].y,_[h-1].x+at):Dt(le.x,le.y,d+at)}}}ft(),Rt();function ft(){let Z=i.length/3;if(p){let Q=0,at=k*Q;for(let St=0;St<J;St++){let mt=dt[St];re(mt[2]+at,mt[1]+at,mt[0]+at)}Q=h+g*2,at=k*Q;for(let St=0;St<J;St++){let mt=dt[St];re(mt[0]+at,mt[1]+at,mt[2]+at)}}else{for(let Q=0;Q<J;Q++){let at=dt[Q];re(at[2],at[1],at[0])}for(let Q=0;Q<J;Q++){let at=dt[Q];re(at[0]+k*h,at[1]+k*h,at[2]+k*h)}}n.addGroup(Z,i.length/3-Z,0)}function Rt(){let Z=i.length/3,Q=0;gt(O,Q),Q+=O.length;for(let at=0,St=F.length;at<St;at++){let mt=F[at];gt(mt,Q),Q+=mt.length}n.addGroup(Z,i.length/3-Z,1)}function gt(Z,Q){let at=Z.length;for(;--at>=0;){let St=at,mt=at-1;mt<0&&(mt=Z.length-1);for(let Vt=0,kt=h+g*2;Vt<kt;Vt++){let te=k*Vt,ee=k*(Vt+1),le=Q+St+te,W=Q+mt+te,Ae=Q+mt+ee,ae=Q+St+ee;bt(le,W,Ae,ae)}}}function Dt(Z,Q,at){l.push(Z),l.push(Q),l.push(at)}function re(Z,Q,at){Ht(Z),Ht(Q),Ht(at);let St=i.length/3,mt=M.generateTopUV(n,i,St-3,St-2,St-1);Yt(mt[0]),Yt(mt[1]),Yt(mt[2])}function bt(Z,Q,at,St){Ht(Z),Ht(Q),Ht(St),Ht(Q),Ht(at),Ht(St);let mt=i.length/3,Vt=M.generateSideWallUV(n,i,mt-6,mt-3,mt-2,mt-1);Yt(Vt[0]),Yt(Vt[1]),Yt(Vt[3]),Yt(Vt[1]),Yt(Vt[2]),Yt(Vt[3])}function Ht(Z){i.push(l[Z*3+0]),i.push(l[Z*3+1]),i.push(l[Z*3+2])}function Yt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Bp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Co[i.type]().fromJSON(i)),new s(n,t.options)}},Op={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Et(r,a),new Et(o,l),new Et(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],p=t[i*3],u=t[i*3+1],f=t[i*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Et(a,1-l),new Et(c,1-d),new Et(p,1-f),new Et(v,1-m)]:[new Et(o,1-l),new Et(h,1-d),new Et(u,1-f),new Et(g,1-m)]}};function Bp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Zn=class s extends xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,p=e/l,u=[],f=[],v=[],g=[];for(let m=0;m<h;m++){let M=m*p-a;for(let _=0;_<c;_++){let y=_*d-r;f.push(y,-M,0),v.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let _=M+c*m,y=M+c*(m+1),w=M+1+c*(m+1),S=M+1+c*m;u.push(_,y,S),u.push(y,w,S)}this.setIndex(u),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Yr=class s extends xe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new H,p=new H,u=[],f=[],v=[],g=[];for(let m=0;m<=n;m++){let M=[],_=m/n,y=a+_*o,w=t*Math.cos(y),S=Math.sqrt(t*t-w*w),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let I=b/e,E=i+I*r;d.x=-S*Math.cos(E),d.y=w,d.z=S*Math.sin(E),f.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),g.push(I+x,1-_),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let _=h[m][M+1],y=h[m][M],w=h[m+1][M],S=h[m+1][M+1];(m!==0||a>0)&&u.push(_,y,S),(m!==n-1||l<Math.PI)&&u.push(y,w,S)}this.setIndex(u),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zr=class s extends xe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],p=new H,u=new H,f=new H;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=i;m++){let M=m/i*r;u.x=(t+e*Math.cos(g))*Math.cos(M),u.y=(t+e*Math.cos(g))*Math.sin(M),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),p.x=t*Math.cos(M),p.y=t*Math.sin(M),f.subVectors(u,p).normalize(),h.push(f.x,f.y,f.z),d.push(m/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){let m=(i+1)*v+g-1,M=(i+1)*(v-1)+g-1,_=(i+1)*(v-1)+g,y=(i+1)*v+g;l.push(m,M,y),l.push(M,_,y)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Jr=class s extends xe{constructor(t=new Vr(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,l=new H,c=new Et,h=new H,d=[],p=[],u=[],f=[];v(),this.setIndex(f),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(p,3)),this.setAttribute("uv",new Jt(u,2));function v(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),M(),m()}function g(_){h=t.getPointAt(_/e,h);let y=a.normals[_],w=a.binormals[_];for(let S=0;S<=i;S++){let x=S/i*Math.PI*2,b=Math.sin(x),I=-Math.cos(x);l.x=I*y.x+b*w.x,l.y=I*y.y+b*w.y,l.z=I*y.z+b*w.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=e;_++)for(let y=1;y<=i;y++){let w=(i+1)*(_-1)+(y-1),S=(i+1)*_+(y-1),x=(i+1)*_+y,b=(i+1)*(_-1)+y;f.push(w,S,b),f.push(S,x,b)}}function M(){for(let _=0;_<=e;_++)for(let y=0;y<=i;y++)c.x=_/e,c.y=y/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Co[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function fs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Lu(i))i.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Lu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function on(s){let t={};for(let e=0;e<s.length;e++){let n=fs(s[e]);for(let i in n)t[i]=n[i]}return t}function Lu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function zp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function vh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Td={clone:fs,merge:on},kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ce=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new de().setHex(i.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(i.value);break;case"v3":this.uniforms[n].value=new H().fromArray(i.value);break;case"v4":this.uniforms[n].value=new be().fromArray(i.value);break;case"m3":this.uniforms[n].value=new se().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Qt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Po=class extends ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Io=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lo=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function eo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Wi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},No=class extends Wi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=t,o=2*e-n;break;case Oc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:a=t,l=2*n-e;break;case Oc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,f=(n-e)/(i-e),v=f*f,g=v*f,m=-p*g+2*p*v-p*f,M=(1+p)*g+(-1.5-2*p)*v+(-.5+p)*f+1,_=(-1-u)*g+(1.5+u)*v+.5*f,y=u*g-u*v;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+M*a[c+w]+_*a[l+w]+y*a[d+w];return r}},Do=class extends Wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*d+a[l+p]*h;return r}},Uo=class extends Wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Fo=class extends Wi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let f=(n-e)/(i-e),v=1-f;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*f;return r}let p=o*2,u=t-1;for(let f=0;f!==o;++f){let v=a[c+f],g=a[l+f],m=u*p+f*2,M=d[m],_=d[m+1],y=t*p+f*2,w=h[y],S=h[y+1],x=Hp(n,e,M,w,i);r[f]=Ad(x,v,_,S,g)}return r}};function Ad(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Gp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Hp(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Ad(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Gp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),eo(t.settings)&&(n.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case xo:e=this.InterpolantFactoryMethodLinear;break;case ro:e=this.InterpolantFactoryMethodSmooth;break;case Dc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;eo(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;eo(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Hf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ro,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,p=d-n,u=d+n;for(let f=0;f!==n;++f){let v=e[d+f];if(v!==e[p+f]||v!==e[u+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,eo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Nu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Du(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=xo;var Xi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=wr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}};Oo.prototype.ValueTypeName="color";var Bo=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}};Bo.prototype.ValueTypeName="number";var zo=class extends Wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Te.slerpFlat(r,0,a,c-o,a,c,l);return r}},$r=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Rn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=wr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}};ko.prototype.ValueTypeName="vector";var Vo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let u=c[d],f=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ed=new Vo,Go=class{constructor(t){this.manager=t!==void 0?t:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=new H,io=new Te,ii=new H,Kr=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(no,io,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(no,io,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,ii.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ki=new H,Uu=new Et,Fu=new Et,un=class extends Kr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Uu,Fu),e.subVectors(Fu,Uu)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yi=class extends Kr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Zi=class extends xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ds=-90,Us=1,Xs=class extends qn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new un(Ds,Us,t,e);i.layers=this.layers,this.add(i);let r=new un(Ds,Us,t,e);r.layers=this.layers,this.add(r);let a=new un(Ds,Us,t,e);a.layers=this.layers,this.add(a);let o=new un(Ds,Us,t,e);o.layers=this.layers,this.add(o);let l=new un(Ds,Us,t,e);l.layers=this.layers,this.add(l);let c=new un(Ds,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,p,u),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ho=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _h="\\[\\]\\.:\\/",Wp=new RegExp("["+_h+"]","g"),yh="[^"+_h+"]",Xp="[^"+_h.replace("\\.","")+"]",qp=/((?:WC+[\/:])*)/.source.replace("WC",yh),Yp=/(WCOD+)?/.source.replace("WCOD",Xp),Zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),Jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),$p=new RegExp("^"+qp+Yp+Zp+Jp+"$"),Kp=["material","materials","bones","map"],so=["__proto__","constructor","prototype"],Gc=class{constructor(t,e,n){let i=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wp,"")}static parseTrackName(t){let e=$p.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Kp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(so.includes(n)||so.includes(e.objectIndex)||so.includes(i)||so.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Gc;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C_=new Float32Array(1);var Hc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function Mh(s,t,e,n){let i=jp(n);switch(e){case ch:return s*t;case Js:return s*t/i.components*i.byteLength;case Zo:return s*t/i.components*i.byteLength;case $i:return s*t*2/i.components*i.byteLength;case Jo:return s*t*2/i.components*i.byteLength;case hh:return s*t*3/i.components*i.byteLength;case He:return s*t*4/i.components*i.byteLength;case $o:return s*t*4/i.components*i.byteLength;case na:case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jo:case tl:return Math.max(s,16)*Math.max(t,8)/4;case Ko:case Qo:return Math.max(s,8)*Math.max(t,8)/2;case el:case nl:case sl:case rl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case il:case aa:case al:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case cl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case pl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ml:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case gl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ml:case Sl:case bl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case wl:case Tl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case oa:case Al:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jp(s){switch(s){case Be:case rh:return{byteLength:1,components:1};case Zs:case ah:case In:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case Pn:case Xo:case fn:return{byteLength:4,components:1};case oh:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function tm(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,p=h.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,h,d),l.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let d=c.array,p=c.updateRanges;if(s.bindBuffer(h,l),p.length===0)s.bufferSubData(h,0,d);else{p.sort(i);let u=0;for(let f=1;f<p.length;f++){let v=p[u],g=p[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++u,p[u]=g)}p.length=u+1;for(let f=0,v=p.length;f<v;f++){let g=p[f];s.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cm=`#ifdef USE_BATCHING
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
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Tm=`vec3 transformedNormal = objectNormal;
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
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vm=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qm=`#ifdef USE_ANISOTROPY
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
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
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
#endif`,jm=`uniform sampler2D dfgLUT;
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
}`,Qm=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h0=`#if defined( USE_POINTS_UV )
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
#endif`,u0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p0=`#if defined( USE_MORPHCOLORS )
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
#endif`,m0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`#ifdef USE_MORPHTARGETS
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
#endif`,x0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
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
#endif`,w0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z0=`float getShadowMask() {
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
}`,k0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,W0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform float backgroundBlurriness;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
}`,lg=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#define LAMBERT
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
}`,xg=`#define LAMBERT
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
}`,vg=`#define MATCAP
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
}`,_g=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,Sg=`#define PHONG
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
}`,bg=`#define PHONG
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
}`,wg=`#define STANDARD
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
}`,Tg=`#define STANDARD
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
}`,Ag=`#define TOON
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
}`,Eg=`#define TOON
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
}`,Cg=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Ig=`uniform vec3 color;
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
}`,Lg=`uniform float rotation;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:em,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:am,aomap_fragment:om,aomap_pars_fragment:lm,batching_pars_vertex:cm,batching_vertex:hm,begin_vertex:um,beginnormal_vertex:dm,bsdfs:fm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:vm,clipping_planes_vertex:_m,color_fragment:ym,color_pars_fragment:Mm,color_pars_vertex:Sm,color_vertex:bm,common:wm,defaultnormal_vertex:Tm,displacementmap_pars_vertex:Am,displacementmap_vertex:Em,emissivemap_fragment:Cm,emissivemap_pars_fragment:Rm,colorspace_fragment:Pm,colorspace_pars_fragment:Im,envmap_fragment:Lm,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Dm,envmap_pars_vertex:Um,envmap_physical_pars_fragment:qm,envmap_vertex:Fm,fog_vertex:Om,fog_pars_vertex:Bm,fog_fragment:zm,fog_pars_fragment:km,gradientmap_pars_fragment:Vm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Hm,lights_lambert_pars_fragment:Wm,lights_pars_begin:Xm,lights_toon_fragment:Ym,lights_toon_pars_fragment:Zm,lights_phong_fragment:Jm,lights_phong_pars_fragment:$m,lights_physical_fragment:Km,lights_physical_pars_fragment:jm,lights_fragment_begin:Qm,lights_fragment_maps:t0,lights_fragment_end:e0,lightprobes_pars_fragment:n0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:r0,logdepthbuf_vertex:a0,map_fragment:o0,map_pars_fragment:l0,map_particle_fragment:c0,map_particle_pars_fragment:h0,metalnessmap_fragment:u0,metalnessmap_pars_fragment:d0,morphinstance_vertex:f0,morphcolor_vertex:p0,morphnormal_vertex:m0,morphtarget_pars_vertex:g0,morphtarget_vertex:x0,normal_fragment_begin:v0,normal_fragment_maps:_0,normal_pars_fragment:y0,normal_pars_vertex:M0,normal_vertex:S0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:w0,clearcoat_normal_fragment_maps:T0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:E0,opaque_fragment:C0,packing:R0,premultiplied_alpha_fragment:P0,project_vertex:I0,dithering_fragment:L0,dithering_pars_fragment:N0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:U0,shadowmap_pars_fragment:F0,shadowmap_pars_vertex:O0,shadowmap_vertex:B0,shadowmask_pars_fragment:z0,skinbase_vertex:k0,skinning_pars_vertex:V0,skinning_vertex:G0,skinnormal_vertex:H0,specularmap_fragment:W0,specularmap_pars_fragment:X0,tonemapping_fragment:q0,tonemapping_pars_fragment:Y0,transmission_fragment:Z0,transmission_pars_fragment:J0,uv_pars_fragment:$0,uv_pars_vertex:K0,uv_vertex:j0,worldpos_vertex:Q0,background_vert:tg,background_frag:eg,backgroundCube_vert:ng,backgroundCube_frag:ig,cube_vert:sg,cube_frag:rg,depth_vert:ag,depth_frag:og,distance_vert:lg,distance_frag:cg,equirect_vert:hg,equirect_frag:ug,linedashed_vert:dg,linedashed_frag:fg,meshbasic_vert:pg,meshbasic_frag:mg,meshlambert_vert:gg,meshlambert_frag:xg,meshmatcap_vert:vg,meshmatcap_frag:_g,meshnormal_vert:yg,meshnormal_frag:Mg,meshphong_vert:Sg,meshphong_frag:bg,meshphysical_vert:wg,meshphysical_frag:Tg,meshtoon_vert:Ag,meshtoon_frag:Eg,points_vert:Cg,points_frag:Rg,shadow_vert:Pg,shadow_frag:Ig,sprite_vert:Lg,sprite_frag:Ng},ha=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ur(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Hi(5,5,5),r=new ce({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:hs});r.uniforms.tEquirect.value=e;let a=new oe(i,r),o=e.minFilter;return e.minFilter===_n&&(e.minFilter=Oe),new Xs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Pl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new oe(new Hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ai||t.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Il(s,t,e){return new ha(s,{minFilter:_n,generateMipmaps:t,type:In,colorSpace:rs,depthBuffer:e})}function js(s,t,e){return new ce({name:s,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:nn,blending:hs,depthTest:!1,depthWrite:!1})}function Cd(s){return js(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rd(s){return js(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dg=256,Pd=256,Ug=512,wh=class{constructor(t){this._cubeMapGenerator=new Pl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(El(6/r),16),Dg),o=Math.min(2*a,Pd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Il(a,!1,!1),n.texture.minFilter=Oe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Fg());let p=this._blurMaterial.uniforms;return p.envMap.value=d.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(d.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ai||t.mapping===Ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(El(i),Pd),Ug);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Il(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Fg(){return js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},ui={basic:{uniforms:on([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:on([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:on([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:on([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:on([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:on([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:on([Ut.points,Ut.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:on([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:on([Ut.common,Ut.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:on([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:on([Ut.sprite,Ut.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:on([Ut.common,Ut.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:on([Ut.lights,Ut.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ui.physical={uniforms:on([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Cl={r:0,b:0,g:0},Og=new Qt,$d=new se;$d.set(-1,0,0,0,1,0,0,0,1);function Bg(s,t,e,n,i,r){let a=new de(0),o=i===!0?0:1,l,c,h=null,d=0,p=null,u=new WeakMap,f=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Ai||x===Ji||x===ta||x===ea)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(w):S=t.get(S)}return S}function g(w){let S=w.background,x=u.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(w,x));let b=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;f===null&&(f=new wh(s)),x.renderTarget=f.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(w){let S=!1,x=v(w);x===null?_(a,o):x&&x.isColor&&(_(x,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(w,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new oe(new Hi(1,1,1),new ce({name:"BackgroundCubeMaterial",uniforms:fs(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($d),c.material.toneMapped=ge.getTransfer(x.colorSpace)!==Se,(h!==x||d!==x.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,p=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new oe(new Zn(2,2),new ce({name:"BackgroundMaterial",uniforms:fs(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ge.getTransfer(x.colorSpace)!==Se,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,p=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,S){w.getRGB(Cl,vh(s)),e.buffers.color.setClear(Cl.r,Cl.g,Cl.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:m,addToRenderList:M,dispose:y}}function zg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,a=!1;function o(F,B,L,T,O){let z=!1,k=d(F,T,L,B);r!==k&&(r=k,c(r.object)),z=u(F,T,L,O),z&&f(F,T,L,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(F,B,L,T),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(F){return s.bindVertexArray(F)}function h(F){return s.deleteVertexArray(F)}function d(F,B,L,T){let O=T.wireframe===!0,z=n[B.id];z===void 0&&(z={},n[B.id]=z);let k=F.isInstancedMesh===!0?F.id:0,U=z[k];U===void 0&&(U={},z[k]=U);let N=U[L.id];N===void 0&&(N={},U[L.id]=N);let q=N[O];return q===void 0&&(q=p(l()),N[O]=q),q}function p(F){let B=[],L=[],T=[];for(let O=0;O<e;O++)B[O]=0,L[O]=0,T[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:L,attributeDivisors:T,object:F,attributes:{},index:null}}function u(F,B,L,T){let O=r.attributes,z=B.attributes,k=0,U=L.getAttributes();for(let N in U)if(U[N].location>=0){let G=O[N],K=z[N];if(K===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(K=F.instanceColor)),G===void 0||G.attribute!==K||K&&G.data!==K.data)return!0;k++}return r.attributesNum!==k||r.index!==T}function f(F,B,L,T){let O={},z=B.attributes,k=0,U=L.getAttributes();for(let N in U)if(U[N].location>=0){let G=z[N];G===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(G=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(G=F.instanceColor));let K={};K.attribute=G,G&&G.data&&(K.data=G.data),O[N]=K,k++}r.attributes=O,r.attributesNum=k,r.index=T}function v(){let F=r.newAttributes;for(let B=0,L=F.length;B<L;B++)F[B]=0}function g(F){m(F,0)}function m(F,B){let L=r.newAttributes,T=r.enabledAttributes,O=r.attributeDivisors;L[F]=1,T[F]===0&&(s.enableVertexAttribArray(F),T[F]=1),O[F]!==B&&(s.vertexAttribDivisor(F,B),O[F]=B)}function M(){let F=r.newAttributes,B=r.enabledAttributes;for(let L=0,T=B.length;L<T;L++)B[L]!==F[L]&&(s.disableVertexAttribArray(L),B[L]=0)}function _(F,B,L,T,O,z,k){k===!0?s.vertexAttribIPointer(F,B,L,O,z):s.vertexAttribPointer(F,B,L,T,O,z)}function y(F,B,L,T){v();let O=T.attributes,z=L.getAttributes(),k=B.defaultAttributeValues;for(let U in z){let N=z[U];if(N.location>=0){let q=O[U];if(q===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(q=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(q=F.instanceColor)),q!==void 0){let G=q.normalized,K=q.itemSize,dt=t.get(q);if(dt===void 0)continue;let J=dt.buffer,ot=dt.type,ft=dt.bytesPerElement,Rt=ot===s.INT||ot===s.UNSIGNED_INT||q.gpuType===Xo;if(q.isInterleavedBufferAttribute){let gt=q.data,Dt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,re=q.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let bt=0;bt<N.locationSize;bt++)m(N.location+bt,gt.meshPerAttribute);F.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let bt=0;bt<N.locationSize;bt++)g(N.location+bt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let bt=0;bt<N.locationSize;bt++)_(N.location+bt,K/N.locationSize,ot,G,Dt*ft,(re+K/N.locationSize*bt)*ft,Rt)}else{if(q.isInstancedBufferAttribute){for(let gt=0;gt<N.locationSize;gt++)m(N.location+gt,q.meshPerAttribute);F.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let gt=0;gt<N.locationSize;gt++)g(N.location+gt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let gt=0;gt<N.locationSize;gt++)_(N.location+gt,K/N.locationSize,ot,G,K*ft,K/N.locationSize*gt*ft,Rt)}}else if(k!==void 0){let G=k[U];if(G!==void 0)switch(G.length){case 2:s.vertexAttrib2fv(N.location,G);break;case 3:s.vertexAttrib3fv(N.location,G);break;case 4:s.vertexAttrib4fv(N.location,G);break;default:s.vertexAttrib1fv(N.location,G)}}}}M()}function w(){I();for(let F in n){let B=n[F];for(let L in B){let T=B[L];for(let O in T){let z=T[O];for(let k in z)h(z[k].object),delete z[k];delete T[O]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let L in B){let T=B[L];for(let O in T){let z=T[O];for(let k in z)h(z[k].object),delete z[k];delete T[O]}}delete n[F.id]}function x(F){for(let B in n){let L=n[B];for(let T in L){let O=L[T];if(O[F.id]===void 0)continue;let z=O[F.id];for(let k in z)h(z[k].object),delete z[k];delete O[F.id]}}}function b(F){for(let B in n){let L=n[B],T=F.isInstancedMesh===!0?F.id:0,O=L[T];if(O!==void 0){for(let z in O){let k=O[z];for(let U in k)h(k[U].object),delete k[U];delete O[z]}delete L[T],Object.keys(L).length===0&&delete n[B]}}}function I(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function kg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==He&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Be&&x!==fn&&!b&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,maxSamples:w,samples:S}}function Gg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Wn,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||n!==0||i;return i=p,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,u){let f=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||f===null||f.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,_=M*4,y=m.clippingState||null;l.value=y,y=h(f,p,_,u);for(let w=0;w!==_;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,u,f){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,f!==!0||g===null){let m=u+v*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=u;_!==v;++_,y+=4)a.copy(d[_]).applyMatrix4(M,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Id=256,Hg=3,Wg=20,Kd=256,jd=16,Xg=3,qg=new H,Yg=new de,Ll=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=qg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,f=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Yg));let g=new Xs(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=f,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Id,El(t))}_fromTexture(t,e){t.mapping===Ai||t.mapping===Ji?this._setSize(t.image.length===0?Id:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Il(t,!1,!1),n=Math.log2(t)-Hg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Il(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zg(),this._integrationMaterial=Jg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Xg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Kd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$g());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Zg(){return js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kd}u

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
	`)}function Jg(){return js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jd}},`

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
	`)}function $g(){return js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wg}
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
	`)}function Kg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(p,u=!1){return p==null?null:u?a(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===ta||u===ea)if(t.has(p)){let f=t.get(p).texture;return o(f,p.mapping)}else{let f=p.image;if(f&&f.height>0){let v=new ha(f.height);return v.fromEquirectangularTexture(s,p),t.set(p,v),p.addEventListener("dispose",c),o(v.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,f=u===ta||u===ea,v=u===Ai||u===Ji;if(f||v){let g=e.get(p),m=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new Ll(s)),g=f?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let M=p.image;return f&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new Ll(s)),g=f?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function o(p,u){return u===ta?p.mapping=Ai:u===ea&&(p.mapping=Ji),p}function l(p){let u=0,f=6;for(let v=0;v<f;v++)p[v]!==void 0&&u++;return u===f}function c(p){let u=p.target;u.removeEventListener("dispose",c);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function jg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&si("WebGLRenderer: "+n+" extension not supported."),i}}}function Qg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(f=>delete i[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id],a.unregister(f);let v=r.get(f);v&&(t.remove(v),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(f){let v=f.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function d(f){let v=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let M=v!==null?v.count:g.count-1,_=g.count>=65535?Lr:Ir,y=new _(Math.ceil(M/3)*6,1),w=y.array;if(v!==null){let x=v.array;m=v.version;for(let b=0,I=0;b<M;b+=3){let E=x[b+0],F=x[b+1],B=x[b+2];w[I++]=E,w[I++]=F,w[I++]=F,w[I++]=B,w[I++]=B,w[I++]=E}}else{m=g.version;for(let x=0,b=0;x<M;x+=3){let I=x+0,E=x+1,F=x+2;w[b++]=I,w[b++]=E,w[b++]=E,w[b++]=F,w[b++]=F,w[b++]=I}}y.version=m;let S=r.get(f);S&&t.remove(S),r.set(f,y)}function p(f){let v=r.get(f);if(v){let g=f.index;g!==null&&v.version<g.version&&d(f)}else d(f);return r.get(f)}function u(){for(let f in i){let v=i[f].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function tx(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,u){u!==0&&(s.drawElementsInstanced(n,p,r,d*a,u),e.update(p,n,u))}function h(d,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,u);let v=0;for(let g=0;g<u;g++)v+=p[g];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ex(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function nx(s,t,e){let n=new WeakMap,i=new be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==d){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;u===!0&&(_=1),f===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*w*4*d),x=new Cr(S,y,w,d);x.type=fn,x.needsUpdate=!0;let b=_*4;for(let E=0;E<d;E++){let F=g[E],B=m[E],L=M[E],T=y*w*4*E;for(let O=0;O<F.count;O++){let z=O*b;u===!0&&(i.fromBufferAttribute(F,O),S[T+z+0]=i.x,S[T+z+1]=i.y,S[T+z+2]=i.z,S[T+z+3]=0),f===!0&&(i.fromBufferAttribute(B,O),S[T+z+4]=i.x,S[T+z+5]=i.y,S[T+z+6]=i.z,S[T+z+7]=0),v===!0&&(i.fromBufferAttribute(L,O),S[T+z+8]=i.x,S[T+z+9]=i.y,S[T+z+10]=i.z,S[T+z+11]=L.itemSize===4?i.w:1)}}p={count:d,texture:x,size:new Et(y,w)},n.set(o,p),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let f=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function ix(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,p=t.get(c,d);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var sx={[$c]:"LINEAR_TONE_MAPPING",[Kc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function rx(s,t,e,n,i,r){let a=new en(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new xe;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let d=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new oe(h,d),u=new Yi(-1,1,1,-1,0,1),f=null,v=null,g=!1,m,M=null,_=[],y=!1,w=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<_.length;b++){let I=_[b];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){_=S,y=_.length>0&&_[0].isRenderPass===!0;let x=a.width,b=a.height;_.length>0&&o===null&&(o=new en(x,b,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new en(x,b,{type:In,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&_.some(E=>E.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Yn(x,b),r===!0&&(c.format=ci,c.type=ds)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let E=0;E<_.length;E++){let F=_[E];F.setSize&&F.setSize(x,b),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(S,x){if(g||S.toneMapping===li&&_.length===0)return!1;if(M=x,x!==null){let b=x.width,I=x.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return y===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=li,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=m,g=!0;let x=performance.now(),b=(x-w)/1e3;w=x;let I=a,E=o;for(let F=0;F<_.length;F++){let B=_[F];B.enabled!==!1&&(B.render(S,E,I,b),B.needsSwap!==!1&&(I=E,E=E===o?l:o))}if(f!==S.outputColorSpace||v!==S.toneMapping){f=S.outputColorSpace,v=S.toneMapping,d.defines={},ge.getTransfer(f)===Se&&(d.defines.SRGB_TRANSFER="");let F=sx[v];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(M),S.render(p,u),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Qd=new dn,tf=new Yn(1,1),ef=new Fr(1),nf=new Cr,sf=new Mo,rf=new Ur,Ld=[],Nd=[],Dd=new Float32Array(16),Ud=new Float32Array(9),Fd=new Float32Array(4);function Qs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Ld[i];if(r===void 0&&(r=new Float32Array(i),Ld[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function $e(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ke(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Dl(s,t){let e=Nd[t];e===void 0&&(e=new Int32Array(t),Nd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ax(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;s.uniform2fv(this.addr,t),Ke(e,t)}}function lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;s.uniform3fv(this.addr,t),Ke(e,t)}}function cx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;s.uniform4fv(this.addr,t),Ke(e,t)}}function hx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;Fd.set(n),s.uniformMatrix2fv(this.addr,!1,Fd),Ke(e,n)}}function ux(s,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;Ud.set(n),s.uniformMatrix3fv(this.addr,!1,Ud),Ke(e,n)}}function dx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,n))return;Dd.set(n),s.uniformMatrix4fv(this.addr,!1,Dd),Ke(e,n)}}function fx(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;s.uniform2iv(this.addr,t),Ke(e,t)}}function mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;s.uniform3iv(this.addr,t),Ke(e,t)}}function gx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;s.uniform4iv(this.addr,t),Ke(e,t)}}function xx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;s.uniform2uiv(this.addr,t),Ke(e,t)}}function _x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;s.uniform3uiv(this.addr,t),Ke(e,t)}}function yx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;s.uniform4uiv(this.addr,t),Ke(e,t)}}function Ul(s){return s.version===0&&(s.compareFunction=ph,s.needsUpdate=!0),s}function Mx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ul(tf):r=Qd,e.setTexture2D(t||r,i)}function Sx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||sf,i)}function bx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ul(ef):r=rf,e.setTextureCube(t||r,i)}function wx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||nf,i)}function Tx(s){switch(s){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return vx;case 36295:return _x;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return wx}}function Ax(s,t){s.uniform1fv(this.addr,t)}function Ex(s,t){let e=Qs(t,this.size,2);s.uniform2fv(this.addr,e)}function Cx(s,t){let e=Qs(t,this.size,3);s.uniform3fv(this.addr,e)}function Rx(s,t){let e=Qs(t,this.size,4);s.uniform4fv(this.addr,e)}function Px(s,t){let e=Qs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ix(s,t){let e=Qs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Lx(s,t){let e=Qs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Nx(s,t){s.uniform1iv(this.addr,t)}function Dx(s,t){s.uniform2iv(this.addr,t)}function Ux(s,t){s.uniform3iv(this.addr,t)}function Fx(s,t){s.uniform4iv(this.addr,t)}function Ox(s,t){s.uniform1uiv(this.addr,t)}function Bx(s,t){s.uniform2uiv(this.addr,t)}function zx(s,t){s.uniform3uiv(this.addr,t)}function kx(s,t){s.uniform4uiv(this.addr,t)}function Vx(s,t,e){let n=this.cache,i=t.length,r=Dl(e,i);$e(n,r)||(s.uniform1iv(this.addr,r),Ke(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ul(tf):a=Qd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Gx(s,t,e){let n=this.cache,i=t.length,r=Dl(e,i);$e(n,r)||(s.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||sf,r[a])}function Hx(s,t,e){let n=this.cache,i=t.length,r=Dl(e,i);$e(n,r)||(s.uniform1iv(this.addr,r),Ke(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ul(ef):a=rf;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Wx(s,t,e){let n=this.cache,i=t.length,r=Dl(e,i);$e(n,r)||(s.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||nf,r[a])}function Xx(s){switch(s){case 5126:return Ax;case 35664:return Ex;case 35665:return Cx;case 35666:return Rx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Nx;case 35667:case 35671:return Dx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return zx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Wx}}var Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tx(e.type)}},Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xx(e.type)}},Eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function Od(s,t){s.seq.push(t),s.map[t.id]=t}function qx(s,t,e){let n=s.name,i=n.length;for(Sh.lastIndex=0;;){let r=Sh.exec(n),a=Sh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Od(e,c===void 0?new Th(o,s,t):new Ah(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Eh(o),Od(e,d)),e=d}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);qx(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Bd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Yx=37297,Zx=0;function Jx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var zd=new se;function $x(s){ge._getMatrix(zd,ge.workingColorSpace,s);let t=`mat3( ${zd.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(s)){case Tr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function kd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Jx(s.getShaderSource(t),o)}else return r}function Kx(s,t){let e=$x(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jx={[$c]:"Linear",[Kc]:"Reinhard",[jc]:"Cineon",[Qc]:"ACESFilmic",[eh]:"AgX",[nh]:"Neutral",[th]:"Custom"};function Qx(s,t){let e=jx[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rl=new H;function tv(){ge.getLuminanceCoefficients(Rl);let s=Rl.x.toFixed(4),t=Rl.y.toFixed(4),e=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function nv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function iv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ca(s){return s!==""}function Vd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(s){return s.replace(sv,rv)}function rv(s,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ch(e)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(s){return s.replace(av,ov)}function ov(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Wd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var lv={[jr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function cv(s){return lv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hv={[Ji]:"ENVMAP_MODE_REFRACTION"};function uv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":hv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dv={[Jc]:"ENVMAP_BLENDING_MULTIPLY",[sd]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};function fv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":dv[s.combine]||"ENVMAP_BLENDING_NONE"}function pv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=cv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=uv(e),d=fv(e),p=ev(e),u=nv(r),f=i.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ca).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ca).join(`
`),g.length>0&&(g+=`
`)):(v=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),g=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?he.tonemapping_pars_fragment:"",e.toneMapping!==li?Qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Kx("linearToOutputTexel",e.outputColorSpace),tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),a=Ch(a),a=Vd(a,e),a=Gd(a,e),o=Ch(o),o=Vd(o,e),o=Gd(o,e),a=Hd(a),o=Hd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===ve?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ve?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+v+a,_=m+g+o,y=Bd(i,i.VERTEX_SHADER,M),w=Bd(i,i.FRAGMENT_SHADER,_);i.attachShader(f,y),i.attachShader(f,w),e.index0AttributeName!==void 0?i.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f);function S(E){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(f)||"",B=i.getShaderInfoLog(y)||"",L=i.getShaderInfoLog(w)||"",T=F.trim(),O=B.trim(),z=L.trim(),k=!0,U=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,f,y,w);else{let N=kd(i,y,"vertex"),q=kd(i,w,"fragment");Kt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+T+`
`+N+`
`+q)}else T!==""?jt("WebGLProgram: Program Info Log:",T):(O===""||z==="")&&(U=!1);U&&(E.diagnostics={runnable:k,programLog:T,vertexShader:{log:O,prefix:v},fragmentShader:{log:z,prefix:g}})}i.deleteShader(y),i.deleteShader(w),x=new Ks(i,f),b=iv(i,f)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(f,Yx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zx++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=y,this.fragmentShader=w,this}var mv=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ph(t),e.set(t,n)),n}},Ph=class{constructor(t){this.id=mv++,this.code=t,this.usedTimes=0}};function gv(s){return s===$i||s===aa||s===oa}function xv(s,t,e,n,i,r){let a=new Rr,o=new Rh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,b,I,E,F,B){let L=E.fog,T=F.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||O,z),U=p[x.type],N=n.precision;x.precision!==null&&(N=n.getMaxPrecision(x.precision),N!==x.precision&&jt("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));let q=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,G=q!==void 0?q.length:0,K=0;T.morphAttributes.position!==void 0&&(K=1),T.morphAttributes.normal!==void 0&&(K=2),T.morphAttributes.color!==void 0&&(K=3);let dt,J,ot,ft;if(U){let It=ui[U];dt=It.vertexShader,J=It.fragmentShader}else{dt=x.vertexShader,J=x.fragmentShader;let It=o.getVertexShaderStage(x),zt=o.getFragmentShaderStage(x);o.update(x,It,zt),ot=It.id,ft=zt.id}let Rt=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),Dt=F.isInstancedMesh===!0,re=F.isBatchedMesh===!0,bt=!!x.map,Ht=!!x.matcap,Yt=!!k,Z=Yt&&k.isPMREMTexture===!0,Q=!!x.aoMap,at=!!x.lightMap,St=!!x.bumpMap&&x.wireframe===!1,mt=!!x.normalMap,Vt=!!x.displacementMap,kt=!!x.emissiveMap,te=!!x.metalnessMap,ee=!!x.roughnessMap,le=x.anisotropy>0,W=x.clearcoat>0,Ae=x.diffuseRoughness>0,ae=x.dispersion>0,fe=x.retroreflectivity>0,_t=x.iridescence>0,Ce=x.sheen>0,Bt=x.transmission>0,Zt=le&&!!x.anisotropyMap,D=W&&!!x.clearcoatMap,A=W&&!!x.clearcoatNormalMap,$=W&&!!x.clearcoatRoughnessMap,ct=Ae&&!!x.diffuseRoughnessMap,rt=_t&&!!x.iridescenceMap,yt=_t&&!!x.iridescenceThicknessMap,vt=Ce&&!!x.sheenColorMap,tt=Ce&&!!x.sheenRoughnessMap,st=!!x.specularMap,At=!!x.specularColorMap,Ot=!!x.specularIntensityMap,V=Bt&&!!x.transmissionMap,nt=Bt&&!!x.thicknessMap,ut=!!x.gradientMap,Mt=!!x.alphaMap,wt=x.alphaTest>0,Pt=!!x.alphaHash,qt=!!x.extensions,lt=li;x.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(lt=s.toneMapping);let ne=Z?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Xt={shaderID:U,shaderType:x.type,shaderName:x.name,vertexShader:dt,fragmentShader:J,defines:x.defines,customVertexShaderID:ot,customFragmentShaderID:ft,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:re,batchingColor:re&&F._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&F.instanceColor!==null,instancingMorph:Dt&&F.morphTexture!==null,outputColorSpace:Rt===null?s.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:bt,matcap:Ht,envMap:Yt,envMapMode:Yt&&k.mapping,envMapPMREM:Z,envMapMaxLod:Z?ne.length-1:null,envMapSize:Z?ne[0].width:null,aoMap:Q,lightMap:at,bumpMap:St,normalMap:mt,displacementMap:Vt,emissiveMap:kt,normalMapObjectSpace:mt&&x.normalMapType===ld,normalMapTangentSpace:mt&&x.normalMapType===uh,packedNormalMap:mt&&x.normalMapType===uh&&gv(x.normalMap.format),metalnessMap:te,roughnessMap:ee,anisotropy:le,anisotropyMap:Zt,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:Ae,diffuseRoughnessMap:ct,dispersion:ae,retroreflection:fe,iridescence:_t,iridescenceMap:rt,iridescenceThicknessMap:yt,sheen:Ce,sheenColorMap:vt,sheenRoughnessMap:tt,specularMap:st,specularColorMap:At,specularIntensityMap:Ot,transmission:Bt,transmissionMap:V,thicknessMap:nt,gradientMap:ut,opaque:x.transparent===!1&&x.blending===Ys&&x.alphaToCoverage===!1,alphaMap:Mt,alphaTest:wt,alphaHash:Pt,combine:x.combine,mapUv:bt&&u(x.map.channel),aoMapUv:Q&&u(x.aoMap.channel),lightMapUv:at&&u(x.lightMap.channel),bumpMapUv:St&&u(x.bumpMap.channel),normalMapUv:mt&&u(x.normalMap.channel),displacementMapUv:Vt&&u(x.displacementMap.channel),emissiveMapUv:kt&&u(x.emissiveMap.channel),metalnessMapUv:te&&u(x.metalnessMap.channel),roughnessMapUv:ee&&u(x.roughnessMap.channel),anisotropyMapUv:Zt&&u(x.anisotropyMap.channel),clearcoatMapUv:D&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&u(x.sheenRoughnessMap.channel),specularMapUv:st&&u(x.specularMap.channel),specularColorMapUv:At&&u(x.specularColorMap.channel),specularIntensityMapUv:Ot&&u(x.specularIntensityMap.channel),transmissionMapUv:V&&u(x.transmissionMap.channel),thicknessMapUv:nt&&u(x.thicknessMap.channel),alphaMapUv:Mt&&u(x.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(mt||le),vertexNormals:!!T.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!T.attributes.uv&&(bt||Mt),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||T.attributes.normal===void 0&&mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:K,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:bt&&x.map.isVideoTexture===!0&&ge.getTransfer(x.map.colorSpace)===Se,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&ge.getTransfer(x.emissiveMap.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pe,flipSided:x.side===nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&x.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let b=p[x.type],I;if(b){let E=ui[b];I=Td.clone(E.uniforms)}else I=x.uniforms;return I}function _(x,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new pv(s,b,x,i),c.push(I),h.set(b,I)),I}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function S(){o.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:M,acquireProgram:_,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:S}}function vv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function _v(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Xd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function qd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,f,v,g,m){let M=s[t];return M===void 0?(M={id:p.id,object:p,geometry:u,material:f,materialVariant:a(p),groupOrder:v,renderOrder:p.renderOrder,z:g,group:m},s[t]=M):(M.id=p.id,M.object=p,M.geometry=u,M.material=f,M.materialVariant=a(p),M.groupOrder=v,M.renderOrder=p.renderOrder,M.z=g,M.group=m),t++,M}function l(p,u,f,v,g,m,M){M.reversedDepth===!0&&(g=-g);let _=o(p,u,f,v,g,m);f.transmission>0?n.push(_):f.transparent===!0?i.push(_):e.push(_)}function c(p,u,f,v,g,m){let M=o(p,u,f,v,g,m);f.transmission>0?n.unshift(M):f.transparent===!0?i.unshift(M):e.unshift(M)}function h(p,u){e.length>1&&e.sort(p||_v),n.length>1&&n.sort(u||Xd),i.length>1&&i.sort(u||Xd)}function d(){for(let p=t,u=s.length;p<u;p++){let f=s[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function yv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new qd,s.set(n,[a])):i>=r.length?(a=new qd,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Mv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new de};break;case"SpotLight":e={position:new H,direction:new H,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function Sv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var bv=0;function wv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Tv(s){let t=new Mv,e=Sv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,r=new Qt,a=new Qt;function o(c){let h=0,d=0,p=0,u=0,f=0,v=0,g=0,m=0,M=0,_=0,y=0,w=0,S=0,x=0,b=0,I=0;c.sort(wv);for(let F=0,B=c.length;F<B;F++){let L=c[F],T=L.color,O=L.intensity,z=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===$i?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=T.r*O,d+=T.g*O,p+=T.b*O;else if(L.isSunLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let N=L.shadow,q=e.get(L);q.shadowIntensity=N.intensity,q.shadowBias=N.bias,q.shadowNormalBias=N.normalBias,q.shadowRadius=N.radius,q.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[f]=q,n.sunShadowMap[f]=k;let G=N.getViewportCount();for(let K=0;K<G;K++)n.sunShadowMatrix[v+K]=N.getMatrix(K),n.sunShadowCascade[v+K]=N._cascadeData[K];v+=G,f++}n.sun[u]=U,u++}else if(L.isDirectionalLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let N=L.shadow,q=e.get(L);q.shadowIntensity=N.intensity,q.shadowBias=N.bias,q.shadowNormalBias=N.normalBias,q.shadowRadius=N.radius,q.shadowMapSize=N.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=L.shadow.matrix,w++}n.directional[g]=U,g++}else if(L.isSpotLight){let U=t.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(T).multiplyScalar(O),U.distance=z,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,n.spot[M]=U;let N=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,N.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[M]=N.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=N.intensity,q.shadowBias=N.bias,q.shadowNormalBias=N.normalBias,q.shadowRadius=N.radius,q.shadowMapSize=N.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=k,x++}M++}else if(L.isRectAreaLight){let U=t.get(L);U.color.copy(T).multiplyScalar(O),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),n.rectArea[_]=U,_++}else if(L.isPointLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){let N=L.shadow,q=e.get(L);q.shadowIntensity=N.intensity,q.shadowBias=N.bias,q.shadowNormalBias=N.normalBias,q.shadowRadius=N.radius,q.shadowMapSize=N.mapSize,q.shadowCameraNear=N.camera.near,q.shadowCameraFar=N.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=U,m++}else if(L.isHemisphereLight){let U=t.get(L);U.skyColor.copy(L.color).multiplyScalar(O),U.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[y]=U,y++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let E=n.hash;(E.sunLength!==u||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==M||E.rectAreaLength!==_||E.hemiLength!==y||E.numSunShadows!==f||E.numDirectionalShadows!==w||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=g,n.spot.length=M,n.rectArea.length=_,n.point.length=m,n.hemi.length=y,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,E.sunLength=u,E.directionalLength=g,E.pointLength=m,E.spotLength=M,E.rectAreaLength=_,E.hemiLength=y,E.numSunShadows=f,E.numDirectionalShadows=w,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=b,n.version=bv++)}function l(c,h){let d=0,p=0,u=0,f=0,v=0,g=0,m=h.matrixWorldInverse;for(let M=0,_=c.length;M<_;M++){let y=c[M];if(y.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let w=n.directional[p];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),p++}else if(y.isSpotLight){let w=n.spot[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Yd(s){let t=new Tv(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Av(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Yd(s),t.set(i,[o])):r>=a.length?(o=new Yd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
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
}`,Rv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Pv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Zd=new Qt,la=new H,bh=new H;function Iv(s,t,e){let n=new Ti,i=new Et,r=new Et,a=new be,o=new Io,l=new Lo,c={},h=e.maxTextureSize,d={[oi]:nn,[nn]:oi,[pe]:pe},p=new ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Ev,fragmentShader:Cv}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let f=new xe;f.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new oe(f,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let m=this.type;this.render=function(S,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===zu&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jr);let I=s.getRenderTarget(),E=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),B=s.state;B.setBlending(hs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(O=>O.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,O=S.length;T<O;T++){let z=S[T],k=z.shadow;if(k===void 0){jt("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let U=k.getFrameExtents();i.multiply(U),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/U.x),i.x=r.x*U.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/U.y),i.y=r.y*U.y,k.mapSize.y=r.y));let N=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=N,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===qs){if(z.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new en(i.x,i.y,{format:$i,type:In,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Yn(i.x,i.y,fn),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=ri,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ee,k.map.depthTexture.magFilter=Ee}else z.isPointLight?(k.map=new ha(i.x),k.map.depthTexture=new Fr(i.x,Pn)):(k.map=new en(i.x,i.y),k.map.depthTexture=new Yn(i.x,i.y,Pn)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=ri,this.type===jr?(k.map.depthTexture.compareFunction=N?fh:dh,k.map.depthTexture.minFilter=Oe,k.map.depthTexture.magFilter=Oe):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ee,k.map.depthTexture.magFilter=Ee);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,b);let G=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let K=0;K<q;K++){let dt=k.getCamera(K);if(z.isPointLight){let J=k.camera,ot=k.matrix,ft=z.distance||J.far;ft!==J.far&&(J.far=ft,J.updateProjectionMatrix()),la.setFromMatrixPosition(z.matrixWorld),J.position.copy(la),bh.copy(J.position),bh.add(Rv[K]),J.up.copy(Pv[K]),J.lookAt(bh),J.updateMatrixWorld(),ot.makeTranslation(-la.x,-la.y,-la.z),Zd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Zd,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,K),s.clear();else{K===0&&(s.setRenderTarget(k.map),s.clear());let J=k.getViewport(K);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),B.viewport(a)}n=k.getFrustum(K),y(x,b,dt,z,G,this.type)}k.isPointLightShadow!==!0&&this.type===qs&&M(k,b),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(I,E,F)};function M(S,x){let b=t.update(v);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new en(i.x,i.y,{format:$i,type:In}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,b,p,v,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,b,u,v,null)}function _(S,x,b,I){let E=null,F=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)E=F;else if(E=b.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=E.uuid,L=x.uuid,T=c[B];T===void 0&&(T={},c[B]=T);let O=T[L];O===void 0&&(O=E.clone(),T[L]=O,x.addEventListener("dispose",w)),E=O}if(E.visible=x.visible,E.wireframe=x.wireframe,I===qs?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:d[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=s.properties.get(E);B.light=b}return E}function y(S,x,b,I,E,F){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===qs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let T=t.update(S),O=S.material;if(Array.isArray(O)){let z=T.groups;for(let k=0,U=z.length;k<U;k++){let N=z[k],q=O[N.materialIndex];if(q&&q.visible){let G=_(S,q,I,F);S.onBeforeShadow(s,S,x,b,T,G,N),s.renderBufferDirect(b,null,T,G,S,N),S.onAfterShadow(s,S,x,b,T,G,N)}}}else if(O.visible){let z=_(S,O,I,F);S.onBeforeShadow(s,S,x,b,T,z,null),s.renderBufferDirect(b,null,T,z,S,null),S.onAfterShadow(s,S,x,b,T,z,null)}}let L=S.children;for(let T=0,O=L.length;T<O;T++)y(L[T],x,b,I,E,F)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let I=c[b],E=S.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function Lv(s,t){function e(){let V=!1,nt=new be,ut=null,Mt=new be(0,0,0,0);return{setMask:function(wt){ut!==wt&&!V&&(s.colorMask(wt,wt,wt,wt),ut=wt)},setLocked:function(wt){V=wt},setClear:function(wt,Pt,qt,lt,ne){ne===!0&&(wt*=lt,Pt*=lt,qt*=lt),nt.set(wt,Pt,qt,lt),Mt.equals(nt)===!1&&(s.clearColor(wt,Pt,qt,lt),Mt.copy(nt))},reset:function(){V=!1,ut=null,Mt.set(-1,0,0,0)}}}function n(){let V=!1,nt=!1,ut=null,Mt=null,wt=null;return{setReversed:function(Pt){if(nt!==Pt){let qt=t.get("EXT_clip_control");Pt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),nt=Pt;let lt=wt;wt=null,this.setClear(lt)}},getReversed:function(){return nt},setTest:function(Pt){Pt?gt(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(Pt){ut!==Pt&&!V&&(s.depthMask(Pt),ut=Pt)},setFunc:function(Pt){if(nt&&(Pt=_d[Pt]),Mt!==Pt){switch(Pt){case oo:s.depthFunc(s.NEVER);break;case lo:s.depthFunc(s.ALWAYS);break;case co:s.depthFunc(s.LESS);break;case Os:s.depthFunc(s.LEQUAL);break;case ho:s.depthFunc(s.EQUAL);break;case uo:s.depthFunc(s.GEQUAL);break;case fo:s.depthFunc(s.GREATER);break;case po:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Mt=Pt}},setLocked:function(Pt){V=Pt},setClear:function(Pt){wt!==Pt&&(wt=Pt,nt&&(Pt=1-Pt),s.clearDepth(Pt))},reset:function(){V=!1,ut=null,Mt=null,wt=null,nt=!1}}}function i(){let V=!1,nt=null,ut=null,Mt=null,wt=null,Pt=null,qt=null,lt=null,ne=null;return{setTest:function(Xt){V||(Xt?gt(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(Xt){nt!==Xt&&!V&&(s.stencilMask(Xt),nt=Xt)},setFunc:function(Xt,It,zt){(ut!==Xt||Mt!==It||wt!==zt)&&(s.stencilFunc(Xt,It,zt),ut=Xt,Mt=It,wt=zt)},setOp:function(Xt,It,zt){(Pt!==Xt||qt!==It||lt!==zt)&&(s.stencilOp(Xt,It,zt),Pt=Xt,qt=It,lt=zt)},setLocked:function(Xt){V=Xt},setClear:function(Xt){ne!==Xt&&(s.clearStencil(Xt),ne=Xt)},reset:function(){V=!1,nt=null,ut=null,Mt=null,wt=null,Pt=null,qt=null,lt=null,ne=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},d={},p={},u=new WeakMap,f=[],v=null,g=!1,m=null,M=null,_=null,y=null,w=null,S=null,x=null,b=new de(0,0,0),I=0,E=!1,F=null,B=null,L=null,T=null,O=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,U=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(N)[1]),k=U>=1):N.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),k=U>=2);let q=null,G={},K=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),J=new be().fromArray(K),ot=new be().fromArray(dt);function ft(V,nt,ut,Mt){let wt=new Uint8Array(4),Pt=s.createTexture();s.bindTexture(V,Pt),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qt=0;qt<ut;qt++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,Mt,0,s.RGBA,s.UNSIGNED_BYTE,wt):s.texImage2D(nt+qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,wt);return Pt}let Rt={};Rt[s.TEXTURE_2D]=ft(s.TEXTURE_2D,s.TEXTURE_2D,1),Rt[s.TEXTURE_CUBE_MAP]=ft(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[s.TEXTURE_2D_ARRAY]=ft(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Rt[s.TEXTURE_3D]=ft(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(s.DEPTH_TEST),a.setFunc(Os),mt(!1),Vt(Wc),gt(s.CULL_FACE),at(hs);function gt(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function Dt(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function re(V,nt){return V===s.FRAMEBUFFER?p[s.DRAW_FRAMEBUFFER]===nt&&p[s.READ_FRAMEBUFFER]===nt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,nt),p[s.DRAW_FRAMEBUFFER]=nt,p[s.READ_FRAMEBUFFER]=nt,!0):p[V]===nt?!1:(s.bindFramebuffer(V,nt),p[V]=nt,!0)}function bt(V){return V===s.FRAMEBUFFER&&(V=s.DRAW_FRAMEBUFFER),p[V]||null}function Ht(V,nt){let ut=f,Mt=!1;if(V){ut=u.get(nt),ut===void 0&&(ut=[],u.set(nt,ut));let wt=V.textures;if(ut.length!==wt.length||ut[0]!==s.COLOR_ATTACHMENT0){for(let Pt=0,qt=wt.length;Pt<qt;Pt++)ut[Pt]=s.COLOR_ATTACHMENT0+Pt;ut.length=wt.length,Mt=!0}}else ut[0]!==s.BACK&&(ut[0]=s.BACK,Mt=!0);Mt&&s.drawBuffers(ut)}function Yt(V){return v!==V?(s.useProgram(V),v=V,!0):!1}let Z={[us]:s.FUNC_ADD,[Vu]:s.FUNC_SUBTRACT,[Gu]:s.FUNC_REVERSE_SUBTRACT};Z[Hu]=s.MIN,Z[Wu]=s.MAX;let Q={[Xu]:s.ZERO,[qu]:s.ONE,[Yu]:s.SRC_COLOR,[Yc]:s.SRC_ALPHA,[Qu]:s.SRC_ALPHA_SATURATE,[Ku]:s.DST_COLOR,[Ju]:s.DST_ALPHA,[Zu]:s.ONE_MINUS_SRC_COLOR,[Zc]:s.ONE_MINUS_SRC_ALPHA,[ju]:s.ONE_MINUS_DST_COLOR,[$u]:s.ONE_MINUS_DST_ALPHA,[td]:s.CONSTANT_COLOR,[ed]:s.ONE_MINUS_CONSTANT_COLOR,[nd]:s.CONSTANT_ALPHA,[id]:s.ONE_MINUS_CONSTANT_ALPHA};function at(V,nt,ut,Mt,wt,Pt,qt,lt,ne,Xt){if(V===hs){g===!0&&(Dt(s.BLEND),g=!1);return}if(g===!1&&(gt(s.BLEND),g=!0),V!==ku){if(V!==m||Xt!==E){if((M!==us||w!==us)&&(s.blendEquation(s.FUNC_ADD),M=us,w=us),Xt)switch(V){case Ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qr:s.blendFunc(s.ONE,s.ONE);break;case Xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Kt("WebGLState: Invalid blending: ",V);break}else switch(V){case Ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xc:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",V);break}_=null,y=null,S=null,x=null,b.set(0,0,0),I=0,m=V,E=Xt}return}wt=wt||nt,Pt=Pt||ut,qt=qt||Mt,(nt!==M||wt!==w)&&(s.blendEquationSeparate(Z[nt],Z[wt]),M=nt,w=wt),(ut!==_||Mt!==y||Pt!==S||qt!==x)&&(s.blendFuncSeparate(Q[ut],Q[Mt],Q[Pt],Q[qt]),_=ut,y=Mt,S=Pt,x=qt),(lt.equals(b)===!1||ne!==I)&&(s.blendColor(lt.r,lt.g,lt.b,ne),b.copy(lt),I=ne),m=V,E=!1}function St(V,nt){V.side===pe?Dt(s.CULL_FACE):gt(s.CULL_FACE);let ut=V.side===nn;nt&&(ut=!ut),mt(ut),V.blending===Ys&&V.transparent===!1?at(hs):at(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Mt=V.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),te(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(V){F!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),F=V)}function Vt(V){V!==Ou?(gt(s.CULL_FACE),V!==B&&(V===Wc?s.cullFace(s.BACK):V===Bu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),B=V}function kt(V){V!==L&&(k&&s.lineWidth(V),L=V)}function te(V,nt,ut){V?(gt(s.POLYGON_OFFSET_FILL),(T!==nt||O!==ut)&&(T=nt,O=ut,a.getReversed()&&(nt=-nt,ut=-ut),s.polygonOffset(nt,ut))):Dt(s.POLYGON_OFFSET_FILL)}function ee(V){V?gt(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function le(V){V===void 0&&(V=s.TEXTURE0+z-1),q!==V&&(s.activeTexture(V),q=V)}function W(V,nt,ut){ut===void 0&&(q===null?ut=s.TEXTURE0+z-1:ut=q);let Mt=G[ut];Mt===void 0&&(Mt={type:void 0,texture:void 0},G[ut]=Mt),(Mt.type!==V||Mt.texture!==nt)&&(q!==ut&&(s.activeTexture(ut),q=ut),s.bindTexture(V,nt||Rt[V]),Mt.type=V,Mt.texture=nt)}function Ae(){let V=G[q];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ae(){try{s.compressedTexImage2D(...arguments)}catch(V){Kt("WebGLState:",V)}}function fe(){try{s.compressedTexImage3D(...arguments)}catch(V){Kt("WebGLState:",V)}}function _t(){try{s.texSubImage2D(...arguments)}catch(V){Kt("WebGLState:",V)}}function Ce(){try{s.texSubImage3D(...arguments)}catch(V){Kt("WebGLState:",V)}}function Bt(){try{s.compressedTexSubImage2D(...arguments)}catch(V){Kt("WebGLState:",V)}}function Zt(){try{s.compressedTexSubImage3D(...arguments)}catch(V){Kt("WebGLState:",V)}}function D(){try{s.texStorage2D(...arguments)}catch(V){Kt("WebGLState:",V)}}function A(){try{s.texStorage3D(...arguments)}catch(V){Kt("WebGLState:",V)}}function $(){try{s.texImage2D(...arguments)}catch(V){Kt("WebGLState:",V)}}function ct(){try{s.texImage3D(...arguments)}catch(V){Kt("WebGLState:",V)}}function rt(V){return d[V]!==void 0?d[V]:s.getParameter(V)}function yt(V,nt){d[V]!==nt&&(s.pixelStorei(V,nt),d[V]=nt)}function vt(V){J.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),J.copy(V))}function tt(V){ot.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),ot.copy(V))}function st(V,nt){let ut=c.get(nt);ut===void 0&&(ut=new WeakMap,c.set(nt,ut));let Mt=ut.get(V);Mt===void 0&&(Mt=s.getUniformBlockIndex(nt,V.name),s.uniformBlockBinding(nt,Mt,Mt),ut.set(V,Mt))}function At(V,nt,ut){let wt=c.get(nt).get(V);l[wt]!==ut&&(s.bindBufferBase(s.UNIFORM_BUFFER,wt,ut),l[wt]=ut)}function Ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,G={},p={},l={},u=new WeakMap,f=[],v=null,g=!1,m=null,M=null,_=null,y=null,w=null,S=null,x=null,b=new de(0,0,0),I=0,E=!1,F=null,B=null,L=null,T=null,O=null,J.set(0,0,s.canvas.width,s.canvas.height),ot.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Dt,bindFramebuffer:re,getBoundFramebuffer:bt,drawBuffers:Ht,useProgram:Yt,setBlending:at,setMaterial:St,setFlipSided:mt,setCullFace:Vt,setLineWidth:kt,setPolygonOffset:te,setScissorTest:ee,activeTexture:le,bindTexture:W,unbindTexture:Ae,compressedTexImage2D:ae,compressedTexImage3D:fe,texImage2D:$,texImage3D:ct,pixelStorei:yt,getParameter:rt,updateUBOMapping:st,uniformBlockBinding:At,texStorage2D:D,texStorage3D:A,texSubImage2D:_t,texSubImage3D:Ce,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Zt,scissor:vt,viewport:tt,reset:Ot}}function Nv(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,d=new Set,p,u=new WeakMap,f=new Set,v=new FinalizationRegistry(D=>f.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,A){return g?new OffscreenCanvas(D,A):Er("canvas")}function M(D,A,$){let ct=1,rt=Zt(D);if((rt.width>$||rt.height>$)&&(ct=$/Math.max(rt.width,rt.height)),ct<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let yt=Math.floor(ct*rt.width),vt=Math.floor(ct*rt.height);p===void 0&&(p=m(yt,vt));let tt=A?m(yt,vt):p;return tt.width=yt,tt.height=vt,tt.getContext("2d").drawImage(D,0,0,yt,vt),jt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+yt+"x"+vt+")."),tt}else return"data"in D&&jt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),D;return D}function _(D){return D.type===fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function y(D){s.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(D,A,$,ct,rt,yt=!1){if(D!==null){if(s[D]!==void 0)return s[D];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let vt;ct&&(vt=t.get("EXT_texture_norm16"),vt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=A;if(A===s.RED&&($===s.FLOAT&&(tt=s.R32F),$===s.HALF_FLOAT&&(tt=s.R16F),$===s.UNSIGNED_BYTE&&(tt=s.R8),$===s.UNSIGNED_SHORT&&vt&&(tt=vt.R16_EXT),$===s.SHORT&&vt&&(tt=vt.R16_SNORM_EXT)),A===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(tt=s.R8UI),$===s.UNSIGNED_SHORT&&(tt=s.R16UI),$===s.UNSIGNED_INT&&(tt=s.R32UI),$===s.BYTE&&(tt=s.R8I),$===s.SHORT&&(tt=s.R16I),$===s.INT&&(tt=s.R32I)),A===s.RG&&($===s.FLOAT&&(tt=s.RG32F),$===s.HALF_FLOAT&&(tt=s.RG16F),$===s.UNSIGNED_BYTE&&(tt=s.RG8),$===s.UNSIGNED_SHORT&&vt&&(tt=vt.RG16_EXT),$===s.SHORT&&vt&&(tt=vt.RG16_SNORM_EXT)),A===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(tt=s.RG8UI),$===s.UNSIGNED_SHORT&&(tt=s.RG16UI),$===s.UNSIGNED_INT&&(tt=s.RG32UI),$===s.BYTE&&(tt=s.RG8I),$===s.SHORT&&(tt=s.RG16I),$===s.INT&&(tt=s.RG32I)),A===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),$===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),$===s.UNSIGNED_INT&&(tt=s.RGB32UI),$===s.BYTE&&(tt=s.RGB8I),$===s.SHORT&&(tt=s.RGB16I),$===s.INT&&(tt=s.RGB32I)),A===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),$===s.UNSIGNED_INT&&(tt=s.RGBA32UI),$===s.BYTE&&(tt=s.RGBA8I),$===s.SHORT&&(tt=s.RGBA16I),$===s.INT&&(tt=s.RGBA32I)),A===s.RGB&&($===s.UNSIGNED_SHORT&&vt&&(tt=vt.RGB16_EXT),$===s.SHORT&&vt&&(tt=vt.RGB16_SNORM_EXT),$===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(tt=s.R11F_G11F_B10F)),A===s.RGBA){let st=yt?Tr:ge.getTransfer(rt);$===s.FLOAT&&(tt=s.RGBA32F),$===s.HALF_FLOAT&&(tt=s.RGBA16F),$===s.UNSIGNED_BYTE&&(tt=st===Se?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT&&vt&&(tt=vt.RGBA16_EXT),$===s.SHORT&&vt&&(tt=vt.RGBA16_SNORM_EXT),$===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(D,A){let $;return D?A===null||A===Pn||A===ds?$=s.DEPTH24_STENCIL8:A===fn?$=s.DEPTH32F_STENCIL8:A===Zs&&($=s.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Pn||A===ds?$=s.DEPTH_COMPONENT24:A===fn?$=s.DEPTH_COMPONENT32F:A===Zs&&($=s.DEPTH_COMPONENT16),$}function b(D,A){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ee&&D.minFilter!==Oe?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function I(D){let A=new WeakRef(D);n.get(D).__ref=A,f.add(A),v.register(D,A,A)}function E(D){let A=n.get(D).__ref;A!==void 0&&(f.delete(A),v.unregister(A))}function F(D){L(D.target)}function B(D){T(D.target)}function L(D){D.removeEventListener("dispose",F),E(D),z(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function T(D){D.removeEventListener("dispose",B),E(D),U(D)}function O(){for(let D of f){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?T(A):L(A))}f.clear(),d.clear()}function z(D){let A=n.get(D);if(A.__webglInit===void 0)return;let $=D.source,ct=u.get($);if(ct){let rt=ct[A.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&k(D),Object.keys(ct).length===0&&u.delete($)}n.remove(D)}function k(D){let A=n.get(D);s.deleteTexture(A.__webglTexture);let $=D.source,ct=u.get($);delete ct[A.__cacheKey],a.memory.textures--}function U(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let $=D.depthTexture;if($&&$.renderTarget===D&&L($),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(A.__webglFramebuffer[rt]))for(let yt=0;yt<A.__webglFramebuffer[rt].length;yt++)s.deleteFramebuffer(A.__webglFramebuffer[rt][yt]);else s.deleteFramebuffer(A.__webglFramebuffer[rt]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[rt])}else{if(Array.isArray(A.__webglFramebuffer))for(let rt=0;rt<A.__webglFramebuffer.length;rt++)s.deleteFramebuffer(A.__webglFramebuffer[rt]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let rt=0;rt<A.__webglColorRenderbuffer.length;rt++)A.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[rt]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ct=D.textures;for(let rt=0,yt=ct.length;rt<yt;rt++){let vt=n.get(ct[rt]);vt.__webglTexture&&(s.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(ct[rt])}n.remove(D)}let N=0;function q(){N=0}function G(){return N}function K(D){N=D}function dt(){let D=N;return D>=i.maxTextures&&jt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),N+=1,D}function J(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function ot(D,A){let $=n.get(D);if(D.isVideoTexture&&Ce(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let ct=D.image;if(ct===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{at($,D,A);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+A)}function ft(D,A){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){at($,D,A);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+A)}function Rt(D,A){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){at($,D,A);return}e.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+A)}function gt(D,A){let $=n.get(D);if(D.version>0&&$.__version!==D.version){St($,D,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+A)}let Dt={[mo]:s.REPEAT,[An]:s.CLAMP_TO_EDGE,[go]:s.MIRRORED_REPEAT},re={[Ee]:s.NEAREST,[Wo]:s.NEAREST_MIPMAP_NEAREST,[sh]:s.NEAREST_MIPMAP_LINEAR,[Oe]:s.LINEAR,[ad]:s.LINEAR_MIPMAP_NEAREST,[_n]:s.LINEAR_MIPMAP_LINEAR},bt={[hd]:s.NEVER,[ph]:s.ALWAYS,[ud]:s.LESS,[dh]:s.LEQUAL,[dd]:s.EQUAL,[fh]:s.GEQUAL,[fd]:s.GREATER,[pd]:s.NOTEQUAL};function Ht(D,A){let $=A.magFilter,ct=A.minFilter;if(A.type===fn&&A.format!==ri&&A.format!==ci&&t.has("OES_texture_float_linear")===!1&&(($!==Ee||ct!==Ee&&ct!==Wo)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Ee,ct=ct!==Ee&&ct!==Oe&&A.mipmaps.length>0?Wo:Ee),s.texParameteri(D,s.TEXTURE_WRAP_S,Dt[A.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Dt[A.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Dt[A.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,re[$]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,re[ct]),A.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,bt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ee||A.minFilter!==sh&&A.minFilter!==_n||A.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Yt(D,A){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",F),I(A));let ct=A.source,rt=u.get(ct);rt===void 0&&(rt={},u.set(ct,rt));let yt=J(A);if(yt!==D.__cacheKey){rt[yt]===void 0&&(rt[yt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,$=!0),rt[yt].usedTimes++;let vt=rt[D.__cacheKey];vt!==void 0&&(rt[D.__cacheKey].usedTimes--,vt.usedTimes===0&&k(A)),D.__cacheKey=yt,D.__webglTexture=rt[yt].texture}return $}function Z(D,A,$){return Math.floor(Math.floor(D/$)/A)}function Q(D,A,$,ct){let yt=D.updateRanges;if(yt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,$,ct,A.data);else{yt.sort((Ot,V)=>Ot.start-V.start);let vt=0;for(let Ot=1;Ot<yt.length;Ot++){let V=yt[vt],nt=yt[Ot],ut=V.start+V.count,Mt=Z(nt.start,A.width,4),wt=Z(V.start,A.width,4);nt.start<=ut+1&&Mt===wt&&Z(nt.start+nt.count-1,A.width,4)===Mt?V.count=Math.max(V.count,nt.start+nt.count-V.start):(++vt,yt[vt]=nt)}yt.length=vt+1;let tt=e.getParameter(s.UNPACK_ROW_LENGTH),st=e.getParameter(s.UNPACK_SKIP_PIXELS),At=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let Ot=0,V=yt.length;Ot<V;Ot++){let nt=yt[Ot],ut=Math.floor(nt.start/4),Mt=Math.ceil(nt.count/4),wt=ut%A.width,Pt=Math.floor(ut/A.width),qt=Mt,lt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(s.TEXTURE_2D,0,wt,Pt,qt,lt,$,ct,A.data)}D.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,tt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,st),e.pixelStorei(s.UNPACK_SKIP_ROWS,At)}}function at(D,A,$){let ct=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ct=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ct=s.TEXTURE_3D);let rt=Yt(D,A),yt=A.source;e.bindTexture(ct,D.__webglTexture,s.TEXTURE0+$);let vt=n.get(yt);if(yt.version!==vt.__version||rt===!0){if(e.activeTexture(s.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let lt=ge.getPrimaries(ge.workingColorSpace),ne=A.colorSpace===Ei?null:ge.getPrimaries(A.colorSpace),Xt=A.colorSpace===Ei||lt===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let st=M(A.image,!1,i.maxTextureSize);st=Bt(A,st);let At=r.convert(A.format,A.colorSpace),Ot=r.convert(A.type),V=S(A.internalFormat,At,Ot,A.normalized,A.colorSpace,A.isVideoTexture);Ht(ct,A);let nt,ut=A.mipmaps,Mt=A.isVideoTexture!==!0,wt=vt.__version===void 0||rt===!0,Pt=yt.dataReady,qt=b(A,st);if(A.isDepthTexture)V=x(A.format===ci,A.type),wt&&(Mt?e.texStorage2D(s.TEXTURE_2D,1,V,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,V,st.width,st.height,0,At,Ot,null));else if(A.isDataTexture)if(ut.length>0){Mt&&wt&&e.texStorage2D(s.TEXTURE_2D,qt,V,ut[0].width,ut[0].height);for(let lt=0,ne=ut.length;lt<ne;lt++)nt=ut[lt],Mt?Pt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,nt.width,nt.height,At,Ot,nt.data):e.texImage2D(s.TEXTURE_2D,lt,V,nt.width,nt.height,0,At,Ot,nt.data);A.generateMipmaps=!1}else Mt?(wt&&e.texStorage2D(s.TEXTURE_2D,qt,V,st.width,st.height),Pt&&Q(A,st,At,Ot)):e.texImage2D(s.TEXTURE_2D,0,V,st.width,st.height,0,At,Ot,st.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Mt&&wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,V,ut[0].width,ut[0].height,st.depth);for(let lt=0,ne=ut.length;lt<ne;lt++)if(nt=ut[lt],A.format!==He)if(At!==null)if(Mt){if(Pt)if(A.layerUpdates.size>0){let Xt=Mh(nt.width,nt.height,A.format,A.type);for(let It of A.layerUpdates){let zt=nt.data.subarray(It*Xt/nt.data.BYTES_PER_ELEMENT,(It+1)*Xt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,It,nt.width,nt.height,1,At,zt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,nt.width,nt.height,st.depth,At,nt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,V,nt.width,nt.height,st.depth,0,nt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,nt.width,nt.height,st.depth,At,Ot,nt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,V,nt.width,nt.height,st.depth,0,At,Ot,nt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Mt&&wt&&e.texStorage2D(s.TEXTURE_2D,qt,V,ut[0].width,ut[0].height);for(let lt=0,ne=ut.length;lt<ne;lt++)nt=ut[lt],A.format!==He?At!==null?Mt?Pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,nt.width,nt.height,At,nt.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,V,nt.width,nt.height,0,nt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Pt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,nt.width,nt.height,At,Ot,nt.data):e.texImage2D(s.TEXTURE_2D,lt,V,nt.width,nt.height,0,At,Ot,nt.data)}else if(A.isDataArrayTexture)if(Mt){if(wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,V,st.width,st.height,st.depth),Pt)if(A.layerUpdates.size>0){let lt=Mh(st.width,st.height,A.format,A.type);for(let ne of A.layerUpdates){let Xt=st.data.subarray(ne*lt/st.data.BYTES_PER_ELEMENT,(ne+1)*lt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,st.width,st.height,1,At,Ot,Xt)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,At,Ot,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,V,st.width,st.height,st.depth,0,At,Ot,st.data);else if(A.isData3DTexture)Mt?(wt&&e.texStorage3D(s.TEXTURE_3D,qt,V,st.width,st.height,st.depth),Pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,At,Ot,st.data)):e.texImage3D(s.TEXTURE_3D,0,V,st.width,st.height,st.depth,0,At,Ot,st.data);else if(A.isFramebufferTexture){if(wt)if(Mt)e.texStorage2D(s.TEXTURE_2D,qt,V,st.width,st.height);else{let lt=st.width,ne=st.height;for(let Xt=0;Xt<qt;Xt++)e.texImage2D(s.TEXTURE_2D,Xt,V,lt,ne,0,At,Ot,null),lt>>=1,ne>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let lt=s.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==lt){lt.appendChild(st),d.add(A),lt.onpaint=zt=>{let De=zt.changedElements;for(let ke of d)De.includes(ke.image)&&(ke.needsUpdate=!0)},lt.requestPaint();return}let ne;try{ne=lt.getElementImageDefaultSize(st)}catch(zt){if(zt.name!=="InvalidStateError")throw zt;lt.requestPaint();return}let Xt=Math.ceil(ne.width),It=Math.ceil(ne.height);if(Xt===0||It===0)return;(wt||D.__width!==Xt||D.__height!==It)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Xt,It,0,s.RGBA,s.UNSIGNED_BYTE,null),D.__width=Xt,D.__height=It),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,st,{width:Xt,height:It}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ut.length>0){if(Mt&&wt){let lt=Zt(ut[0]);e.texStorage2D(s.TEXTURE_2D,qt,V,lt.width,lt.height)}for(let lt=0,ne=ut.length;lt<ne;lt++)nt=ut[lt],Mt?Pt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,At,Ot,nt):e.texImage2D(s.TEXTURE_2D,lt,V,At,Ot,nt);A.generateMipmaps=!1}else if(Mt){if(wt){let lt=Zt(st);e.texStorage2D(s.TEXTURE_2D,qt,V,lt.width,lt.height)}Pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Ot,st)}else e.texImage2D(s.TEXTURE_2D,0,V,At,Ot,st);_(A)&&A.mipmapsAutoUpdate===!0&&y(ct),vt.__version=yt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function St(D,A,$){if(A.image.length!==6)return;let ct=Yt(D,A),rt=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+$);let yt=n.get(rt);if(rt.version!==yt.__version||ct===!0){e.activeTexture(s.TEXTURE0+$);let vt=ge.getPrimaries(ge.workingColorSpace),tt=A.colorSpace===Ei?null:ge.getPrimaries(A.colorSpace),st=A.colorSpace===Ei||vt===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let At=A.isCompressedTexture||A.image[0].isCompressedTexture,Ot=A.image[0]&&A.image[0].isDataTexture,V=[];for(let It=0;It<6;It++)!At&&!Ot?V[It]=M(A.image[It],!0,i.maxCubemapSize):V[It]=Ot?A.image[It].image:A.image[It],V[It]=Bt(A,V[It]);let nt=V[0],ut=r.convert(A.format,A.colorSpace),Mt=r.convert(A.type),wt=S(A.internalFormat,ut,Mt,A.normalized,A.colorSpace),Pt=A.isVideoTexture!==!0,qt=yt.__version===void 0||ct===!0,lt=rt.dataReady,ne=b(A,nt);Ht(s.TEXTURE_CUBE_MAP,A);let Xt;if(A.isDepthTexture){if(wt=x(A.format===ci,A.type),qt)if(Pt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,wt,nt.width,nt.height);else for(let It=0;It<6;It++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,wt,nt.width,nt.height,0,ut,Mt,null)}else if(At){Pt&&qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ne,wt,nt.width,nt.height);for(let It=0;It<6;It++){Xt=V[It].mipmaps;for(let zt=0;zt<Xt.length;zt++){let De=Xt[zt];A.format!==He?ut!==null?Pt?lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,zt,0,0,De.width,De.height,ut,De.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,zt,wt,De.width,De.height,0,De.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,zt,0,0,De.width,De.height,ut,Mt,De.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,zt,wt,De.width,De.height,0,ut,Mt,De.data)}}}else{if(Xt=A.mipmaps,Pt&&qt){Xt.length>0&&ne++;let It=Zt(V[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ne,wt,It.width,It.height)}for(let It=0;It<6;It++)if(Ot){Pt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,V[It].width,V[It].height,ut,Mt,V[It].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,wt,V[It].width,V[It].height,0,ut,Mt,V[It].data);for(let zt=0;zt<Xt.length;zt++){let ke=Xt[zt].image[It].image;Pt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,zt+1,0,0,ke.width,ke.height,ut,Mt,ke.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,zt+1,wt,ke.width,ke.height,0,ut,Mt,ke.data)}}else{Pt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,ut,Mt,V[It]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,wt,ut,Mt,V[It]);for(let zt=0;zt<Xt.length;zt++){let De=Xt[zt];Pt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,zt+1,0,0,ut,Mt,De.image[It]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+It,zt+1,wt,ut,Mt,De.image[It])}}}_(A)&&A.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),yt.__version=rt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function mt(D,A,$,ct,rt,yt){let vt=r.convert($.format,$.colorSpace),tt=r.convert($.type),st=S($.internalFormat,vt,tt,$.normalized,$.colorSpace),At=n.get(A),Ot=n.get($);if(Ot.__renderTarget=A,!At.__hasExternalTextures){let V=Math.max(1,A.width>>yt),nt=Math.max(1,A.height>>yt);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,yt,st,V,nt,A.depth,0,vt,tt,null):e.texImage2D(rt,yt,st,V,nt,0,vt,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),_t(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,rt,Ot.__webglTexture,0,fe(A)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ct,rt,Ot.__webglTexture,yt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Vt(D,A,$){if(s.bindRenderbuffer(s.RENDERBUFFER,D),A.depthBuffer){let ct=A.depthTexture,rt=ct&&ct.isDepthTexture?ct.type:null,yt=x(A.stencilBuffer,rt),vt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_t(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(A),yt,A.width,A.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(A),yt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,yt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,D)}else{let ct=A.textures;for(let rt=0;rt<ct.length;rt++){let yt=ct[rt],vt=r.convert(yt.format,yt.colorSpace),tt=r.convert(yt.type),st=S(yt.internalFormat,vt,tt,yt.normalized,yt.colorSpace);_t(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(A),st,A.width,A.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(A),st,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,st,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function kt(D,A,$){let ct=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(A.depthTexture);rt.__renderTarget=A;let yt=ct?A.depthTexture.image[0]:A.depthTexture.image;(!rt.__webglTexture||yt.width!==A.width||yt.height!==A.height)&&(yt.width=A.width,yt.height=A.height,A.depthTexture.needsUpdate=!0),ct?gt(A.depthTexture,0):ot(A.depthTexture,0);let vt=rt.__webglTexture,tt=fe(A),st=ct?s.TEXTURE_CUBE_MAP_POSITIVE_X+$:s.TEXTURE_2D,At=A.depthTexture.format===ci?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===ri)_t(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,st,vt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,At,st,vt,0);else if(A.depthTexture.format===ci)_t(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,At,st,vt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,At,st,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(D){let A=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let ct=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ct){let rt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ct.removeEventListener("dispose",rt)};ct.addEventListener("dispose",rt),A.__depthDisposeCallback=rt}A.__boundDepthTexture=ct}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let ct=0;ct<6;ct++)kt(A.__webglFramebuffer[ct],D,ct);else D.texture.mipmaps.length>0?kt(A.__webglFramebuffer[0],D,0):kt(A.__webglFramebuffer,D,0);else if($){A.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ct]),A.__webglDepthbuffer[ct]===void 0)A.__webglDepthbuffer[ct]=s.createRenderbuffer(),Vt(A.__webglDepthbuffer[ct],D,!1);else{let rt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer[ct];s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,yt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Vt(A.__webglDepthbuffer,D,!1);else{let rt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,yt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ee(D,A,$){let ct=n.get(D);A!==void 0&&mt(ct.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&te(D)}function le(D){let A=D.texture,$=n.get(D),ct=n.get(A);D.addEventListener("dispose",B),I(D);let rt=D.textures,yt=D.isWebGLCubeRenderTarget===!0,vt=rt.length>1;if(vt||(ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture()),ct.__version=A.version,a.memory.textures++),yt){$.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(A.mipmaps.length>0){$.__webglFramebuffer[tt]=[];for(let st=0;st<A.mipmaps.length;st++)$.__webglFramebuffer[tt][st]=s.createFramebuffer()}else $.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let tt=0;tt<A.mipmaps.length;tt++)$.__webglFramebuffer[tt]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(vt)for(let tt=0,st=rt.length;tt<st;tt++){let At=n.get(rt[tt]);At.__webglTexture===void 0&&(At.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&_t(D)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let tt=0;tt<rt.length;tt++){let st=rt[tt];$.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[tt]);let At=r.convert(st.format,st.colorSpace),Ot=r.convert(st.type),V=S(st.internalFormat,At,Ot,st.normalized,st.colorSpace,D.isXRRenderTarget===!0),nt=fe(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,V,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,$.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),Vt($.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(yt){e.bindTexture(s.TEXTURE_CUBE_MAP,ct.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,A);for(let tt=0;tt<6;tt++)if(A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)mt($.__webglFramebuffer[tt][st],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,st);else mt($.__webglFramebuffer[tt],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);_(A)?y(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let tt=0,st=rt.length;tt<st;tt++){let At=rt[tt],Ot=n.get(At),V=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(V=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(V,Ot.__webglTexture),Ht(V,At),mt($.__webglFramebuffer,D,At,s.COLOR_ATTACHMENT0+tt,V,0),_(At)&&y(V)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(tt=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,ct.__webglTexture),Ht(tt,A),A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)mt($.__webglFramebuffer[st],D,A,s.COLOR_ATTACHMENT0,tt,st);else mt($.__webglFramebuffer,D,A,s.COLOR_ATTACHMENT0,tt,0);_(A)?y(tt):A.mipmaps.length>0&&s.texParameteri(tt,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&te(D)}function W(D){let A=D.textures;for(let $=0,ct=A.length;$<ct;$++){let rt=A[$];if(_(rt)&&rt.mipmapsAutoUpdate===!0){let yt=w(D),vt=n.get(rt).__webglTexture;e.bindTexture(yt,vt),y(yt),e.unbindTexture()}}}let Ae=[];function ae(D){if(D.samples>0){if(_t(D)===!1){let A=D.textures,$=D.width,ct=D.height,rt=s.COLOR_BUFFER_BIT,yt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(D),tt=A.length>1;if(tt)for(let At=0;At<A.length;At++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let At=0;At<A.length;At++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[At]);let Ot=n.get(A[At]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ot,0)}s.blitFramebuffer(0,0,$,ct,0,0,$,ct,rt,s.NEAREST),l===!0&&(Ae.length=0,Ae.push(s.COLOR_ATTACHMENT0+At),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ae.push(yt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),tt)for(let At=0;At<A.length;At++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,vt.__webglColorRenderbuffer[At]);let Ot=n.get(A[At]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,Ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function fe(D){return Math.min(i.maxSamples,D.samples)}function _t(D){let A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ce(D){let A=a.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Bt(D,A){let $=D.colorSpace,ct=D.format,rt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==rs&&$!==Ei&&(ge.getTransfer($)===Se?(ct!==He||rt!==Be)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",$)),A}function Zt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=q,this.getTextureUnits=G,this.setTextureUnits=K,this.setTexture2D=ot,this.setTexture2DArray=ft,this.setTexture3D=Rt,this.setTextureCube=gt,this.rebindTextures=ee,this.setupRenderTarget=le,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=_t,this.dispose=O}function Dv(s,t){function e(n,i=Ei){let r,a=ge.getTransfer(i);if(n===Be)return s.UNSIGNED_BYTE;if(n===qo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return s.BYTE;if(n===ah)return s.SHORT;if(n===Zs)return s.UNSIGNED_SHORT;if(n===Xo)return s.INT;if(n===Pn)return s.UNSIGNED_INT;if(n===fn)return s.FLOAT;if(n===In)return s.HALF_FLOAT;if(n===ch)return s.ALPHA;if(n===hh)return s.RGB;if(n===He)return s.RGBA;if(n===ri)return s.DEPTH_COMPONENT;if(n===ci)return s.DEPTH_STENCIL;if(n===Js)return s.RED;if(n===Zo)return s.RED_INTEGER;if(n===$i)return s.RG;if(n===Jo)return s.RG_INTEGER;if(n===$o)return s.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ko||n===jo||n===Qo||n===tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===aa||n===al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===nl)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sl)return r.COMPRESSED_R11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===aa)return r.COMPRESSED_RG11_EAC;if(n===al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===Sl||n===bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===Tl||n===oa||n===Al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ce({vertexShader:Uv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends ai{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,p=null,u=null,f=null,v=typeof XRWebGLBinding<"u",g=new Ih,m={},M=e.getContextAttributes(),_=null,y=null,w=[],S=[],x=new Et,b=null,I=null,E=new un;E.viewport=new be;let F=new un;F.viewport=new be;let B=[E,F],L=new Ho,T=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ot=w[J];return ot===void 0&&(ot=new ks,w[J]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(J){let ot=w[J];return ot===void 0&&(ot=new ks,w[J]=ot),ot.getGripSpace()},this.getHand=function(J){let ot=w[J];return ot===void 0&&(ot=new ks,w[J]=ot),ot.getHandSpace()};function z(J){let ot=S.indexOf(J.inputSource);if(ot===-1)return;let ft=w[ot];ft!==void 0&&(ft.update(J.inputSource,J.frame,c||a),ft.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",U);for(let J=0;J<w.length;J++){let ot=S[J];ot!==null&&(S[J]=null,w[J].disconnect(ot))}T=null,O=null,g.reset();for(let J in m)delete m[J];if(t.setRenderTarget(_),u=null,p=null,d=null,i=null,y=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",k),i.addEventListener("inputsourceschange",U),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Rt=null,gt=null;M.depth&&(gt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=M.stencil?ci:ri,Rt=M.stencil?ds:Pn);let Dt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Dt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new en(p.textureWidth,p.textureHeight,{format:He,type:Be,depthTexture:new Yn(p.textureWidth,p.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ft={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,ft),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new en(u.framebufferWidth,u.framebufferHeight,{format:He,type:Be,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),dt.setContext(i),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(J){for(let ot=0;ot<J.removed.length;ot++){let ft=J.removed[ot],Rt=S.indexOf(ft);Rt>=0&&(S[Rt]=null,w[Rt].disconnect(ft))}for(let ot=0;ot<J.added.length;ot++){let ft=J.added[ot],Rt=S.indexOf(ft);if(Rt===-1){for(let Dt=0;Dt<w.length;Dt++)if(Dt>=S.length){S.push(ft),Rt=Dt;break}else if(S[Dt]===null){S[Dt]=ft,Rt=Dt;break}if(Rt===-1)break}let gt=w[Rt];gt&&gt.connect(ft)}}function N(J,ot){ot===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ot.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let ot=J.near,ft=J.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(ft=g.depthFar)),L.near=F.near=E.near=ot,L.far=F.far=E.far=ft,(T!==L.near||O!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),T=L.near,O=L.far),L.layers.mask=J.layers.mask|6,E.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;let Rt=J.parent,gt=L.cameras;N(L,Rt);for(let Dt=0;Dt<gt.length;Dt++)N(gt[Dt],Rt);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),q(J,L,Rt)};function q(J,ot,ft){ft===null?J.matrix.copy(ot.matrixWorld):(J.matrix.copy(ft.matrixWorld),J.matrix.invert(),J.matrix.multiply(ot.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ot.projectionMatrix),J.projectionMatrixInverse.copy(ot.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=vo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return m[J]};let G=null;function K(J,ot){if(h=ot.getViewerPose(c||a),f=ot,h!==null){let ft=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Rt=!1;ft.length!==L.cameras.length&&(L.cameras.length=0,Rt=!0);for(let bt=0;bt<ft.length;bt++){let Ht=ft[bt],Yt=null;if(u!==null)Yt=u.getViewport(Ht);else{let Q=d.getViewSubImage(p,Ht);Yt=Q.viewport,bt===0&&(t.setRenderTargetTextures(y,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(y))}let Z=B[bt];Z===void 0&&(Z=new un,Z.layers.enable(bt),Z.viewport=new be,B[bt]=Z),Z.matrix.fromArray(Ht.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Ht.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),bt===0&&(L.matrix.copy(Z.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Rt===!0&&L.cameras.push(Z)}let gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let bt=d.getDepthInformation(ft[0]);bt&&bt.isValid&&bt.texture&&g.init(bt,i.renderState)}if(gt&&gt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let bt=0;bt<ft.length;bt++){let Ht=ft[bt].camera;if(Ht){let Yt=m[Ht];Yt||(Yt=new Or,m[Ht]=Yt);let Z=d.getCameraImage(Ht);Yt.sourceTexture=Z}}}}for(let ft=0;ft<w.length;ft++){let Rt=S[ft],gt=w[ft];Rt!==null&&gt!==void 0&&gt.update(Rt,ot,c||a)}G&&G(J,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),f=null}let dt=new Jd;dt.setAnimationLoop(K),this.setAnimationLoop=function(J){G=J},this.dispose=function(){}}},Ov=new Qt,af=new se;af.set(-1,0,0,0,1,0,0,0,1);function Bv(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,vh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,M,_,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&u(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),f(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),_=M.envMap,y=M.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(af),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zv(s,t,e,n){let i={},r={};function a(M,_){let y=_.program;n.uniformBlockBinding(M,y,i[M.id])}function o(M,_){let y=i[M.id];y===void 0&&(f(M),y=l(M),i[M.id]=y,M.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(M,w);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let _=s.createBuffer(),y=M.__size,w=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(M){let _=i[M.id],y=M.uniforms,w=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,x=y.length;S<x;S++){let b=y[S];if(Array.isArray(b))for(let I=0,E=b.length;I<E;I++)h(b[I],S,I,w);else h(b,S,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,_,y,w){if(p(M,_,y,w)===!0){let S=M.__offset,x=M.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let E=x[I],F=v(E,!0);d(E,M.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,M.__data)}}function d(M,_,y){typeof M=="number"||typeof M=="boolean"?_[y]=M:M.isMatrix3?(_[y]=M.elements[0],_[y+1]=M.elements[1],_[y+2]=M.elements[2],_[y+3]=0,_[y+4]=M.elements[3],_[y+5]=M.elements[4],_[y+6]=M.elements[5],_[y+7]=0,_[y+8]=M.elements[6],_[y+9]=M.elements[7],_[y+10]=M.elements[8],_[y+11]=0):ArrayBuffer.isView(M)?_.set(M.subarray(0,_.length-y),y):M.toArray(_,y)}function p(M,_,y,w){let S=M.value,x=_+"_"+y;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let b=w[x],I=!1;for(let E=0;E<S.length;E++)u(S[E],b,E)===!0&&(I=!0);return I}return u(S,w,x)}function u(M,_,y){if(_[y]===void 0)return typeof M=="number"||typeof M=="boolean"?_[y]=M:ArrayBuffer.isView(M)?_[y]=M.slice():_[y]=M.clone(),!0;{let w=_[y];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return _[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function f(M){let _=M.uniforms,y=0,w=16;for(let x=0,b=_.length;x<b;x++){let I=Array.isArray(_[x])?_[x]:[_[x]];for(let E=0,F=I.length;E<F;E++){let B=I[E],L=Array.isArray(B.value)?B.value:[B.value],T=Array.isArray(_[x])||Array.isArray(B.value),O=y;for(let k=0,U=L.length;k<U;k++){let N=L[k],q=v(N,T),G=y%w,K=G%q.boundary,dt=G+K;y+=K,dt!==0&&w-dt<q.storage&&(y+=w-dt),k===0&&(O=y),y+=q.storage}let z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new z((y-O)/Float32Array.BYTES_PER_ELEMENT),B.__offset=O}}let S=y%w;return S>0&&(y+=w-S),M.__size=y,M.__cache={},this}function v(M,_){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",M),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(M){let _=M.target;_.removeEventListener("dispose",g),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:o,dispose:m}}var kv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function Vv(){return hi===null&&(hi=new bi(kv,16,16,$i,In),hi.name="DFG_LUT",hi.minFilter=Oe,hi.magFilter=Oe,hi.wrapS=An,hi.wrapT=An,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Nl=class{constructor(t={}){let{canvas:e=gd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Be}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let v=u,g=new Set([$o,Jo,Zo]),m=new Set([Be,Pn,Zs,ds,qo,Yo]),M=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,F=!1,B=null,L=null,T=null,O=null;this._outputColorSpace=hn;let z=0,k=0,U=null,N=-1,q=null,G=new be,K=new be,dt=null,J=new de(0),ot=0,ft=e.width,Rt=e.height,gt=1,Dt=null,re=null,bt=new be(0,0,ft,Rt),Ht=new be(0,0,ft,Rt),Yt=!1,Z=new Ti,Q=new bo,at=!1,St=!1,mt=new Qt,Vt=new H,kt=new be,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function le(){return U===null?gt:1}let W=n;function Ae(R,X){return e.getContext(R,X)}let ae,fe,_t,Ce,Bt,Zt,D,A,$,ct,rt,yt,vt,tt,st,At,Ot,V,nt,ut,Mt,wt,Pt;try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",It,!1),W===null){let X="webgl2";if(W=Ae(X,R),W===null)throw Ae(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(R){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Kt("WebGLRenderer: "+R.message),R}function qt(){ae=new jg(W),ae.init(),Mt=new Dv(W,ae),fe=new Vg(W,ae,t,Mt),_t=new Lv(W,ae),fe.reversedDepthBuffer&&p&&_t.buffers.depth.setReversed(!0),L=W.createFramebuffer(),T=W.createFramebuffer(),O=W.createFramebuffer(),Ce=new ex(W),Bt=new vv,Zt=new Nv(W,ae,_t,Bt,fe,Mt,Ce),D=new Kg(E),A=new tm(W),wt=new zg(W,A),$=new Qg(W,A,Ce,wt),ct=new ix(W,$,A,wt,Ce),V=new nx(W,fe,Zt),st=new Gg(Bt),rt=new xv(E,D,ae,fe,wt,st),yt=new Bv(E,Bt),vt=new yv,tt=new Av(ae),Ot=new Bg(E,D,_t,ct,f,l),At=new Iv(E,ct,fe),Pt=new zv(W,Ce,fe,_t),nt=new kg(W,ae,Ce),ut=new tx(W,ae,Ce),Ce.programs=rt.programs,E.capabilities=fe,E.extensions=ae,E.properties=Bt,E.renderLists=vt,E.shadowMap=At,E.state=_t,E.info=Ce}v!==Be&&(I=new rx(v,e.width,e.height,o,i,r));let lt=new Lh(E,W);this.xr=lt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let R=ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(R){R===void 0||R===gt||(gt=R,this.setSize(ft,Rt,!1))},this.getSize=function(R){return R.set(ft,Rt)},this.setSize=function(R,X,et=!0){if(lt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=R,Rt=X,e.width=Math.floor(R*gt),e.height=Math.floor(X*gt),et===!0&&(e.style.width=R+"px",e.style.height=X+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(ft*gt,Rt*gt).floor()},this.setDrawingBufferSize=function(R,X,et){ft=R,Rt=X,gt=et,e.width=Math.floor(R*et),e.height=Math.floor(X*et),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(v===Be){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(G)},this.getViewport=function(R){return R.copy(bt)},this.setViewport=function(R,X,et,C){R.isVector4?bt.set(R.x,R.y,R.z,R.w):bt.set(R,X,et,C),_t.viewport(G.copy(bt).multiplyScalar(le()).round())},this.getScissor=function(R){return R.copy(Ht)},this.setScissor=function(R,X,et,C){R.isVector4?Ht.set(R.x,R.y,R.z,R.w):Ht.set(R,X,et,C),_t.scissor(K.copy(Ht).multiplyScalar(le()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(R){_t.setScissorTest(Yt=R)},this.setOpaqueSort=function(R){Dt=R},this.setTransparentSort=function(R){re=R},this.getClearColor=function(R){return R.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,et=!0){let C=0;if(R){let P=!1;if(U!==null){let Y=U.texture.format;P=g.has(Y)}if(P){let Y=U.texture.type,j=m.has(Y),it=Ot.getClearColor(),ht=Ot.getClearAlpha(),xt=it.r,pt=it.g,Nt=it.b;j?(M[0]=xt,M[1]=pt,M[2]=Nt,M[3]=ht,W.clearBufferuiv(W.COLOR,0,M)):(_[0]=xt,_[1]=pt,_[2]=Nt,_[3]=ht,W.clearBufferiv(W.COLOR,0,_))}else C|=W.COLOR_BUFFER_BIT}X&&(C|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(C|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&W.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),B=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),I!==null&&I.dispose(),Ot.dispose(),vt.dispose(),tt.dispose(),Zt.dispose(),Bt.dispose(),D.dispose(),ct.dispose(),$.dispose(),wt.dispose(),Pt.dispose(),rt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",wa),lt.removeEventListener("sessionend",Ta),gi.stop()};function ne(R){R.preventDefault(),mh("WebGLRenderer: Context Lost."),F=!0}function Xt(){mh("WebGLRenderer: Context Restored."),F=!1;let R=Ce.autoReset,X=At.enabled,et=At.autoUpdate,C=At.needsUpdate,P=At.type;qt(),Ce.autoReset=R,At.enabled=X,At.autoUpdate=et,At.needsUpdate=C,At.type=P}function It(R){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function zt(R){let X=R.target;X.removeEventListener("dispose",zt),De(X)}function De(R){ke(R),Bt.remove(R)}function ke(R){let X=Bt.get(R).programs;X!==void 0&&(X.forEach(function(et){rt.releaseProgram(et)}),(R.isShaderMaterial||R.isNodeMaterial)&&rt.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,et,C,P,Y){X===null&&(X=te);let j=P.isMesh&&P.matrixWorld.determinantAffine()<0,it=fr(R,X,et,C,P);_t.setMaterial(C,j);let ht=et.index,xt=1;if(C.wireframe===!0){if(ht=$.getWireframeAttribute(et),ht===void 0)return;xt=2}let pt=et.drawRange,Nt=et.attributes.position,Tt=pt.start*xt,ie=(pt.start+pt.count)*xt;Y!==null&&(Tt=Math.max(Tt,Y.start*xt),ie=Math.min(ie,(Y.start+Y.count)*xt)),ht!==null?(Tt=Math.max(Tt,0),ie=Math.min(ie,ht.count)):Nt!=null&&(Tt=Math.max(Tt,0),ie=Math.min(ie,Nt.count));let Re=ie-Tt;if(Re<0||Re===1/0)return;wt.setup(P,C,it,et,ht);let we,Me=nt;if(ht!==null&&(we=A.get(ht),Me=ut,Me.setIndex(we)),P.isMesh)C.wireframe===!0?(_t.setLineWidth(C.wireframeLinewidth*le()),Me.setMode(W.LINES)):Me.setMode(W.TRIANGLES);else if(P.isLine){let je=C.linewidth;je===void 0&&(je=1),_t.setLineWidth(je*le()),P.isLineSegments?Me.setMode(W.LINES):P.isLineLoop?Me.setMode(W.LINE_LOOP):Me.setMode(W.LINE_STRIP)}else P.isPoints?Me.setMode(W.POINTS):P.isSprite&&Me.setMode(W.TRIANGLES);if(P.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Me.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let je=P._multiDrawStarts,Gt=P._multiDrawCounts,Ze=P._multiDrawCount,me=ht?A.get(ht).bytesPerElement:1,Bn=Bt.get(C).currentProgram.getUniforms();for(let Xe=0;Xe<Ze;Xe++)Bn.setValue(W,"_gl_DrawID",Xe),Me.render(je[Xe]/me,Gt[Xe])}else if(P.isInstancedMesh)Me.renderInstances(Tt,Re,P.count);else if(et.isInstancedBufferGeometry){let je=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Gt=Math.min(et.instanceCount,je);Me.renderInstances(Tt,Re,Gt)}else Me.render(Tt,Re)};function _s(R,X,et,C){B!==null&&R.isNodeMaterial&&B.setObject(C,R),at===!0&&st.setState(R,et,!1),R.transparent===!0&&R.side===pe&&R.forceSinglePass===!1?(R.side=nn,R.needsUpdate=!0,ti(R,X,C),R.side=oi,R.needsUpdate=!0,ti(R,X,C),R.side=pe):ti(R,X,C)}this.compile=function(R,X,et=null){et===null&&(et=R),B!==null&&B.renderStart(R,X,et),S=tt.get(et),S.init(X),b.push(S),et.traverseVisible(function(P){P.isLight&&P.layers.test(X.layers)&&(S.pushLight(P),P.castShadow&&S.pushShadow(P))}),R!==et&&R.traverseVisible(function(P){P.isLight&&P.layers.test(X.layers)&&(S.pushLight(P),P.castShadow&&S.pushShadow(P))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),St=this.localClippingEnabled,at=st.init(this.clippingPlanes,St),at===!0&&st.setGlobalState(this.clippingPlanes,X),B!==null&&At.render(S.state.shadowsArray,et,X);let C=new Set;return R.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let Y=P.material;if(Y)if(Array.isArray(Y))for(let j=0;j<Y.length;j++){let it=Y[j];_s(it,et,X,P),C.add(it)}else _s(Y,et,X,P),C.add(Y)}),S=b.pop(),B!==null&&B.renderEnd(),C},this.compileAsync=function(R,X,et=null){let C=this.compile(R,X,et);return new Promise(P=>{function Y(){if(C.forEach(function(j){let ht=Bt.get(j).currentProgram;(ht===void 0||ht.isReady())&&C.delete(j)}),C.size===0){P(R);return}setTimeout(Y,10)}ae.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let hr=null;function rc(R){hr&&hr(R)}function wa(){gi.stop()}function Ta(){gi.start()}let gi=new Jd;gi.setAnimationLoop(rc),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(R){hr=R,lt.setAnimationLoop(R),R===null?gi.stop():gi.start()},lt.addEventListener("sessionstart",wa),lt.addEventListener("sessionend",Ta),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(R,X);let et=lt.enabled===!0&&lt.isPresenting===!0,C=I!==null&&(U===null||et)&&I.begin(E,U);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(X),X=lt.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,X,U),S=tt.get(R,b.length),S.init(X),S.state.textureUnits=Zt.getTextureUnits(),b.push(S),mt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Q.setFromArrayCamera(X):Z.setFromProjectionMatrix(mt,Fn,X.reversedDepth),St=this.localClippingEnabled,at=st.init(this.clippingPlanes,St),w=vt.get(R,x.length),w.init(),x.push(w),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let j=E.xr.getDepthSensingMesh();j!==null&&ur(j,X,-1/0,E.sortObjects)}ur(R,X,0,E.sortObjects),w.finish(),B!==null&&B.updateLights(S.state.lightsArray),E.sortObjects===!0&&w.sort(Dt,re),ee=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ee&&Ot.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),at===!0&&st.beginShadows();let P=S.state.shadowsArray;if(At.render(P,R,X),at===!0&&st.endShadows(),(C&&I.hasRenderPass())===!1){let j=w.opaque,it=w.transmissive;if(S.setupLights(),X.isArrayCamera){let ht=X.cameras;if(it.length>0)for(let xt=0,pt=ht.length;xt<pt;xt++){let Nt=ht[xt];Ea(j,it,R,Nt)}ee&&Ot.render(R);for(let xt=0,pt=ht.length;xt<pt;xt++){let Nt=ht[xt];Aa(w,R,Nt,Nt.viewport)}}else it.length>0&&Ea(j,it,R,X),ee&&Ot.render(R),Aa(w,R,X)}U!==null&&k===0&&(Zt.updateMultisampleRenderTarget(U),Zt.updateRenderTargetMipmap(U)),C&&I.end(E),R.isScene===!0&&R.onAfterRender(E,R,X),wt.resetDefaultState(),N=-1,q=null,b.pop(),b.length>0?(S=b[b.length-1],Zt.setTextureUnits(S.state.textureUnits),at===!0&&st.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,B!==null&&B.renderEnd()};function ur(R,X,et,C){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)et=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let j=X.isArrayCamera?Q:Z;if(!R.frustumCulled||R.intersectsFrustum(j)){C&&kt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(mt);let it=ct.update(R),ht=R.material;ht.visible&&w.push(R,it,ht,et,kt.z,null,X)}}else if(R.isMesh||R.isLine||R.isPoints){let j=X.isArrayCamera?Q:Z;if(!R.frustumCulled||R.intersectsFrustum(j)){let it=ct.update(R),ht=R.material;if(C&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),kt.copy(R.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),kt.copy(it.boundingSphere.center)),kt.applyMatrix4(R.matrixWorld).applyMatrix4(mt)),Array.isArray(ht)){let xt=it.groups;for(let pt=0,Nt=xt.length;pt<Nt;pt++){let Tt=xt[pt],ie=ht[Tt.materialIndex];ie&&ie.visible&&w.push(R,it,ie,et,kt.z,Tt,X)}}else ht.visible&&w.push(R,it,ht,et,kt.z,null,X)}}}let Y=R.children;for(let j=0,it=Y.length;j<it;j++)ur(Y[j],X,et,C)}function Aa(R,X,et,C){let{opaque:P,transmissive:Y,transparent:j}=R;S.setupLightsView(et),at===!0&&st.setGlobalState(E.clippingPlanes,et),C&&_t.viewport(G.copy(C)),P.length>0&&Ni(P,X,et),Y.length>0&&Ni(Y,X,et),j.length>0&&Ni(j,X,et),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Ea(R,X,et,C){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[C.id]===void 0){let Tt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[C.id]=new en(1,1,{generateMipmaps:!0,type:Tt?In:Be,minFilter:_n,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Y=S.state.transmissionRenderTarget[C.id],j=C.viewport||G;Y.setSize(j.z*E.transmissionResolutionScale,j.w*E.transmissionResolutionScale);let it=E.getRenderTarget(),ht=E.getActiveCubeFace(),xt=E.getActiveMipmapLevel();E.setRenderTarget(Y),E.getClearColor(J),ot=E.getClearAlpha(),ot<1&&E.setClearColor(16777215,.5),E.clear(),ee&&Ot.render(et);let pt=E.toneMapping;E.toneMapping=li;let Nt=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),S.setupLightsView(C),at===!0&&st.setGlobalState(E.clippingPlanes,C),Ni(R,et,C),Zt.updateMultisampleRenderTarget(Y),Zt.updateRenderTargetMipmap(Y),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let ie=0,Re=X.length;ie<Re;ie++){let we=X[ie],{object:Me,geometry:je,material:Gt,group:Ze}=we;if(Gt.side===pe&&Me.layers.test(C.layers)){let me=Gt.side;Gt.side=nn,Gt.needsUpdate=!0,dr(Me,et,C,je,Gt,Ze),Gt.side=me,Gt.needsUpdate=!0,Tt=!0}}Tt===!0&&(Zt.updateMultisampleRenderTarget(Y),Zt.updateRenderTargetMipmap(Y))}E.setRenderTarget(it,ht,xt),E.setClearColor(J,ot),Nt!==void 0&&(C.viewport=Nt),E.toneMapping=pt}function Ni(R,X,et){let C=X.isScene===!0?X.overrideMaterial:null;for(let P=0,Y=R.length;P<Y;P++){let j=R[P],{object:it,geometry:ht,group:xt}=j,pt=j.material;pt.allowOverride===!0&&C!==null&&(pt=C),it.layers.test(et.layers)&&dr(it,X,et,ht,pt,xt)}}function dr(R,X,et,C,P,Y){B!==null&&P.isNodeMaterial&&B.setObject(R,P),R.onBeforeRender(E,X,et,C,P,Y),R.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),P.onBeforeRender(E,X,et,C,R,Y),P.transparent===!0&&P.side===pe&&P.forceSinglePass===!1?(P.side=nn,P.needsUpdate=!0,E.renderBufferDirect(et,X,C,P,R,Y),P.side=oi,P.needsUpdate=!0,E.renderBufferDirect(et,X,C,P,R,Y),P.side=pe):E.renderBufferDirect(et,X,C,P,R,Y),R.onAfterRender(E,X,et,C,P,Y)}function Di(R){let X=0;for(let et of R)et.texture!==null&&X++;return X}function ti(R,X,et){X.isScene!==!0&&(X=te);let C=Bt.get(R),P=S.state.lights,Y=S.state.shadowsArray,j=P.state.version,it=rt.getParameters(R,P.state,Y,X,et,S.state.lightProbeGridArray),ht=rt.getProgramCacheKey(it),xt=C.programs;C.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,C.fog=X.fog;let pt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;C.envMap=D.get(R.envMap||C.environment,pt),C.envMapRotation=C.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,xt===void 0&&(R.addEventListener("dispose",zt),xt=new Map,C.programs=xt,C.programVariants=new Map);let Nt=xt.get(ht);if(Nt!==void 0){if(C.currentProgram===Nt&&C.lightsStateVersion===j)return Ui(R,it),Nt}else it.uniforms=rt.getUniforms(R),B!==null&&R.isNodeMaterial&&B.build(R,et,it),R.onBeforeCompile(it,E),Nt=rt.acquireProgram(it,ht),xt.set(ht,Nt),C.uniforms=it.uniforms;let Tt=C.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Tt.clippingPlanes=st.uniform),Ui(R,it),C.needsLights=Ms(R),C.lightsStateVersion=j,C.needsLights&&(Tt.ambientLightColor.value=P.state.ambient,Tt.sunLights.value=P.state.sun,Tt.sunLightShadows.value=P.state.sunShadow,Tt.directionalLights.value=P.state.directional,Tt.directionalLightShadows.value=P.state.directionalShadow,Tt.spotLights.value=P.state.spot,Tt.spotLightShadows.value=P.state.spotShadow,Tt.rectAreaLights.value=P.state.rectArea,Tt.ltc_1.value=P.state.rectAreaLTC1,Tt.ltc_2.value=P.state.rectAreaLTC2,Tt.pointLights.value=P.state.point,Tt.pointLightShadows.value=P.state.pointShadow,Tt.hemisphereLights.value=P.state.hemi,Tt.sunShadowMatrix.value=P.state.sunShadowMatrix,Tt.sunShadowCascade.value=P.state.sunShadowCascade,Tt.directionalShadowMatrix.value=P.state.directionalShadowMatrix,Tt.spotLightMatrix.value=P.state.spotLightMatrix,Tt.spotLightMap.value=P.state.spotLightMap,Tt.pointShadowMatrix.value=P.state.pointShadowMatrix),C.numLightProbeGrids=Di(S.state.lightProbeGridArray),C.currentProgram=Nt,C.uniformsList=null,Nt}function ac(R,X,et,C,P){let Y=Bt.get(R),j=Y.currentProgram.id+","+C+","+P,it=Y.programVariants.get(j);return it===void 0?(it=ti(R,X,et),Y.programVariants.set(j,it)):(Y.currentProgram=it,Y.uniformsList=null,Y.outputColorSpace=C,Y.toneMapping=P),it}function ys(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=Ks.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Ui(R,X){let et=Bt.get(R);et.outputColorSpace=X.outputColorSpace,et.batching=X.batching,et.batchingColor=X.batchingColor,et.instancing=X.instancing,et.instancingColor=X.instancingColor,et.instancingMorph=X.instancingMorph,et.skinning=X.skinning,et.morphTargets=X.morphTargets,et.morphNormals=X.morphNormals,et.morphColors=X.morphColors,et.morphTargetsCount=X.morphTargetsCount,et.numClippingPlanes=X.numClippingPlanes,et.numIntersection=X.numClipIntersection,et.vertexAlphas=X.vertexAlphas,et.vertexTangents=X.vertexTangents,et.toneMapping=X.toneMapping}function fr(R,X,et,C,P){X.isScene!==!0&&(X=te),Zt.resetTextureUnits();let Y=X.fog,j=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,it=U===null?E.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ge.workingColorSpace,ht=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,xt=D.get(C.envMap||j,ht),pt=C.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Nt=!!et.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),Tt=!!et.morphAttributes.position,ie=!!et.morphAttributes.normal,Re=!!et.morphAttributes.color,we=li;C.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(we=E.toneMapping);let Me=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,je=Me!==void 0?Me.length:0,Gt=Bt.get(C),Ze=S.state.lights;if(at===!0&&(St===!0||R!==q)){let Pe=R===q&&C.id===N;st.setState(C,R,Pe)}let me=!1,Bn=!1;C.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Ze.state.version||P.isBatchedMesh&&Gt.batching===!1||!P.isBatchedMesh&&Gt.batching===!0||P.isBatchedMesh&&Gt.batchingColor===!0&&P._colorsTexture===null||P.isBatchedMesh&&Gt.batchingColor===!1&&P._colorsTexture!==null||P.isInstancedMesh&&Gt.instancing===!1||!P.isInstancedMesh&&Gt.instancing===!0||P.isSkinnedMesh&&Gt.skinning===!1||!P.isSkinnedMesh&&Gt.skinning===!0||P.isInstancedMesh&&Gt.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&Gt.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&Gt.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&Gt.instancingMorph===!1&&P.morphTexture!==null||Gt.envMap!==xt||C.fog===!0&&Gt.fog!==Y||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==st.numPlanes||Gt.numIntersection!==st.numIntersection)||Gt.vertexAlphas!==pt||Gt.vertexTangents!==Nt||Gt.morphTargets!==Tt||Gt.morphNormals!==ie||Gt.morphColors!==Re||Gt.morphTargetsCount!==je||Gt.numLightProbeGrids!==Di(S.state.lightProbeGridArray)?me=!0:(Gt.outputColorSpace!==it||Gt.toneMapping!==we)&&(Bn=!0):(me=!0,Gt.__version=C.version);let Xe=Gt.currentProgram;(me===!0||Bn===!0)&&(Xe=Bn===!0?ac(C,X,P,it,we):ti(C,X,P),B&&C.isNodeMaterial&&B.onUpdateProgram(C,Xe,Gt));let Ca=!1,Fi=!1,Qi=!1,_e=Xe.getUniforms(),Qe=Gt.uniforms;if(_t.useProgram(Xe.program)&&(Ca=!0,Fi=!0,Qi=!0),C.id!==N&&(N=C.id,Fi=!0),Ca||q!==R){_t.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),_e.setValue(W,"projectionMatrix",R.projectionMatrix),_e.setValue(W,"viewMatrix",R.matrixWorldInverse);let Je=_e.map.cameraPosition;Je!==void 0&&Je.setValue(W,Vt.setFromMatrixPosition(R.matrixWorld)),fe.logarithmicDepthBuffer&&_e.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&_e.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),q!==R&&(q=R,Fi=!0,Qi=!0)}if(Gt.needsLights&&(Ze.state.sunShadowMap.length>0&&_e.setValue(W,"sunShadowMap",Ze.state.sunShadowMap,Zt),Ze.state.directionalShadowMap.length>0&&_e.setValue(W,"directionalShadowMap",Ze.state.directionalShadowMap,Zt),Ze.state.spotShadowMap.length>0&&_e.setValue(W,"spotShadowMap",Ze.state.spotShadowMap,Zt),Ze.state.pointShadowMap.length>0&&_e.setValue(W,"pointShadowMap",Ze.state.pointShadowMap,Zt)),P.isSkinnedMesh){_e.setOptional(W,P,"bindMatrix"),_e.setOptional(W,P,"bindMatrixInverse");let Pe=P.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),_e.setValue(W,"boneTexture",Pe.boneTexture,Zt))}P.isBatchedMesh&&(_e.setOptional(W,P,"batchingTexture"),_e.setValue(W,"batchingTexture",P._matricesTexture,Zt),_e.setOptional(W,P,"batchingIdTexture"),_e.setValue(W,"batchingIdTexture",P._indirectTexture,Zt),_e.setOptional(W,P,"batchingColorTexture"),P._colorsTexture!==null&&_e.setValue(W,"batchingColorTexture",P._colorsTexture,Zt));let zn=et.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&V.update(P,et,Xe),(Fi||Gt.receiveShadow!==P.receiveShadow)&&(Gt.receiveShadow=P.receiveShadow,_e.setValue(W,"receiveShadow",P.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&X.environment!==null&&(Qe.envMapIntensity.value=X.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=Vv()),Fi){if(_e.setValue(W,"toneMappingExposure",E.toneMappingExposure),Gt.needsLights&&oc(Qe,Qi),Y&&C.fog===!0&&yt.refreshFogUniforms(Qe,Y),yt.refreshMaterialUniforms(Qe,C,gt,Rt,S.state.transmissionRenderTarget[R.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Pe=y,Je=0;for(let ei of S.state.lightProbeGridArray)ei.texture!==null&&(Pe.textures[Je]=ei.texture,Pe.min[Je]=ei.boundingBox.min,Pe.max[Je]=ei.boundingBox.max,Pe.resolution[Je]=ei.resolution,Pe.intensity[Je]=ei.intensity,Je++);for(let ei in Pe)Pe[ei].length=Je;Qe.probesSH.value=Pe.textures,Qe.probesMin.value=Pe.min,Qe.probesMax.value=Pe.max,Qe.probesResolution.value=Pe.resolution,Qe.probesIntensity.value=Pe.intensity}Ks.upload(W,ys(Gt),Qe,Zt)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(Ks.upload(W,ys(Gt),Qe,Zt),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&_e.setValue(W,"center",P.center),_e.setValue(W,"modelViewMatrix",P.modelViewMatrix),_e.setValue(W,"normalMatrix",P.normalMatrix),_e.setValue(W,"modelMatrix",P.matrixWorld),C.uniformsGroups!==void 0){let Pe=C.uniformsGroups;for(let Je=0,ei=Pe.length;Je<ei;Je++){let nu=Pe[Je];Pt.update(nu,Xe),Pt.bind(nu,Xe)}}return Xe}function oc(R,X){R.ambientLightColor.needsUpdate=X,R.sunLights.needsUpdate=X,R.sunLightShadows.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function Ms(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(R,X,et){let C=Bt.get(R);C.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),Bt.get(R.texture).__webglTexture=X,Bt.get(R.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:et,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){let et=Bt.get(R);et.__webglFramebuffer=X,et.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,et=0){U=R,z=X,k=et;let C=null,P=!1,Y=!1;if(R){let it=Bt.get(R);if(it.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(W.FRAMEBUFFER,it.__webglFramebuffer),G.copy(R.viewport),K.copy(R.scissor),dt=R.scissorTest,_t.viewport(G),_t.scissor(K),_t.setScissorTest(dt),N=-1;return}else if(it.__webglFramebuffer===void 0)Zt.setupRenderTarget(R);else if(it.__hasExternalTextures)Zt.rebindTextures(R,Bt.get(R.texture).__webglTexture,Bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let pt=R.depthTexture;if(it.__boundDepthTexture!==pt){if(pt!==null&&Bt.has(pt)&&(R.width!==pt.image.width||R.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(R)}}let ht=R.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(Y=!0);let xt=Bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(xt[X])?C=xt[X][et]:C=xt[X],P=!0):R.samples>0&&Zt.useMultisampledRTT(R)===!1?C=Bt.get(R).__webglMultisampledFramebuffer:Array.isArray(xt)?C=xt[et]:C=xt,G.copy(R.viewport),K.copy(R.scissor),dt=R.scissorTest}else G.copy(bt).multiplyScalar(gt).round(),K.copy(Ht).multiplyScalar(gt).round(),dt=Yt;if(et!==0&&(C=L),_t.bindFramebuffer(W.FRAMEBUFFER,C)&&_t.drawBuffers(R,C),_t.viewport(G),_t.scissor(K),_t.setScissorTest(dt),P){let it=Bt.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,it.__webglTexture,et)}else if(Y){let it=X;for(let ht=0;ht<R.textures.length;ht++){let xt=Bt.get(R.textures[ht]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+ht,xt.__webglTexture,et,it)}}else if(R!==null&&et!==0){let it=Bt.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,it.__webglTexture,et)}N=-1};function pr(R){let X=Bt.get(R);return(X.__readFormat!==R.format||X.__readType!==R.type)&&(X.__readFormat=R.format,X.__readType=R.type,X.__formatReadable=fe.textureFormatReadable(R.format),X.__typeReadable=fe.textureTypeReadable(R.type)),X}this.readRenderTargetPixels=function(R,X,et,C,P,Y,j,it=0){if(!(R&&R.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&j!==void 0&&(ht=ht[j]),Array.isArray(ht)&&(ht=ht[0]),ht){let xt=_t.getBoundFramebuffer(W.READ_FRAMEBUFFER);_t.bindFramebuffer(W.READ_FRAMEBUFFER,ht);try{let pt=R.textures[it],Nt=pt.format,Tt=pt.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+it);let ie=pr(pt);if(ie.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-C&&et>=0&&et<=R.height-P&&W.readPixels(X,et,C,P,Mt.convert(Nt),Mt.convert(Tt),Y)}finally{_t.bindFramebuffer(W.READ_FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(R,X,et,C,P,Y,j,it=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&j!==void 0&&(ht=ht[j]),Array.isArray(ht)&&(ht=ht[0]),ht)if(X>=0&&X<=R.width-C&&et>=0&&et<=R.height-P){let xt=_t.getBoundFramebuffer(W.READ_FRAMEBUFFER);_t.bindFramebuffer(W.READ_FRAMEBUFFER,ht);let pt=R.textures[it],Nt=pt.format,Tt=pt.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+it);let ie=pr(pt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Re),W.bufferData(W.PIXEL_PACK_BUFFER,Y.byteLength,W.STREAM_READ),W.readPixels(X,et,C,P,Mt.convert(Nt),Mt.convert(Tt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(W.READ_FRAMEBUFFER,xt);let we=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await vd(W,we,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Re),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Y),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Re),W.deleteSync(we),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,et=0){let C=Math.pow(2,-et),P=Math.floor(R.image.width*C),Y=Math.floor(R.image.height*C),j=X!==null?X.x:0,it=X!==null?X.y:0;Zt.setTexture2D(R,0),_t.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,et,0,0,j,it,P,Y),_t.unbindTexture()},this.copyTextureToTexture=function(R,X,et=null,C=null,P=0,Y=0){let j,it,ht,xt,pt,Nt,Tt,ie,Re,we=R.isCompressedTexture?R.mipmaps[Y]:R.image;if(et!==null)j=et.max.x-et.min.x,it=et.max.y-et.min.y,ht=et.isBox3?et.max.z-et.min.z:1,xt=et.min.x,pt=et.min.y,Nt=et.isBox3?et.min.z:0;else{let _e=Math.pow(2,-P);j=Math.floor(R.width*_e),it=Math.floor(R.height*_e),R.isDataArrayTexture?ht=we.depth:R.isData3DTexture?ht=Math.floor(we.depth*_e):ht=1,xt=0,pt=0,Nt=0}C!==null?(Tt=C.x,ie=C.y,Re=C.z):(Tt=0,ie=0,Re=0);let Me=Mt.convert(X.format),je=Mt.convert(X.type),Gt;X.isData3DTexture?(Zt.setTexture3D(X,0),Gt=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Zt.setTexture2DArray(X,0),Gt=W.TEXTURE_2D_ARRAY):(Zt.setTexture2D(X,0),Gt=W.TEXTURE_2D),_t.activeTexture(W.TEXTURE0),_t.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),_t.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),_t.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);let Ze=_t.getParameter(W.UNPACK_ROW_LENGTH),me=_t.getParameter(W.UNPACK_IMAGE_HEIGHT),Bn=_t.getParameter(W.UNPACK_SKIP_PIXELS),Xe=_t.getParameter(W.UNPACK_SKIP_ROWS),Ca=_t.getParameter(W.UNPACK_SKIP_IMAGES);_t.pixelStorei(W.UNPACK_ROW_LENGTH,we.width),_t.pixelStorei(W.UNPACK_IMAGE_HEIGHT,we.height),_t.pixelStorei(W.UNPACK_SKIP_PIXELS,xt),_t.pixelStorei(W.UNPACK_SKIP_ROWS,pt),_t.pixelStorei(W.UNPACK_SKIP_IMAGES,Nt);let Fi=R.isDataArrayTexture||R.isData3DTexture,Qi=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){let _e=Bt.get(R),Qe=Bt.get(X),zn=Bt.get(_e.__renderTarget),Pe=Bt.get(Qe.__renderTarget);_t.bindFramebuffer(W.READ_FRAMEBUFFER,zn.__webglFramebuffer),_t.bindFramebuffer(W.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Je=0;Je<ht;Je++)Fi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.get(R).__webglTexture,P,Nt+Je),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.get(X).__webglTexture,Y,Re+Je)),W.blitFramebuffer(xt,pt,xt+j,pt+it,Tt,ie,Tt+j,ie+it,W.DEPTH_BUFFER_BIT,W.NEAREST);_t.bindFramebuffer(W.READ_FRAMEBUFFER,null),_t.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(P!==0||R.isRenderTargetTexture||Bt.has(R)){let _e=Bt.get(R),Qe=Bt.get(X);_t.bindFramebuffer(W.READ_FRAMEBUFFER,T),_t.bindFramebuffer(W.DRAW_FRAMEBUFFER,O);for(let zn=0;zn<ht;zn++)Fi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,_e.__webglTexture,P,Nt+zn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,_e.__webglTexture,P),Qi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Qe.__webglTexture,Y,Re+zn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Qe.__webglTexture,Y),P!==0?W.blitFramebuffer(xt,pt,xt+j,pt+it,Tt,ie,Tt+j,ie+it,W.COLOR_BUFFER_BIT,W.NEAREST):Qi?W.copyTexSubImage3D(Gt,Y,Tt,ie,Re+zn,xt,pt,j,it):W.copyTexSubImage2D(Gt,Y,Tt,ie,xt,pt,j,it);_t.bindFramebuffer(W.READ_FRAMEBUFFER,null),_t.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Qi?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Gt,Y,Tt,ie,Re,j,it,ht,Me,je,we.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(Gt,Y,Tt,ie,Re,we.width,we.height,ht,Me,we.data):W.texSubImage3D(Gt,Y,Tt,ie,Re,j,it,ht,Me,je,we):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Y,Tt,ie,j,it,Me,je,we.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Y,Tt,ie,we.width,we.height,Me,we.data):W.texSubImage2D(W.TEXTURE_2D,Y,Tt,ie,j,it,Me,je,we);_t.pixelStorei(W.UNPACK_ROW_LENGTH,Ze),_t.pixelStorei(W.UNPACK_IMAGE_HEIGHT,me),_t.pixelStorei(W.UNPACK_SKIP_PIXELS,Bn),_t.pixelStorei(W.UNPACK_SKIP_ROWS,Xe),_t.pixelStorei(W.UNPACK_SKIP_IMAGES,Ca),Y===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&W.generateMipmap(Gt),_t.unbindTexture()},this.initRenderTarget=function(R){Bt.get(R).__webglFramebuffer===void 0&&Zt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Zt.setTextureCube(R,0):R.isData3DTexture?Zt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Zt.setTexture2DArray(R,0):Zt.setTexture2D(R,0),_t.unbindTexture()},this.resetState=function(){z=0,k=0,U=null,_t.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};function Uh(s){return new Promise((t,e)=>{let n=document.createElement("script"),i=s.replace(".","-");n.src=`./data/${i}.js`,n.onerror=()=>e(new Error(s+" did not arrive")),n.onload=()=>{let r=window.SKI[i];delete window.SKI[i];let a=atob(r),o=new Uint8Array(a.length);for(let l=0;l<o.length;l++)o[l]=a.charCodeAt(l);n.remove(),t(o)},document.head.append(n)})}async function Nh(s){let t=new Blob([await Uh(s)]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}function of(s,t,e,n){let i=t*t,r=new Float32Array(i),a=0;for(let o=0;o<t;o++){let l=0;for(let c=0;c<t;c++){let h=o*t+c,d=s[h]|s[h+i]<<8,p=d>>>1^-(d&1);c===0?(a+=p,l=a):l+=p,r[h]=e+l*n}}return r}async function ua(s){let t=await createImageBitmap(new Blob([await Uh(s)]),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),e=document.createElement("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d",{willReadFrequently:!0});return n.drawImage(t,0,0),{w:t.width,data:n.getImageData(0,0,e.width,e.height).data}}var Gv=24;async function lf(s=()=>{}){let t=0,e=u=>u.then(f=>(s(++t/9),f)),n=await e(Uh("world.json").then(u=>JSON.parse(new TextDecoder().decode(u)))),[i,r,a,o,l,c,h,d]=await Promise.all([e(Nh("height.bin")),e(Nh("far.bin")),e(Nh("trees.bin")),e(ua("mask.png")),e(ua("light.webp")),e(ua("photo.webp")),e(ua("paved.png")),e(ua("lane.png"))]),p=new Dh(n,of(i,2048,n.base,n.q),o.data);return p.light=l.data,p.photo=c,p.paved=h,p.lane=d,p.far=of(r,n.far.n,n.far.base,n.far.q),p.readTrees(a),p.placeJumps(),p}var Hv=(s,t,e)=>(e=Math.min(1,Math.max(0,(e-s)/(t-s))),e*e*(3-2*e)),Dh=class{constructor(t,e,n){this.info=t,this.height=e,this.mask=n,this.jumps=[],this.rand=new Uint8Array(256*256*4);let i=12345;for(let r=0;r<this.rand.length;r++)i=Math.imul(i,1103515245)+12345&2147483647,this.rand[r]=i>>>16}readTrees(t){let e=this.info.trees,n=256,i=4096/n,r=this.tx=new Float32Array(e),a=this.tz=new Float32Array(e),o=this.th=new Float32Array(e),l=this.tdead=new Uint8Array(e),c=this.tstart=new Uint32Array(n*n+1),h=new Uint32Array(e);for(let u=0;u<e;u++)r[u]=(t[u]|t[u+e]<<8)/16,a[u]=(t[u+2*e]|t[u+3*e]<<8)/16,o[u]=(t[u+4*e]&127)/4,l[u]=t[u+4*e]>>7,h[u]=Math.min(n-1,a[u]/i|0)*n+Math.min(n-1,r[u]/i|0),c[h[u]+1]++;for(let u=0;u<n*n;u++)c[u+1]+=c[u];let d=c.slice(),p=this.tlist=new Uint32Array(e);for(let u=0;u<e;u++)p[d[h[u]]++]=u}eachTree(t,e,n,i){let a=Math.max(0,(t-n)/16|0),o=Math.min(255,(t+n)/16|0),l=Math.max(0,(e-n)/16|0),c=Math.min(255,(e+n)/16|0);for(let h=l;h<=c;h++)for(let d=a;d<=o;d++){let p=h*256+d;for(let u=this.tstart[p];u<this.tstart[p+1];u++)i(this.tlist[u])}}base(t,e){let n=t/2-.5,i=e/2-.5,r=Math.floor(n),a=Math.floor(i),o=n-r,l=i-a,c=this.height,h=(1-o)**3/6,d=(3*o*o*o-6*o*o+4)/6,p=o*o*o/6,u=1-h-d-p,f=(1-l)**3/6,v=(3*l*l*l-6*l*l+4)/6,g=l*l*l/6,m=1-f-v-g,M=b=>b<0?0:b>2047?2047:b,_=M(r-1),y=M(r),w=M(r+1),S=M(r+2),x=b=>(b=M(b)*2048,c[b+_]*h+c[b+y]*d+c[b+w]*u+c[b+S]*p);return x(a-1)*f+x(a)*v+x(a+1)*m+x(a+2)*g}surface(t,e,n){let i=Math.min(2046,Math.max(0,t/2-.5)),r=Math.min(2046,Math.max(0,e/2-.5)),a=i|0,o=r|0,l=i-a,c=r-o,h=this.mask,d=(o*2048+a)*4+n;return((h[d]*(1-l)+h[d+4]*l)*(1-c)+(h[d+2048*4]*(1-l)+h[d+2048*4+4]*l)*c)/255}rnd(t,e,n){return this.rand[(((e&255)<<8)+(t&255))*4+n]/255}detail(t,e){let n=0,i=this.surface(t,e,1);i>.01&&(n+=i*this.mogul(t,e));let r=(1-this.surface(t,e,2))*(1-i);n+=r*(.1*this.noise(t*.23,e*.23)+.035*this.noise(t*.9,e*.9));for(let a of this.jumps)n+=Wv(a,t,e);return n}noise(t,e){let n=Math.floor(t),i=Math.floor(e),r=t-n,a=e-i;r=r*r*(3-2*r),a=a*a*(3-2*a);let o=this.rnd(n,i,2),l=this.rnd(n+1,i,2),c=this.rnd(n,i+1,2),h=this.rnd(n+1,i+1,2);return(o+(l-o)*r+(c-o)*a+(o-l-c+h)*r*a)*2-1}mogul(t,e){let i=t/4.1,r=e/4.1*1.1547,a=Math.floor(r+.5),o=9,l=9;for(let d=a-1;d<=a+1;d++){let p=(d&1)*.5,u=Math.floor(i-p+.5);for(let f=u-1;f<=u+1;f++){let v=f+p+(this.rnd(f,d,0)-.5)*.42,g=d+(this.rnd(f,d,1)-.5)*.42,m=i-v,M=(r-g)*.866,_=Math.sqrt(m*m+M*M);_<o?(l=o,o=_):_<l&&(l=_)}}let c=Math.min(1,(l-o)*1.25);return .78*(c*c*(3-2*c)-.5)+.12*(1-Math.min(1,o*1.8))}y(t,e){return this.base(t,e)+this.detail(t,e)}normal(t,e,n=.5,i=[0,1,0]){let r=(this.y(t-n,e)-this.y(t+n,e))/(2*n),a=(this.y(t,e-n)-this.y(t,e+n))/(2*n),o=1/Math.sqrt(r*r+a*a+1);return i[0]=r*o,i[1]=o,i[2]=a*o,i}slope(t,e,n=6){return[(this.base(t+n,e)-this.base(t-n,e))/(2*n),(this.base(t,e+n)-this.base(t,e-n))/(2*n)]}run(t){return this.info.runs.find(e=>e.name===t)}nearestRun(t,e,n=32){let i=null,r=n*n;for(let a of this.info.runs){let o=a.box||(a.box=a.line.reduce((l,c)=>[Math.min(l[0],c[0]),Math.min(l[1],c[1]),Math.max(l[2],c[0]),Math.max(l[3],c[1])],[1e9,1e9,-1e9,-1e9]));if(!(t<o[0]-n||t>o[2]+n||e<o[1]-n||e>o[3]+n))for(let l=1;l<a.line.length;l++){let c=Xv(t,e,a.line[l-1],a.line[l]);c<r&&(r=c,i=a)}}return i}placeJumps(){let t=[["High Noon",[.16,.3,.44,.58,.72]],["Lenawee Face",[.3,.6]],["Ramrod",[.35,.65]],["Sundance",[.4,.7]],["Norway Face",[.35,.7]],["Dercum's Gulch",[.3,.6]],["Independence",[.4,.7]],["West Wall",[.45]],["Cornice Run",[.6]],["Davis",[.4,.7]]];for(let[e,n]of t){let i=this.run(e);if(!i)continue;let r=Ci(i.line);n.forEach((a,o)=>{let l=null;for(let c=-40;c<=40;c+=4){let h=yn(i.line,a*r+c),[d,p]=this.slope(h[0],h[1],8),u=Math.hypot(d,p);if(u<.14||u>.5)continue;let f=-d/u,v=-p/u,g=h[0]+v*7,m=h[1]-f*7,M=!0;for(let y=-20;y<45&&M;y+=6)this.eachTree(g+f*y,m+v*y,5,w=>{Math.hypot(this.tx[w]-g-f*y,this.tz[w]-m-v*y)<5&&(M=!1)});this.jumps.some(y=>Math.hypot(y.x-g,y.z-m)<60)&&(M=!1);let _=this.surface(g,m,2)-Math.abs(u-.3)*2;M&&(!l||_>l.score)&&(l={x:g,z:m,dx:f,dz:v,score:_,run:e})}l&&this.jumps.length<Gv&&(l.h=[1.7,2.6,3.4,2.2,4][o%5],l.up=l.h*3.1,l.flat=l.h*2.2,l.down=l.h*5,l.w=4.5+l.h*.6,this.jumps.push(l))})}}};function Wv(s,t,e){let n=t-s.x,i=e-s.z,r=n*s.dx+i*s.dz,a=Math.abs(n*-s.dz+i*s.dx);if(r<-s.up||r>s.flat+s.down||a>s.w+1.6)return 0;let o;if(r<=0){let l=1+r/s.up;o=s.h*l*l}else if(r<.5)o=s.h*(1-r*.5);else if(r<s.flat)o=s.h*.75;else{let l=(r-s.flat)/s.down;o=s.h*.75*(1-l*l*(3-2*l))}return o*(1-Hv(s.w,s.w+1.6,a))}function Xv(s,t,e,n){let i=n[0]-e[0],r=n[1]-e[1],a=i*i+r*r,o=a?((s-e[0])*i+(t-e[1])*r)/a:0;return o=Math.min(1,Math.max(0,o)),(s-e[0]-i*o)**2+(t-e[1]-r*o)**2}var Ci=s=>{let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t};function yn(s,t){for(let e=1;e<s.length;e++){let n=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);if(t<=n||e===s.length-1){let i=n?Math.min(1,Math.max(0,t/n)):0;return[s[e-1][0]+(s[e][0]-s[e-1][0])*i,s[e-1][1]+(s[e][1]-s[e-1][1])*i]}t-=n}return s[0]}var er=.008333333333333333,Fh=.98,cf=.5,hf=1.16,Kn=(s,t,e)=>Math.min(e,Math.max(t,s)),Ki=s=>Math.atan2(Math.sin(s),Math.cos(s)),da=s=>(s=Kn(s,0,1),s*s*(3-2*s)),uf=.95,qv={},tr=class{constructor(t){this.w=t,this.n=[0,1,0],this.events=[],this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,vx:0,vy:0,vz:0,yaw:n,edge:0,air:!1,airT:0,leg:Fh,legV:0,crouch:0,jumpLoad:0,lastG:0,wasJump:!1,brakeSide:0,spin:0,flip:0,spinV:0,flipV:0,airYaw:n,down:0,slip:0,downT:0,rise:0,hard:0,load:1,lean:0,grabT:0,speed:0,carve:0,skating:!1}),this.y=this.w.y(t,e),this.w.normal(t,e,.5,this.n),this.events.length=0}emit(t,e={}){this.events.push({type:t,...e})}crash(t,e){this.down>0||(this.down=1.5+Math.min(1.5,e*.1),this.downT=0,this.hard=e,this.rise=0,this.emit("crash",{why:t,hard:e}),this.spinV=this.flipV=0)}clearWay(){let t=this.w.slope(this.x,this.z),e=Math.atan2(-t[0],t[1]);for(let n of[0,.5,-.5,1,-1,1.45,-1.45]){let i=!0;for(let r=1.5;r<14&&i;r+=1.5){let a=this.x+Math.sin(e+n)*r,o=this.z-Math.cos(e+n)*r;this.w.eachTree(a,o,1.3,l=>{Math.hypot(this.w.tx[l]-a,this.w.tz[l]-o)<1.3&&(i=!1)})}if(i)return Ki(e+n)}return e}step(t,e=er){let n=this.x,i=this.z,r=this.w;this.rise=Math.max(0,this.rise-e),this.rise&&(t=qv);let a=this.down>0?0:Kn(t.steer||0,-1,1);this.speed=Math.hypot(this.vx,this.vy,this.vz),this.down>0&&(this.down-=e,this.downT+=e,this.down<=0&&(this.down=this.speed>1.8&&this.downT<9||this.air?.15:0,this.down||(this.flip=this.spin=0,this.yaw=this.clearWay(),this.rise=uf,this.edge=this.lean=0,this.emit("up")))),this.air?this.fly(t,a,e):this.ski(t,a,e),this.x=Kn(this.x,12,4084),this.z=Kn(this.z,12,4084),r.ropes&&this.hitRopes(n,i),this.hitTrees(this.down>0)}ski(t,e,n){let i=this.w,r=this.n,a=this.down>0,o=Math.min(.42,this.speed*.1)/Math.max(1,Math.hypot(this.vx,this.vz));i.normal(this.x-this.vx*o,this.z-this.vz*o,.42,r);let l=Math.sin(this.yaw),c=-Math.cos(this.yaw),h=-(l*r[0]+c*r[2])/r[1],d=Math.hypot(l,h,c);l/=d,h/=d,c/=d;let p=h*r[2]-c*r[1],u=c*r[0]-l*r[2],f=l*r[1]-h*r[0],v=this.vx*r[0]+this.vy*r[1]+this.vz*r[2];this.vx-=v*r[0],this.vy-=v*r[1],this.vz-=v*r[2];let g=this.vx*l+this.vy*h+this.vz*c,m=this.vx*p+this.vy*u+this.vz*f,M=Math.hypot(g,m),_=i.surface(this.x,this.z,0),y=i.surface(this.x,this.z,2);this.edge+=(e-this.edge)*Math.min(1,n*(5+2*y));let w=t.tuck&&!a,S=t.brake&&!a,x=Math.abs(this.edge),b=15*Math.cos(x*1.02)/(w?.62:1),I=0;if(!a){let Ht=M/b*Math.sign(this.edge)*da(x/.25),Yt=(1.25+.35*y-.5*_)*9.81/Math.max(M,2.5),Z=this.edge*2.5/(1+(M/7)**2);if(I=Kn(Ht+Z,-Yt-.5,Yt+.5),S&&M>.4){let Q=Math.atan2(this.vx,-this.vz);this.brakeSide||(this.brakeSide=(e||Ki(this.yaw-Q)||1)>0?1:-1),I=Kn(Ki(Q+this.brakeSide*1.25-this.yaw)*6,-4.5,4.5)}else this.brakeSide=0;this.yaw=Ki(this.yaw+I*n)}let E=9.81*r[1],F=this.load,B=-9.81*h,L=-9.81*u,T=a?.7:w?.2:.52,O=.5*.86*T*M/78,z=(a?.36+.16*this.downT:.032+.035*(1-y)+_*.4)*E*F;g+=(B-O*g)*n,m+=(L-O*m)*n,g-=Math.sign(g)*Math.min(Math.abs(g),z*n);let k=(a?.3:S?.62:(1.05+.5*y)*(.55+.45*da(x*1.6)+.35*da(1-M/4)))*E*Math.max(.15,F),U=Math.abs(m),N=Math.min(U,k*n);if(m-=Math.sign(m)*N,!a&&!S&&(g+=Math.sign(g)*N*.32*Math.min(1,Math.abs(g)/6)),this.slip=U,this.carve=Math.abs(I)*M/9.81,this.vx=l*g+p*m,this.vy=h*g+u*m,this.vz=c*g+f*m,this.lean+=(Kn(Math.atan2(I*M,9.81),-1.05,1.05)-this.lean)*Math.min(1,n*9),this.rise>0){let Ht=Math.exp(-7*n);this.vx*=Ht,this.vy*=Ht,this.vz*=Ht}this.skating=!!w&&M<4.2&&B<1.2,this.skating&&(this.vx+=l*2.6*n,this.vy+=h*2.6*n,this.vz+=c*2.6*n);let q=this.y,G=q+this.leg;this.x+=this.vx*n,this.z+=this.vz*n;let K=i.y(this.x,this.z),dt=(K-q)/n,J=t.jump&&!a;this.crouch=Kn(this.crouch+(J?n*3.2:-n*7),0,1);let ot=0;this.wasJump&&!J&&!a&&(ot=1.7+2.5*this.jumpLoad),J&&(this.jumpLoad=this.crouch),this.wasJump=J;let ft=!a&&this.speed>4&&this.lastG-dt>1.6&&this.lastG>this.vy-1,Rt=this.lastG;this.lastG=ft?0:dt;let gt=(a?.3:this.rise>0?.56+(Fh-.56)*da(1-this.rise/uf):w?.68:Fh)-(J?.28*this.crouch:0),Dt=this.legV,re=Kn(95*(gt-this.leg)+15*(dt-Dt)+9.81,0,62);Dt+=(re-9.81)*n;let bt=G+Dt*n-K;this.load+=(re/9.81-this.load)*.2,bt<cf&&!a&&(Dt=Math.max(Dt,dt),bt=cf),a&&(bt=Kn(bt,.25,.45),Dt=dt),this.leg=bt,this.legV=Dt,this.y=K,!a&&(ft||ot||this.rise<=0&&bt>hf||re<=0&&bt>gt+.16)&&(this.air=!0,this.airT=0,this.spin=this.flip=0,this.airYaw=this.yaw,this.tx=this.x,this.tz=this.z,this.grabT=0,this.vy=ot||ft?Math.max(this.vy,ft?Rt:dt*.92)+(ot||(J?1.7+2.5*this.jumpLoad:0)):Math.max(this.vy,Math.min(Dt,this.vy+3)),this.y=K+.02,this.jumped=!!ot||ft&&!!J,this.spinV=this.jumped?e*2.6:0,this.flipV=0,this.leg=Math.min(bt,hf),(ot||ft&&J)&&this.emit("pop"))}fly(t,e,n){let i=.43*(t.tuck?.3:.55)*this.speed/78;if(this.vx-=this.vx*i*n,this.vy-=(9.81+this.vy*i)*n,this.vz-=this.vz*i*n,this.x+=this.vx*n,this.y+=this.vy*n,this.z+=this.vz*n,this.airT+=n,this.down<=0){let a=this.jumped?1:da((this.airT-.4)/.3);e*=a,this.spinV+=(e*6.4-this.spinV)*Math.min(1,n*(e?3.2:5));let o=Kn(t.flip||0,-1,1);this.flipV+=(o*6.6-this.flipV)*Math.min(1,n*(o?4:6)),this.spin+=this.spinV*n,this.flip+=this.flipV*n,this.yaw=Ki(this.airYaw+this.spin),t.grab&&(this.grabT+=n)}else this.flip+=n*4;this.leg+=((t.grab?.6:.92)-this.leg)*n*6,this.lean*=1-n*3,this.edge*=1-n*4,this.crouch=Math.max(0,this.crouch-n*4),this.wasJump=!1;let r=this.w.y(this.x,this.z);this.y<=r&&this.land(r)}land(t){let e=this.w.normal(this.x,this.z,.6,this.n);this.y=t,this.air=!1,this.load=2;let n=-(this.vx*e[0]+this.vy*e[1]+this.vz*e[2]),i=Math.atan2(this.vx,-this.vz),r=Math.hypot(this.vx,this.vz),a=Math.abs(Ki(this.yaw-i)),o=!1;a>Math.PI/2&&(a=Math.PI-a,o=!0);let l=Math.abs(Ki(this.flip)),c=this.airT,h=Math.hypot(this.x-this.tx,this.z-this.tz);this.legV=Math.max(this.vy,-7);let d=Math.round(Math.abs(this.spin)/Math.PI)*180,p=Math.round(Math.abs(this.flip)/(2*Math.PI)),u=this.flip<0;if(this.down>0)this.vx*=.85,this.vz*=.85;else if(n>11.5+3.5*(this.sure||0))this.crash("Too big, too flat",n);else if(l>.85)this.crash("Flip not finished",n);else if(a>.95+.35*(this.sure||0)&&r>5&&c>.35)this.crash("Landed sideways",n);else{let v=1-Math.max(0,n-5)*.018;this.vx*=v,this.vz*=v,o&&r>1&&(this.yaw=Ki(this.yaw+Math.PI)),c>.3&&this.emit("land",{air:c,dist:h,hit:n,spin:d,flips:p,back:u,grab:this.grabT,clean:a<.4&&l<.4,switch:o})}this.spin=this.flip=0,this.spinV=this.flipV=0;let f=this.vx*e[0]+this.vy*e[1]+this.vz*e[2];f<0&&(this.vx-=f*e[0],this.vy-=f*e[1],this.vz-=f*e[2])}hitRopes(t,e){if(this.y>this.w.y(this.x,this.z)+1.15)return;let n=this.w.ropes.cross(t,e,this.x,this.z);if(!n)return;let i=this.speed;if(n.kind==="rope"&&i<5&&this.down<=0){this.emit("duck");return}this.x=t+n.nx*.06,this.z=e+n.nz*.06;let r=-(this.vx*n.nx+this.vz*n.nz);r>0&&(this.vx=(this.vx+n.nx*r*1.2)*.45,this.vz=(this.vz+n.nz*r*1.2)*.45),i>5&&r>2&&this.down<=0&&this.crash(n.kind==="rope"?"Caught the rope":"Hit the fence",i*.6)}hitTrees(t){let e=this.w;if(e.liftHit){let n=e.liftHit(this.x,this.z);if(n&&this.y<e.y(this.x,this.z)+6){let[i,r,a,o]=n,l=o?(this.x-i)/o:1,c=o?(this.z-r)/o:0,h=-(this.vx*l+this.vz*c);this.x=i+l*(a+.02),this.z=r+c*(a+.02),h>0&&(this.vx=(this.vx+l*h*1.25)*.55,this.vz=(this.vz+c*h*1.25)*.55),h>3.5&&!t&&this.crash("Hit a lift tower",h)}}e.eachTree(this.x,this.z,1.2,n=>{let i=e.th[n],r=this.x-e.tx[n],a=this.z-e.tz[n],o=.32+i*.012,l=Math.hypot(r,a);if(l>o+.22||this.y>e.base(e.tx[n],e.tz[n])+i*.85)return;let c=l?r/l:1,h=l?a/l:0,d=-(this.vx*c+this.vz*h);this.x=e.tx[n]+c*(o+.24),this.z=e.tz[n]+h*(o+.24),d>0&&(this.vx=(this.vx+c*d*1.25)*.55,this.vz=(this.vz+h*d*1.25)*.55),d>3.5&&!t&&this.crash("Hit a tree",d)});for(let n of e.info.buildings){let i=n.c||(n.c=[n.p.reduce((c,h)=>c+h[0],0)/n.p.length,n.p.reduce((c,h)=>c+h[1],0)/n.p.length]);if(Math.abs(this.x-i[0])>60||Math.abs(this.z-i[1])>60||this.y>n.y+n.h||!ps(this.x,this.z,n.p))continue;let r=Math.hypot(this.vx,this.vz),a=this.x-i[0],o=this.z-i[1],l=Math.hypot(a,o)||1;a/=l,o/=l,this.x+=a*.4,this.z+=o*.4,this.vx=a*1.5,this.vz=o*1.5,r>4&&!t&&this.crash("Hit a building",r)}}};function ps(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++)e[i][1]>t!=e[r][1]>t&&s<(e[r][0]-e[i][0])*(t-e[i][1])/(e[r][1]-e[i][1])+e[i][0]&&(n=!n);return n}var Fe=`
precision highp float; precision highp int; precision highp sampler2D;
uniform vec3 uSun, uEye; uniform float uTime;
const vec3 SUNC = vec3(1.0, .92, .79) * 3.9;
const vec3 SKYC = vec3(.33, .53, .95) * .80;
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h12(i), h12(i+vec2(1,0)), f.x), mix(h12(i+vec2(0,1)), h12(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0., s = .5; for(int i=0;i<5;i++){ a += s*vn(p); p = mat2(1.6,1.2,-1.2,1.6)*p; s *= .5; } return a; }
vec3 skyBase(vec3 d){
  float up = max(d.y, 0.), s = max(dot(d, uSun), 0.);
  vec3 c = mix(vec3(.62,.76,.95), vec3(.085,.22,.62), pow(up, .48));
  return c * 1.25 + vec3(1.,.82,.55) * (.32*pow(s, 8.) + .5*pow(s, 90.));
}
vec3 haze(vec3 c, vec3 p){
  vec3 v = p - uEye; float d = length(v); v /= max(d, 1e-3);
  float f = 1. - exp(-d * 4.6e-5 - pow(d * 2.4e-5, 2.));
  return mix(c, skyBase(vec3(v.x, max(v.y, .03), v.z)) * vec3(.80,.90,1.), f);
}
vec3 film(vec3 x){ x *= .55; x = (x*(2.51*x+.03))/(x*(2.43*x+.59)+.14); return pow(clamp(x,0.,1.), vec3(1./2.2)); }
`,di=`
uniform sampler2D tShadow; uniform mat4 uShadowM; uniform float uShadowOn;
float dynShadow(vec3 p, float bias){
  vec4 q = uShadowM * vec4(p, 1.); vec3 s = q.xyz * .5 + .5; vec2 e = abs(q.xy); if (max(e.x, e.y) > .985 || uShadowOn < .5) return 1.;
  vec2 px = 1. / vec2(textureSize(tShadow, 0)); float a = 0., r = h12(gl_FragCoord.xy) * 6.283; mat2 m = mat2(cos(r), sin(r), -sin(r), cos(r));
  for (int i = 0; i < 6; i++) { float k = (float(i) + .5) / 6., t = float(i) * 2.4; a += step(s.z - bias, texture(tShadow, s.xy + m * vec2(cos(t), sin(t)) * sqrt(k) * px * 2.2).r); }
  return a / 6.;
}
float shadowEdge(vec3 p){ vec4 q = uShadowM * vec4(p, 1.); vec2 e = abs(q.xy); return uShadowOn < .5 ? 1. : smoothstep(.78, .97, max(e.x, e.y)); }
`,df=`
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
`;var pf="out vec4 o; in vec2 vUv;",mf="out vec2 vUv; void main(){ vUv = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",ms=(s,t,e,n,i,r={})=>{let a=new bi(s,t,e,n,i);return Object.assign(a,{magFilter:Oe,minFilter:Oe,wrapS:An,wrapT:An},r),a.needsUpdate=!0,a},fa=s=>new Uint8Array(s.buffer,s.byteOffset,s.length),Fl=class{constructor(t,e,n,i,r){this.r=t,this.w=e,this.shared=n;let a={generateMipmaps:!0,minFilter:_n,anisotropy:8},o={magFilter:Ee,minFilter:Ee},l=ms(e.height,2048,2048,Js,fn,o),c=ms(fa(e.mask),2048,2048,He,Be,a),h=ms(fa(e.light),2048,2048,He,Be,a),d=e.photo,p=ms(fa(d.data),d.w,d.w,He,Be,a),u=ms(e.rand,256,256,He,Be,o);this.quadCam=new Yi(-1,1,1,-1,0,1),this.quad=new oe(new Zn(2,2)),this.quad.frustumCulled=!1,this.qs=new Vi,this.qs.add(this.quad);let f=(y,w)=>new en(y,y,{type:In,format:He,depthBuffer:!1,generateMipmaps:!!w,minFilter:w?_n:Oe,magFilter:Oe,anisotropy:w?8:1}),v=f(2048,!0);this.pass(new ce({glslVersion:ve,uniforms:{tH:{value:l}},vertexShader:mf,fragmentShader:`precision highp float; precision highp sampler2D; uniform sampler2D tH; ${pf}
      float h(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${2047})), 0).r; }
      void main(){ ivec2 p = ivec2(gl_FragCoord.xy); vec2 g = vec2(0.); for (int k=-1;k<=1;k++){ float w = k==0 ? .5 : .25; g += w*vec2(h(p+ivec2(1,k))-h(p-ivec2(1,-k)), h(p+ivec2(k,1))-h(p+ivec2(k,-1))); } o = vec4(g/4., 0., 1.); }`}),v);let g=e.jumps,m=[],M=[];for(let y=0;y<24;y++){let w=g[y];m.push(w?new be(w.x,w.z,w.dx,w.dz):new be),M.push(w?new be(w.h,w.up,w.flat,w.w):new be)}this.levels=[[i?1024:512,200,14],[i?2048:1024,1400,160]].map(([y,w,S])=>({rt:f(y,!0),n:y,size:w,step:S,c:new Et(-1e6,0)})),this.dm=new ce({glslVersion:ve,uniforms:{tMask:{value:c},tRand:{value:u},uJA:{value:m},uJB:{value:M},uJN:{value:g.length},uC:{value:new Et},uS:{value:1},uE:{value:.1}},vertexShader:mf,fragmentShader:`precision highp float; precision highp int; precision highp sampler2D; ${df} uniform vec2 uC; uniform float uS, uE; ${pf} void main(){ vec2 p = uC+(vUv-.5)*uS; float a = detail(p); o = vec4(a, (detail(p+vec2(uE,0.))-a)/uE, (detail(p+vec2(0.,uE))-a)/uE, 1.); }`});let _=this.uniforms={...n,tH:{value:l},tG:{value:v.texture},tMask:{value:c},tLight:{value:h},tPhoto:{value:p},tPaved:{value:ms(fa(e.paved.data),e.paved.w,e.paved.w,He,Be,a)},tLane:{value:ms(fa(e.lane.data),2048,2048,He,Be,a)},tD0:{value:this.levels[0].rt.texture},tD1:{value:this.levels[1].rt.texture},uD0:{value:new H},uD1:{value:new H}};this.mesh=this.build(i?64:r?10:40),this.pyramid(),this.far=this.buildFar()}pass(t,e){this.quad.material=t;let n=this.r.getRenderTarget();this.r.setRenderTarget(e),this.r.render(this.qs,this.quadCam),this.r.setRenderTarget(n)}build(t){let e=[],n=[],i=t+3,r=c=>Math.min(1,Math.max(0,(c-1)/t));for(let c=0;c<i;c++)for(let h=0;h<i;h++)e.push(r(h),h===0||c===0||h===i-1||c===i-1?1:0,r(c));for(let c=0;c<i-1;c++)for(let h=0;h<i-1;h++){let d=c*i+h;n.push(d,d+i,d+1,d+1,d+i,d+i+1)}let a=new Zi;a.setAttribute("position",new Jt(e,3)),a.setIndex(n),this.inst=new vn(new Float32Array(3*600),3).setUsage(Jn),a.setAttribute("aNode",this.inst);let o=new ce({glslVersion:ve,uniforms:this.uniforms,vertexShader:`precision highp float; precision highp sampler2D; in vec3 aNode; out vec3 vP; uniform sampler2D tH, tD0, tD1; uniform vec3 uD0, uD1;
      float hh(ivec2 p){ return texelFetch(tH, clamp(p, ivec2(0), ivec2(${2047})), 0).r; }
      vec4 bw(float f){ float a=1.-f; vec4 w; w.x=a*a*a/6.; w.y=(3.*f*f*f-6.*f*f+4.)/6.; w.w=f*f*f/6.; w.z=1.-w.x-w.y-w.w; return w; }
      float base(vec2 p){ vec2 u=p*.5-.5; ivec2 i=ivec2(floor(u)); vec2 f=fract(u); vec4 a=bw(f.x), b=bw(f.y); float s=0.; for(int j=0;j<4;j++){ float r=0.; for(int k=0;k<4;k++) r+=a[k]*hh(i+ivec2(k-1,j-1)); s+=b[j]*r; } return s; }
      void main(){ vec2 p = aNode.xy + position.xz*aNode.z; float y = base(p);
        vec2 a = (p-uD0.xy)/uD0.z, b = (p-uD1.xy)/uD1.z; float fa = 1.-smoothstep(.40,.48,max(abs(a.x),abs(a.y))), fb = 1.-smoothstep(.40,.48,max(abs(b.x),abs(b.y)));
        float lod = max(0., log2(aNode.z/64.)); y += mix(textureLod(tD1,b+.5,lod).r*fb, textureLod(tD0,a+.5,lod).r, fa);
        y -= position.y*(.6+aNode.z*.05); vP = vec3(p.x,y,p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${Fe}${di} in vec3 vP; out vec4 o; uniform sampler2D tG,tMask,tLight,tPhoto,tD0,tD1,tPaved,tLane; uniform vec3 uD0,uD1;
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
        float rock = smoothstep(.34,.50,m.r+(rn-.5)*.62*smoothstep(.02,.35,m.r)-.10*D.x);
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
        o = vec4(film(haze(c,vP)),1.); }`}),l=new oe(a,o);return l.frustumCulled=!1,l}pyramid(){let t=this.w.height,e=128,n=new Float32Array(e*e).fill(1e9),i=new Float32Array(e*e).fill(-1e9);for(let r=0;r<2048;r++)for(let a=0;a<2048;a++){let o=(r>>4)*e+(a>>4),l=t[r*2048+a];l<n[o]&&(n[o]=l),l>i[o]&&(i[o]=l)}for(this.pyr=[{n:e,lo:n,hi:i}];e>1;){let r=this.pyr.at(-1),a=e/2,o=new Float32Array(a*a),l=new Float32Array(a*a);for(let c=0;c<a;c++)for(let h=0;h<a;h++){let d=2*c*e+2*h;o[c*a+h]=Math.min(r.lo[d],r.lo[d+1],r.lo[d+e],r.lo[d+e+1]),l[c*a+h]=Math.max(r.hi[d],r.hi[d+1],r.hi[d+e],r.hi[d+e+1])}e=a,this.pyr.push({n:e,lo:o,hi:l})}}update(t,e,n){this.levels.forEach((l,c)=>{if(Math.max(Math.abs(e.x-l.c.x),Math.abs(e.z-l.c.y))<l.step)return;let h=l.size/l.n*8;l.c.set(Math.round(e.x/h)*h,Math.round(e.z/h)*h),this.dm.uniforms.uC.value.copy(l.c),this.dm.uniforms.uS.value=l.size,this.dm.uniforms.uE.value=l.size/l.n,this.pass(this.dm,l.rt),this.uniforms["uD"+c].value.set(l.c.x,l.c.y,l.size)});let i=0,r=this.inst.array,a=new xn,o=(l,c,h)=>{let d=32<<l,p=this.pyr[l],u=h*p.n+c,f=c*d,v=h*d,g=p.lo[u]-4,m=p.hi[u]+4;if(a.min.set(f,g,v),a.max.set(f+d,m,v+d),!n.intersectsBox(a))return;let M=Math.hypot(Math.max(f-t.x,0,t.x-f-d),Math.max(g-t.y,0,t.y-m),Math.max(v-t.z,0,t.z-v-d));if(l&&M<d*1.7){for(let _=0;_<4;_++)o(l-1,2*c+(_&1),2*h+(_>>1));return}i<600&&(r[i*3]=f,r[i*3+1]=v,r[i*3+2]=d,i++)};o(7,0,0),this.mesh.geometry.instanceCount=i,this.inst.needsUpdate=!0}buildFar(){let t=this.w.info.far,e=t.n,n=this.w.far,i=e/2,r=new Float32Array(i*i*3),a=new Float32Array(i*i*3),o=[],l=(d,p)=>n[Math.min(e-1,Math.max(0,p))*e+Math.min(e-1,Math.max(0,d))];for(let d=0;d<i;d++)for(let p=0;p<i;p++){let u=(d*i+p)*3,f=2*p,v=2*d;r[u]=t.x+(f+.5)*t.cell,r[u+1]=l(f,v),r[u+2]=t.z+(v+.5)*t.cell;let g=(l(f+1,v)-l(f-1,v))/80,m=(l(f,v+1)-l(f,v-1))/80,M=Math.hypot(g,1,m);a[u]=-g/M,a[u+1]=1/M,a[u+2]=-m/M}for(let d=0;d<i-1;d++)for(let p=0;p<i-1;p++){let u=d*i+p,f=r[u*3],v=r[u*3+2];f>90&&f<3926&&v>90&&v<3926||o.push(u,u+i,u+1,u+1,u+i,u+i+1)}let c=new xe;c.setAttribute("position",new Le(r,3)),c.setAttribute("normal",new Le(a,3)),c.setIndex(o);let h=new oe(c,new ce({glslVersion:ve,uniforms:this.shared,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Fe} in vec3 vP, vN; out vec4 o; void main(){
      if (vP.x>8.&&vP.x<4088.&&vP.z>8.&&vP.z<4088.) discard; float n = fbm(vP.xz*.012), n2 = fbm(vP.xz*.05+9.); vec3 N = normalize(vN+vec3(n2-.5,0.,n-.5)*.35); float NL = max(dot(N,uSun),0.), st = 1.-vN.y;
      float forest = (1.-smoothstep(3380.,3560.,vP.y+(n-.5)*340.))*smoothstep(.16,.34,n2+.14), rock = smoothstep(.20,.36,st+(n2-.5)*.32);
      vec3 a = mix(vec3(.93,.95,.97),vec3(.17,.155,.14),rock); a = mix(a,mix(vec3(.028,.05,.04),vec3(.35,.4,.42),smoothstep(.55,.75,n2)),forest*.94);
      o = vec4(film(haze(a*(SUNC*NL*.6+SKYC*.62),vP)),1.); }`}));return h.frustumCulled=!1,h}};function gf(s){let t=new oe(new Yr(1,48,24),new ce({glslVersion:ve,side:nn,depthWrite:!1,depthTest:!1,uniforms:s,vertexShader:"out vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:`${Fe} in vec3 vD; out vec4 o; void main(){
    vec3 d = normalize(vD); vec3 c = skyBase(d); if (d.y > .02) { vec2 p = d.xz/(d.y+.12)*1.5+uTime*.0012; float w = fbm(p*vec2(1.,2.3)+fbm(p*1.7)*1.4), k = smoothstep(.50,.92,w)*smoothstep(.02,.22,d.y); c = mix(c, vec3(1.32,1.34,1.4)+.5*pow(max(dot(d,uSun),0.),12.), k*.62); }
    float s = dot(d,uSun); c += vec3(1.,.93,.8)*(smoothstep(.99985,.99994,s)*60.+pow(max(s,0.),1400.)*7.); o = vec4(film(c),1.); }`}));return t.frustumCulled=!1,t.renderOrder=-10,t}function Yv(){let e=document.createElement("canvas");e.width=512,e.height=1024;let n=e.getContext("2d"),i=5,r=()=>(i=i*16807%2147483647)/2147483647,a=(d,p)=>{n.strokeStyle=p?"#6d6660":"#3a2c22",n.lineCap="round";for(let f=1022;f>24;f-=8)n.lineWidth=2+11*(f/1024),n.beginPath(),n.moveTo(d,f),n.lineTo(d,f-9),n.stroke();let u=p?34:74;for(let f=0;f<u;f++){let v=f/u,g=14+v*(1024*(p?.8:.93)),m=(p?60*r():6+104*Math.pow(v,.72)*(.72+.38*r()))+3;for(let M=0;M<(p?2:7);M++){let _=M%2?1:-1,y=m*(M<2?1:.35+.6*r()),w=y*(p?.1:.34+.2*r()),S=g+(r()-.5)*12;if(p){n.lineWidth=2.2,n.strokeStyle="#77706a",n.beginPath(),n.moveTo(d,S),n.quadraticCurveTo(d+_*y*.5,S-4,d+_*y,S+w),n.stroke();continue}let x=Math.max(3,y/3.2|0);for(let b=0;b<=x;b++){let I=b/x,E=d+_*y*I,F=S+w*I*I,B=11*(1-I*.55)+3,L=18+30*r()*(.5+I*.5);n.strokeStyle=`rgb(${L*.72|0},${L*1.22|0},${L*.88|0})`,n.lineWidth=1.9;for(let T=0;T<3;T++)n.beginPath(),n.moveTo(E,F),n.lineTo(E+_*B*(.3+.5*r()),F+B*(r()*1.25-.15)),n.stroke()}if(r()<.3)for(let b=1;b<=x;b++){let I=b/x;r()<.45||(n.fillStyle=`rgba(${225+25*r()|0},${233+20*r()|0},250,.95)`,n.beginPath(),n.ellipse(d+_*y*I,S+w*I*I-2,3.4+2.6*r(),1.8+1.7*r(),_*.35*I,0,7),n.fill())}}}};a(128,!1),a(384,!0);let o=n.getImageData(0,0,512,1024),l=o.data,c=new Uint8Array(l);for(let d=0;d<l.length;d+=4)if(!c[d+3]){let p=d/4%512;l[d]=p<256?38:110,l[d+1]=p<256?56:104,l[d+2]=p<256?48:98,l[d+3]=0}let h=new bi(new Uint8Array(l.buffer),512,1024,He,Be);return h.generateMipmaps=!0,h.minFilter=_n,h.magFilter=Oe,h.anisotropy=4,h.needsUpdate=!0,h}var xf=s=>`${Fe}${s?di:""} in vec2 vU; in vec3 vP, vN; in float vH, vV, vSeed; out vec4 o; uniform sampler2D tTree;
  void main(){ vec4 t = texture(tTree, vU); float a = t.a; ${s?"":"vec2 dt = fwidth(vU)*vec2(512.,1024.); a *= 1.+min(1.6,max(dt.x,dt.y)*.10);"} if (a < .36) discard;
  ${s?"float fd = length(vP-uEye); if (fd < 2.6 && h12(gl_FragCoord.xy) > fd/2.6) discard;":""}
  vec3 c = pow(t.rgb, vec3(2.2)); c *= .82+.36*vSeed; float snow = smoothstep(.35,.6,c.b);
  float nl = dot(normalize(vN),uSun), self = mix(.38,1.,smoothstep(0.,.75,vH)); float vis = vV*${s?"mix(dynShadow(vP,.0035), 1., shadowEdge(vP))":"1."};
  vec3 lit = SUNC*vis*max(0.,nl*.62+.38)*self*mix(.95,.6,snow) + SKYC*(.42+.45*vH);
  float rim = pow(max(dot(normalize(vP-uEye),uSun),0.),6.); lit += SUNC*vis*rim*.35*(1.-snow);
  o = vec4(film(haze(c*lit,vP)),1.); }`,Ol=class{constructor(t,e,n,i){this.w=t,this.group=new Ve,this.near=i?120:75,this.max=i?2600:1100;let r=this.u={...e,tTree:{value:Yv()},uNear:{value:this.near},tLight:n},a=t.info.trees,o=this.ty=new Float32Array(a);for(let S=0;S<a;S++)o[S]=t.base(t.tx[S],t.tz[S])-.25;let l=new xe;l.setAttribute("position",new Jt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),l.setIndex([0,1,2,0,2,3]);let c=new ce({glslVersion:ve,side:pe,uniforms:r,vertexShader:`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear; uniform sampler2D tLight;
      void main(){ float h = aT.w, d = distance(uEye.xz, aT.xz); vec2 f = normalize(uEye.xz-aT.xz+1e-3); vec2 r = vec2(f.y,-f.x); vSeed = fract(aT.x*7.31+aT.z*3.17); float fl = vSeed > .5 ? 1. : -1.;
        vec3 p = vec3(aT.x,aT.y,aT.z); float w = h*(.40+.12*vSeed)+.5; p.xz += r*position.x*w; p.y += position.y*h; vP = p; vN = normalize(vec3(r.x*position.x*1.6+f.x*.7,.45,r.y*position.x*1.6+f.y*.7)); vH = position.y;
        vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/4096.,0.).r); vU = vec2((position.x*fl*.98+.5)*.5+aK*.5, 1.-position.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); if (d < uNear) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:xf(!1)}),h=256,d=16,p=Array.from({length:d*d},()=>[]);for(let S=0;S<a;S++)p[Math.min(d-1,t.tz[S]/h|0)*d+Math.min(d-1,t.tx[S]/h|0)].push(S);for(let S of p){if(!S.length)continue;let x=new Float32Array(S.length*4),b=new Float32Array(S.length),I=new xn;S.forEach((B,L)=>{x.set([t.tx[B],o[B],t.tz[B],t.th[B]],L*4),b[L]=t.tdead[B],I.expandByPoint(new H(t.tx[B],o[B],t.tz[B])),I.expandByPoint(new H(t.tx[B],o[B]+t.th[B],t.tz[B]))});let E=new Zi;E.index=l.index,E.setAttribute("position",l.attributes.position),E.setAttribute("aT",new vn(x,4)),E.setAttribute("aK",new vn(b,1)),E.instanceCount=S.length,E.boundingSphere=I.getBoundingSphere(new En),E.boundingSphere.radius+=6;let F=new oe(E,c);this.group.add(F),(this.cards||=[]).push(F)}let u=[],f=[],v=[],g=[],m=(S,x,b)=>(u.push(...S),f.push(...x),v.push(...b),u.length/3-1);for(let S=0;S<4;S++){let x=S*Math.PI/4,b=Math.cos(x),I=Math.sin(x),E=[[-.5,0],[.5,0],[.5,1],[-.5,1]].map(([F,B])=>m([F*b,B,F*I],[(F*.98+.5)*.5,1-B],[F*b*1.8,.5,F*I*1.8]));g.push(E[0],E[1],E[2],E[0],E[2],E[3])}let M=9,_=()=>(M=M*16807%2147483647)/2147483647;for(let S=0;S<64;S++){let x=Math.pow((S+.5)/64,.8),b=S*2.39996,I=.93-.84*x,E=(.06+.44*Math.pow(x,.75))*(.8+.4*_()),F=E*.38,B=.075+.1*x,L=Math.cos(b),T=Math.sin(b),O=.3+.6*_(),z=(N,q,G)=>[L*N-T*q,I-G,T*N+L*q],k=[L*.7,.75,T*.7],U=[m(z(0,-B*.4,0),[.25,O-.05],k),m(z(0,B*.4,0),[.25,O+.05],k),m(z(E*.6,B*.6,F*.4),[.25+.13,O+.05],k),m(z(E*.6,-B*.6,F*.4),[.25+.13,O-.05],k),m(z(E,B*.35,F),[.25+.205,O+.05],k),m(z(E,-B*.35,F),[.25+.205,O-.05],k)];g.push(U[0],U[1],U[2],U[0],U[2],U[3],U[3],U[2],U[4],U[3],U[4],U[5])}for(let S=0;S<=6;S++){let x=S/6*Math.PI*2,b=Math.cos(x),I=Math.sin(x);if(m([b*.035,-.03,I*.035],[.25,.97],[b,.1,I]),m([b*.012,.7,I*.012],[.25,.97],[b,.1,I]),S){let E=u.length/3-4;g.push(E,E+1,E+3,E,E+3,E+2)}}let y=new Zi;y.setAttribute("position",new Jt(u,3)),y.setAttribute("uv",new Jt(f,2)),y.setAttribute("normal",new Jt(v,3)),y.setIndex(g),this.a=new vn(new Float32Array(this.max*4),4).setUsage(Jn),this.k=new vn(new Float32Array(this.max),1).setUsage(Jn),y.setAttribute("aT",this.a),y.setAttribute("aK",this.k),y.instanceCount=0;let w=`precision highp sampler2D; in vec4 aT; in float aK; out vec2 vU; out vec3 vP, vN; out float vH, vV, vSeed; uniform vec3 uEye; uniform float uNear, uTime; uniform sampler2D tLight;
      void main(){ vSeed = fract(aT.x*7.31+aT.z*3.17); float h = aT.w, w = h*(.40+.12*vSeed)+.5, a = vSeed*6.283; mat2 m = mat2(cos(a),sin(a),-sin(a),cos(a)); vec3 q = position; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz;
        vec3 p = vec3(aT.x+q.x*w, aT.y+q.y*h, aT.z+q.z*w); p.xz += q.y*q.y*h*.006*vec2(sin(uTime*1.3+vSeed*9.),cos(uTime*1.1+vSeed*5.)); vP = p; vH = clamp(length(position.xz)*1.6+position.y*.35,0.,1.); vV = smoothstep(.12,.88,textureLod(tLight,aT.xz/4096.,0.).r); vU = vec2(uv.x+aK*.5,uv.y); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); `;this.nearMesh=new oe(y,new ce({glslVersion:ve,side:pe,uniforms:r,vertexShader:w+"if (distance(uEye.xz, aT.xz) >= uNear) gl_Position = vec4(2.,2.,2.,1.); }",fragmentShader:xf(!0)})),this.nearMesh.frustumCulled=!1,this.group.add(this.nearMesh),this.caster=new oe(y,new ce({glslVersion:ve,side:pe,uniforms:{...r,uTime:e.uTime},vertexShader:w+"}",fragmentShader:"precision highp float; in vec2 vU; uniform sampler2D tTree; out vec4 o; void main(){ if (texture(tTree,vU).a < .36) discard; o = vec4(1.); }"})),this.caster.frustumCulled=!1,this.cx=1e9,this.cz=0}update(t){if(this.reach)for(let r of this.cards){let a=r.geometry.boundingSphere;r.visible=Math.hypot(a.center.x-t.x,a.center.z-t.z)<this.reach+a.radius}if(Math.hypot(t.x-this.cx,t.z-this.cz)<8)return;this.cx=t.x,this.cz=t.z;let e=this.w,n=this.near+9,i=[];e.eachTree(t.x,t.z,n,r=>{let a=(e.tx[r]-t.x)**2+(e.tz[r]-t.z)**2;a<n*n&&i.push([a,r])}),i.length>this.max?(i.sort((r,a)=>r[0]-a[0]),i.length=this.max,this.u.uNear.value=Math.max(30,Math.sqrt(i.at(-1)[0])-9)):this.u.uNear.value=this.near,i.forEach(([,r],a)=>{this.a.array.set([e.tx[r],this.ty[r],e.tz[r],e.th[r]],a*4),this.k.array[a]=e.tdead[r]}),this.a.needsUpdate=this.k.needsUpdate=!0,this.nearMesh.geometry.instanceCount=i.length}};function fi(s,t,e={}){return new ce({glslVersion:ve,side:e.side??oi,uniforms:{...s,tLight:t,uGloss:{value:e.gloss??.15}},vertexColors:!0,vertexShader:`precision highp sampler2D; out vec3 vP, vN, vC; out float vV; uniform sampler2D tLight;
    void main(){ mat4 m = modelMatrix; 
    #ifdef USE_INSTANCING
      m = m*instanceMatrix;
    #endif
      vec4 p = m*vec4(position,1.); vP = p.xyz; vN = mat3(m)*normal; vC = pow(color,vec3(2.2)); vec3 l = textureLod(tLight,p.xz/4096.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = projectionMatrix*viewMatrix*p; }`,fragmentShader:`${Fe}${di} in vec3 vP, vN, vC; in float vV; out vec4 o; uniform float uGloss; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N;
    float vis = vV*mix(dynShadow(vP+N*.02,.0012),1.,shadowEdge(vP));
    vec3 c = vC*(SUNC*vis*max(dot(N,uSun),0.)*.8 + SKYC*(.55+.35*N.y) + vec3(.55,.62,.72)*max(0.,.55-.45*N.y)*.6); vec3 R = reflect(-V,N); float fr = .04+.96*pow(1.-max(dot(N,V),0.),5.);
    c += uGloss*(skyBase(R)*fr*1.6+SUNC*vis*pow(max(dot(R,uSun),0.),60.)*2.2); o = vec4(film(haze(c,vP)),1.); }`})}var Zv=(s,t)=>{let e=new de(t).getRGB({},hn),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i.set([e.r,e.g,e.b],r*3);return s.setAttribute("color",new Le(i,3)),s};function We(s){let t=[],e=[],n=[],i=[];for(let[a,o,l]of s){a=a.clone(),l&&a.applyMatrix4(l),Zv(a,o);let c=t.length/3;t.push(...a.attributes.position.array),e.push(...a.attributes.normal.array),n.push(...a.attributes.color.array);let h=a.attributes.position.count;if(a.index)for(let d of a.index.array)i.push(d+c);else for(let d=0;d<h;d++)i.push(d+c)}let r=new xe;return r.setAttribute("position",new Jt(t,3)),r.setAttribute("normal",new Jt(e,3)),r.setAttribute("color",new Jt(n,3)),r.setIndex(i),r}var Wt=(s,t,e,n=0,i=0,r=0)=>new Qt().compose(new H(s,t,e),new Te().setFromEuler(new Ge(n,i,r)),new H(1,1,1)),Ct=(s,t,e)=>new Hi(s,t,e),ye=(s,t,e,n=10)=>new os(s,t,e,n);function vf(s,t,e,n={}){let i=[],r=[],a=(v,g,m,M)=>{i.push(...v,...g,...m);for(let _=0;_<3;_++)r.push(...M)},o=(v,g,m,M,_)=>{a(v,g,m,_),a(v,m,M,_)},l=[.42,.28,.19],c=[.45,.43,.41],h=[.16,.22,.28],d=[.95,.96,.98];for(let v of s.info.buildings){if(n[v.name])continue;let g=v.p,m=g.length,M=v.y-3,_=v.y+v.h,y=0;for(let E=0;E<m;E++)y+=g[E][0]*g[(E+1)%m][1]-g[(E+1)%m][0]*g[E][1];let w=y<0?g:[...g].reverse();w.forEach((E,F)=>{let B=w[(F+1)%m],L=Math.hypot(B[0]-E[0],B[1]-E[1]),T=(B[0]-E[0])/L,O=(B[1]-E[1])/L,z=O*.06,k=-T*.06,U=(N,q,G=0)=>[E[0]+T*N+z*G,q,E[1]+O*N+k*G];o(U(0,M),U(0,v.y+1.1),U(L,v.y+1.1),U(L,M),c),o(U(0,v.y+1.1),U(0,_),U(L,_),U(L,v.y+1.1),l);for(let N=v.y+1.5;N+1.5<_;N+=3)for(let q=1.2;q+1.6<L;q+=2.8)for(let G of[-1,1]){let K=[U(q,N,G),U(q,N+1.4,G),U(q+1.7,N+1.4,G),U(q+1.7,N,G)];o(...K,h)}});let S=w.reduce((E,F)=>E+F[0],0)/m,x=w.reduce((E,F)=>E+F[1],0)/m,b=w.map(E=>{let F=Math.hypot(E[0]-S,E[1]-x);return[E[0]+(E[0]-S)/F*.9,E[1]+(E[1]-x)/F*.9]}),I=Xn.triangulateShape(b.map(E=>new Et(E[0],E[1])),[]);for(let E of I)a(...E.map(F=>[b[F][0],_+.5,b[F][1]]),d);b.forEach((E,F)=>{let B=b[(F+1)%m];o([E[0],_-.15,E[1]],[E[0],_+.5,E[1]],[B[0],_+.5,B[1]],[B[0],_-.15,B[1]],d)})}let p=new xe;p.setAttribute("position",new Jt(i,3)),p.setAttribute("color",new Jt(r,3)),p.computeVertexNormals();let u=new Ve;u.add(new oe(p,fi(t,e,{side:pe}))),u.children[0].frustumCulled=!1;let f=[];for(let v of s.jumps)for(let g of[-1,1])for(let[m,M]of[[0,"#e8581c"],[-v.up,"#1c62e8"]]){let _=v.x+v.dx*m-v.dz*g*(v.w+1.2),y=v.z+v.dz*m+v.dx*g*(v.w+1.2);f.push([ye(.035,.035,2,6),M,Wt(_,s.y(_,y)+.8,y)])}if(f.length){let v=new oe(We(f),fi(t,e));v.frustumCulled=!1,u.add(v)}return u}var pi=.54,zh=3.12,kh=3.55,Ne=2.9,Ln=3.72,nr=(s,t,e)=>new H(s,t,e),Bl=(s,t,e=14,n=7)=>new Jr(new Gs(s.map(i=>nr(...i)),!1,"catmullrom",.35),e,t,n),pa=(s,t,e,n=.03)=>{let i=new ls,r=s/2-n,a=t/2-n;i.moveTo(-r,-a-n),i.lineTo(r,-a-n),i.quadraticCurveTo(r+n,-a-n,r+n,-a),i.lineTo(r+n,a),i.quadraticCurveTo(r+n,a+n,r,a+n),i.lineTo(-r,a+n),i.quadraticCurveTo(-r-n,a+n,-r-n,a),i.lineTo(-r-n,-a),i.quadraticCurveTo(-r-n,-a-n,-r,-a-n);let o=new Ws(i,{depth:e-n,bevelEnabled:!0,bevelSize:n*.5,bevelThickness:n*.5,bevelSegments:1,curveSegments:3});return o.translate(0,0,-(e-n)/2),o},sn="#a3abb0",gs="#2a2e32",zl="#23272c",Oh="#e2b117";function Jv(s,t){let e=s*pi,n=e/2+.05,i=-zh,r=[];if(r.push([Ct(.13,.15,t?.62:.34),gs,Wt(0,-.02,0)],[ye(.05,.05,.3,8),sn,Wt(.09,-.06,0,0,0,Math.PI/2)]),t)for(let a of[-.22,.22])r.push([ye(.07,.07,.05,10),"#111",Wt(.12,.06,a,0,0,Math.PI/2)]);r.push([Bl([[.12,-.06,0],[.3,-.22,0],[.33,-.7,.02],[.24,-1.25,.1],[.05,-1.62,.2],[0,-1.8,.24]],.042,18,8),sn]),r.push([Bl([[-n,i+.02,-.12],[-n,i+.05,.2],[-n,i+.55,.28],[-n,-2,.27],[-n+.14,-1.82,.25],[0,-1.8,.24],[n-.14,-1.82,.25],[n,-2,.27],[n,i+.55,.28],[n,i+.05,.2],[n,i+.02,-.12]],.032,60,7),sn]),r.push([Ct(e+.1,.05,.05),sn,Wt(0,i-.1,.12)],[Ct(e+.1,.05,.05),sn,Wt(0,i-.1,-.22)],[Ct(e+.06,.05,.04),sn,Wt(0,i+.62,.32)]);for(let a=0;a<s;a++){let o=(a-(s-1)/2)*pi;r.push([pa(pi-.05,.09,.46),zl,Wt(o,i-.045,-.1,.05)],[pa(pi-.05,.56,.08),zl,Wt(o,i+.34,.27,-.16)],[pa(pi-.16,.1,.02,.02),s===6?"#b3261e":"#3b4249",Wt(o,i+.53,.245,-.16)])}return We(r)}var $v=s=>{let t=s*pi,e=-zh;return We([[Ct(.07,1.8,.07),sn,Wt(.12,-.9,.1)],[Ct(t+.1,.05,.05),sn,Wt(0,-1.82,.25)],...[-1,1].map(n=>[Ct(.05,1.35,.05),sn,Wt(n*(t/2+.05),e+.66,.25)]),[Ct(t,.09,.46),zl,Wt(0,e-.04,-.1)],[Ct(t,.56,.08),zl,Wt(0,e+.34,.27,-.16)]])};function Kv(s){let t=s*pi,e=t/2-.02,n=[[Bl([[-e,0,0],[-e,-.12,-.3],[-e+.02,-.3,-.55],[-e+.1,-.33,-.6],[e-.1,-.33,-.6],[e-.02,-.3,-.55],[e,-.12,-.3],[e,0,0]],.02,44,6),gs]];for(let i=0;i<s;i+=2){let r=(i-(s-1)/2)*pi+pi/2,a=s===2?0:r;n.push([Bl([[a,-.33,-.6],[a,-.7,-.62],[a,-1,-.6]],.017,8,5),gs],[ye(.02,.02,s===2?.8:.86,6),gs,Wt(a,-1,-.6,0,0,Math.PI/2)])}return We(n)}function _f(s){let t=[[Ct(Ne*2+.5,.34,.36),sn,Wt(0,-.86,0)]];if(s){for(let e of[-1,1])t.push([Ct(.16,.5,3.2),gs,Wt(e*(Ne-.1),-.45,0)]);return We(t)}for(let e of[-1,1]){let n=e*Ne;t.push([Ct(.1,.16,3),"#7d868c",Wt(n-e*.13,-.52,0)],[Ct(.12,.42,.5),sn,Wt(n-e*.13,-.7,0)]);for(let i of[-1,1])t.push([Ct(.08,.12,1.25),"#6b747a",Wt(n-e*.11,-.36,i*.82)]);for(let i=0;i<6;i++){let r=(i-2.5)*.53;t.push([ye(.215,.215,.07,18),"#17191b",Wt(n,-.24,r,0,0,Math.PI/2)],[ye(.15,.15,.09,12),"#9aa3a9",Wt(n,-.24,r,0,0,Math.PI/2)])}t.push([Ct(.42,.03,3.6),"#868f95",Wt(n-e*.52,-.92,0)]);for(let i of[-.45,0])t.push([Ct(.03,.03,3.6),Oh,Wt(n-e*.73,i,0)]);for(let i of[-1.78,0,1.78])t.push([Ct(.03,.95,.03),Oh,Wt(n-e*.73,-.45,i)]);t.push([Ct(.11,1.75,.11),sn,Wt(n-e*.95,0,0)],[Ct(.12,.1,.12),Oh,Wt(n-e*.3,.86,0)])}return t.push([Ct(Ne*2+.6,.13,.13),sn,Wt(0,.88,0)],[ye(.05,.05,.5,8),gs,Wt(0,1.1,0)]),We(t)}var jv=We([[new os(.27,.43,1,18,1,!0),sn,Wt(0,.5,0)]]),Qv=(()=>{let s=[];for(let t of[-.2,.2])s.push([Ct(.035,1,.035),"#79828a",Wt(t,.5,.62)]);for(let t=0;t<4;t++)s.push([Ct(.4,.025,.025),"#79828a",Wt(0,(t+.5)/4,.62)]);return s.push([Ct(.03,.03,.32),"#79828a",Wt(0,.5,.46)]),We(s)})();function t_(s,t,e,n){let i=new ls;i.moveTo(-t/2,0),i.lineTo(t/2,0),i.lineTo(t/2+.16,e*.45),i.absarc(t/2-n,e-n,n,0,Math.PI/2,!1),i.absarc(-t/2+n,e-n,n,Math.PI/2,Math.PI,!1),i.lineTo(-t/2-.16,e*.45),i.lineTo(-t/2,0);let r=new Ws(i,{depth:s-1.2,bevelEnabled:!0,bevelSize:.55,bevelOffset:-.55,bevelThickness:.6,bevelSegments:5,curveSegments:9});return r.translate(0,0,-(s-1.2)/2),r}var Bh=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),kl=class{constructor(t,e,n){this.group=new Ve,this.lifts=[];let i=fi(e,n,{gloss:.35}),r=fi(e,n,{gloss:.7,side:pe}),a=fi(e,n,{gloss:2.4,side:pe}),o=[],l=[],c=[],h=[],d=[];this.world=t,this.booths=[],this.lines=[];for(let m of t.info.lifts){let M=m.line;t.base(...M[0])>t.base(...M.at(-1))&&(M=[...M].reverse());let _=Ci(M);if(_<60)continue;let y=M[0],w=M.at(-1),S=Math.hypot(w[0]-y[0],w[1]-y[1]),x=(w[0]-y[0])/S,b=(w[1]-y[1])/S,I=Math.atan2(-x,-b),E=!!m.fast,F=E?5:2.4,B=t.info.pylons.map(U=>{let N=(U[0]-y[0])*x+(U[1]-y[1])*b;return Math.abs((U[0]-y[0])*-b+(U[1]-y[1])*x)<9&&N>12&&N<_-12?N:-1}).filter(U=>U>0).sort((U,N)=>U-N);if(B=B.filter((U,N)=>!N||U-B[N-1]>8),B.length<2){let U=Math.round(_/85);B=Array.from({length:U-1},(N,q)=>(q+1)*_/U)}let L=U=>{let N=-1e9;for(let q of[-1,1])for(let G of[-4,0,4])N=Math.max(N,t.base(U[0]-b*q*Ne+x*G,U[1]+x*q*Ne+b*G));return N},T=[{s:0,y:L(y)+Ln},...B.map(U=>{let N=yn(M,U);return{s:U,y:t.base(...N)+9.6,p:N,tower:!0}}),{s:_,y:L(w)+Ln}],O={...m,line:M,len:_,dx:x,dz:b,yaw:I,pts:T,gap:Ne,v:F,fast:E,arc:Math.PI*Ne,rate:1,phase:0};O.total=2*(_+O.arc),this.lifts.push(O);for(let U=0;U<60;U++){let N=0;for(let q=5;q<_-5;q+=4)for(let G of[-1,1]){let K=this.at(O,q,G),dt=t.y(K[0],K[2])+Ln+Math.min(2.2,Math.min(q,_-q)*.06)-K[1];if(dt<=.01)continue;N++;let J=1;for(;J<T.length-1&&T[J].s<q;)J++;((q-T[J-1].s)/(T[J].s-T[J-1].s)>.5||J===1)&&J<T.length-1?T[J].y+=dt*.6:J>1&&(T[J-1].y+=dt*.6)}if(!N)break}let z=U=>{if(!E)return F;let N=(U+O.arc/2)%(O.total/2),q=Math.abs(N>O.total/4?N-O.total/2:N)-O.arc/2;return .95+(F-.95)*Bh((q-3)/11)};O.T=[0];for(let U=0;U<O.total;U+=.5)O.T.push(O.T.at(-1)+.5/z(U+.25));O.time=O.T.at(-1),O.n=Math.round(O.time/({6:8.5,4:7.5,2:6.2}[m.seats]||7)),O.gapT=O.time/O.n,O.booth=[],T.forEach((U,N)=>{if(U.tower){let q=t.base(...U.p)-1.2;h.push({x:U.p[0],z:U.p[1],y:U.y,g:q,yaw:I}),c.push([String(N),U.p[0]-x*.46,Math.min(U.y-2,q+5.2),U.p[1]-b*.46,I,.62])}}),[[y,T[0].y,1],[w,T.at(-1).y,-1]].forEach(([U,N,q])=>{let G=N-Ln,K=Wt(U[0],N,U[1],0,I),dt=(bt,Ht,...Yt)=>o.push([bt,Ht,K.clone().multiply(Wt(...Yt))]),J=-q;if(E){l.push(["shell",K.clone().multiply(Wt(0,-.32,J*3.4))]),dt(Ct(1.3,Ln+4,1.6),"#b9c0c4",0,-Ln/2-2,J*-.6),dt(Ct(.8,Ln+4,1.1),"#b9c0c4",0,-Ln/2-2,J*6.6),dt(Ct(5,.25,14.4),"#50585e",0,-.3,J*3.4);for(let bt of[-1,1]){dt(Ct(.12,.14,13.4),"#7f888e",bt*Ne,.22,J*3.4);for(let Ht=0;Ht<16;Ht++)dt(ye(.16,.16,.1,10),"#16181a",bt*Ne,.42,J*(3.4+(Ht-7.5)*.8),0,0,Math.PI/2)}dt(ye(2.7,2.7,.16,36),"#6b7379",0,.1,-J*.2)}else{dt(ye(Ne,Ne,.1,40),"#8b9399",0,0,0),dt(new Zr(Ne-.02,.09,8,48),"#1b1d1f",0,0,0,Math.PI/2);for(let bt=0;bt<6;bt++)dt(Ct(Ne*1.9,.16,.14),"#666f75",0,.1,0,0,bt*Math.PI/6);dt(ye(.34,.34,.7,14),gs,0,.1,0),dt(ye(.36,.5,Ln+4,18),sn,0,-Ln/2-2.1,0),dt(Ct(.5,.42,5.6),sn,0,.72,J*1.9),dt(Ct(.6,Ln+5,.6),sn,0,-Ln/2-1.6,J*4.4),q>0&&(dt(pa(1.7,1.25,3,.18),"#2f5d8c",0,1.55,J*1.3),dt(Ct(1.74,.14,3.04),"#e8ecef",0,1.25,J*1.3))}let ot=Ne+3.1,ft=J*1.5,Rt=U[0]-b*ot+-x*ft,gt=U[1]+x*ot-b*ft,Dt=Math.max(t.base(Rt,gt),G-.6)-N,re=(bt,Ht,Yt,Z,Q,...at)=>dt(bt,Ht,ot+Yt,Dt+Z,ft+Q,...at);this.booths.push([Rt,gt]),O.booth.push([Rt,gt]),re(Ct(2.3,3.2,2.7),"#6d5139",0,-.6,0);for(let[bt,Ht]of[[-1.1,-1.3],[1.1,-1.3],[-1.1,1.3],[1.1,1.3]])re(Ct(.14,1.4,.14),"#4d3826",bt,1.65,Ht);if(re(Ct(3.1,.14,3.5),"#3b2c20",0,2.38,0),re(pa(3,.34,3.4,.14),"#f2f5fa",0,2.6,0),l.push(["glass",Ct(2.16,1.3,2.56),K.clone().multiply(Wt(ot,Dt+1.62,ft))]),re(Ct(.07,2,.9),"#8b3a22",-1.17,.1+.9,.4),re(Ct(.5,.06,.06),"#d9d9d9",-1.4,1.1,-.9),re(ye(.05,.05,.3,8),"#c81e1e",-1.6,1.15,-.9),c.push([m.name,U[0]+x*J*(E?-10.55:-.2)*-1*(q>0,1),N+(E?1:2.75),U[1]+b*J*(E?-10.55:-.2)*-1,q>0?I+Math.PI:I,3.6,1]),q>0){let bt=Math.min(4,Math.max(2,m.seats/2+1)),Ht=-Ln+.1;for(let Yt=0;Yt<=bt;Yt++)for(let Z=0;Z<5;Z++){let Q=Ne+(Yt-bt/2)*1.35,at=3.5+Z*2.4,St=U[0]-b*Q-x*at,mt=U[1]+x*Q-b*at,Vt=t.y(St,mt)-N;if(!this.blocked(Rt,gt,St,mt)&&(dt(ye(.028,.028,1.3,7),"#e8641c",Q,Vt+.5,at),Z)){let kt=U[0]-b*Q-x*(at-2.4),te=U[1]+x*Q-b*(at-2.4),ee=t.y(kt,te)-N,le=Math.hypot(2.4,Vt-ee);dt(Ct(.022,.022,le),"#1c3f8f",Q,(Vt+ee)/2+1,at-1.2,Math.atan2(-(Vt-ee),2.4))}}for(let Yt=0;Yt<bt;Yt++)for(let Z=0;Z<4;Z++){let Q=Ne+(Yt+.5-bt/2)*1.35,at=4.2+Z*2+(Yt*7+Z*3)%5*.1;this.lines.push([U[0]-b*Q-x*at,U[1]+x*Q-b*at,I+((Yt*5+Z*3)%7-3)*.07,O])}dt(Ct(2.6,.05,.16),"#c81e1e",Ne,Ht-.02,1.4)}});let k=[];for(let U=0;U<O.total;){let N=this.loop(O,U);k.push([N[0],N[1]+0,N[2]]),U+=U>_&&U<_+O.arc||U>2*_+O.arc?.6:5}d.push(k)}let p=(m,M,_=!0)=>{let y=new oe(m,M);return y.frustumCulled=!1,this.group.add(y),_&&this.solid.push(y),y};this.solid=[],p(We(o),i);let u=t_(15.4,6.5,2.35,.85),f=[],v=[];for(let m of l)if(m[0]==="glass")v.push([m[1],"#1d2a33",m[2]]);else{let M=m[1];f.push([u,"#dfe5e9",M]);for(let _ of[-1,1])v.push([Ct(.05,.72,12.6),"#101820",M.clone().multiply(Wt(_*3.4,1.12,0))]),f.push([Ct(.06,.16,13.2),"#b3261e",M.clone().multiply(Wt(_*3.36,.42,0,0,0,_*-.1))]);for(let _ of[-1,1])v.push([Ct(4.6,.85,.05),"#101820",M.clone().multiply(Wt(0,1.2,_*7.7))])}p(We(f),r),p(We(v),a);let g=(m,M,_=!0)=>{let y=new wi(m,i,M);return y.frustumCulled=!1,y.count=0,this.group.add(y),_&&this.solid.push(y),y};this.towers=h,this.tube=g(jv,h.length),this.heads=g(_f(!1),24),this.ladders=g(Qv,24),this.headF=g(_f(!0),h.length,!1),this.kinds={};for(let m of[2,4,6])this.kinds[m]={near:g(Jv(m,m===6),14),far:g($v(m),320,!1),bar:g(Kv(m),14)};this.ribbon=Vh(d,e,.021,[.03,.033,.036]),this.group.add(this.ribbon),this.group.add(Gh(c,e,n)),this.cx=this.cz=1e9,this.m=new Qt,this.riders=null}blocked(t,e,n,i){return Math.hypot(t-n,e-i)<1.9}at(t,e,n){let i=1;for(;i<t.pts.length-1&&t.pts[i].s<e;)i++;let r=t.pts[i-1],a=t.pts[i],o=Math.min(1,Math.max(0,(e-r.s)/(a.s-r.s))),l=r.y+(a.y-r.y)*o-4*o*(1-o)*(a.s-r.s)*.016,c=yn(t.line,e);return[c[0]-t.dz*n*Ne,l,c[1]+t.dx*n*Ne]}loop(t,e){if(e=(e%t.total+t.total)%t.total,e<=t.len)return[...this.at(t,e,1),t.yaw];let n=e<t.len+t.arc;if(!n&&e<=2*t.len+t.arc)return[...this.at(t,2*t.len+t.arc-e,-1),t.yaw+Math.PI];let i=n?(e-t.len)/Ne:(e-2*t.len-t.arc)/Ne,r=n?t.line.at(-1):t.line[0],a=(n?t.pts.at(-1):t.pts[0]).y,o=n?1:-1,l=o*Ne*Math.cos(i),c=o*Ne*Math.sin(i);return[r[0]-t.dz*l+t.dx*c,a,r[1]+t.dx*l+t.dz*c,t.yaw+i+(n?0:Math.PI)]}u(t,e){e=(e%t.time+t.time)%t.time;let n=0,i=t.T.length-1;for(;i-n>1;){let r=n+i>>1;t.T[r]<=e?n=r:i=r}return Math.min(t.total,(n+(e-t.T[n])/(t.T[i]-t.T[n]))*.5)}chairU(t,e){return this.u(t,t.phase+e*t.gapT)}pickChair(t,e){let n=0,i=1e9;for(let r=0;r<t.n;r++){let a=this.chairU(t,r),o=a>=e?a-e:1e6+e-a;o<i&&(i=o,n=r)}return n}seat(t,e,n){return(n-(t.seats-1)/2)*pi}taken(t,e,n){let i=Math.imul(e*31+n*7+t.seats*101+(t.len|0),2654435761)>>>0;return i=(i^i>>>13)%100,(Math.imul(e+3,40503)>>>4)%100>22&&i<62}step(t){for(let e of this.lifts)e.phase=(e.phase+t*e.rate)%e.time}update(t,e){let n=new Ge(0,0,0,"YXZ"),i=new Te,r=nr(0,0,0),a=nr(1,1,1),o=this.m,l=new Qt,c={2:[0,0],4:[0,0],6:[0,0]},h=this.riders;h&&h.begin();for(let d of this.lifts){let p=this.kinds[d.seats]||this.kinds[4],u=c[d.seats]||c[4];for(let f=0;f<d.n;f++){let v=this.chairU(d,f),g=this.loop(d,v),m=Math.hypot(g[0]-t.x,g[1]-t.y,g[2]-t.z);if(m>1500)continue;let M=e&&e.L===d&&e.i===f,_=M?0:Math.sin(d.phase*1.3+f*2.1)*.018;if(i.setFromEuler(n.set(_,- -g[3],0)),o.compose(r.set(g[0],g[1],g[2]),i,a),m<42&&u[0]<14){p.near.setMatrixAt(u[0],o);let y=v<d.len,w=y?1-Bh((v-14)/8)+Bh((v-d.len+26)/8):1;p.bar.setMatrixAt(u[0]++,l.copy(o).multiply(Wt(0,-zh+.64,.22,w*1.75)))}else u[1]<320&&p.far.setMatrixAt(u[1]++,o);if(h&&m<420&&v>1.5&&v<d.len-2)for(let y=0;y<d.seats;y++)this.taken(d,f,y)&&!(M&&y===e.k)&&h.add(l.copy(o).multiply(Wt(this.seat(d,f,y),-kh,0)),f*7+y*3+d.seats,m)}}for(let d of[2,4,6]){let p=this.kinds[d];p.near.count=p.bar.count=c[d][0],p.far.count=c[d][1];for(let u of[p.near,p.bar,p.far])u.instanceMatrix.needsUpdate=!0}if(h&&h.end(),Math.hypot(t.x-this.cx,t.z-this.cz)>12){this.cx=t.x,this.cz=t.z;let d=0,p=0,u=0;for(let f of this.towers){let v=f.y-.7-f.g,g=Math.hypot(f.x-t.x,f.z-t.z);i.setFromEuler(n.set(0,f.yaw,0)),this.tube.setMatrixAt(u++,o.compose(r.set(f.x,f.g,f.z),i,nr(1,v,1))),g<170&&d<24?(this.ladders.setMatrixAt(d,o),this.heads.setMatrixAt(d++,o.compose(r.set(f.x,f.y,f.z),i,a))):this.headF.setMatrixAt(p++,o.compose(r.set(f.x,f.y,f.z),i,a))}this.tube.count=u,this.heads.count=this.ladders.count=d,this.headF.count=p;for(let f of[this.tube,this.heads,this.ladders,this.headF])f.instanceMatrix.needsUpdate=!0}}near(t,e,n=24){return this.lifts.find(i=>Math.hypot(i.line[0][0]-t,i.line[0][1]-e)<n)}hit(t,e,n=.3){for(let i of this.towers){let r=Math.hypot(t-i.x,e-i.z);if(r<.43+n)return[i.x,i.z,.43+n,r]}for(let i of this.lifts)for(let r of[0,1]){let a=r?i.line.at(-1):i.line[0],o=Math.hypot(t-a[0],e-a[1]);if(o<.75+n)return[a[0],a[1],.75+n,o];let l=i.booth[r],c=Math.hypot(t-l[0],e-l[1]);if(c<1.5+n)return[l[0],l[1],1.5+n,c]}return null}};function Vh(s,t,e,n,i=0){let r=[],a=[],o=[],l=[];for(let p of s)for(let u=0;u<p.length;u++){let f=p[Math.max(0,u-1)],v=p[Math.min(p.length-1,u+1)],g=nr(v[0]-f[0],v[1]-f[1],v[2]-f[2]).normalize(),m=r.length/3;for(let M of[-1,1])r.push(...p[u]),a.push(g.x,g.y,g.z),o.push(M);u&&l.push(m-2,m-1,m,m-1,m+1,m)}let c=new xe,h=(p,u)=>new Jt(p,u);c.setAttribute("position",h(r,3)),c.setAttribute("aD",h(a,3)),c.setAttribute("aS",h(o,1)),c.setIndex(l);let d=new oe(c,new ce({glslVersion:ve,side:pe,uniforms:{...t,uR:{value:e},uCol:{value:nr(...n)},uPxl:{value:1/900}},vertexShader:"uniform vec3 uEye; uniform float uR, uPxl; in vec3 aD; in float aS; out vec3 vP, vS; out float vK; void main(){ vec3 e = uEye-position; float d = length(e), w = max(uR,d*uPxl*.75*tan(.5)); vK = uR/w; vec3 s = normalize(cross(aD,e)); vS = vec3(aS); vP = position+s*aS*w; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${Fe} in vec3 vP, vS; in float vK; out vec4 o; uniform vec3 uCol; void main(){ float r = sqrt(max(0.,1.-vS.x*vS.x)); o = vec4(film(haze(uCol*(SKYC*.6+SUNC*(.25+.45*r)+${i.toFixed(2)}),vP)),clamp(vK*1.6,.25,1.)); }`,transparent:!0}));return d.frustumCulled=!1,d.renderOrder=2,d}function Gh(s,t,e,n={}){let i=[...new Set(s.map(w=>w[0]))],r=w=>w.length>3,a=document.createElement("canvas"),o=128,l=[],c=0;for(let w of i)l.push([w,c]),c+=o;let h=Math.ceil(c/2048),d=640;a.width=d*h,a.height=Math.min(2048,c||1);let p=a.getContext("2d"),u={};p.textAlign="center",p.textBaseline="middle";for(let[w,S]of l){let x=Math.floor(S/2048)*d,b=S%2048,I=r(w)?d:128,E=n[w]||{};p.fillStyle=E.bg||(r(w)?"#163a5c":"#f4f4f0"),p.fillRect(x,b,I,o),p.strokeStyle=E.fg||(r(w)?"#ffffff":"#16181b"),p.lineWidth=6,p.strokeRect(x+7,b+7,I-14,o-14),p.fillStyle=E.fg||(r(w)?"#fff":"#111");let F=w.split("|");F.forEach((B,L)=>{let T=r(w)?F.length>1?50:66:84;do p.font=`800 ${T}px system-ui,sans-serif`;while(p.measureText(B).width>I-44&&(T-=3)>14);p.fillText(B,x+I/2,b+o*(L+.5)/F.length*(F.length>1?.84:1)+(F.length>1?o*.08:4))}),u[w]=[x/a.width,b/a.height,I/a.width,o/a.height,I/o]}let f=[],v=[],g=[],m=[];for(let[w,S,x,b,I,E]of s){let[F,B,L,T,O]=u[w],z=E/O,k=Math.cos(I),U=Math.sin(I),N=f.length/3;for(let[q,G]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])f.push(S+k*q*E,x+G*z,b-U*q*E),g.push(U,0,k),v.push(F+L*(q+.5),B+T*(.5-G));m.push(N,N+1,N+2,N,N+2,N+3)}let M=new as(a);M.flipY=!1,M.anisotropy=8,M.generateMipmaps=!0,M.minFilter=_n;let _=new xe;_.setAttribute("position",new Jt(f,3)),_.setAttribute("normal",new Jt(g,3)),_.setAttribute("uv",new Jt(v,2)),_.setIndex(m);let y=new oe(_,new ce({glslVersion:ve,side:pe,uniforms:{...t,tLight:e,tS:{value:M}},vertexShader:"out vec2 u; out vec3 vP, vN; void main(){ u = uv; vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Fe} uniform sampler2D tS; in vec2 u; in vec3 vP, vN; out vec4 o; void main(){ vec3 n = normalize(vN); bool back = dot(n,uEye-vP) < 0.; if (back) n = -n; vec3 c = back ? vec3(.35) : pow(texture(tS,u).rgb,vec3(2.2)); o = vec4(film(haze(c*(SUNC*max(dot(n,uSun),0.)*.7+SKYC*.7+.35),vP)),1.); }`}));return y.frustumCulled=!1,y}var Hh=(s,t)=>(s>>4)*1024+(t>>4);function Mf(s){let t=s.info,e={spans:[],poles:[],signs:[],posts:[],rails:[],gates:[],grid:new Map,m:0},n=(f,v)=>f>6&&v>6&&f<4090&&v<4090,i=(f,v,g,m)=>g.some(M=>M.some((_,y)=>y&&e_(f,v,M[y-1],_)<m*m)),r=t.lifts.map(f=>f.line),a=t.buildings.map(f=>[...f.p,f.p[0]]),o=(f,v,g)=>{let m={a:f,b:v,kind:g},M=Math.ceil(Math.hypot(v[0]-f[0],v[1]-f[1])/6);for(let _=0;_<=M;_++){let y=Hh(f[0]+(v[0]-f[0])*_/M,f[1]+(v[1]-f[1])*_/M),w=e.grid.get(y);w||e.grid.set(y,w=[]),w.includes(m)||w.push(m)}return m},l=(f,v)=>{let g=[];for(let m=1;m<f.length;m++){let M=f[m-1],_=f[m],y=Math.max(1,Math.round(Math.hypot(_[0]-M[0],_[1]-M[1])/v));for(let w=m>1?1:0;w<=y;w++)g.push([M[0]+(_[0]-M[0])*w/y,M[1]+(_[1]-M[1])*w/y])}return g},c=(f,v)=>t.runs.some(g=>g.line.some((m,M)=>{if(!M)return!1;let _=g.line[M-1],y=m[0]-_[0],w=m[1]-_[1],S=v[0]-f[0],x=v[1]-f[1],b=y*x-w*S;if(!b)return!1;let I=((f[0]-_[0])*x-(f[1]-_[1])*S)/b,E=((f[0]-_[0])*w-(f[1]-_[1])*y)/b;return I>=0&&I<=1&&E>-.35&&E<1.35})),h=(f,v,g)=>{let m=null,M=0;for(let[_,y]of l(f,8)){let w=Math.hypot(...s.slope(_,y,3));if(!n(_,y)||w>1.35||i(_,y,a,5)||i(_,y,r,7)||v&&i(_,y,t.roads,12)){m=null;continue}let x=s.y(_,y),b=[_,x,y];if(e.poles.push(b),m&&!c([m[0],m[2]],[_,y])&&(e.spans.push([m,b]),o([m[0],m[2]],[_,y],"rope"),e.m+=Math.hypot(_-m[0],y-m[2]),v&&++M%8===4)){let I=_-m[0],E=y-m[2],F=Math.hypot(I,E),B=(_+m[0])/2,L=(y+m[2])/2,T=-E/F,O=I/F;g(B+T*3,L+O*3)||(T=-T,O=-O),e.signs.push([B,(x+m[1])/2,L,Math.atan2(T,O)])}m=b}},d=t.boundary,p=[...d,d[0]],u=(f,v)=>{let g=!1;for(let m=0,M=d.length-1;m<d.length;M=m++)d[m][1]>v!=d[M][1]>v&&f<(d[M][0]-d[m][0])*(v-d[m][1])/(d[M][1]-d[m][1])+d[m][0]&&(g=!g);return g};e.inside=u,h(p,!0,u);for(let f of t.ropes)h(f,!1);for(let f of t.gates)e.gates.push(f.map(([v,g])=>[v,s.y(v,g),g]));for(let f of t.fences){let v=null;for(let[g,m]of l(f,2.4)){if(!n(g,m)){v=null;continue}let M=[g,s.y(g,m),m];e.posts.push(M),v&&!c([v[0],v[2]],[g,m])&&(e.rails.push([v,M]),o([v[0],v[2]],[g,m],"fence")),v=M}}return e.cross=(f,v,g,m)=>{for(let M of new Set([Hh(f,v),Hh(g,m)]))for(let _ of e.grid.get(M)||[]){let{a:y,b:w}=_,S=g-f,x=m-v,b=w[0]-y[0],I=w[1]-y[1],E=S*I-x*b;if(Math.abs(E)<1e-9)continue;let F=((y[0]-f)*I-(y[1]-v)*b)/E,B=((y[0]-f)*x-(y[1]-v)*S)/E;if(F>=0&&F<=1&&B>=0&&B<=1){let L=Math.hypot(b,I),T=-I/L,O=b/L;return T*S+O*x>0&&(T=-T,O=-O),{kind:_.kind,nx:T,nz:O}}}return null},e}function e_(s,t,e,n){let i=n[0]-e[0],r=n[1]-e[1],a=Math.min(1,Math.max(0,((s-e[0])*i+(t-e[1])*r)/(i*i+r*r||1)));return(s-e[0]-i*a)**2+(t-e[1]-r*a)**2}var yf=1.12;function Sf(s,t,e){let n=s.ropes,i=new Ve,r=fi(t,e),a=(w,S)=>{let x=new wi(w,r,Math.max(1,S.length));return x.count=S.length,S.forEach((b,I)=>x.setMatrixAt(I,b)),x.frustumCulled=!1,i.add(x),x},o=We([[ye(.017,.021,2.1,6),"#c9a767",Wt(0,.55,0)],[ye(.024,.024,.22,6),"#e4561b",Wt(0,1.5,0)],...[.2,.6,1].map(w=>[ye(.024,.024,.02,6),"#8f7340",Wt(0,w,0)])]),l=a(o,n.poles.map((w,S)=>Wt(w[0],w[1],w[2],Math.sin(S*12.9)*.06,S,Math.sin(S*7.7)*.06))),c=(w,S,x,b,I=5)=>Array.from({length:I+1},(E,F)=>{let B=F/I;return[w[0]+(S[0]-w[0])*B,w[1]+(S[1]-w[1])*B+x-4*B*(1-B)*b,w[2]+(S[2]-w[2])*B]});i.add(Vh(n.spans.map(([w,S],x)=>c(w,S,yf,.16+x*7%5*.025)),t,.0075,[.85,.3,.02]));let h=[],d=[];n.spans.forEach(([w,S],x)=>{let b=Math.max(2,Math.round(Math.hypot(w[0]-S[0],w[2]-S[2])/1.6)),I=.16+x*7%5*.025,E=Math.hypot(S[0]-w[0],S[2]-w[2])||1,F=(S[0]-w[0])/E*.05,B=(S[2]-w[2])/E*.05;for(let L=0;L<b;L++){let T=(L+.5)/b,O=w[0]+(S[0]-w[0])*T,z=w[1]+(S[1]-w[1])*T+yf-4*T*(1-T)*I,k=w[2]+(S[2]-w[2])*T,U=.26+L*3%4*.03;for(let[N,q]of[[-1,0],[1,0],[.8,1],[-1,0],[.8,1],[-.8,1]])h.push(O+F*N,z-U*q,k+B*N),d.push(q,x*3.7+L*1.3)}});let p=new xe;p.setAttribute("position",new Jt(h,3)),p.setAttribute("uv",new Jt(d,2));let u=new oe(p,new ce({glslVersion:ve,side:pe,uniforms:t,vertexShader:"uniform float uTime; out vec3 vP; void main(){ vP = position; float w = sin(uTime*5.+uv.y*9.)+.6*sin(uTime*8.3+uv.y*5.); vP += vec3(.10+.05*w,.05+.02*w,.07*w)*uv.x; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`${Fe} in vec3 vP; out vec4 o; void main(){ vec3 n = normalize(cross(dFdx(vP),dFdy(vP))); o = vec4(film(haze(vec3(.95,.24,.02)*(SUNC*(.18+.55*abs(dot(n,uSun)))+SKYC*.7),vP)),1.); }`}));u.frustumCulled=!1,i.add(u);let f=n.signs.map(([w,S,x,b])=>["SKI AREA|BOUNDARY",w+Math.sin(b)*.05,S+1.02,x+Math.cos(b)*.05,b,1.5]),v=[];for(let[w,S]of n.gates){let x=[(w[0]+S[0])/2,(w[1]+S[1])/2,(w[2]+S[2])/2],b=Math.hypot(S[0]-w[0],S[2]-w[2]),I=Math.atan2(-(S[2]-w[2]),S[0]-w[0]);for(let E of[w,S])v.push([ye(.07,.07,3.4,10),"#5b4630",Wt(E[0],E[1]+1.3,E[2])]);v.push([Ct(b+.3,.12,.1),"#5b4630",Wt(x[0],x[1]+2.95,x[2],0,I)]);for(let E of[0,Math.PI])f.push(["OPEN|ACCESS GATE",x[0]+Math.sin(I+E)*.08,x[1]+2.55,x[2]+Math.cos(I+E)*.08,I+E,Math.min(2.6,b*.8)])}if(v.length){let w=new oe(We(v),r);w.frustumCulled=!1,i.add(w),i.solid2=w}f.length&&i.add(Gh(f,t,e,{"SKI AREA|BOUNDARY":{bg:"#d8401a",fg:"#fff"},"OPEN|ACCESS GATE":{bg:"#1d7a45",fg:"#fff"}}));let g=We([[Ct(.11,1.7,.11),"#6d5a45",Wt(0,.45,0)]]),m=a(g,n.posts.map((w,S)=>Wt(w[0],w[1],w[2],0,S*.3,Math.sin(S*5.1)*.03))),M=We([.42,.8,1.16].map(w=>[Ct(1,.14,.035),"#8a7459",Wt(0,w,0)])),_=n.rails.map(([w,S])=>{let x=new H(S[0]-w[0],S[1]-w[1],S[2]-w[2]),b=x.length(),I=Math.atan2(-x.z,x.x);return Wt((w[0]+S[0])/2,(w[1]+S[1])/2,(w[2]+S[2])/2,0,I,Math.asin(x.y/b)).scale(new H(b+.1,1,1))}),y=a(M,_);return i.solid=[l,m,y,...i.solid2?[i.solid2]:[]],i}var n_=Math.PI*2,Xh=(s,t,e)=>Math.min(e,Math.max(t,s)),pn=(s,t,e)=>s+(t-s)*e,ma=s=>(s=Xh(s,0,1),s*s*(3-2*s)),i_=.105,s_=-.17,bf=1.7,wf=3.7,r_=s=>.72+.3*Math.abs(s),qh=(s,t=0)=>Math.max(Math.abs(s)/r_(s),.95*Math.min(1,Math.abs(t)))*(s<0?-1:1),Wh=(s,t)=>{let e=t>0?i_:s_;return[Math.sin(t)*e,s+e-Math.cos(t)*e]};function Tf(s,t,e=0){let n=Math.abs(qh(t,e)),i=ma((Math.abs(t)-2)/1.4),r=pn(.61,.37,i),a=n?r*Math.abs(t)/n/2:0,o=Xh(a/.3,0,1),l=.3*o*(1-i*.75),c=-pn(.56,.74,i)*o;if(s-=Math.floor(s),s<r){let _=s/r,y=_<.16?l*(1-ma(_/.16)):_>.55?c*ma((_-.55)/.45)**1.3:0;return[...Wh(pn(-a,a,_),y),y]}let h=(s-r)/(1-r),d=Wh(a,c),p=Wh(-a,l),u=n?(1-r)/n*Math.abs(t):0,f=2*h**3-3*h*h+1,v=h**3-2*h*h+h,g=-2*h**3+3*h*h,m=h**3-h*h,M=pn(.055+.035*o,.23,i)*Math.sin(Math.PI*h**pn(.8,.62,i));return[f*d[0]+g*p[0]+M,f*d[1]+g*p[1]+(v+m)*u*.8,h<.72?pn(c,l,ma(h/.72))-i*.45*Math.sin(Math.PI*Xh(h/.7,0,1)):l]}function Af(s,t,e=0){let n=ma((Math.abs(t)-2)/1.4),i=Math.min(1,Math.abs(t)/1.2+Math.abs(e)*.4),r=(a,o)=>Math.cos(n_*a*(s-o));return{run:n,drop:pn(.018*i,.072,n),bob:pn(.018*i*r(2,.3),-.042*r(2,.185),n),sway:-pn(.03,.012,n)*i*r(1,.3),yaw:-pn(.13,.16,n)*i*r(1,.02),tilt:-pn(.05,.06,n)*i*r(1,.3),chest:pn(.15,.24,n)*i*r(1,.04),pitch:-pn(.05+.02*i,.23,n)-.018*i*r(2,.1),swing:[-1,1].map(a=>a*pn(.46*i,.78,n)*r(1,.03)),bend:[-1,1].map(a=>pn(.3+.26*i*Math.max(0,a*r(1,.05)),1.55+.22*a*r(1,.05),n))}}var ln=(s=0,t=0,e=0)=>new H(s,t,e),ir=ln(),tn=1/120;var Ef=[.13,.13,.14,.08,.08,.06,.06,.05,.05,.11,.11,.07,.07,.09,.09],xs=[3,4,1.4,1.4,1.4,.7,.7,.5,.5,2,2,1.2,1.2,1.3,1.3],Cf=[[0,.95,0],[0,1.42,0],[0,1.7,-.01],[-.185,1.43,0],[.185,1.43,0],0,0,0,0,[-.095,.93,0],[.095,.93,0]].map(s=>s&&ln(...s)),o_=[[0,1,1],[0,9,1],[0,10,1],[9,10,1],[1,3,1],[1,4,1],[3,4,1],[3,9,.25],[4,10,.25],[3,10,.25],[4,9,.25],[1,2,1],[2,3,.4],[2,4,.4]],l_=[[3,5,.29],[4,6,.29],[5,7,.265],[6,8,.265],[9,11,.41],[10,12,.41],[11,13,.4063],[12,14,.4063]],c_=[[3,7,.22],[4,8,.22],[9,13,.34],[10,14,.34],[11,12,.17],[13,14,.19],[5,1,.22],[6,1,.22],[7,0,.2],[8,0,.2],[7,1,.2],[8,1,.2],[2,11,.28],[2,12,.28],[2,7,.16],[2,8,.16],[2,9,.5],[2,10,.5],[11,1,.28],[12,1,.28]],Vl=class{constructor(t,e,n,i,r=1,a=null,o=Math.random){this.w=i,this.k=r,this.s=e,this.acc=0,this.t=0,this.p=t.map(u=>u.clone()),this.q=this.p.map(u=>u.clone());let l=ln(e.vx,e.vy,e.vz),c=l.length(),h=ln(-e.vz,0,e.vx);h.lengthSq()<.01&&h.set(1,0,0),h.normalize();let d=h.multiplyScalar(-Math.min(8.5,1.4+n*.42+c*.16)).add(ln((o()-.5)*2.4,(o()-.5)*6,(o()-.5)*2.4)),p=this.p[13].clone().add(this.p[14]).multiplyScalar(.5).lerp(this.p[0],.45);this.p.forEach((u,f)=>{let v=ln().crossVectors(d,ir.copy(u).sub(p)).add(l);f>4&&f<9&&v.add(ln(o()-.5,o()*.8,o()-.5).multiplyScalar(2.4)),this.q[f].addScaledVector(v,-tn)}),this.off=n>6||c>7,this.skis=[0,1].map(u=>{let f=a[u],v=ln(0,.02,-.8).applyMatrix4(f),g=ln(0,.02,.9).applyMatrix4(f),m=ln(0,1,0).transformDirection(f),M=()=>(o()-.5)*2,_=l.clone().multiplyScalar(.75+o()*.35).add(ln(M(),1+o()*2.2,M())),y=ln(M()*2.2,M()*2.5,M()*2.2);return{p:[v,g],q:[v,g].map((w,S)=>w.clone().addScaledVector(_.clone().addScaledVector(y,S?1:-1),-tn)),up:m,len:v.distanceTo(g),at:this.off?.03+u*.16+o()*.12:1e9}}),this.tips=[0,1].map(u=>{let f=this.p[7+u].clone().add(ln(0,-.7,.6));return{p:f,q:f.clone().addScaledVector(l,-tn)}})}ground(t,e,n,i){let r=this.w.y(t.x,t.z);if(t.y-n>r)return!1;let a=this.w.normal(t.x,t.z,.4),o=(r+n-t.y)*a[1];t.x+=a[0]*o,t.y+=a[1]*o,t.z+=a[2]*o;let l=t.x-e.x,c=t.y-e.y,h=t.z-e.z,d=l*a[0]+c*a[1]+h*a[2];l-=d*a[0],c-=d*a[1],h-=d*a[2];let p=Math.hypot(l,c,h),u=p?Math.min(1,i*Math.max(o,9.8*tn*tn)*1.3/p):0;return e.x+=l*u+a[0]*d*.85,e.y+=c*u+a[1]*d*.85,e.z+=h*u+a[2]*d*.85,!0}stick(t,e,n,i,r=1,a=1){let o=ir.subVectors(e,t),l=o.length()||1e-6,c=(l-n)/l*i,h=r+a;t.addScaledVector(o,c*r/h),e.addScaledVector(o,-c*a/h)}step(t){for(this.acc=Math.min(.08,this.acc+t);this.acc>=tn;)this.acc-=tn,this.sub()}sub(){let{p:t,q:e,s:n,w:i}=this,r=this.k;this.t+=tn;let a=9.81*tn*tn,o=0,l=ln(),c=ln();t.forEach((u,f)=>{o+=xs[f],l.addScaledVector(u,xs[f]),c.addScaledVector(ir.subVectors(u,e[f]),xs[f])}),l.divideScalar(o),c.divideScalar(o);let h=(n.vx*tn-c.x)*5*tn+(n.x-l.x)*14*tn*tn,d=(n.vz*tn-c.z)*5*tn+(n.z-l.z)*14*tn*tn,p=Math.min(1,this.t/1.2)*.006;t.forEach((u,f)=>{let v=e[f],g=u.x,m=u.y,M=u.z,_=g-v.x,y=m-v.y,w=M-v.z;u.x+=c.x+(_-c.x)*(.997-p)+h,u.y+=c.y+(y-c.y)*(.997-p)-a,u.z+=c.z+(w-c.z)*(.997-p)+d,v.set(g,m,M)});for(let u=0;u<7;u++){for(let[v,g,m]of o_)this.stick(t[v],t[g],Cf[v].distanceTo(Cf[g])*r,m,1/xs[v],1/xs[g]);for(let[v,g,m]of l_)this.stick(t[v],t[g],m*r,1,1/xs[v],1/xs[g]);for(let[v,g,m]of c_)t[v].distanceTo(t[g])<m*r&&this.stick(t[v],t[g],m*r,.5);let f=this.front(9,10);for(let[v,g,m,M]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let _=ir.copy(t[g]).sub(t[v]).dot(f)-t[m].clone().sub(t[v]).dot(f)*.5;if(_*M<.015){let y=(.015*M-_)*.4;t[g].addScaledVector(f,y),t[v].addScaledVector(f,-y*.3),t[m].addScaledVector(f,-y*.3)}}t.forEach((v,g)=>this.ground(v,e[g],Ef[g]*r,u?0:g>6&&g<9?.3:.42))}i.eachTree(l.x,l.z,2.2,u=>{let f=.16+i.th[u]*.012;t.forEach((v,g)=>{let m=v.x-i.tx[u],M=v.z-i.tz[u],_=Math.hypot(m,M),y=f+Ef[g];_<y&&_>1e-5&&(v.x+=m/_*(y-_),v.z+=M/_*(y-_))})});for(let u of this.skis)if(!(this.t<u.at)){u.p.forEach((f,v)=>{let g=u.q[v],m=f.x,M=f.y,_=f.z;f.x+=(m-g.x)*.998,f.y+=(M-g.y)*.998-a,f.z+=(_-g.z)*.998,g.set(m,M,_)});for(let f=0;f<3;f++){this.stick(u.p[0],u.p[1],u.len,1);let v=0;if(u.p.forEach((g,m)=>{v+=this.ground(g,u.q[m],.015,f?0:.34)}),v&&!f){let g=i.normal(u.p[0].x,u.p[0].z,.5);u.up.lerp(ir.set(...g),.05*v).normalize()}}}this.tips.forEach((u,f)=>{let v=u.p.x,g=u.p.y,m=u.p.z;u.p.x+=(v-u.q.x)*.996,u.p.y+=(g-u.q.y)*.996-a,u.p.z+=(m-u.q.z)*.996,u.q.set(v,g,m);for(let M=0;M<2;M++)this.stick(t[7+f],u.p,1*r,1,.1,1),this.ground(u.p,u.q,.01,M?0:.3)})}front(t,e){let n=ir.subVectors(this.p[e],this.p[t]).clone();return ln().subVectors(this.p[1],this.p[0]).cross(n).normalize()}};var Ft=(s=0,t=0,e=0)=>new H(s,t,e),jn=(s,t,e)=>Math.min(e,Math.max(t,s)),Ye=(s,t,e)=>{let n=jn(.5+.5*(t-s)/e,0,1);return t+(s-t)*n-e*n*(1-n)},ar=Math.hypot,cn=(s,t,e,n,i,r,a)=>{let o=i[0]-n[0],l=i[1]-n[1],c=i[2]-n[2],h=jn(((s-n[0])*o+(t-n[1])*l+(e-n[2])*c)/(o*o+l*l+c*c),0,1);return ar(s-n[0]-o*h,t-n[1]-l*h,e-n[2]-c*h)-r-(a-r)*h},Sn=(s,t,e,n,i)=>(ar((s-n[0])/i[0],(t-n[1])/i[1],(e-n[2])/i[2])-1)*Math.min(...i),ga=(s,t,e,n,i,r)=>{let a=Math.abs(s-n[0])-i[0]+r,o=Math.abs(t-n[1])-i[1]+r,l=Math.abs(e-n[2])-i[2]+r;return ar(Math.max(a,0),Math.max(o,0),Math.max(l,0))+Math.min(Math.max(a,o,l),0)-r};function Gl(s,t,e,n){let i=[0,1,2].map(v=>Math.ceil((e[v]-t[v])/n)+1),[r,a,o]=i,l=new Float32Array(r*a*o),c=new Int32Array(r*a*o).fill(-1),h=[],d=[],p=[],u=(v,g,m)=>v+r*(g+a*m);for(let v=0;v<o;v++)for(let g=0;g<a;g++)for(let m=0;m<r;m++)l[u(m,g,v)]=s(t[0]+m*n,t[1]+g*n,t[2]+v*n);for(let v=0;v<o-1;v++)for(let g=0;g<a-1;g++)for(let m=0;m<r-1;m++){let M=0,_=0,y=0,w=0,S=0,x=u(m,g,v);for(let L=0;L<8;L++)l[u(m+(L&1),g+(L>>1&1),v+(L>>2))]<0&&(M|=1<<L);if(!M||M===255)continue;for(let L=0;L<8;L++)for(let T=1;T<8;T<<=1){let O=L|T;if(O===L||!((M>>L^M>>O)&1))continue;let z=l[u(m+(L&1),g+(L>>1&1),v+(L>>2))],k=l[u(m+(O&1),g+(O>>1&1),v+(O>>2))],U=z/(z-k);_+=(L&1)+(T===1?U:0),y+=(L>>1&1)+(T===2?U:0),w+=(L>>2)+(T===4?U:0),S++}_=t[0]+(m+_/S)*n,y=t[1]+(g+y/S)*n,w=t[2]+(v+w/S)*n;let b=n*.7,I=s(_+b,y,w)-s(_-b,y,w),E=s(_,y+b,w)-s(_,y-b,w),F=s(_,y,w+b)-s(_,y,w-b),B=ar(I,E,F)||1;c[x]=h.length/3,h.push(_,y,w),d.push(I/B,E/B,F/B)}let f=[1,r,r*a];for(let v=1;v<o-1;v++)for(let g=1;g<a-1;g++)for(let m=1;m<r-1;m++){let M=u(m,g,v);for(let _=0;_<3;_++){let y=l[M]<0,w=l[M+f[_]]<0;if(y===w)continue;let S=f[(_+1)%3],x=f[(_+2)%3],b=[c[M],c[M-S],c[M-S-x],c[M-x]];b.some(I=>I<0)||(y?p.push(b[0],b[1],b[2],b[0],b[2],b[3]):p.push(b[0],b[2],b[1],b[0],b[3],b[2]))}}return{P:h,Q:d,I:p}}var vs=.095,h_=.41,u_=.4063,rr=.29,xa=.265,Nn=[.5,-.866,0],Qn=[.185,1.43,0],On=[Qn[0]+rr*Nn[0],Qn[1]+rr*Nn[1],0],Yh=[On[0]+xa*Nn[0],On[1]+xa*Nn[1],0],va=[0,.115,.03],$t={pelvis:0,chest:1,head:2,th:[3,4],sh:[5,6],foot:[7,8],ua:[9,10],fa:[11,12],pole:[13,14],ski:[15,16]},Zh=17,gn=(s,t)=>[s[0]*t,s[1],s[2]],mn={cloth:0,helmet:1,lens:2,skin:3,gaiter:4,glove:5,boot:6,ski:7,pole:8,strap:9,hair:10,beanie:11};function d_(s,t,e,n=.012){let i=e/.76,r=Math.abs(s),a=Sn(s,t,e,[0,.955,.008],[.172,.135,.135]);a=Ye(a,cn(s,t,i,[0,1.03,0],[0,1.33,-.01],.15,.178)*.85,.07),a=Ye(a,cn(r,t,e,[0,1.425,.005],[.135,1.425,.005],.088,.078),.06),a=Ye(a,cn(s,t,e,[0,1.46,.005],[0,1.555,-.008],.082,.073),.03),a=Ye(a,Sn(r,t,e,[.075,.925,.075],[.092,.095,.085]),.05),a=Ye(a,Sn(r,t,e,[.07,1.33,-.075],[.085,.09,.06]),.05),t>.845&&(a-=.013*jn((t-.845)/.008,0,1));let o=cn(r,t,e,[vs,.93,0],[.098,.52,-.006],.103,.074);o=Ye(o,cn(r,t,e,[.098,.52,-.004],[.1,.3,.028],.074,.078),.03),o=Ye(o,cn(r,t,e,[.1,.34,.026],[.102,.185,.034],.078,.09),.03),a=Ye(a,o,.045);let l=cn(r,t,e,Qn,On,.076,.062);return l=Ye(l,cn(r,t,e,On,[On[0]+.235*Nn[0],On[1]+.235*Nn[1],0],.062,.05),.025),a=Ye(a,l,.035),t<.8?Math.max(a,n*jn((.8-t)/.06,0,1)-r):a}var f_=(s,t,e,n)=>{let i=ga(s,t,e,[0,-.062,-.004],[.036,.042,.03],.024);for(let r=0;r<4;r++)i=Ye(i,cn(s,t,e,[n*-.004,-.036-r*.021,-.036],[n*-.04,-.04-r*.021,-.018],.0145,.0135),.007);return i=Ye(i,cn(s,t,e,[n*-.026,-.02,-.02],[n*-.03,-.052,-.046],.015,.013),.01),Ye(i,cn(s,t,e,[0,.035,0],[0,-.03,0],.049,.038),.012)};function p_(s,t,e){let n=t-.1,i=ga(s,t,e,[0,.082,-.045],[.05,.045,.15],.036);i=Ye(i,cn(s,t,e,[0,.11,.028],[0,.31,.008],.066,.074),.03),i=Ye(i,Sn(s,t,e,[0,.115,-.05],[.047,.05,.11]),.03);for(let[r,a]of[[.075,-.1],[.105,-.045]])i=Math.min(i,ga(s,t,e,[.02,r+.025,a],[.036,.007,.01],.004));for(let r of[.185,.245])i=Math.min(i,ga(s,t,e,[.015,r,-.052-(r-.185)*.1],[.05,.008,.018],.004));return Math.max(i,-(t-.036))}function Hl(s=1){let t=[],e=[],n=[],i=[],r=[],a=[],o=(M,_,y,w)=>{let S=t.length/3;for(let x=0;x<M.P.length;x+=3){let b=[M.P[x],M.P[x+1],M.P[x+2]],I=[M.Q[x],M.Q[x+1],M.Q[x+2]];if(w&&(b=w(b,1),I=w(I,0)),t.push(...b),e.push(...I),n.push(_),typeof y=="function"){let E=y(b);i.push(...E[0]),r.push(...E[1])}else i.push(y,0,0,0),r.push(1,0,0,0)}for(let x of M.I)a.push(x+S)},l=[[$t.pelvis,[0,.9,0],[0,.98,0],.13],[$t.chest,[0,1.07,0],[0,1.44,0],.14],...[-1,1].flatMap((M,_)=>[[$t.th[_],gn([vs,.9,0],M),gn([.098,.53,0],M),.085],[$t.sh[_],gn([.098,.51,0],M),gn([.1,.2,.03],M),.08],[$t.ua[_],gn([Qn[0]+.02,Qn[1]-.02,0],M),gn(On,M),.07],[$t.fa[_],gn(On,M),gn(Yh,M),.055]])],c=([M,_,y])=>{let w=l.map(([I,E,F,B])=>I!==$t.pelvis&&I!==$t.chest&&Math.sign(E[0])!==Math.sign(M)&&Math.abs(M)>.012?[I,9]:[I,cn(M,_,y,E,F,B,B)]).sort((I,E)=>I[1]-E[1]),S=w[0][1],x=w.slice(0,4).map(I=>Math.max(0,1-(I[1]-S)/.085)**2),b=x.reduce((I,E)=>I+E);return[w.slice(0,4).map(I=>I[0]),x.map(I=>I/b)]};o(Gl((M,_,y)=>d_(M,_,y,.0145*s),[-.6,.06,-.24],[.6,1.68,.25],.021*s),mn.cloth,c);let h=s>2.5,d=h?3:s>1.5?1.7:1,p=.0095*d,u=(M,_,y,w,S=p)=>o(Gl(M,_,y,S),w,$t.head);u((M,_,y)=>{let w=Sn(M,_,y,[0,1.655,-.004],[.076,.108,.094]);return w=Ye(w,Sn(M,_,y,[0,1.595,-.028],[.052,.045,.06]),.03),w=Ye(w,cn(M,_,y,[0,1.668,-.09],[0,1.632,-.112],.011,.017),.014),w},[-.1,1.5,-.15],[.1,1.79,.12],mn.skin),u((M,_,y)=>{let w=cn(M,_,y*1.04,[0,1.49,.006],[0,1.585,-.012],.078,.076);return w=Ye(w,Sn(M,_,y,[0,1.602,-.045],[.063,.04,.068]),.02),Math.max(w,_-1.634-y*.1)},[-.11,1.4,-.14],[.11,1.66,.12],mn.gaiter),u((M,_,y)=>{let w=Math.abs(M),S=Sn(M,_,y,[0,1.695,.012],[.114,.118,.139]);S=Ye(S,Sn(w,_,y,[.072,1.655,.02],[.04,.078,.062]),.025);let x=1.722-.02*jn((y+.1)/.1,0,1)-(y>-.02?.11*jn((y+.02)/.05,0,1):0);if(S=Math.max(S,x-_),s<1.5)for(let b of[0,.042])S=Math.max(S,-ga(w,_,y,[b,1.8,.02+b*.3],[.0075,.035,.045],.006));return S},[-.13,1.53,-.14],[.13,1.83,.17],mn.helmet);let f=(M,_,y,w)=>{let S=ar(M*.92,y+.012);return Math.max(Math.abs(S-.102)-w,Math.abs(_-1.676-.004*Math.cos(M*40))-.037+.1*Math.max(0,.018-Math.abs(M))*(_<1.66?1:0)*8,y+.022+Math.abs(M)*.1)};h||u((M,_,y)=>f(M,_,y,.01)-.004,[-.14,1.61,-.15],[.14,1.74,.02],mn.strap,.0085*d),u((M,_,y)=>{let w=ar(M*.92,y+.012);return Math.max(w-.1175-(h?.012:0),(h?.075:.1)-w,Math.abs(_-1.677)-.029+(_<1.665?Math.max(0,.02-Math.abs(M))*.7:0),y+.036)-.002},[-.14,1.62,-.15],[.14,1.73,.02],mn.lens,.0075*d),h||u((M,_,y)=>Math.max(Math.abs(Sn(M,_,y,[0,1.695,.012],[.119,.123,.144]))-.004,Math.abs(_-1.69-y*.16)-.016,-y-.045),[-.14,1.6,-.1],[.14,1.78,.18],mn.strap,.01*d),h||u((M,_,y)=>{let w=.035+.012*Math.sin(_*28);return cn(M,_,y,[0,1.6,.085],[0,1.36,.125],w,.016)},[-.08,1.32,.02],[.08,1.67,.18],mn.hair,.013*d),u((M,_,y)=>{let w=.0022*Math.sin(Math.atan2(y,M)*26),S=Sn(M,_,y,[0,1.7,.01],[.109,.122,.131]),x=Math.max(Sn(M,_,y,[0,1.7,.01],[.117,.13,.139]),Math.abs(_-1.735+y*.12)-.026),b=1.712-(y>0?.05*jn(y/.06,0,1):0);return Math.min(Math.max(Ye(S-w,x-w,.012),b-_),Sn(M,_,y,[0,1.843,.012],[.034,.032,.034])+.003*Math.sin(M*260)*Math.sin(_*260)*Math.sin(y*260))},[-.13,1.62,-.14],[.13,1.89,.17],mn.beanie);let v=Ft(...Nn);[-1,1].forEach((M,_)=>{let y=new Qt().compose(Ft(...gn(Yh,M)),new Te().setFromUnitVectors(Ft(0,-1,0),Ft(Nn[0]*M,Nn[1],0)),Ft(1,1,1)),w=(L,T)=>{let O=Ft(...L);return T?O.applyMatrix4(y):O.transformDirection(y),O.toArray()};o(Gl(h?(L,T,O)=>Sn(L,T,O,[0,-.045,-.01],[.045,.062,.045]):(L,T,O)=>f_(L,T,O,M),[-.08,-.14,-.08],[.08,.1,.07],.0085*d),mn.glove,$t.fa[_],w),o(Gl(p_,[-.1,.02,-.22],[.1,.41,.14],.0125*d),mn.boot,L=>{let T=jn((L[1]-.1)/.12,0,1),O=T*T*(3-2*T);return[[$t.foot[_],$t.sh[_],0,0],[1-O,O,0,0]]},(L,T)=>T?[L[0]+M*.1,L[1],L[2]]:L);let S=1.74,x=h?8:s>1.5?16:30,b={P:[],Q:[],I:[]},I=(L,T,O,z)=>{let k=b.P.length/3,U=Ft(...T).sub(Ft(...L)),N=Ft(...O).sub(Ft(...L)),q=U.cross(N).normalize().toArray();for(let G of[L,T,O,z])b.P.push(...G),b.Q.push(...q);b.I.push(k,k+1,k+2,k,k+2,k+3)},E=null;for(let L=0;L<=x;L++){let T=L/x,O=-(.47-T)*S,z=Math.abs(T-.5)*2,k=T<.1?Math.sqrt(Math.max(.02,1-((.1-T)/.1)**2)):T>.975?.8:1,U=(.044+.019*z*z)*k,N=T<.14?((.14-T)/.14)**2*.105:T>.94?((T-.94)/.06)**2*.022:0,q=.006+.009*(1-z),G=[[-U,N,O],[U,N,O],[U,N+.004,O],[U*.82,N+q,O],[-U*.82,N+q,O],[-U,N+.004,O]];if(E)for(let K=0;K<6;K++)I(E[K],G[K],G[(K+1)%6],E[(K+1)%6]);E=G}let F=(L,T)=>{let[O,z,k]=L,[U,N,q]=T,G=(K,dt,J)=>[O+U*K,z+N*dt,k+q*J];I(G(-1,1,1),G(1,1,1),G(1,1,-1),G(-1,1,-1)),I(G(-1,-1,1),G(1,-1,1),G(1,1,1),G(-1,1,1)),I(G(1,-1,-1),G(-1,-1,-1),G(-1,1,-1),G(1,1,-1)),I(G(1,-1,1),G(1,-1,-1),G(1,1,-1),G(1,1,1)),I(G(-1,-1,-1),G(-1,-1,1),G(-1,1,1),G(-1,1,-1))};o(b,mn.ski,$t.ski[_]),b.P=[],b.Q=[],b.I=[],F([0,.027,-.2],[.027,.014,.05]),F([0,.052,-.205],[.026,.016,.026]),F([0,.027,.115],[.027,.014,.06]),F([0,.062,.125],[.024,.026,.022]),F([0,.02,.125],[.066,.004,.012]),o(b,mn.strap,$t.ski[_]);let B=(L,T,O,z)=>{let k=h?3:7;for(let U=0;U<k;U++){let N=(q,G,K)=>[Math.cos(q/k*6.2832)*K,G,Math.sin(q/k*6.2832)*K];I(N(U,L,O),N(U,T,z),N(U+1,T,z),N(U+1,L,O))}};b.P=[],b.Q=[],b.I=[],B(-1.08,-.05,.0055,.008),o(b,mn.pole,$t.pole[_]),b.P=[],b.Q=[],b.I=[],B(-.07,.06,.014,.015),B(.06,.068,.015,.003),B(-1,-.985,.046,.02),B(-.985,-.98,.02,.005),o(b,mn.strap,$t.pole[_])});let g=new xe,m=(M,_)=>new Jt(M,_);return g.setAttribute("position",m(t,3)),g.setAttribute("normal",m(e,3)),g.setAttribute("aMat",m(n,1)),g.setAttribute("aSk",m(i,4)),g.setAttribute("aSw",m(r,4)),g.setIndex(a),g}var If=s=>`precision highp float; precision highp sampler2D; in float aMat; ${s==="skin"?`in vec4 aSk, aSw; uniform mat4 uB[${Zh}]; uniform vec3 uSet; uniform float uHat;`:"in vec3 aBind, iA, iB; in float iS;"} out vec3 vP, vN, vB; out float vV; flat out float vM; ${s==="skin"?"":"flat out vec3 vA; flat out vec3 vZ;"} flat out float vTone; uniform sampler2D tLight;
  void main(){ vM = aMat; bool gone = false; ${s==="skin"?`mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; m = modelMatrix*m; vB = position; vTone = uSet.y;
    gone = (uSet.x > 2.5 && !(aMat == 7. || aMat == 8. || (aMat == 9. && vB.y < .2))) || (uSet.x < .5 && ((aMat > 6.5 && aMat < 8.5) || (aMat == 9. && (vB.y < .2)))) || (uSet.z < .5 && aMat == 10.) || (uSet.x > 1.5 && uSet.x < 2.5 && (aMat < 5.5 && !(aMat == 5.) && !(aMat == 0. && abs(vB.x) > .24) && vB.y > .8 || aMat >= 10. || (aMat == 9. && vB.y > 1.4))) || (aMat == 1. && uHat > .5) || (aMat == 11. && uHat < .5);`:"mat4 m = modelMatrix*instanceMatrix; vB = aBind; vA = iA; vZ = iB; vTone = iS; bool hat = fract(iS*3.7) > .8; gone = (iS < .55 && aMat == 10.) || (aMat == 1. && hat) || (aMat == 11. && !hat);"}
    vec4 p = m*vec4(position,1.); vP = p.xyz; vN = normalize(mat3(m)*normal); vec3 l = textureLod(tLight,p.xz/4096.,0.).rgb; vV = smoothstep(.12,.88,l.r); gl_Position = gone ? vec4(2.,2.,2.,1.) : projectionMatrix*viewMatrix*p; }`,Lf=s=>`${Fe}${di} flat in float vTone; ${s==="skin"?"uniform vec3 uPal[11]; uniform float uPat; const float ONE = 1.; vec3 C(int i){ return uPal[i]; } float PAT(){ return uPat; }":`flat in vec3 vA, vZ; float PAT(){ return floor(fract(vTone*11.3)*7.); }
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
    col += env*(gloss*(.05+.95*f))+SUNC*vis*gloss*pow(max(dot(N,H),0.),rough)*1.3+sheen*f*.6*(SKYC+SUNC*vis*.3)*c; o = vec4(film(haze(col,vP)),1.); }`;var Jh=s=>{let t=new de;return t.setStyle(s),t},ji=[["#c93a14","#14213a","#1b222b","#e9ecef"],["#1f63b5","#e8b21c","#23262b","#15181c"],["#2f7d57","#14181d","#3a3128","#f1f1ee"],["#d8a617","#25282d","#1c2430","#8c1f1a"],["#7a2f8f","#e6e8ec","#15171b","#d9dde2"],["#17191d","#b3261e","#5a4a38","#222"],["#d8dde3","#2a6f8f","#1d3d5c","#e9ecef"],["#b84a6a","#30343b","#e4e2dc","#fafafa"],["#3b4b2f","#b98230","#26231f","#30343b"],["#1b8a9a","#f0f0ec","#30363f","#1b8a9a"]],Rf,Pf,sr,Nf=!1,Df=s=>{Nf=s};function Xl(){return Nf?(sr||=Hl(3.1),[sr,sr,sr]):(Rf||=Hl(1),Pf||=Hl(1.9),sr||=Hl(3.1),[Rf,Pf,sr])}var Ri=new Te,m_=Ft(1,1,1),ze=(s,t)=>{let e=s.clone().negate().normalize(),n=t.clone().negate();return n.addScaledVector(e,-n.dot(e)).normalize(),new Te().setFromRotationMatrix(new Qt().makeBasis(Ft().crossVectors(e,n),e,n))},g_=[[0,.95,0],[0,1.2,0],[0,1.52,0],...[[vs,.93,0],[.098,.52,0],[.1,0,0],Qn,On,[0,0,0],[0,0,0]].flatMap(s=>[gn(s,-1),s])],x_=[[$t.pelvis,[0,.95,0]],[$t.chest,[0,1.42,0]],[$t.head,[0,1.7,-.01]],...[[$t.chest,Qn],[$t.ua,On],[$t.fa,Yh],[$t.pelvis,[vs,.93,0]],[$t.th,[.098,.52,0]],[$t.foot,[.1,va[1],va[2]]]].flatMap(([s,t])=>[-1,1].map((e,n)=>[s.length?s[n]:s,gn(t,e)]))],v_=Array(11).fill("#888"),ql=["#f0c9ac","#e2ac88","#c98f6b","#a9714d","#7d4d33","#54331f"],Yl=["#1b1210","#4a2d1a","#8a5a2c","#d2a95c","#a3411c","#8f8f92"],Zl=["#ff8a2a","#5fb4ff","#9be15d","#ff5fa8","#c9a7ff","#ffd447"],__=0,y_=s=>{let t=__++;return{c:[s[0],s[1],s[2],s[3],s[1],Zl[t%6],ql[(t*5+1)%6],Yl[(t*7+1)%6],s[0],t%2?"#e9ecef":"#24272b","#1c1d20"],pat:[0,1,0,2,3,5,6,4][t%8],hat:t%5===4?1:0,hair:t%3===1?1:0,size:1}};var mi=class{constructor(t,e,n={}){this.root=new Ve;let i=n.outfit||ji[0];this.m=Array.from({length:Zh},()=>new Qt),this.set=Ft(1,n.tone??.1,n.hair?1:0);let r=this.u={...t,tLight:e,uB:{value:this.m},uPal:{value:v_.map(Jh)},uPat:{value:0},uHat:{value:0},uSet:{value:this.set},uIndoor:{value:0}};this.mat=new ce({glslVersion:ve,uniforms:r,vertexShader:If("skin"),fragmentShader:Lf("skin"),side:pe});let[a,o]=Xl();this.mesh=new oe(n.low?o:a,this.mat),this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.look({...y_(i),...n.look||{}}),n.scale&&this.root.scale.setScalar(this.scale=n.scale),this.dmat=new ce({glslVersion:ve,uniforms:{uB:r.uB,uSet:{value:Ft(1,0,0)}},side:pe,vertexShader:`in float aMat; in vec4 aSk, aSw; uniform mat4 uB[${Zh}]; uniform vec3 uSet; void main(){ mat4 m = uB[int(aSk.x)]*aSw.x+uB[int(aSk.y)]*aSw.y+uB[int(aSk.z)]*aSw.z+uB[int(aSk.w)]*aSw.w; gl_Position = projectionMatrix*viewMatrix*modelMatrix*m*vec4(position,1.); if (uSet.x < .5 && aMat > 6.5 && aMat < 8.5 || aMat >= 10.) gl_Position = vec4(2.,2.,2.,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),this.shadow=new oe(o,this.dmat),this.shadow.frustumCulled=!1,this.shadow.matrixAutoUpdate=!1,this.shadow.layers.set(1),this.pose={},this.eye=Ft(),this.on=1}look(t){t.c.forEach((e,n)=>this.u.uPal.value[n].copy(Jh(e))),this.u.uPat.value=t.pat,this.u.uHat.value=t.hat,this.set.z=t.hair,this.root.scale.setScalar(this.scale=t.size)}gear(t){this.on=t?1:0,this.set.x=this.on,this.dmat.uniforms.uSet.value.x=this.on}firstPerson(t){this.set.x=t?2:this.on}indoor(t){this.u.uIndoor.value=t}sync(){this.root.updateMatrixWorld(),this.shadow.matrix.copy(this.root.matrixWorld),this.shadow.matrixWorld.copy(this.root.matrixWorld),this.shadow.visible=this.root.visible&&this.set.x<2.5}joint(t,e,n,i,r){let a=Ft().subVectors(e,t),o=a.length();o>(n+i)*.999&&(e.copy(t).addScaledVector(a,(n+i)*.999/o),o=(n+i)*.999),a.normalize();let l=(n*n+o*o-i*i)/(2*o),c=Math.sqrt(Math.max(0,n*n-l*l));return t.clone().addScaledVector(a,l).addScaledVector(r.clone().addScaledVector(a,-r.dot(a)).normalize(),c)}update(t,e,n,i){let r=this.pose,a=Math.min(1,n*9),o=(Z,Q)=>(r[Z]=(r[Z]||0)+(Q-(r[Z]||0))*a,r[Z]),l=!!t.onFoot,c=t.walkAmt||0,h=i==="bench",d=[-1,1],p=o("t",e.tuck&&!t.air&&!t.skating&&!l?1:0),u=o("g",t.air&&e.grab?1:0),f=0,v=o("w",t.air||l||i?0:t.wedge||0),g=o("a",t.air?1:0),m=o("b",e.brake&&!l?1:0)*(t.brakeSide||0),M=o("e",t.edge||0),_=o("i",!l&&!i&&(t.speed||0)<.4?1:0);r.sk=(r.sk||0)+n*(t.skating?5:0),r.time=(r.time||Math.random()*9)+n,Math.sign(t.edge||0)!==r.sg&&Math.abs(t.edge||0)>.06&&(r.sg=Math.sign(t.edge),r.pt=0),r.pt=(r.pt??9)+n;let y=l||i||t.air||v>.4||(t.speed||0)<2.5?0:Math.sin(Math.min(1,r.pt/.42)*Math.PI),w=-(t.lean||0)*(1-g),S=Math.sin(r.time*1.7)*.004;r.foot!==void 0&&r.foot!==l&&(r.dip=1),r.foot=l,r.dip=Math.max(0,(r.dip||0)-n/.95);let x=i?0:Math.sin(Math.PI*r.dip)**2,b=l?Af(t.walk||0,t.walkV||0,t.walkTurn||0):null,I=Math.sin(r.time*.52)+.35*Math.sin(r.time*1.31+2),E=l?1-c:0,F=t.skating?1:0,B=o("sk1",F),L=Math.sin(r.sk),T=l||_>.9?Math.sin(Math.PI*jn((r.time%17-13)/2.2,0,1))**.7*(l?E:1):0,O=d.map(Z=>Ft(Z*(.115+.05*g+.04*Math.abs(M)),0,-Z*M*.13+0)),z=w*.95-m*.42,k=d.map((Z,Q)=>new Ge(u*-.3+g*.06,Z*(.3*v-.34*B),z+u*Z*.12+Z*.1*v));v>.01&&O.forEach((Z,Q)=>{Z.x+=d[Q]*.13*v}),B>.01&&O.forEach((Z,Q)=>{let at=d[Q]*L,St=Math.max(0,at),mt=Math.max(0,-at);Z.x+=d[Q]*(.05+.3*St*St)*B,Z.z+=(.24*St*St-.1*mt)*B,Z.y+=.07*Math.max(0,Math.cos(r.sk)*-d[Q])*(1-St)*B});let U=t.soft?.046:.022;l&&O.forEach((Z,Q)=>{let[at,St,mt]=Tf((t.walk||0)+Q*.5,t.walkV||0,t.walkTurn||0),Vt=c,kt=Math.abs(t.walkV||0)>2.6?.065:.095;Z.set(d[Q]*((.115+.01*I*d[Q])*(1-Vt)+kt*Vt),at*Vt,St*Vt+d[Q]*.035*(1-Vt)),k[Q].set(mt*Vt,-d[Q]*(.16-.09*Vt),0),Z.y-=.036*Math.cos(mt*Vt)+U,Z.z-=.036*Math.sin(mt*Vt)});let N=[0,0];if(l&&t.under){let Z=this.root.rotation.setFromQuaternion(this.root.quaternion,"YXZ").y,Q=Math.cos(Z),at=Math.sin(Z);O.forEach((St,mt)=>{let Vt=jn((t.under(this.root.position.x+(St.x*Q+St.z*at)*this.scale,this.root.position.z+(St.z*Q-St.x*at)*this.scale)-t.y)/this.scale,-.34,.34);r["g"+mt]=(r["g"+mt]||0)+(Vt-(r["g"+mt]||0))*Math.min(1,n*16),N[mt]=r["g"+mt],St.y+=N[mt]})}i&&O.forEach((Z,Q)=>{let at=h?0:Math.sin(r.time*1.25+Q*1.9);Z.set(d[Q]*.125,h?0:.06+.008*at,h?-.44:-.47+.035*at),k[Q].set(h?0:.1+.07*at,-d[Q]*.04,0)}),f>.02&&O.forEach((Z,Q)=>{Z.x+=d[Q]*.2*f,Z.y+=.14*f*Q,k[Q].y+=(Q?-.7:.5)*f,k[Q].z+=(Q?.3:-.2)*f});let q=i?0:Math.max(.34,t.leg-.085-.05*(1-_)*(l?0:1)-p*.03),G=Ft(-Math.sin(w)*q*.96,q*Math.cos(w),.03+(.98-Math.min(.98,t.leg))*.42+p*.06);i&&G.set(0,h?.565:.56,h?.02:-.03),f>.01&&G.lerp(Ft(.05,.26,.1),f),l&&G.set(b.sway*c+.028*I*E,.906-U-.01*E*Math.abs(I)+(b.bob-b.drop)*c+Math.min(N[0],N[1])*.85,.012-.03*b.run*c),B>.01&&(G.x-=.13*L*B,G.y-=.03*B),G.y-=.27*x,G.z+=.1*x,_&&!l&&(G.x+=.02*I*_);let K=i?h?-.1:.04:l?b.pitch*c-.035*E-.75*x+jn((t.walkUp||0)*-.35,-.22,.16)*c:-.75*x-B*(.12+.16*Math.max(0,Math.sin(r.sk*2)))-(.4-.28*_+p*.82+t.crouch*.35+u*.5+f*.4-g*.1),dt=w*-.42,J=l?b.chest*c:-M*.3+m*.75,ot=new Te().setFromEuler(l?new Ge(K*.5,b.yaw*c,b.tilt*c-.035*I*E,"YXZ"):new Ge(K*.42,J*.3,w*.5,"YXZ")),ft=new Te().setFromEuler(new Ge(K,J,l?b.tilt*-.35*c+.02*I*E:w+dt-L*.1*B,"YXZ")),Rt=Ft(0,1,0),gt=(...Z)=>this.bone(...Z),Dt=Ri;gt($t.pelvis,[0,.95,0],Dt,G,ot);let re=Ft(0,.04,0).applyQuaternion(ot).add(G);re.y+=S,gt($t.chest,[0,.99,0],Dt,re,ft);let bt=(Z,Q,at)=>Ft(Z,Q-.99,at).applyQuaternion(ft).add(re),Ht=bt(0,1.497,.004),Yt=new Ge(K*.1+(_?Math.sin(r.time*.31)*.1*_:0)+(l?.02:.03),J*(l?.08:.45)-M*.22+(l?(t.walkTurn||0)*-.3:0)+(_||i||E>.3?(Math.sin(r.time*.43+1)+.5*Math.sin(r.time*.97))*.3*(i?1:l?E:_):0),w*.18,"YXZ");gt($t.head,[0,1.52,0],Dt,Ht,new Te().setFromEuler(Yt)),this.eye.set(0,.16,-.13).applyEuler(Yt).add(Ht),d.forEach((Z,Q)=>{let at=new Te().setFromEuler(k[Q]),St=Ft(...va).applyQuaternion(at).add(O[Q]),mt=Ft(Z*vs,-.02,0).applyQuaternion(ot).add(G),Vt=Ft(0,0,-1).applyQuaternion(at),kt=Ft(Z*(i?.04:.1)-w*.35,.15,-1),te=this.joint(mt,St,h_,u_,kt),ee=St.clone().sub(Ft(...va).applyQuaternion(at));gt($t.foot[Q],[Z*.1,0,0],Dt,ee,at),gt($t.ski[Q],[0,0,0],Dt,ee,at);let le=Ft().subVectors(te,mt),W=Ft().subVectors(St,te),Ae=Ft(Z*.003,-.41,-0),ae=Ft(Z*.002,-.405,.03),fe=Ft(0,0,-1);gt($t.th[Q],[Z*vs,.93,0],ze(Ae,fe),mt,ze(le,kt.clone().lerp(Ft(0,1,0).applyQuaternion(ot),le.y>-.15?.9:0))),gt($t.sh[Q],[Z*.098,.52,0],ze(ae,fe),te,ze(W,Vt));let _t=bt(Z*Qn[0],Qn[1],0),Ce=Ft(Z*(.15+.22*g+.05*Math.abs(M)),-.25+.12*g+.03*_,-.36+.1*_),Bt=Ce.lerp(Ft(-Z*.07,-.1,-.42),p);{let vt=Math.sin(r.sk*2);Bt.z+=(.1-.3*vt)*B,Bt.y+=(.1*vt-.04)*B}Bt.y+=Math.max(0,M*Z)*.06,Bt.z+=Math.max(0,-M*Z)*.06;{let vt=y*(r.sg===Z?1:0);Bt.z-=.12*vt,Bt.y-=.05*vt}if(Bt.applyEuler(new Ge(K*.3,J*.6,0)).add(_t),l){let vt=b.swing[Q]*c+.06*Math.sin(r.time*.9+Q)*E,tt=b.bend[Q]*c+.34*E,st=Z*(.24-.1*b.run*c);Bt.set(st*rr+Z*.02*E-Z*.1*b.run*c,-Math.cos(vt)*rr-Math.cos(vt+tt)*xa,-Math.sin(vt)*rr-Math.sin(vt+tt)*xa).multiplyScalar(.985).applyEuler(new Ge(K*.55,J*.7,0)).add(_t)}x>.01&&Bt.lerp(O[Q].clone().add(Ft(Z*.09,.3,-.02)),x*.9),T>.01&&Q===1&&!i&&Bt.lerp(bt(.075,1.6,-.215),Math.min(1,T*1.15)),h?Bt.set(Z*.14+Math.sin(r.time*.7+Q)*.015,.86+(Q?Math.max(0,Math.sin(r.time*.45))**6*.34:0),-.4):i&&Bt.set(Z*.17,.66,-.26),u>.01&&Q===1&&Bt.lerp(O[1].clone().add(Ft(.1,.14,.12)),u),f>.01&&Bt.lerp(Ft(Z*.6,.34+.22*Z,-.25),f);let Zt=l?Ft(Z*(.3+.5*(Q?T:0)),-.35,.85):Ft(Z*.75,-.55,.45),D=this.joint(_t,Bt,rr,xa,Zt),A=Ft(Z*Nn[0],Nn[1],0),$=D.clone().sub(_t.clone().add(Bt).multiplyScalar(.5));$.length()<.02&&$.copy(Zt),$.normalize().negate(),gt($t.ua[Q],gn(Qn,Z),ze(A,fe),_t,ze(Ft().subVectors(D,_t),$));let ct=Ft().subVectors(Bt,D).normalize();gt($t.fa[Q],gn(On,Z),ze(A,fe),D,ze(ct,$));let rt=Bt.clone().addScaledVector(ct,.065),yt=i?Ft(Z*.06,-.25,-1):Ft(Z*(.15-.1*p),-.8+p*.5+.1*_,.52+p*.4-.35*_-(r.sg===Z?.62*y:0));gt($t.pole[Q],[0,0,0],Dt,rt,new Te().setFromUnitVectors(Rt,yt.normalize().negate()))})}bone(t,e,n,i,r){let a=r.clone().multiply(n.clone().invert());this.m[t].compose(i,a,m_).multiply(new Qt().makeTranslation(-e[0],-e[1],-e[2]))}tumble(t,e,n,i){let r=this.root;if(t.down>0){if(!this.rag){r.updateMatrixWorld(!0);let S=x=>new Qt().multiplyMatrices(r.matrixWorld,this.m[x]);this.rag=new Vl(x_.map(([x,b])=>Ft(...b).applyMatrix4(S(x))),t,i??t.hard??6,n,this.scale,$t.ski.map(S)),this.rise=0}let u=this.rag;u.step(e),r.quaternion.identity();let f=1/this.scale,v=u.p.map(S=>S.clone().sub(r.position).multiplyScalar(f)),g=Ft().subVectors(v[1],v[0]).normalize(),m=u.front(9,10),M=u.front(3,4),_=g.clone().negate();this.bone($t.pelvis,[0,.95,0],Ri,v[0],ze(_,m)),this.bone($t.chest,[0,1.42,0],Ri,v[1],ze(_,M));let y=Ft().subVectors(v[1],v[2]).normalize().lerp(_,.35),w=Ft(0,.078,0).applyQuaternion(ze(_,M)).add(v[1]);this.bone($t.head,[0,1.52,0],Ri,w,ze(y,M)),this.eye.copy(v[2]),[-1,1].forEach((S,x)=>{let b=Ft().subVectors(v[11+x],v[9+x]),I=Ft().subVectors(v[13+x],v[11+x]),E=m.clone().addScaledVector(g,.4),F=I.clone().normalize(),B=m.clone().addScaledVector(F,-m.dot(F));B.lengthSq()<.02&&B.copy(g),B.normalize(),this.bone($t.th[x],[S*vs,.93,0],ze(Ft(S*.003,-.41,0),Ft(0,0,-1)),v[9+x],ze(b,E)),this.bone($t.sh[x],[S*.098,.52,0],ze(Ft(S*.002,-.405,.03),Ft(0,0,-1)),v[11+x],ze(I,B));let L=ze(F.clone().addScaledVector(B,-.16),B),T=v[13+x].clone().sub(Ft(...va).applyQuaternion(L));this.bone($t.foot[x],[S*.1,0,0],Ri,T,L);let O=Ft().subVectors(v[5+x],v[3+x]),z=Ft().subVectors(v[7+x],v[5+x]),k=Ft(S*Nn[0],Nn[1],0),U=v[3+x].clone().add(v[7+x]).multiplyScalar(.5).sub(v[5+x]);U.lengthSq()<.001&&U.copy(M),this.bone($t.ua[x],gn(Qn,S),ze(k,Ft(0,0,-1)),v[3+x],ze(O,U)),this.bone($t.fa[x],gn(On,S),ze(k,Ft(0,0,-1)),v[5+x],ze(z,U));let N=v[7+x].clone().addScaledVector(z.clone().normalize(),.065),q=u.tips[x].p.clone().sub(r.position).multiplyScalar(f).sub(N).normalize();this.bone($t.pole[x],[0,0,0],Ri,N,new Te().setFromUnitVectors(Ft(0,-1,0),q));let G=u.skis[x];if(u.t<G.at)this.bone($t.ski[x],[0,0,0],Ri,T,L);else{let K=Ft().subVectors(G.p[0],G.p[1]).normalize(),dt=ze(G.up.clone().negate(),K),J=G.p[1].clone().addScaledVector(K,.9*this.scale).sub(r.position).multiplyScalar(f);J.addScaledVector(G.up,-.02);let ot=Ft().crossVectors(K,G.up).normalize(),ft=Ft().crossVectors(ot,K);dt.setFromRotationMatrix(new Qt().makeBasis(ot,ft,K.clone().negate())),this.bone($t.ski[x],[0,0,0],Ri,J,dt)}}),r.updateMatrixWorld(!0),this.from=this.m.map(S=>new Qt().multiplyMatrices(r.matrixWorld,S)),this.rise=1;return}if(this.rag&&(this.rag=null),!(this.rise>0)||(this.rise-=e/.95,this.rise<=0))return;r.updateMatrixWorld(!0);let a=r.matrixWorld.clone().invert(),o=this.rise*this.rise*(3-2*this.rise),l=Ft(),c=Ft(),h=Ft(),d=new Te,p=new Te;this.m.forEach((u,f)=>{let v=g_[f],g=new Qt().multiplyMatrices(a,this.from[f]),m=Ft(...v).applyMatrix4(g),M=Ft(...v).applyMatrix4(u);g.decompose(l,d,h),u.decompose(c,p,h),this.bone(f,v,Ri,M.lerp(m,o),p.slerp(d,o))})}planted(){this.set.x=3;let t=(e,n,i,r,a,o)=>this.m[e].compose(Ft(n,i,r),new Te().setFromEuler(new Ge(a,0,o)),Ft(1,1,1));t($t.ski[0],-.08,.7,.05,1.42,.02),t($t.ski[1],.09,.72,.02,1.44,-.03),t($t.pole[0],.42,.92,0,.05,.02),t($t.pole[1],.55,.9,.05,-.04,-.06)}bake(t,e=!0){let n=new xe,i=t.attributes.position,r=t.attributes.normal,a=t.attributes.aSk.array,o=t.attributes.aSw.array,l=new Float32Array(i.array.length),c=new Float32Array(l.length),h=Ft(),d=Ft(),p=Ft();for(let u=0;u<i.count;u++){d.set(0,0,0),p.set(0,0,0);for(let f=0;f<4;f++){let v=o[u*4+f];if(!v)continue;let g=this.m[a[u*4+f]];d.addScaledVector(h.fromBufferAttribute(i,u).applyMatrix4(g),v),p.addScaledVector(h.fromBufferAttribute(r,u).transformDirection(g),v)}l.set([d.x,d.y,d.z],u*3),p.normalize(),c.set([p.x,p.y,p.z],u*3)}if(n.setAttribute("position",new Le(l,3)),n.setAttribute("normal",new Le(c,3)),n.setAttribute("aBind",i),n.setAttribute("aMat",t.attributes.aMat),e)n.setIndex(t.index);else{let u=[],f=t.index.array,v=t.attributes.aMat.array;for(let g=0;g<f.length;g+=3){let m=v[f[g]];m!==7&&m!==8&&!(m===9&&i.getY(f[g])<.2)&&u.push(f[g],f[g+1],f[g+2])}n.setIndex(u)}return n}},Wl=class{constructor(t,e,n,i){this.max=i;let r=n.clone(),a=o=>new vn(new Float32Array(i*o),o).setUsage(Jn);r.setAttribute("iA",this.a=a(3)),r.setAttribute("iB",this.b=a(3)),r.setAttribute("iS",this.s=a(1)),this.mesh=new wi(r,new ce({glslVersion:ve,side:pe,uniforms:{...t,tLight:e,uIndoor:{value:0}},vertexShader:If("inst"),fragmentShader:Lf("inst")}),i),this.mesh.frustumCulled=!1,this.mesh.count=0,this.n=0,this.col=ji.map(o=>o.map(Jh))}begin(){this.n=0}add(t,e){if(this.n>=this.max)return;let n=this.n++,i=this.col[e%this.col.length],r=this.col[(e*7+3)%this.col.length];this.mesh.setMatrixAt(n,t),this.a.setXYZ(n,i[0].r,i[0].g,i[0].b),this.b.setXYZ(n,r[1].r,r[1].g,r[1].b),this.s.setX(n,e*.6180339%1)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=this.a.needsUpdate=this.b.needsUpdate=this.s.needsUpdate=!0}};var bn=(s,t,e)=>Math.min(e,Math.max(t,s)),Jl=s=>Math.atan2(Math.sin(s),Math.cos(s)),$l=1/60,M_=[{name:"learner",runs:["easy"],v:[3.2,5.2],swing:[.75,1],turn:17,hands:2.2,wedge:1},{name:"cruiser",runs:["easy","intermediate"],v:[7,10.5],swing:[.6,.9],turn:25,hands:3.4},{name:"carver",runs:["intermediate","advanced","easy"],v:[11,16],swing:[.55,.8],turn:37,hands:5},{name:"expert",runs:["advanced","expert","extreme","intermediate"],v:[7,11.5],swing:[.6,.9],turn:15,hands:7}],$h=class{constructor(t,e,n=e%4){this.w=t,this.s=new tr(t),this.seed=e*7919+13,this.level=n,this.k=M_[n],this.s.sure=[0,.2,.7,1][n],this.live=!1,this.inp={}}r(t=0,e=1){return this.seed=this.seed*16807%2147483647,t+(e-t)*this.seed/2147483647}suits(t){if(!this.k.runs.includes(t.d)||t.m&&this.level<3)return!1;if(t.open===void 0){let e=t.line;this.w.base(...e[0])<this.w.base(...e.at(-1))&&(e=[...e].reverse());let n=Ci(e),i=0,r=0,a=1e9,o=0,l=0;for(let c=0;c<n;c+=8,r++){let h=yn(e,c),d=this.w.base(...h),p=!1;this.w.eachTree(h[0],h[1],5,u=>{Math.hypot(this.w.tx[u]-h[0],this.w.tz[u]-h[1])<4.5&&(p=!0)}),p||i++,a-d<.35?l+=8:l=0,a=Math.min(a,d),o=Math.max(o,d-a,l>(t.d==="easy"?90:40)?9:0)}t.open=i/r,t.climb=o}return t.climb<1.5&&t.open>(this.level===3?.88:.94)}start(t,e){let n=t.line;this.w.base(...n[0])<this.w.base(...n.at(-1))&&(n=[...n].reverse()),this.line=n,this.L=Ci(n),this.run=t,this.at=e;let i=this.r(-4,4),r=yn(n,e),a=yn(n,Math.min(this.L,e+12)),o=Math.hypot(a[0]-r[0],a[1]-r[1])||1,l=Math.atan2(a[0]-r[0],-(a[1]-r[1]));this.side=i,this.s.reset(r[0]-(a[1]-r[1])/o*i,r[1]+(a[0]-r[0])/o*i,l),this.max=this.r(...this.k.v),this.swing=this.r(...this.k.swing),this.turn=this.k.turn*this.r(.8,1.2)*(t.m?.62:1);let c=this.max*this.r(.5,.9);this.s.vx=Math.sin(l)*c,this.s.vz=-Math.cos(l)*c,this.ph=this.r(0,6.28),this.steer=0,this.stop=0,this.next=this.r(15,50),this.stuck=0,this.wedge=0,this.live=!0,this.s.wedge=0}clear(t,e,n,i){let r=Math.sin(n),a=-Math.cos(n),o=this.w,l=t,c=e;for(let h=2;h<=i;h+=2){let d=t+r*h,p=e+a*h,u=!1;if(o.eachTree(d,p,1.7,f=>{Math.hypot(o.tx[f]-d,o.tz[f]-p)<1.9&&(u=!0)}),u||o.ropes&&o.ropes.cross(l,c,d,p)||o.liftHit&&o.liftHit(d,p,1.1))return h;l=d,c=p}return i+1}step(t){let e=this.s,n=$l,i=1e9,r=this.at;for(let T=this.at-6;T<this.at+24;T+=6){let O=yn(this.line,bn(T,0,this.L)),z=Math.hypot(O[0]-e.x,O[1]-e.z);z<i&&(i=z,r=bn(T,0,this.L))}if(this.at=r,r>this.L-22){this.live=!1;return}let a=e.speed,o=yn(this.line,Math.min(this.L,r+9+a*1.2)),l=yn(this.line,Math.min(this.L,r+14+a*1.2)),c=Math.hypot(l[0]-o[0],l[1]-o[1])||1,h=o[0]-(l[1]-o[1])/c*this.side,d=o[1]+(l[0]-o[0])/c*this.side,p=Math.atan2(h-e.x,-(d-e.z)),u=this.w.slope(e.x,e.z,6),f=Math.hypot(...u);this.ph+=a/this.turn*Math.PI*n*(1+.25*Math.min(1,f));let v=this.max*(f>.5?.8:1),g=bn((a-v)/(this.max*.35),-1,1),m=bn(this.swing*(1+.55*g)*bn(.35+f*2.2,.3,1.15),.12,1.25)*bn(a/4,0,1),M=Math.sin(this.ph),_=p+(M+.16*Math.sin(this.ph*3))*m,y=bn(6+a*1.7,8,32),w=this.clear(e.x,e.z,_,y);if(w<=y){let T=_,O=w-0;for(let z of[.3,-.3,.6,-.6,.95,-.95,1.35,-1.35]){let k=this.clear(e.x,e.z,_+z,y),U=k-Math.abs(z)*2.5-Math.abs(Jl(_+z-p))*2;U>O&&(O=U,T=_+z,w=k)}_=T}let S=Math.sin(e.yaw),x=-Math.cos(e.yaw),b=0;for(let T of t){if(T===e)continue;let O=T.x-e.x,z=T.z-e.z,k=Math.hypot(O,z),U=O*S+z*x,N=-O*x+z*S,q=5+a*.8;k<q&&U>0&&(_-=Math.sign(N||1)*(1-k/q)*.9*bn(1.6-Math.abs(N)/3,0,1),Math.abs(N)<1.6&&k<3+a*.4&&(b=1))}this.next-=n,this.next<0&&a>2&&(this.stop=this.r(4,10),this.next=this.r(30,80)),this.stop-=n;let I=this.stop>0||!!b&&a>2;this.stuck=a<.6&&!(this.stop>0)&&e.down<=0?this.stuck+n:0,this.stuck>6&&(this.live=!1),this.stuck>1.2&&(this.free=1.6),(this.free=(this.free||0)-n)>0?_=this.out??=e.clearWay():this.out=void 0;let E=Jl(e.yaw-(this.y0??e.yaw))/n;this.y0=e.yaw;let F=I&&a<1.2||e.air&&e.airT>.3?0:bn(Jl(_-e.yaw)*1.5-E*.16,-1,1);this.steer+=bn(F-this.steer,-this.k.hands*n,this.k.hands*n);let B=w<2+a*a/11&&a>3;this.inp={steer:this.steer,brake:I||B||a>v*1.4&&!this.k.wedge,tuck:!I&&a<2.4};let L=this.k.wedge?bn(.55+(a-this.max)*.4,.35,1)*bn((a-1.6)/1.6,0,1):0;if(e.wedge+=(L-e.wedge)*Math.min(1,n*3),this.k.wedge&&!e.air&&e.down<=0&&a>.5){let T=Math.exp(-n*e.wedge*(.25+Math.max(0,a-this.max)*.9));e.vx*=T,e.vy*=T,e.vz*=T}e.step(this.inp,n),this.events=e.events.splice(0),this.falls=(this.falls||0)+this.events.filter(T=>T.type==="crash").length}},S_=new Qt,Uf=new H,Ff=new H,_a=new H,ya=new H,Kl=class{constructor(t,e,n,i,r){this.w=t,this.group=new Ve,this.list=[],this.acc=0;for(let p=0;p<r;p++){let u=new $h(t,p+1,[1,2,3,0,2,1,3][p%7]),f=new mi(e,n,{outfit:ji[(p+1)%ji.length],low:!0,scale:.9+p*13%9*.018});f.up=new H(0,1,0),f.root.visible=!1,this.group.add(f.root),i.add(f.shadow),this.list.push({r:u,h:f,p:{}})}let[,a,o]=Xl(),l=(p,u,f,v=!0)=>{let g=new mi(e,n,{});return g.pose.time=2,g.update({leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0,onFoot:u},{},1,p),g.bake(f,v)},c=(p,u)=>{let f=new Wl(e,n,p,u);return this.group.add(f.mesh),f},h=l(!0,!1,o),d=l(!1,!1,o);this.sit=[c(l(!0,!1,a),8),c(h,90)],this.stand=[c(l(!1,!1,a),6),c(d,40)],this.dim=[c(h,24),c(d,24)],this.work=c(l(!1,!0,a,!1),3),this.solid=[this.work.mesh],this.shades=this.dim.map(p=>p.mesh),this.riders={begin:()=>[...this.sit,this.dim[0]].forEach(p=>p.begin()),add:(p,u,f)=>{f<60&&this.dim[0].add(p,u),(f<24&&this.sit[0].n<8?this.sit[0]:this.sit[1]).add(p,u)},end:()=>[...this.sit,this.dim[0]].forEach(p=>p.end())}}spawn(t,e,n){let{r:i}=t,r=this.w.info.runs;for(let a=0;a<14;a++){let o=r[i.r(0,r.length)|0],l=o.line[i.r(0,o.line.length)|0];if(Math.hypot(l[0]-e.x,l[1]-e.z)>420||!i.suits(o)||(o.L||=Ci(o.line))<120)continue;let h=i.r(0,o.L-60),d=o.line;this.w.base(...d[0])<this.w.base(...d.at(-1))&&(d=[...d].reverse());let p=yn(d,h),u=Math.hypot(p[0]-e.x,p[1]-e.z);if(!(u<22||u>330)&&(ya.set(p[0],this.w.base(...p)+1,p[1]),!(!this.first&&u<130&&n.containsPoint(ya))&&!(this.w.nearestLodge&&this.w.nearestLodge(...p))&&!this.list.some(f=>f!==t&&f.r.live&&Math.hypot(f.r.s.x-p[0],f.r.s.z-p[1])<14))){i.start(o,h),t.h.up.set(...i.s.n);return}}}step(t,e,n){this.acc=Math.min(this.acc+t,.1);let i=[...this.list.filter(r=>r.r.live).map(r=>r.r.s),e];for(;this.acc>=$l;){this.acc-=$l;for(let r of this.list){let a=r.r.s;if(!r.r.live)continue;r.p.x=a.x,r.p.y=a.y,r.p.z=a.z,r.p.yaw=a.yaw,r.r.step(i);let o=e.x-a.x,l=e.z-a.z,c=Math.hypot(o,l);if(c<.75&&Math.abs(e.y-a.y)<1.5&&!e.riding){let h=Math.hypot(e.vx-a.vx,e.vz-a.vz),d=c?o/c:1,p=c?l/c:0;e.x+=d*(.76-c),e.z+=p*(.76-c),h>4&&!e.onFoot&&(e.down<=0&&n(h),a.crash("",h),a.vx-=d*2,a.vz-=p*2)}}}}update(t,e,n,i,r){for(let a of this.list){let o=a.r.s;if(!a.r.live||Math.hypot(o.x-e.x,o.z-e.z)>460){if(a.r.live=!1,this.spawn(a,e,i),!a.r.live){a.h.root.visible=!1,a.h.sync();continue}Object.assign(a.p,{x:o.x,y:o.y,z:o.z,yaw:o.yaw})}let l=this.acc/$l,c=a.p,h=a.h,d=c.x+(o.x-c.x)*l,p=c.y+(o.y-c.y)*l,u=c.z+(o.z-c.z)*l,f=c.yaw+Jl(o.yaw-c.yaw)*l,v=Math.hypot(d-n.x,p-n.y,u-n.z);ya.set(d,p+.9,u);let g=i.intersectsSphere(new En(ya.clone(),2));if(h.root.visible=g||v<40,!h.root.visible){h.sync();continue}if(Ff.set(...o.air?[0,1,0]:o.n),h.up.lerp(Ff,1-Math.exp(-t*(o.air?2:12))).normalize(),_a.set(Math.sin(f),0,-Math.cos(f)),_a.addScaledVector(h.up,-_a.dot(h.up)).normalize(),Uf.crossVectors(_a,h.up),h.root.quaternion.setFromRotationMatrix(S_.makeBasis(Uf,h.up,ya.copy(_a).negate())),h.root.position.set(d,p+.02,u),(v<260||o.down>0)&&(h.update(o,a.r.inp,t),h.tumble(o,t,this.w)),r&&v<70&&!o.air){let m=o.speed,M=(o.down>0?m*.35:(o.slip*1.5+o.carve*3*bn((m-5)/9,0,1))*bn(m/6,0,1))*t*22,_=Math.cos(f),y=Math.sin(f),w=o.slip>.8?Math.sign(o.vx*_+o.vz*y):-Math.sign(o.edge);for(let S=0;S<M+Math.random()-.5;S++){let x=(Math.random()-.7)*1.4;r.add(d+_*w*.2+y*x,p+.05,u+y*w*.2-_*x,o.vx*.45+_*w*(1+Math.random()*2)+Math.random()-.5,o.vy*.4+.7+Math.random()*1.4,o.vz*.45+y*w*(1+Math.random()*2)+Math.random()-.5,.05+Math.random()*.08)}}h.mesh.geometry=Xl()[v<9?0:v<55?1:2],h.mesh.visible=g,h.sync(),h.shadow.visible=v<75}this.first=!1}lines(t,e,n){if(Math.hypot(e.x-(this.lx??1e9),e.z-this.lz)<8)return;this.lx=e.x,this.lz=e.z;let i=new Qt,r=[...this.stand,this.dim[1]];r.forEach(a=>a.begin()),this.work.begin(),t.lines.forEach(([a,o,l,c],h)=>{if(h*7%10<3)return;let d=Math.hypot(a-e.x,o-e.z);d>260||(i.makeRotationY(l).setPosition(a,n.y(a,o)+.02,o),d<60&&this.dim[1].add(i,h*5+1),(d<18&&this.stand[0].n<6?this.stand[0]:this.stand[1]).add(i,h*5+1))});for(let a of t.lifts)for(let o of[0,1]){let l=o?a.line.at(-1):a.line[0],c=l[0]-a.dz*4.45,h=l[1]+a.dx*4.45;Math.hypot(c-e.x,h-e.z)<90&&this.work.add(i.copy(new Qt().makeRotationY(a.yaw+Math.PI/2)).setPosition(c,n.y(c,h),h),1)}r.forEach(a=>a.end()),this.work.end()}};var Pi=["#c93a14","#8c1f1a","#e8751a","#e8b21c","#5da832","#1f6b4a","#1b8a9a","#1f63b5","#14213a","#6b3fa0","#d6548a","#ece9e2","#8b9299","#5a4330","#17191d"],b_=["Red","Dark red","Orange","Yellow","Lime","Forest green","Teal","Blue","Navy","Purple","Pink","White","Grey","Brown","Black"],jl={c:["#c93a14","#14213a","#17191d","#ece9e2","#14213a",Zl[0],ql[1],Yl[1],"#1f63b5","#ece9e2","#17191d"],pat:0,hat:0,hair:0,size:1},Kh=[["Jacket",0,Pi],["Second colour",1,Pi],["Pattern","pat",[["Shoulders",0],["Plain",1],["Stripes",2],["Camo",3],["Plaid",4],["Fade",5],["Slash",6]]],["Trousers",2,Pi],["Hat","hat",[["Helmet",0],["Beanie",1]]],["Hat colour",3,Pi],["Goggles",5,Zl],["Neck warmer",4,Pi],["Gloves",10,Pi],["Boots",9,Pi],["Skis",8,Pi],["Skin",6,ql],["Hair","hair",[["Tucked in",0],["Long",1]]],["Hair colour",7,Yl],["Height","size",[["Small",.82],["Medium",.92],["Tall",1]]]];function jh(s){let t={...jl,c:[...jl.c]};if(!s||typeof s!="object")return t;Array.isArray(s.c)&&s.c.slice(0,11).forEach((e,n)=>{/^#[0-9a-f]{6}$/i.test(e)&&(t.c[n]=e)});for(let[,e,n]of Kh)typeof e=="string"&&n.some(i=>i[1]===s[e])&&(t[e]=s[e]);return t}function Of(s=Math.random){let t={...jl,c:[...jl.c]},e=n=>n[s()*n.length|0];for(let[,n,i]of Kh)typeof n=="string"?t[n]=e(i)[1]:t.c[n]=e(i);return t}function Bf(s,t,e){s.replaceChildren();let n=[];for(let[r,a,o]of Kh){let l=document.createElement("fieldset"),c=document.createElement("legend"),h=document.createElement("div");c.textContent=r,l.append(c,h),o.forEach((d,p)=>{let u=document.createElement("button"),f=Array.isArray(d)?d[1]:d;u.type="button",Array.isArray(d)?u.textContent=d[0]:(u.className="sw",u.style.background=d,u.setAttribute("aria-label",`${r}: ${o===Pi?b_[p]:"choice "+(p+1)}`)),u.onclick=()=>{typeof a=="string"?t[a]=f:t.c[a]=f,i(),e(t)},n.push(()=>u.setAttribute("aria-pressed",String((typeof a=="string"?t[a]:t.c[a])===f))),h.append(u)}),s.append(l)}let i=()=>n.forEach(r=>r());return i(),i}var Ma={"Arapahoe Basin Base Lodge":"Base Lodge","Black Mountain Lodge":"Black Mountain Lodge","il Rifugio":"il Rifugio","Steilhang Hut":"Steilhang Hut"},or=2.4,Dn=2.6,Qh=.4,tu=class{constructor(t,e){this.w=t,this.name=Ma[e.name];let n=e.p,i=0;for(let u=0;u<n.length;u++){let f=n[(u+1)%n.length];i+=n[u][0]*f[1]-f[0]*n[u][1]}this.pts=i>0?n:[...n].reverse(),this.area=Math.abs(i)/2;let r=this.pts,a=r.length,o=r.map(u=>u[0]),l=r.map(u=>u[1]);this.box=[Math.min(...o),Math.min(...l),Math.max(...o),Math.max(...l)],this.c=[o.reduce((u,f)=>u+f)/a,l.reduce((u,f)=>u+f)/a];let c=-1e9;for(let u=this.box[0]-1;u<=this.box[2]+1;u++)for(let f=this.box[1]-1;f<=this.box[3]+1;f++)ps(u,f,r)&&(c=Math.max(c,t.y(u,f)));for(let u of r)c=Math.max(c,t.y(...u));this.fy=c+.18,this.H=Math.min(4.4,Math.max(3.5,e.h)),this.roofY=this.fy+Math.max(this.H+.3,Math.min(e.h,11)),this.edges=r.map((u,f)=>{let v=r[(f+1)%a],g=Math.hypot(v[0]-u[0],v[1]-u[1]),m=(v[0]-u[0])/g,M=(v[1]-u[1])/g;return{a:u,l:g,dx:m,dz:M,ox:M,oz:-m}});let h=null;for(let u of this.edges)if(!(u.l<4.5))for(let f of[.5,.3,.7]){let v=u.l*f;if(v<2||u.l-v<2)continue;let g=0;for(let m=1;m<9;m+=1){let M=this.fy-t.y(u.a[0]+u.dx*v+u.ox*m,u.a[1]+u.dz*v+u.oz*m);g+=M<0?-M*9:M,(this.w.info.buildings.some(_=>_!==e&&ps(u.a[0]+u.dx*v+u.ox*m,u.a[1]+u.dz*v+u.oz*m,_.p))||ps(u.a[0]+u.dx*v+u.ox*m,u.a[1]+u.dz*v+u.oz*m,r))&&(g+=50)}(!h||g<h.bad)&&(h={e:u,u:v,bad:g})}let d=h.e,p=h.u;this.door={e:d,u:p,x:d.a[0]+d.dx*p,z:d.a[1]+d.dz*p},this.rampEnd=Dn;for(let u=Dn;u<26&&(this.rampEnd=u,!(this.fy-(u-Dn)*Qh<=t.y(this.door.x+d.ox*u,this.door.z+d.oz*u)+.02));u+=.25);this.solid=[],this.segs=[];for(let u of this.edges)u===d?this.segs.push([u.a[0],u.a[1],u.a[0]+u.dx*(p-or/2),u.a[1]+u.dz*(p-or/2)],[u.a[0]+u.dx*(p+or/2),u.a[1]+u.dz*(p+or/2),u.a[0]+u.dx*u.l,u.a[1]+u.dz*u.l]):this.segs.push([u.a[0],u.a[1],u.a[0]+u.dx*u.l,u.a[1]+u.dz*u.l]);this.furnish()}in(t,e){return ps(t,e,this.pts)}local(t,e){let n=this.door.e,i=t-this.door.x,r=e-this.door.z;return[i*n.dx+r*n.dz,i*n.ox+r*n.oz]}floor(t,e){if(this.in(t,e))return this.fy;let[n,i]=this.local(t,e);return Math.abs(n)>1.9||i<-.4||i>this.rampEnd?-1e9:i<Dn?this.fy:this.fy-(i-Dn)*Qh}furnish(){let t=[...this.edges].sort((v,g)=>g.l-v.l),e=this.door.e,n=(v,g,m)=>[v.a[0]+v.dx*g-v.ox*m,v.a[1]+v.dz*g-v.oz*m],i=v=>Math.atan2(-v.dz,v.dx),r=t.find(v=>v!==e&&v.l>4)||t[0],a=t.find(v=>v!==e&&v!==r&&v.l>4)||r;this.items=[];let o=(v,g,m,M,_,y,w)=>{this.items.push({kind:v,x:g,z:m,ry:M,w:_,d:y,...w}),this.solid.push([g,m,Math.cos(M),-Math.sin(M),_/2,y/2])},l=n(r,r.l*(r===a?.28:.5),.75);this.fire=[l[0],this.fy+.55,l[1]],o("fire",l[0],l[1],i(r),2.6,1.1);let c=Math.min(6,a.l*(r===a?.38:.6)),h=n(a,a.l*(r===a?.72:.5),1.75);this.bar=[h[0],h[1]],o("bar",h[0],h[1],i(a),c,.75),this.seats=[];let d=i(t[0]),p=t[0].dx,u=t[0].dz,f=60;for(let v=-f;v<=f;v+=3.5)for(let g=-f;g<=f;g+=3.1){let m=this.c[0]+p*v-u*g,M=this.c[1]+u*v+p*g;if(!this.in(m,M))continue;let _=this.edges.every(S=>{let x=(m-S.a[0])*S.dx+(M-S.a[1])*S.dz,b=Math.abs((m-S.a[0])*S.ox+(M-S.a[1])*S.oz);return x<-1||x>S.l+1||b>1.7}),[y,w]=this.local(m,M);if(Math.abs(y)<2.2&&w>-4&&(_=!1),(Math.hypot(m-l[0],M-l[1])<2.9||Math.abs((m-h[0])*a.dx+(M-h[1])*a.dz)<c/2+1&&Math.abs((m-h[0])*a.ox+(M-h[1])*a.oz)<2.4)&&(_=!1),!(!_||this.items.length>44)){o("table",m,M,d,1.9,1.75);for(let S of[-1,1])for(let x of[-.45,.45])this.seats.push([m+p*x-u*S*.72,M+u*x+p*S*.72,Math.atan2(u*S,p*S)])}}}block(t,e,n=.3){for(let i=0;i<2;i++){for(let[r,a,o,l]of this.segs){let c=o-r,h=l-a,d=Math.min(1,Math.max(0,((t-r)*c+(e-a)*h)/(c*c+h*h))),p=t-r-c*d,u=e-a-h*d,f=Math.hypot(p,u),v=n+.16;f<v&&f>1e-6&&(t+=p/f*(v-f),e+=u/f*(v-f))}for(let[r,a,o,l,c,h]of this.solid){let d=t-r,p=e-a,u=d*o+p*l,f=-d*l+p*o,v=c+n-Math.abs(u),g=h+n-Math.abs(f);if(v>0&&g>0)if(v<g){let m=Math.sign(u||1)*v;t+=o*m,e+=l*m}else{let m=Math.sign(f||1)*g;t-=l*m,e+=o*m}}}return[t,e]}},w_=(s,t)=>new Et(s,t),T_={leg:.5,lean:0,edge:0,crouch:0,down:0},Ql=class{constructor(t,e,n){this.group=new Ve,this.list=t.info.buildings.filter(_=>Ma[_.name]).map(_=>new tu(t,_)),this.fireU={value:new H(0,-1e4,0)},this.casters=[];let i=fi(e,n,{side:pe}),r=this.inner(e,n),a=[],o=[],l=[],c="#66523f",h="#352a21",d="#7d7a74",p="#b08d66",u="#86694c",f="#f3f6fb",v="#26282b";for(let _ of this.list){let y=_.fy,w=y+_.H,S=(z,k,U,N)=>Wt(z.a[0]+z.dx*k+z.ox*U,N,z.a[1]+z.dz*k+z.oz*U,0,Math.atan2(-z.dz,z.dx));for(let z of _.edges){let k=[];z===_.door.e&&k.push([_.door.u-or/2,_.door.u+or/2,0,2.5]);let U=Math.floor((z.l-1)/3.1);for(let G=0;G<U;G++){let K=(G+.5)*z.l/U;k.some(dt=>K+1.3>dt[0]&&K-1.3<dt[1])||k.push([K-1.05,K+1.05,.95,2.75])}k.sort((G,K)=>G[0]-K[0]);let N=(G,K,dt,J)=>{if(K-G<.01||J-dt<.01)return;let ot=(G+K)/2,ft=(dt+J)/2;a.push([Ct(K-G,J-dt,.14),c,S(z,ot,.08,ft)]),o.push([Ct(K-G,J-dt,.12),p,S(z,ot,-.06,ft)])},q=0;for(let G of k){N(q,G[0],y,w),N(G[0],G[1],y,y+G[2]),N(G[0],G[1],y+G[3],w),q=G[1];let K=G[1]-G[0],dt=(G[0]+G[1])/2;if(G[2]){l.push([new Zn(K,G[3]-G[2]),"#ffffff",S(z,dt,.05,y+(G[2]+G[3])/2)]);for(let J of[-1,0,1])a.push([Ct(.09,G[3]-G[2],.26),h,S(z,dt+J*K/2,.03,y+(G[2]+G[3])/2)]);for(let J of[G[2],G[3]])a.push([Ct(K+.2,.1,.34),h,S(z,dt,.05,y+J)])}else for(let J of[-1,1])a.push([Ct(.18,2.6,.36),h,S(z,dt+J*(K/2+.05),.02,y+1.25)]),a.push([Ct(1.1,2.4,.07),"#8b3a22",S(z,dt+J*(K/2+.12),.72,y+1.2).multiply(Wt(0,0,0,0,J*1.45))])}if(N(q,z.l,y,w),a.push([Ct(z.l+.3,6,.3),d,S(z,z.l/2,.02,y-3)]),a.push([Ct(z.l+.2,.3,.3),h,S(z,z.l/2,.1,w)]),_.roofY-w>.5&&(a.push([Ct(z.l+.1,_.roofY-w,.2),c,S(z,z.l/2,.05,(_.roofY+w)/2)]),_.roofY-w>2.4))for(let G=2;G<z.l-1;G+=3.1)a.push([Ct(1.7,1.3,.1),"#2c3f54",S(z,G,.13,w+1.6)]);for(let G=.3;G<z.l;G+=1.6)a.push([Ct(.18,.2,1),h,S(z,G,.5,_.roofY-.12)])}let x=Xn.triangulateShape(_.pts.map(z=>w_(z[0],z[1])),[]),b=(z,k,U,N,q)=>{let G=[],K=[];for(let J of x)for(let ot of J){let ft=_.pts[ot],Rt=Math.hypot(ft[0]-_.c[0],ft[1]-_.c[1]);G.push(ft[0]+(ft[0]-_.c[0])/Rt*k,z,ft[1]+(ft[1]-_.c[1])/Rt*k),K.push(0,q,0)}let dt=new xe;dt.setAttribute("position",new Jt(G,3)),dt.setAttribute("normal",new Jt(K,3)),U.push([dt,N])};b(y,0,o,u,1),b(w,0,o,"#94775a",-1),b(_.roofY,1,a,h,-1),b(_.roofY+.55,1.05,a,f,1);for(let z=0;z<_.pts.length;z++){let k=G=>{let K=Math.hypot(G[0]-_.c[0],G[1]-_.c[1]);return[G[0]+(G[0]-_.c[0])/K*1.02,G[1]+(G[1]-_.c[1])/K*1.02]},U=k(_.pts[z]),N=k(_.pts[(z+1)%_.pts.length]),q=Math.hypot(N[0]-U[0],N[1]-U[1]);a.push([Ct(q,.56,.1),f,Wt((U[0]+N[0])/2,_.roofY+.28,(U[1]+N[1])/2,0,Math.atan2(-(N[1]-U[1]),N[0]-U[0]))])}let I=[..._.edges].sort((z,k)=>k.l-z.l)[0],E=Math.atan2(-I.dz,I.dx);for(let z of _.items)z.kind==="table"&&o.push([ye(.02,.02,.9,5),v,Wt(z.x,w-.45,z.z)],[ye(.1,.24,.2,12),"#ffdf9e",Wt(z.x,w-.95,z.z)]);let F=_.door,B=F.e,L=_.rampEnd-Dn,T=(z,k,U,N,q,G=0)=>a.push([N,q,S(B,F.u+z,k,U).multiply(Wt(0,0,0,G))]);T(0,Dn/2,y-.1,Ct(3.8,.2,Dn),"#8a6644");for(let z of[-1.7,1.7])T(z,Dn-.15,y-1.6,Ct(.2,3.1,.2),h);let O=Math.max(1,Math.round(L/.38));for(let z=0;z<O;z++)T(0,Dn+(z+.5)*L/O,y-(z+.5)*L/O*Qh-.1,Ct(3.4,.2,L/O+.03),"#8a6644");for(let z of[-1.85,1.85]){T(z,Dn/2,y+1,Ct(.09,.09,Dn),h);for(let k=.2;k<=Dn;k+=1.1)T(z,k,y+.5,Ct(.09,1,.09),h)}T(3.4,1.1,_.w.y(F.x+B.dx*3.4+B.ox*1.1,F.z+B.dz*3.4+B.oz*1.1)+1,Ct(2.2,.1,.1),h);for(let z=0;z<7;z++)T(2.5+z*.3,1.2,_.w.y(F.x+B.dx*3.4+B.ox*1.1,F.z+B.dz*3.4+B.oz*1.1)+.85,Ct(.09,1.75,.025),["#d9431e","#2a75c9","#f1b62c","#2b2e33","#3aa06b","#e7e9ec","#8c3fae"][z],-.12);for(let z of _.items){let k=Wt(z.x,y,z.z,0,z.ry),U=(N,q,...G)=>o.push([N,q,k.clone().multiply(Wt(...G))]);if(z.kind==="table"){U(Ct(1.9,.07,.82),"#b98550",0,.76,0);for(let N of[-.75,.75])U(Ct(.1,.74,.6),h,N,.37,0);for(let N of[-.72,.72]){U(Ct(1.8,.06,.32),"#a87342",0,.46,N);for(let q of[-.7,.7])U(Ct(.08,.44,.26),h,q,.22,N)}U(ye(.045,.04,.1,10),"#f2f2ee",.4,.85,.18),U(ye(.045,.04,.1,10),"#c4452a",-.5,.85,-.2)}if(z.kind==="fire"){U(Ct(2.6,1.6,.35),d,0,.8,-1*-.45);for(let q of[-1.02,1.02])U(Ct(.56,1.35,.95),d,q,.67,0);U(Ct(2.7,.5,1.05),"#837e76",0,1.55,0),U(Ct(2.9,.12,1.2),h,0,1.86,0),U(Ct(1.9,_.H-1.9,.8),d,0,1.9+(_.H-1.9)/2,0),U(Ct(1.5,.1,.9),"#23201e",0,.05,0);for(let q of[-.2,0,.2])U(ye(.075,.075,.95,8),"#2d1c12",q*.4,.18+Math.abs(q)*.3,q,0,0,Math.PI/2+q);U(Ct(3,.02,2),"#7c2620",0,.015,-2)}if(z.kind==="bar"){U(Ct(z.w,1.02,.6),"#5c3a22",0,.51,0),U(Ct(z.w+.2,.07,.8),"#c08c55",0,1.06,0),U(Ct(z.w*.9,.08,.3),"#9a6a40",0,1.7,1.55),U(Ct(z.w*.9,.08,.3),"#9a6a40",0,2.15,1.55);for(let N=-z.w*.4;N<z.w*.4;N+=.32)U(ye(.05,.05,.24,8),["#8c2f1f","#e9d9a8","#2f5b46","#c98a2b"][Math.abs(Math.round(N*7))%4],N,1.87,1.55),U(ye(.06,.05,.11,10),"#f4f1ea",N,2.25,1.55);U(Ct(.5,.42,.4),"#b9bec2",z.w*.28,1.3,.1);for(let N of[-.3,-.1,.1])U(ye(.05,.042,.1,10),"#e9e4d8",N,1.15,-.12);for(let N=-z.w*.4;N<=z.w*.4;N+=.8)U(ye(.17,.17,.06,12),h,N,.74,-.85),U(ye(.03,.03,.72,6),v,N,.37,-.85)}}this.sign(_,e),this.flame(_,e)}let g=new oe(We(a),i),m=new oe(We(o),r);g.frustumCulled=m.frustumCulled=!1,this.group.add(g,m),this.casters.push(g,m);let M=new oe(We(l),new ce({glslVersion:ve,side:pe,transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"out vec3 vP, vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Fe} in vec3 vP, vN; out vec4 o; void main(){ vec3 v = normalize(vP-uEye), n = normalize(vN); if (dot(n,v) > 0.) n = -n; float f = .05+.95*pow(1.+dot(v,n),4.); o = vec4(film(skyBase(reflect(v,n))),f*.75+.06); }`}));M.frustumCulled=!1,M.renderOrder=3,this.group.add(M),this.people=[0,1,2,3,4,5].map(_=>{let y=new mi(e,n,{outfit:ji[(_*3+2)%ji.length],tone:(_*.31+.1)%1,hair:_%2,low:!0});return y.gear(!1),y.indoor(1),y.root.visible=!1,this.group.add(y.root),y}),this.at=null}inner(t,e){return new ce({glslVersion:ve,side:pe,vertexColors:!0,uniforms:{...t,uFire:this.fireU},vertexShader:"out vec3 vP, vN, vC; void main(){ vP = position; vN = normal; vC = pow(color,vec3(2.2)); gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Fe}${di} uniform vec3 uFire; in vec3 vP, vN, vC; out vec4 o; void main(){ vec3 V = normalize(uEye-vP), N = normalize(vN); if (dot(N,V) < 0.) N = -N; float edge = shadowEdge(vP), vis = dynShadow(vP+N*.02,.0010)*(1.-edge);
      vec3 q = abs(N.y) > .6 ? vP.xzy : (abs(N.x) > abs(N.z) ? vP.zyx : vP.xyz); float gr = fbm(vec2(q.x*1.2,q.y*14.))*.5+.72; float bd = smoothstep(.0,.03,abs(fract(q.y*5.)-.5)-.47+.03); vec3 a = vC*gr*(1.-.35*bd*step(.12,vC.r)*step(vC.b,vC.r*.55));
      vec3 F = uFire-vP; float d2 = dot(F,F), fl = .85+.15*sin(uTime*11.+sin(uTime*7.3)*2.); vec3 l = vec3(1.,.80,.60)*(.66+.25*N.y+.14*dot(N,V)) + vec3(1.,.42,.13)*fl*5.*max(0.,dot(N,normalize(F))*.6+.4)/(1.+d2*.35) + SKYC*.20*(1.-.5*N.y) + SUNC*vis*max(dot(N,uSun),0.)*.8;
      l += vec3(1.,.85,.6)*3.*step(.8,vC.r)*step(vC.b,.5)*step(.6,vC.g); o = vec4(film(haze(a*l,vP)),1.); }`})}sign(t,e){let n=document.createElement("canvas");n.width=1024,n.height=160;let i=n.getContext("2d");i.fillStyle="#33210f",i.fillRect(0,0,1024,160),i.strokeStyle="#d9b27c",i.lineWidth=8,i.strokeRect(10,10,1004,140),i.fillStyle="#f4e3c3",i.font="700 88px Georgia,serif",i.textAlign="center",i.textBaseline="middle",i.fillText(t.name,512,84);let r=new as(n);r.anisotropy=8;let a=t.door.e,o=new oe(new Zn(4.2,.66),new ce({glslVersion:ve,side:pe,uniforms:{...e,tS:{value:r}},vertexShader:"out vec2 u; out vec3 vP; void main(){ u = uv; vec4 p = modelMatrix*vec4(position,1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`${Fe} uniform sampler2D tS; in vec2 u; in vec3 vP; out vec4 o; void main(){ o = vec4(film(haze(pow(texture(tS,u).rgb,vec3(2.2))*1.5,vP)),1.); }`}));o.position.set(t.door.x+a.ox*.32,t.fy+3.05,t.door.z+a.oz*.32),o.rotation.y=Math.atan2(a.ox,a.oz),this.group.add(o)}flame(t,e){let n=t.items.find(r=>r.kind==="fire"),i=new oe(new Zn(1.15,.95),new ce({glslVersion:ve,side:pe,transparent:!0,depthWrite:!1,blending:Qr,uniforms:e,vertexShader:"out vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`${Fe} in vec2 u; out vec4 o; void main(){ vec2 p = vec2(u.x*2.-1.,u.y); float n = fbm(vec2(p.x*2.6,p.y*2.2-uTime*2.1)); float f = smoothstep(.0,.55,(1.-p.y*1.05)*(1.-p.x*p.x)*1.25-(1.-n)*.95*(.35+p.y)); o = vec4(mix(vec3(1.,.22,.03),vec3(1.,.86,.42),f*f)*f,f); }`}));i.position.set(n.x,t.fy+.6,n.z),i.rotation.y=n.ry,i.renderOrder=4,this.group.add(i)}near(t,e,n=22){return this.list.find(i=>t>i.box[0]-n&&t<i.box[2]+n&&e>i.box[1]-n&&e<i.box[3]+n)}live(t){if(this.at)for(let e of this.people)e.root.visible&&e.update(T_,{},t,"bench")}update(t,e){let n=this.near(t,e,60)||null;n!==this.at&&(this.at=n,this.fireU.value.set(...n?n.fire:[0,-1e4,0]),this.people.forEach((i,r)=>{let a=n&&n.seats[(r*5+1)%n.seats.length];i.root.visible=!!a,a&&(i.root.position.set(a[0],n.fy,a[1]),i.root.rotation.y=a[2],i.update({leg:.5,lean:0,edge:0,crouch:0,down:0},{},1,"bench"))}))}},tc=class{constructor(t,e){this.w=t,this.l=e}start(t){this.yaw=t.yaw,this.pitch=-.05,this.ph=0,this.v=0,this.y=t.y}ground(t,e,n){let i=this.w.y(t,e),r=this.l.near(t,e,30);if(!r)return i;let a=r.floor(t,e);return r.in(t,e)||a>i?a:i}step(t,e,n){this.tv=(this.tv||0)+((e.steer||0)-(this.tv||0))*Math.min(1,n*12),this.yaw+=this.tv*2.3*n;let i=(e.walk||0)*(e.grab?wf:bf);this.v+=Math.max(-n*6,Math.min(n*(Math.abs(i)>2?4.5:6),i-this.v));let r=t.x+Math.sin(this.yaw)*this.v*n,a=t.z-Math.cos(this.yaw)*this.v*n,o=this.l.near(r,a,6);o&&([r,a]=o.block(r,a)),this.w.eachTree(r,a,1.4,f=>{let v=r-this.w.tx[f],g=a-this.w.tz[f],m=Math.hypot(v,g),M=.65;m<M&&m&&(r+=v/m*(M-m),a+=g/m*(M-m))});for(let f of this.w.info.buildings)!Ma[f.name]&&ps(r,a,f.p)&&(r=t.x,a=t.z);let l=this.ground(t.x,t.z);this.ground(r,a)-this.y>.9&&o&&!o.in(t.x,t.z)&&o.in(r,a)&&(r=t.x,a=t.z),t.x=Math.min(4084,Math.max(12,r)),t.z=Math.min(4084,Math.max(12,a));let d=this.ground(t.x,t.z);this.y+=(d-this.y)*Math.min(1,n*14),t.walkUp=(t.walkUp||0)+((Math.abs(this.v)>.3?(d-l)/(Math.abs(this.v)*n):0)-(t.walkUp||0))*Math.min(1,n*5),t.y=this.y,t.yaw=this.yaw;let p=this.ph;this.ph+=qh(this.v,this.tv)*n*(Math.abs(this.v)+Math.abs(this.tv)>.04?1:0),this.stepped=Math.floor(this.ph*2)!==Math.floor(p*2)&&t.walkAmt>.3,t.under||=(f,v)=>this.ground(f,v),t.vx=t.vy=t.vz=0,t.speed=Math.abs(this.v),t.slip=t.carve=t.edge=t.lean=t.flip=t.spin=0,t.leg=.98,t.n=[0,1,0],t.air=!1,t.down=0,t.walk=this.ph,t.soft=this.ground(t.x,t.z)<=this.w.y(t.x,t.z)+.02&&!(o&&o.in(t.x,t.z)),t.walkV=this.v,t.walkTurn=this.tv;let u=Math.min(1,Math.max(Math.abs(this.v)/.7,Math.abs(this.tv)*.9));t.walkAmt=(t.walkAmt||0)+(u-(t.walkAmt||0))*Math.min(1,n*10)}};var ec=class{constructor(t,e=1600){this.n=e,this.i=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.l=new Float32Array(e*2);let n=new xe;n.setAttribute("position",this.pa=new Le(this.p,3)),n.setAttribute("aL",this.la=new Le(this.l,2)),this.mesh=new Dr(n,new ce({glslVersion:ve,transparent:!0,depthWrite:!1,uniforms:{...t,uPx:{value:800}},vertexShader:"in vec2 aL; out float vA; out vec3 vP; uniform float uPx; void main(){ vP = position; vec4 q = viewMatrix*vec4(position,1.); gl_Position = projectionMatrix*q; float t = 1.-aL.x; vA = aL.x > 0. ? min(1.,aL.x*1.6)*smoothstep(.0,.08,t) : 0.; gl_PointSize = aL.x > 0. ? clamp(aL.y*(1.+t*3.5)*uPx/max(.4,-q.z),1.,190.) : 0.; }",fragmentShader:`${Fe} in float vA; in vec3 vP; out vec4 o; void main(){ vec2 q = gl_PointCoord*2.-1.; float r = dot(q,q); if (r > 1.) discard; float a = (1.-r)*(1.-r)*vA*.42; vec3 v = normalize(vP-uEye); vec3 c = vec3(.93,.95,.98)*(SUNC*(.34+.5*pow(max(dot(v,uSun),0.),5.))+SKYC*.75); o = vec4(film(haze(c,vP)),a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(t,e,n,i,r,a,o){let l=this.i=(this.i+1)%this.n;this.p.set([t,e,n],l*3),this.v.set([i,r,a],l*3),this.l[l*2]=.7+.3*Math.random(),this.l[l*2+1]=o}update(t,e){let{p:n,v:i,l:r,n:a}=this;for(let o=0;o<a;o++){if(r[o*2]<=0)continue;let l=o*3;r[o*2]-=t*1.15;let c=1-t*2.4;i[l]=i[l]*c+t*.8,i[l+1]=(i[l+1]-6*t)*c,i[l+2]*=c,n[l]+=i[l]*t,n[l+1]+=i[l+1]*t,n[l+2]+=i[l+2]*t}this.pa.needsUpdate=this.la.needsUpdate=!0}},nc=class{constructor(t,e,n=1500){this.n=n,this.c=0;let i=this.P=new Float32Array(n*2*4*3),r=this.A=new Float32Array(n*2*4*2),a=[];for(let l=0;l<n*2;l++){let c=l*4;a.push(c,c+1,c+2,c+2,c+1,c+3)}let o=this.g=new xe;o.setAttribute("position",this.pa=new Le(i,3).setUsage(Jn)),o.setAttribute("aA",this.aa=new Le(r,2).setUsage(Jn)),o.setIndex(a),this.mesh=new oe(o,new ce({glslVersion:ve,transparent:!0,depthWrite:!1,side:pe,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{...t,tLight:e},vertexShader:"in vec2 aA; out vec2 vA; out vec3 vP; void main(){ vP = position; vA = aA; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${Fe} in vec2 vA; in vec3 vP; out vec4 o; void main(){ float e = abs(vA.x*2.-1.); float a = vA.y*(1.-smoothstep(.55,1.,e))*(1.-smoothstep(60.,170.,length(vP-uEye))); float wall = smoothstep(.0,1.,vA.x); o = vec4(mix(vec3(.30,.42,.62),vec3(.60,.70,.84),wall),a*.62); }`})),this.mesh.frustumCulled=!1,this.last=[null,null]}lift(){this.last=[null,null]}add(t,e,n,i,r,a,o,l){let c=[e-r*o,n,i-a*o,e+r*o,n,i+a*o],h=this.last[t];if(!(h&&Math.hypot(h.x-e,h.z-i)<.32)){if(h&&Math.hypot(h.x-e,h.z-i)<3){let d=this.c=(this.c+1)%(this.n*2);this.P.set([...h.cur,...c],d*12),this.A.set([0,h.str,1,h.str,0,l,1,l],d*8),this.pa.needsUpdate=this.aa.needsUpdate=!0}this.last[t]={x:e,z:i,cur:c,str:l}}}},ic=class{start(){if(this.c)return this.c.resume();let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),i=n.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;this.b=n,this.out=e.createGain(),this.out.gain.value=.8,this.out.connect(e.destination);let r=(a,o,l)=>{let c=e.createBufferSource();c.buffer=n,c.loop=!0;let h=e.createBiquadFilter();h.type=a,h.frequency.value=o,h.Q.value=l;let d=e.createGain();return d.gain.value=0,c.connect(h).connect(d).connect(this.out),c.start(0,Math.random()*3),{l:h,g:d}};this.wind=r("bandpass",300,.5),this.glide=r("bandpass",1400,.6),this.edge=r("highpass",2600,.7)}set(t,e,n){let i=this.c.currentTime;t.g.gain.setTargetAtTime(e,i,.06),n&&t.l.frequency.setTargetAtTime(n,i,.1)}update(t,e){if(!this.c)return;let n=t.speed,i=e?0:1,r=t.air?0:1;this.set(this.wind,i*Math.min(.55,(n/34)**1.7*.55+.015),220+n*26),this.set(this.glide,i*r*Math.min(.13,n*.006)*Math.min(1.6,t.load),700+n*55),this.set(this.edge,i*r*Math.min(.26,t.slip*.045+(t.carve>.25?t.carve*.05:0)),2100+n*40)}hit(t,e=130){if(!this.c)return;let n=this.c,i=n.createBufferSource(),r=n.createBiquadFilter(),a=n.createGain();i.buffer=this.b,r.type="lowpass",r.frequency.value=e*4,a.gain.setValueAtTime(t,n.currentTime),a.gain.exponentialRampToValueAtTime(.001,n.currentTime+.35),i.connect(r).connect(a).connect(this.out),i.start(0,Math.random()*2,.4)}mute(t){this.c&&(this.out.gain.value=t?0:.8)}};var Lt=s=>document.getElementById(s),sc=3.28084,zf=2.23694,Sa=(s,t,e)=>Math.min(e,Math.max(t,s)),eu=new URLSearchParams(location.search),lr=matchMedia("(pointer: coarse)").matches,A_=eu.get("q")==="low",cr=window.Marshellis?window.Marshellis.init({game:"above-treeline"}):null,Li={points:0,speed:0,air:0,runs:0},Ii=jh(null),ba=()=>{},kf=()=>{cr&&Promise.resolve(cr.save({best:Li,look:Ii})).catch(()=>{})};cr&&cr.load().then(s=>{s&&s.best&&(Li={...Li,...s.best}),s&&s.look&&(Object.assign(Ii,jh(s.look)),ba())}).catch(()=>{});async function E_(){let s=document.createElement("canvas").getContext("webgl2"),t=s&&s.getExtension("WEBGL_debug_renderer_info"),e=eu.get("q")!=="high"&&!!t&&/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.getParameter(t.UNMASKED_RENDERER_WEBGL)),n=!lr&&!A_&&!e;s&&s.getExtension("WEBGL_lose_context")?.loseContext(),Df(e);let i=new Nl({canvas:Lt("view"),antialias:!e,powerPreference:"high-performance"});if(i.autoClear=!1,i.outputColorSpace=rs,!i.extensions.get("EXT_color_buffer_float")&&!i.extensions.get("EXT_color_buffer_half_float"))throw new Error("This device is missing a graphics feature the mountain needs.");let r=await lf(C=>{Lt("bar").style.width=C*85+"%"});await new Promise(C=>setTimeout(C,30));let a=new un(62,1,.12,26e3),o=new Vi,l=new Vi,c=n?2048:1024,h=42,d=new en(c,c,{depthTexture:new Yn(c,c,Pn),colorBuffer:!0}),p=new Yi(-h,h,h,-h,1,260),u=new Qt;p.layers.set(1),d.depthTexture.minFilter=d.depthTexture.magFilter=Ee;let f=new H(...r.info.sun).normalize(),v={uSun:{value:f},uEye:{value:new H},uTime:{value:0},tShadow:{value:d.depthTexture},uShadowM:{value:u},uShadowOn:{value:1}},g=new Fl(i,r,v,n,e),m=g.uniforms.tLight;Lt("bar").style.width="92%",await new Promise(C=>setTimeout(C,30));let M=new Ol(r,v,m,n),_=new kl(r,v,m),y=new mi(v,m,{look:Ii,low:e}),w=new Ql(r,v,m),S=new tc(r,w),x=new mi(v,m,{look:Ii,low:!0}),b=new Kl(r,v,m,l,e?3:n?14:7),I=new ec(v),E=new nc(v,m),F=new ic;r.ropes=Mf(r),r.liftHit=(C,P)=>_.hit(C,P),_.riders=b.riders,b.first=!0;let B=Sf(r,v,m);x.planted(),ba=()=>{y.look(Ii),x.look(Ii),x.planted()},e&&(v.uShadowOn.value=0,M.near=M.u.uNear.value=14,M.reach=520),o.add(B,b.group,gf(v),g.far,g.mesh,E.mesh,vf(r,v,m,Ma),w.group,x.root,_.group,M.group,y.root,I.mesh),l.add(M.caster,y.shadow),M.caster.layers.set(1),w.casters.forEach(C=>C.layers.enable(1)),x.root.visible=!1;for(let C of[..._.solid,...B.solid,...b.solid])C.layers.enable(1);o.traverse(C=>C.layers.enable(0)),b.shades.forEach(C=>C.layers.set(1));let L=new ce({glslVersion:ve,side:pe,vertexShader:`void main(){ mat4 m = modelMatrix;
#ifdef USE_INSTANCING
m = m*instanceMatrix;
#endif
gl_Position = projectionMatrix*viewMatrix*m*vec4(position,1.); }`,fragmentShader:"precision highp float; out vec4 o; void main(){ o = vec4(1.); }"}),T=new tr(r),O={},z=new Set,k={x:0,on:!1},U={},N="menu",q=0,G=null,K=null,dt=!1,J=0,ot=new H,ft=new H(0,0,-1),Rt=!0,gt=0,Dt=null,re=!1,bt=()=>{O.x=T.x,O.y=T.y,O.z=T.z,O.yaw=T.yaw};function Ht(C,P,Y,j){T.reset(C,P,Y),bt(),Rt=!0,G=null,T.onFoot&&mt(),E.lift(),K={y0:T.y,t:0,top:0,points:0,air:0,bestTrick:"",trick:0,crashes:0,done:!1,name:j},N="ski",Ot(!1),Lt("card").hidden=!0}function Yt(C){let P=C.line;r.base(...P[0])<r.base(...P.at(-1))&&(P=[...P].reverse());let Y=P[0],j=P[1];for(let it of P)if(Math.hypot(it[0]-Y[0],it[1]-Y[1])>14){j=it;break}Ht(Y[0],Y[1],Math.atan2(j[0]-Y[0],-(j[1]-Y[1])),C.name)}function Z(C){let P=C.door.e,Y=C.rampEnd+3.5;Ht(C.door.x+P.ox*Y,C.door.z+P.oz*Y,Math.atan2(-P.ox,P.oz),null),K=null,St()}function Q(C){let P=C.line.at(-1),Y=null;for(let j of r.info.runs)if(j.d==="easy"||j.d==="intermediate"){let it=Ci(j.line);for(let ht=0;ht<it;ht+=5){let xt=yn(j.line,ht),pt=Math.hypot(xt[0]-P[0],xt[1]-P[1]);if(pt>260||Y&&pt>Y.d||pt<14)continue;let Nt=r.slope(xt[0],xt[1],9),Tt=Math.hypot(...Nt);Tt>.17&&Tt<.5&&(Y={d:pt,c:xt,g:Nt})}}Y||(Y={c:[P[0]+C.dx*9-C.dz*6,P[1]+C.dz*9+C.dx*6]},Y.g=r.slope(Y.c[0],Y.c[1],14)),Ht(Y.c[0],Y.c[1],Math.atan2(-Y.g[0],Y.g[1]),null)}let at=0;function St(){if(T.air||T.down>0||T.speed>2.5)return;T.onFoot=!0,S.start(T),y.gear(!1);let C=Math.cos(T.yaw),P=Math.sin(T.yaw);x.root.visible=!0,x.root.position.set(T.x+C*.9,T.y,T.z+P*.9),x.root.rotation.y=-T.yaw,E.lift(),Rt=!0}function mt(){T.onFoot=!1,T.walkAmt=0,y.gear(!0),x.root.visible=!1,Rt=!0}function Vt(){if(N!=="ski"||G)return;if(!T.onFoot)return St();let C=w.near(T.x,T.z,1);if(C&&(C.in(T.x,T.z)||C.floor(T.x,T.z)>r.y(T.x,T.z)+.1))return Ae("Skis go on outside","Walk back out to the snow");let P=T.yaw,Y=T.x,j=T.z;mt(),T.reset(Y,j,P),bt()}let kt=()=>{if(!T.onFoot)return null;let C=w.near(T.x,T.z,1);return C&&C.in(T.x,T.z)&&Math.hypot(C.bar[0]-T.x,C.bar[1]-T.z)<3.8?C:null},te=()=>{let C=(...ht)=>ht.some(xt=>z.has(xt))?1:0,P=C("ArrowLeft","KeyA"),Y=C("ArrowRight","KeyD"),j=C("ArrowUp","KeyW")||U.tuck,it=C("ArrowDown","KeyS")||U.brake;return{steer:Sa(Y-P+k.x,-1,1),tuck:!!j,brake:!!it&&!T.air,jump:!!(C("Space")||U.jump),grab:!!(C("ShiftLeft","ShiftRight","KeyG")||U.grab),walk:(j?1:0)-(it?.7:0),flip:T.air?(j?1:0)-(it?1:0):0}},ee={easy:["\u25CF","#2fae5f"],intermediate:["\u25A0","#2f7fe0"],advanced:["\u25C6","#14181d"],expert:["\u25C6\u25C6","#14181d"],extreme:["\u25C6\u25C6 EX","#c22b2b"]},le=0,W=!1,Ae=(C,P="",Y)=>{Lt("toast").innerHTML="";let j=document.createElement("b"),it=document.createElement("span");j.textContent=C,it.textContent=P,Lt("toast").append(j,it),Lt("toast").className=Y?"on bad":"on",le=2.4};function ae(){for(let C of T.events){if(C.type==="crash"){Ae(C.why,"Hang on\u2026",!0),F.hit(.9,90),gt=.5,K&&K.crashes++;for(let P=0;P<90;P++)fe(3.2,.13)}if(C.type==="duck"){let P=r.ropes.inside(T.x,T.z);Ae(P?"Under the rope":"Outside the ski area",P?"":"No ski patrol out here. In real life, use a gate")}if(C.type==="pop"&&F.hit(.15,300),C.type==="land"){F.hit(Math.min(.8,.1+C.hit*.07)),gt=Math.min(.3,C.hit*.03);for(let it=0;it<Math.min(60,C.hit*8);it++)fe(1.4+C.hit*.2,.1);let P=[];C.switch&&P.push("switch"),C.spin>=180&&P.push(C.spin),C.flips&&P.push((C.flips>1?"double ":"")+(C.back?"backflip":"front flip")),C.grab>.25&&P.push("grab");let Y=Math.round((C.air*100+C.spin*.9+C.flips*450+(C.grab>.25?80+C.grab*90:0))*(C.clean?1.25:1)*(C.switch?1.1:1)*(W?1.1:1)/10)*10,j=P.join(" ").replace(/^./,it=>it.toUpperCase());K&&!K.done&&(K.points+=Y,K.air=Math.max(K.air,C.air),Y>K.trick&&(K.trick=Y,K.bestTrick=j||"Straight air")),(C.air>.55||P.length)&&Ae(j||(C.dist*sc|0)+" ft air",`${C.air.toFixed(1)} s \xB7 ${C.dist*sc|0} ft \xB7 +${Y}`)}}T.events.length=0}let fe=(C,P)=>I.add(T.x+(Math.random()-.5)*.8,T.y+.1,T.z+(Math.random()-.5)*.8,T.vx*.35+(Math.random()-.5)*C*2,T.vy*.3+Math.random()*C*1.3,T.vz*.35+(Math.random()-.5)*C*2,P);function _t(){K.done=!0,W=!1;let C=K.y0-T.y,P=K.top*zf;Li={points:Math.max(Li.points,K.points),speed:Math.max(Li.speed,P),air:Math.max(Li.air,K.air),runs:Li.runs+1},kf(),cr&&K.points>0&&Promise.resolve(cr.submitScore(K.points)).catch(()=>{}),window.MGRounds&&MGRounds.end();let Y=[["Vertical",(C*sc|0).toLocaleString()+" ft"],["Top speed",P.toFixed(0)+" mph"],["Longest air",K.air.toFixed(1)+" s"],["Best trick",K.bestTrick||"None yet"],["Falls",K.crashes],["Points",K.points.toLocaleString()],["Your best",Li.points.toLocaleString()]];Lt("rows").replaceChildren(...Y.map(([j,it])=>{let ht=document.createElement("div"),xt=document.createElement("span"),pt=document.createElement("b");return xt.textContent=j,pt.textContent=it,ht.append(xt,pt),ht})),Lt("card").hidden=!1,setTimeout(()=>{Lt("card").hidden=!0},9e3)}let Ce=0;function Bt(C){if(le>0&&(le-=C)<=0&&(Lt("toast").className=""),(Ce-=C)>0)return;Ce=.1,Lt("mph").textContent=Math.round(T.speed*zf),Lt("alt").textContent=Math.round(T.y*sc).toLocaleString()+" ft",Lt("pts").textContent=K?K.points.toLocaleString():0;let P=r.nearestRun(T.x,T.z),Y=P?ee[P.d]||ee.intermediate:null;Lt("run").hidden=!P,P&&(Lt("rn").textContent=P.name||"Unnamed run",Lt("ri").textContent=Y[0],Lt("ri").style.color=Y[1]);let j=Lt("feet");j.hidden=!!G||!T.onFoot&&T.speed>2.5||T.air,Lt("mine2").hidden=j.hidden,j.textContent=(lr?"":"F  ")+(T.onFoot?"Skis on":"Skis off"),Lt("b-tuck").textContent=T.onFoot?"Walk":"Tuck",Lt("b-brake").textContent=T.onFoot?"Back":"Stop",Lt("b-jump").hidden=!!T.onFoot,Lt("b-grab").textContent=T.onFoot?"Run":"Grab";let it=w.near(T.x,T.z,14);it&&(Lt("run").hidden=!1,Lt("rn").textContent=it.name,Lt("ri").textContent="");let ht=!G&&!T.onFoot&&N==="ski"&&T.speed<9&&_.near(T.x,T.z,32);Lt("lift").hidden=!ht&&!G,ht?Lt("lift").textContent=(lr?"Tap to ride ":"E  Ride ")+ht.name:G&&(Lt("lift").textContent=(lr?"Tap: skip to the top":"E  Skip to the top")+" of "+G.L.name),kt()&&!W&&(Lt("lift").hidden=!1,Lt("lift").textContent=(lr?"Tap for":"E  Order")+" hot chocolate")}function Zt(C,P){let Y=_.pickChair(C,P);C.rate=1;let j=C.seats/2|0;return{L:C,i:Y,k:j,s:_.chairU(C,Y)}}function D(){if(kt()){W||(W=!0,Ae("Hot chocolate","Warm hands: 10% more points until you finish a run"),F.hit(.06,500));return}if(T.onFoot)return;if(G)return G.L.rate=1,Q(G.L);if(N!=="ski")return;let C=_.near(T.x,T.z,32);C&&T.speed<9&&(G=Zt(C,3),T.vx=T.vy=T.vz=0,T.air=!1,T.down=0,E.lift())}let A=[250,180,3250,3780],$=900,ct=$*(A[3]-A[1])/(A[2]-A[0])|0,rt=C=>(A[2]-C)/(A[2]-A[0])*$,yt=C=>(A[3]-C)/(A[3]-A[1])*ct;function vt(){let C=Lt("mapc"),P=C.getContext("2d");if(!Dt){C.width=$,C.height=ct;let Y=P.createImageData($,ct),j=Y.data;for(let xt=0;xt<ct;xt++)for(let pt=0;pt<$;pt++){let Nt=A[2]-pt/$*(A[2]-A[0]),Tt=A[3]-xt/ct*(A[3]-A[1]),ie=((Tt>>1)*2048+(Nt>>1))*4,Re=r.light,[we,Me]=r.slope(Nt,Tt,4),je=Sa((-we*f.x+f.y-Me*f.z)/Math.hypot(we,1,Me),0,1),Gt=Re[ie+1]/255,Ze=118+92*je+45*(Re[ie+2]/255-.5),me=(xt*$+pt)*4,Bn=Re[ie+2]<165?.62:1,Xe=r.mask[ie]/255;j[me]=Ze*(.8+.14*Gt)*Bn*(1-.4*Xe),j[me+1]=Ze*(.88+.1*Gt)*(Bn<1?.76:1)*(1-.42*Xe),j[me+2]=Ze*1.05*(Bn<1?.7:1)*(1-.45*Xe),j[me+3]=255}P.putImageData(Y,0,0);let it=xt=>{P.beginPath(),xt.forEach((pt,Nt)=>P[Nt?"lineTo":"moveTo"](rt(pt[0]),yt(pt[1]))),P.stroke()};P.lineJoin=P.lineCap="round";let ht={easy:"#21a255",intermediate:"#2272dc",advanced:"#111",expert:"#111",extreme:"#c02626"};for(let xt of r.info.runs)P.strokeStyle="rgba(255,255,255,.75)",P.lineWidth=4.5,it(xt.line),P.strokeStyle=ht[xt.d],P.lineWidth=2.4,it(xt.line);for(let xt of _.lifts){P.strokeStyle="#fff",P.lineWidth=7,it(xt.line),P.strokeStyle="#e0471c",P.lineWidth=3.5,it(xt.line),P.font="600 15px system-ui";let pt=xt.line.at(-1),Nt=P.measureText(xt.name).width;P.fillStyle="#e0471c",P.fillRect(rt(pt[0])-Nt/2-6,yt(pt[1])-28,Nt+12,21),P.fillStyle="#fff",P.fillText(xt.name,rt(pt[0])-Nt/2,yt(pt[1])-12)}for(let xt of w.list){P.font="600 14px system-ui";let pt=rt(xt.c[0]),Nt=yt(xt.c[1]),Tt=P.measureText(xt.name).width;P.fillStyle="#5b3418",P.beginPath(),P.moveTo(pt-11,Nt),P.lineTo(pt,Nt-11),P.lineTo(pt+11,Nt),P.lineTo(pt+8,Nt),P.lineTo(pt+8,Nt+9),P.lineTo(pt-8,Nt+9),P.lineTo(pt-8,Nt),P.fill(),P.fillRect(pt+14,Nt-10,Tt+10,20),P.fillStyle="#fff",P.fillText(xt.name,pt+19,Nt+5)}Dt=P.getImageData(0,0,$,ct)}P.putImageData(Dt,0,0),tt&&!tt.lodge&&(P.strokeStyle="#ffcf33",P.lineWidth=7,P.beginPath(),(tt.run||tt.lift).line.forEach((Y,j)=>P[j?"lineTo":"moveTo"](rt(Y[0]),yt(Y[1]))),P.stroke()),N==="ski"&&(P.fillStyle="#ffcf33",P.strokeStyle="#111",P.lineWidth=3,P.beginPath(),P.arc(rt(T.x),yt(T.z),8,0,7),P.fill(),P.stroke())}let tt=null,st=C=>{let P=Lt("mapc").getBoundingClientRect(),Y=A[2]-(C.clientX-P.left)/P.width*(A[2]-A[0]),j=A[3]-(C.clientY-P.top)/P.height*(A[3]-A[1]);for(let ht of w.list)if(Math.hypot(ht.c[0]-Y,ht.c[1]-j)<42)return{lodge:ht};for(let ht of _.lifts)if(Math.hypot(ht.line.at(-1)[0]-Y,ht.line.at(-1)[1]+45-j)<80)return{lift:ht};let it=r.nearestRun(Y,j,45);return it?{run:it}:null},At=()=>{Lt("pick").textContent=tt?tt.lodge?tt.lodge.name+": start at the front door":tt.lift?"Top of "+tt.lift.name:`${(ee[tt.run.d]||[""])[0]}  ${tt.run.name||"Unnamed run"}${tt.run.m?"  \xB7  moguls":""}`:"Pick a run or the top of a lift to start there"};Lt("mapc").addEventListener("pointermove",C=>{tt=st(C),At(),vt()}),Lt("mapc").addEventListener("click",C=>{tt=st(C),tt&&(F.start(),tt.lodge?Z(tt.lodge):tt.lift?Q(tt.lift):Yt(tt.run))});function Ot(C){Lt("map").hidden=!C,dt=C&&N==="ski",C&&(tt=null,At(),vt())}let V=C=>{if(C==="KeyM")Ot(Lt("map").hidden);else if(C==="Escape")Ot(!1);else if(C==="KeyC")q=(q+1)%3,Rt=!0;else if(C==="KeyE")D();else if(C==="KeyF")Vt();else if(C==="KeyN")re=!re,F.mute(re);else if(C==="KeyR"&&N==="ski"&&!G&&!T.onFoot){let P=r.slope(T.x,T.z);T.reset(T.x,T.z,Math.atan2(-P[0],P[1])),bt(),E.lift()}};addEventListener("keydown",C=>{if(N!=="dress"&&["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(C.code)&&C.preventDefault(),C.repeat||N==="dress"){C.code==="Escape"&&Ms(!1);return}if(F.start(),z.add(C.code),N==="menu"&&(C.code==="Enter"||C.code==="Space"))return ut();V(C.code)}),addEventListener("keyup",C=>z.delete(C.code));let nt=null;Lt("view").addEventListener("pointerdown",C=>{nt=[C.clientX,C.clientY],Lt("view").setPointerCapture(C.pointerId)}),Lt("view").addEventListener("pointermove",C=>{if(nt&&N==="dress"){fr+=(C.clientX-nt[0])*.009,nt=[C.clientX,C.clientY];return}!nt||!T.onFoot||(S.yaw-=(C.clientX-nt[0])*.005,S.pitch=Sa(S.pitch+(C.clientY-nt[1])*.004,-1.1,1.1),nt=[C.clientX,C.clientY])}),addEventListener("pointerup",()=>{nt=null}),addEventListener("blur",()=>{z.clear();for(let C in U)U[C]=0;k.x=0});let ut=()=>{F.start(),Lt("menu").hidden=!0,Q(_.lifts.find(C=>C.name.startsWith("Lenawee"))),Lt("hud").hidden=!1};Lt("go").onclick=ut,Lt("pickrun").onclick=()=>{F.start(),Lt("menu").hidden=!0,Lt("hud").hidden=!1,Ot(!0)},Lt("lift").onclick=D,Lt("feet").onclick=Vt,Lt("mb").onclick=()=>Ot(Lt("map").hidden),Lt("vb").onclick=()=>V("KeyC"),Lt("mapx").onclick=()=>{N==="menu"?ut():Ot(!1)},document.body.classList.toggle("touch",lr),Lt("pad").addEventListener("pointerdown",C=>{Lt("pad").setPointerCapture(C.pointerId),k.on=!0,Mt(C)});let Mt=C=>{if(!k.on)return;let P=Lt("pad").getBoundingClientRect(),Y=(C.clientX-P.left-P.width/2)/(P.width*.4);k.x=Math.abs(Y)<.12?0:Sa(Y,-1,1),Lt("nub").style.transform=`translate(${k.x*P.width*.32}px,0)`};Lt("pad").addEventListener("pointermove",Mt);for(let C of["pointerup","pointercancel"])Lt("pad").addEventListener(C,()=>{k.on=!1,k.x=0,Lt("nub").style.transform=""});for(let C of["tuck","brake","jump","grab"]){let P=Lt("b-"+C);P.addEventListener("pointerdown",Y=>{Y.preventDefault(),P.setPointerCapture(Y.pointerId),U[C]=1,F.start()});for(let Y of["pointerup","pointercancel"])P.addEventListener(Y,()=>{U[C]=0})}let wt=e?.34:Math.min(devicePixelRatio,n?2:1.5),Pt=()=>{i.setPixelRatio(wt),i.setSize(innerWidth,innerHeight,!1),a.aspect=innerWidth/innerHeight,I.mesh.material.uniforms.uPx.value=innerHeight*wt*.8};addEventListener("resize",Pt),Pt();let qt=new H,lt=new H,ne=new H,Xt=new Qt,It=new Te,zt=new H,De=new H(0,1,0),ke=new H,_s=new Ti,hr=new Qt;function rc(C,P,Y){let j=O.x+(T.x-O.x)*C,it=O.y+(T.y-O.y)*C,ht=O.z+(T.z-O.z)*C,xt=T.yaw-O.yaw;xt=Math.atan2(Math.sin(xt),Math.cos(xt));let pt=O.yaw+xt*C,Nt=1-Math.exp(-P*(T.air?2:14));if(zt.set(...T.air?[0,1,0]:T.n),De.lerp(zt,Rt?1:Nt).normalize(),qt.copy(De),lt.set(Math.sin(pt),0,-Math.cos(pt)),T.air&&!T.down){let Tt=Math.hypot(T.vx,T.vz);lt.y=Sa(T.vy/Math.max(Tt,4),-.7,.4)*.55}if(lt.addScaledVector(qt,-lt.dot(qt)).normalize(),ne.crossVectors(lt,qt),Xt.makeBasis(ne,qt,zt.copy(lt).negate()),y.root.quaternion.setFromRotationMatrix(Xt),y.root.position.set(j,it+.02,ht),T.flip){It.setFromAxisAngle(zt.set(1,0,0),-T.flip),y.root.quaternion.multiply(It);let Tt=.85;y.root.position.addScaledVector(qt,Tt).sub(zt.set(0,Tt,0).applyQuaternion(y.root.quaternion))}y.update(T,Y,P,!!G),y.tumble(T,P,r),y.sync()}function wa(C){let P=Math.hypot(T.vx,T.vz),Y=y.root.position,j=q===2&&!(T.down>0)&&!(T.rise>0);if(Rt?ft.copy(lt):(zt.set(T.vx,0,T.vz),P>1.5?zt.normalize():zt.set(lt.x,0,lt.z).normalize(),ft.lerp(zt,1-Math.exp(-C*(1.6+P*.12)))),ft.y=0,ft.normalize(),T.onFoot){let pt=w.near(Y.x,Y.z,1),Nt=pt&&(pt.in(Y.x,Y.z)||Math.abs(pt.local(Y.x,Y.z)[0])<2&&pt.local(Y.x,Y.z)[1]<1.2&&pt.local(Y.x,Y.z)[1]>-1),Tt=Math.cos(S.pitch);ke.set(Math.sin(T.yaw)*Tt,Math.sin(S.pitch),-Math.cos(T.yaw)*Tt),y.root.visible=!Nt,Nt?(a.position.set(Y.x,Y.y+1.68+(Math.cos(S.ph*Math.PI*4-3.77)*.014-.014)*(T.walkAmt||0),Y.z),ke.multiplyScalar(5).add(a.position)):(zt.set(Y.x-Math.sin(T.yaw)*3.4,Y.y+2.1,Y.z+Math.cos(T.yaw)*3.4),zt.y=Math.max(zt.y,r.y(zt.x,zt.z)+.8),Rt?ot.copy(zt):ot.lerp(zt,1-Math.exp(-C*9)),a.position.copy(ot),ke.multiplyScalar(4).add(zt.set(Y.x,Y.y+1.35,Y.z))),a.up.set(0,1,0),a.lookAt(ke),a.fov+=((Nt?72:60)-a.fov)*(Rt?1:Math.min(1,C*6)),y.firstPerson(!1),ft.set(Math.sin(T.yaw),0,-Math.cos(T.yaw)),Rt=!1;return}let it=r.slope(Y.x,Y.z,8),ht=it[0]*ft.x+it[1]*ft.z;if(y.firstPerson(j),j){if(a.position.copy(y.eye).applyMatrix4(y.root.matrixWorld.compose(y.root.position,y.root.quaternion,zt.set(1,1,1))).addScaledVector(lt,.02),ke.copy(a.position).addScaledVector(T.flip?lt:ft,10),ke.y+=ht*8-1.2,a.up.copy(qt).lerp(zt.set(0,1,0),.6).addScaledVector(ne,T.lean*.25),T.flip){a.quaternion.copy(y.root.quaternion);return}}else{let pt=(q?3.6:6.2)+P*.055,Nt=(q?1.75:2.5)+P*.012;zt.copy(Y).addScaledVector(ft,-pt),zt.y=Y.y-ht*pt*.75+Nt;let Tt=Rt?1:1-Math.exp(-C*11);Rt?ot.copy(zt):(ot.x+=(zt.x-ot.x)*Math.max(Tt,.35),ot.z+=(zt.z-ot.z)*Math.max(Tt,.35),ot.y+=(zt.y-ot.y)*Tt),ot.y=Math.max(ot.y,r.y(ot.x,ot.z)+1),a.position.copy(ot),ke.copy(Y).addScaledVector(ft,5+P*.2),ke.y+=1+ht*(5+P*.2)*.8,a.up.set(0,1,0).addScaledVector(ne,T.lean*.07)}gt>0&&(gt-=C,a.position.y+=Math.sin(gt*70)*gt*.25),a.lookAt(ke);let xt=(a.aspect<1?74:60)+Math.min(22,P*.55)+(j?12:0);a.fov+=(xt-a.fov)*(Rt?1:Math.min(1,C*3)),Rt=!1}function Ta(C){if(T.air||G||T.onFoot){E.lift();return}let P=[Math.cos(T.yaw),Math.sin(T.yaw)],Y=Math.abs(T.edge),j=T.speed;if(T.down>0){if(E.lift(),j>2&&!T.air)for(let pt=0;pt<Math.min(9,j*.7);pt++)fe(j*.17,.16);return}if(j>.5)for(let pt of[0,1]){let Nt=pt?.15:-.15,Tt=T.x+P[0]*Nt,ie=T.z+P[1]*Nt;E.add(pt,Tt,r.y(Tt,ie)+.035,ie,P[0],P[1],.05+Math.min(.55,T.slip*.11),.55+.45*Math.min(1,Y+T.slip*.3))}let it=(T.slip*1.7+T.carve*5*gi(j))*Math.min(1,j/6)+(1-r.surface(T.x,T.z,2))*j*.05,ht=it*C*26,xt=T.slip>.8?Math.sign(T.vx*P[0]+T.vz*P[1]):-Math.sign(T.edge);for(let pt=0;pt<ht+Math.random()-.5;pt++){let Nt=(Math.random()-.7)*1.5,Tt=xt*.2;I.add(T.x+P[0]*Tt+P[1]*Nt,T.y+.05,T.z+P[1]*Tt-P[0]*Nt,T.vx*.45+P[0]*xt*(1+Math.random()*2.2)+Math.random()-.5,T.vy*.4+.7+Math.random()*(1.2+it*.18),T.vz*.45+P[1]*xt*(1+Math.random()*2.2)+Math.random()-.5,.05+Math.random()*.09)}}let gi=C=>Math.min(1,Math.max(0,(C-5)/12));function ur(C){if(e)return;let P=zt.set(C.x+ft.x*22,C.y,C.z+ft.z*22),Y=2*h/c;p.position.copy(P).addScaledVector(f,130),p.up.set(0,1,0),p.lookAt(P),p.updateMatrixWorld();let j=P.clone().applyMatrix4(p.matrixWorldInverse);p.position.addScaledVector(new H(1,0,0).applyQuaternion(p.quaternion),Math.round(j.x/Y)*Y-j.x).addScaledVector(new H(0,1,0).applyQuaternion(p.quaternion),Math.round(j.y/Y)*Y-j.y),p.updateMatrixWorld(),u.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);let it=g.mesh;i.setRenderTarget(d),i.clear(),i.render(l,p),o.overrideMaterial=L,i.render(o,p),o.overrideMaterial=null,i.setRenderTarget(null)}function Aa(C){a.updateProjectionMatrix(),a.updateMatrixWorld(),v.uEye.value.copy(a.position),v.uTime.value+=C,_s.setFromProjectionMatrix(hr.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)),g.update(a.position,N==="menu"?a.position:y.root.position,_s),M.update(a.position);{let P=N==="menu"?a.position:T;N==="menu"&&(b.first=!0),b.update(C,P,a.position,_s,I),b.lines(_,a.position,r),w.live(C)}_.update(a.position,G),ur(N==="menu"?a.position:y.root.position),i.clear(),i.render(o,a)}function Ea(C,P){if(T.riding=!!G,_.step(C),b.step(C,T,Y=>{T.crash("Ran into someone",Y)}),G){let Y=G,j=Y.L;if(j.rate=P.tuck?4:1,Y.s=_.chairU(j,Y.i),Y.s>j.len-3||Y.s<0)return j.rate=1,Q(j);let it=_.at(j,Y.s,1),ht=_.seat(j,Y.i,Y.k);T.x=it[0]-j.dz*ht,T.z=it[2]+j.dx*ht,T.y=it[1]-kh-.02+(1-y.scale)*.43,T.yaw=Math.atan2(j.dx,-j.dz),T.vx=j.dx*j.v,T.vz=j.dz*j.v,T.vy=0,T.speed=j.v,T.lean=T.edge=T.slip=T.carve=T.flip=0,T.leg=.9,T.onFoot=!1,T.n=[0,1,0],bt();return}if(T.onFoot){if(S.step(T,P,C),S.stepped){let Y=w.near(T.x,T.z,1),j=Math.abs(S.v);if(Y&&Y.floor(T.x,T.z)>-1e8)F.hit(.05+j*.01,110);else if(F.hit(.05+j*.012,700),j>2.4)for(let it=0;it<5;it++)fe(.5,.05)}bt();return}for(J=Math.min(J+C,.1);J>=er;)bt(),T.step(P),J-=er,ae(),K&&!K.done&&(K.t+=er,T.air||(K.top=Math.max(K.top,T.speed)));K&&!K.done&&K.y0-T.y>60&&_.near(T.x,T.z,42)&&_t()}let Ni=0,dr=performance.now(),Di=0,ti=0,ac=C=>{let P=C*.015-.5;a.position.set(2250-Math.sin(P)*900,3830,900-Math.cos(P)*320),a.up.set(0,1,0),a.lookAt(2150,3580,2500),a.fov=52};function ys(C){Ni>90?setTimeout(()=>requestAnimationFrame(ys),Math.min(400,Ni)):requestAnimationFrame(ys);let P=(C-dr)/1e3;dr=C;let Y=Math.min(.05,P);if(document.hidden||(P<.5&&!e&&N==="ski"&&!dt&&(P>1/42?(Di++,ti=0):(Di=Math.max(0,Di-1),ti++),Di>45&&wt>.6&&(wt=Math.max(.6,wt*.85),Di=0,Pt(),wt<.75&&M.near>60&&(M.near=60,M.cx=1e9)),ti>900&&wt<Math.min(devicePixelRatio,n?2:1.5)*.99&&(wt*=1.1,ti=0,Pt())),dt))return;let j=performance.now();if(et(Y),e){let it=new Uint8Array(4);i.getContext().readPixels(0,0,1,1,6408,5121,it)}Ni=performance.now()-j}let Ui="menu",fr=.35,oc={leg:.97,lean:0,edge:0,crouch:0,down:0,speed:0};function Ms(C){if(C){if(N==="dress"||G||T.air||T.down>0||N==="ski"&&T.speed>2.5)return;Ot(!1),Ui=N,N==="menu"&&(Lt("menu").hidden=!0,Q(_.lifts.find(P=>P.name.startsWith("Lenawee")))),N="dress",Lt("hud").hidden=!0,fr=.35,y.gear(!0),pr()}else kf(),N=Ui,Lt("menu").hidden=Ui!=="menu",Lt("hud").hidden=Ui==="menu",Ui==="menu"&&(K=null),y.gear(!T.onFoot),Rt=!0,z.clear();Lt("dress").hidden=!C}let pr=Bf(Lt("rowsd"),Ii,()=>ba());Lt("mine").onclick=Lt("mine2").onclick=()=>Ms(!0),Lt("dok").onclick=()=>Ms(!1),Lt("drand").onclick=()=>{Object.assign(Ii,Of()),ba(),pr()};function R(C){let P=r.slope(T.x,T.z,8),Y=Math.atan2(-P[0],P[1]),j=innerWidth<=innerHeight,it=j?5.4:4.1,ht=j?0:.95,xt=r.y(T.x,T.z);y.firstPerson(!1),y.root.visible=!0,y.root.position.set(T.x,xt+.03,T.z),qt.set(...r.normal(T.x,T.z,.5,[0,1,0])),y.root.quaternion.setFromUnitVectors(zt.set(0,1,0),qt).multiply(It.setFromAxisAngle(zt,-(Y+fr))),y.update(oc,{},C),y.sync();let pt=Math.sin(Y),Nt=-Math.cos(Y),Tt=j?.15:.88;a.position.set(T.x+pt*it,Math.max(xt+1.35+P[0]*pt*it+P[1]*Nt*it*1,r.y(T.x+pt*it,T.z+Nt*it)+.7),T.z+Nt*it),a.up.set(0,1,0),a.lookAt(T.x+Nt*ht,xt+Tt,T.z-pt*ht),a.fov=36}let X="";function et(C,P=te(),Y){if(e&&N==="menu"){let j=innerWidth+"x"+innerHeight;if(X===j)return;X=j}else X="";if(N==="dress")R(C);else if(N==="menu")y.root.visible=!1,ac(v.uTime.value);else{y.root.visible=!0,w.update(T.x,T.z),Ea(C,P),rc(G?1:J/er,C,P),wa(C);{let j=window.__ski.fixed;j&&(a.position.set(j[0],j[1],j[2]),a.up.set(0,1,0),a.lookAt(j[3],j[4],j[5]),a.fov=50)}Ta(C),Bt(C)}I.update(C),F.update(T,N==="menu"||!!G),Y||Aa(C)}window.__ski={s:T,world:r,crowd:b,view:()=>q,tick:et,run:C=>{for(let P=0;P<C*60;P++)et(1/60,te(),!0)},dropIn:Ht,startRun:Yt,topOf:Q,lifts:_,renderer:i,body:y,rideLift:(C,P)=>{let Y=_.lifts.find(j=>j.name===C);G=Zt(Y,P),N="ski",Rt=!0},toLodge:Z,lodges:w,walker:S,skisOff:St,skisOn:mt,dress:Ms,mine:Ii,wear:()=>ba(),soft:e,setView:C=>{q=C,Rt=!0},cam:a,terrain:g,trees:M,toggleMap:Ot,hide:()=>{Lt("menu").hidden=!0,Lt("hud").hidden=!1}},Lt("bar").style.width="100%",Lt("load").hidden=!0,Lt("menu").hidden=!1,eu.has("still")?et(.016):requestAnimationFrame(ys),window.__ready=!0}E_().catch(s=>{console.error(s),Lt("load").hidden=!1,Lt("msg").textContent="The mountain could not load: "+s.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
